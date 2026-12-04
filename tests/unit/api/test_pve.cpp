#include <array>
#include <gtest/gtest.h>

#include <cbmpc/api/pve_base_pke.h>
#include <cbmpc/api/pve_internal.h>
#include <cbmpc/internal/core/convert.h>
#include <cbmpc/internal/core/log.h>
#include <cbmpc/internal/crypto/base_ecc.h>
#include <cbmpc/internal/crypto/base_rsa.h>

namespace {

using coinbase::buf_t;
using coinbase::error_t;
using coinbase::mem_t;

using coinbase::api::curve_id;

constexpr uint32_t pve_ciphertext_version_v1 = 1;

struct pve_ciphertext_blob_v1_t {
  uint32_t version = pve_ciphertext_version_v1;
  buf_t ct;

  void convert(coinbase::converter_t& c) { c.convert(version, ct); }
};

class toy_base_pke_t final : public coinbase::api::pve::base_pke_i {
 public:
  explicit toy_base_pke_t(bool mutate) : mutate_(mutate) {}

  error_t encrypt(mem_t /*ek*/, mem_t /*label*/, mem_t plain, mem_t /*rho*/, buf_t& out_ct) const override {
    out_ct = buf_t(plain);
    if (mutate_) {
      const uint8_t b = 0x42;
      out_ct += mem_t(&b, 1);
    }
    return SUCCESS;
  }

  error_t decrypt(mem_t /*dk*/, mem_t /*label*/, mem_t ct, buf_t& out_plain) const override {
    out_plain = buf_t(ct);
    if (mutate_) {
      if (out_plain.size() < 1) return E_FORMAT;
      out_plain.resize(out_plain.size() - 1);
    }
    return SUCCESS;
  }

 private:
  bool mutate_ = false;
};

class first_decrypt_fails_base_pke_t final : public coinbase::api::pve::base_pke_i {
 public:
  error_t encrypt(mem_t /*ek*/, mem_t /*label*/, mem_t plain, mem_t /*rho*/, buf_t& out_ct) const override {
    out_ct = buf_t(plain);
    return SUCCESS;
  }

  error_t decrypt(mem_t /*dk*/, mem_t /*label*/, mem_t ct, buf_t& out_plain) const override {
    decrypt_calls_++;
    if (decrypt_calls_ == 1) return E_FORMAT;
    out_plain = buf_t(ct);
    return SUCCESS;
  }

  int decrypt_calls() const { return decrypt_calls_; }

 private:
  mutable int decrypt_calls_ = 0;
};

static buf_t expected_Q(curve_id cid, mem_t x) {
  const coinbase::crypto::ecurve_t curve = (cid == curve_id::p256)        ? coinbase::crypto::curve_p256
                                           : (cid == curve_id::secp256k1) ? coinbase::crypto::curve_secp256k1
                                           : (cid == curve_id::ed25519)   ? coinbase::crypto::curve_ed25519
                                                                          : coinbase::crypto::ecurve_t();
  cb_assert(curve.valid());

  const coinbase::crypto::bn_t bn_x = coinbase::crypto::bn_t::from_bin(x) % curve.order();
  const coinbase::crypto::ecc_point_t Q = bn_x * curve.generator();
  return Q.to_compressed_bin();
}

// Mirror of the cbmpc base-PKE key blob format used by `coinbase::api::pve`.
// This is test-only plumbing so we can build HSM stubs using software keys.
constexpr uint32_t base_pke_key_blob_version_v1 = 1;
enum class base_pke_key_type_v1 : uint32_t {
  rsa_oaep_2048 = 1,
  ecies_p256 = 2,
};

struct forged_rsa_ek_blob_v1_t {
  uint32_t version = base_pke_key_blob_version_v1;
  uint32_t key_type = static_cast<uint32_t>(base_pke_key_type_v1::rsa_oaep_2048);
  coinbase::crypto::bn_t e, n;

  void convert(coinbase::converter_t& c) {
    c.convert(version, key_type);
    uint8_t parts = 0x03;
    c.convert(parts, e, n);
  }
};

struct base_pke_dk_blob_v1_t {
  uint32_t version = base_pke_key_blob_version_v1;
  uint32_t key_type = static_cast<uint32_t>(base_pke_key_type_v1::rsa_oaep_2048);

  coinbase::crypto::rsa_prv_key_t rsa_dk;
  coinbase::crypto::ecc_prv_key_t ecies_dk;

  void convert(coinbase::converter_t& c) {
    c.convert(version, key_type);
    switch (static_cast<base_pke_key_type_v1>(key_type)) {
      case base_pke_key_type_v1::rsa_oaep_2048:
        c.convert(rsa_dk);
        return;
      case base_pke_key_type_v1::ecies_p256:
        c.convert(ecies_dk);
        return;
      default:
        c.set_error();
        return;
    }
  }
};

static error_t parse_rsa_prv_from_dk_blob(mem_t dk_blob, coinbase::crypto::rsa_prv_key_t& out_sk) {
  base_pke_dk_blob_v1_t blob;
  error_t rv = coinbase::convert(blob, dk_blob);
  if (rv) return rv;
  if (blob.version != base_pke_key_blob_version_v1) return E_FORMAT;
  if (static_cast<base_pke_key_type_v1>(blob.key_type) != base_pke_key_type_v1::rsa_oaep_2048) return E_BADARG;
  out_sk = blob.rsa_dk;
  return SUCCESS;
}

static error_t parse_ecies_prv_from_dk_blob(mem_t dk_blob, coinbase::crypto::ecc_prv_key_t& out_sk) {
  base_pke_dk_blob_v1_t blob;
  error_t rv = coinbase::convert(blob, dk_blob);
  if (rv) return rv;
  if (blob.version != base_pke_key_blob_version_v1) return E_FORMAT;
  if (static_cast<base_pke_key_type_v1>(blob.key_type) != base_pke_key_type_v1::ecies_p256) return E_BADARG;
  out_sk = blob.ecies_dk;
  return SUCCESS;
}

}  // namespace

TEST(ApiPve, VerifyRequiresCompressedPoint) {
  const toy_base_pke_t base_pke(/*mutate=*/false);
  const buf_t ek("ek"), label("label");
  const uint8_t x = 1;
  const mem_t x_mem(&x, 1);
  for (const auto cid : {curve_id::p256, curve_id::secp256k1, curve_id::ed25519}) {
    SCOPED_TRACE(static_cast<int>(cid));
    buf_t ct;
    ASSERT_EQ(coinbase::api::pve::encrypt(base_pke, cid, ek, label, x_mem, ct), SUCCESS);
    const buf_t compressed = expected_Q(cid, x_mem);
    EXPECT_EQ(coinbase::api::pve::verify(base_pke, cid, ek, ct, compressed, label), SUCCESS);
    buf_t oversized = compressed + buf_t("x");
    if (cid != curve_id::ed25519) {
      const auto curve = cid == curve_id::p256 ? coinbase::crypto::curve_p256 : coinbase::crypto::curve_secp256k1;
      oversized = (coinbase::crypto::bn_t(1) * curve.generator()).to_bin();  // 65-byte uncompressed SEC1.
      ASSERT_EQ(oversized.size(), 65);
    }
    dylog_disable_scope_t no_log_err;
    EXPECT_EQ(coinbase::api::pve::verify(base_pke, cid, ek, ct, oversized, label), E_RANGE);
  }
}

TEST(ApiPve, EncryptVerifyDecrypt_CustomBasePke) {
  const toy_base_pke_t base_pke(/*mutate=*/false);

  const curve_id curve = curve_id::secp256k1;
  const buf_t ek = buf_t("ek");
  const buf_t dk = buf_t("dk");
  const buf_t label = buf_t("label");

  std::array<uint8_t, 32> x_bytes{};
  for (int i = 0; i < 32; i++) x_bytes[static_cast<size_t>(i)] = static_cast<uint8_t>(i);
  const mem_t x_mem(x_bytes.data(), static_cast<int>(x_bytes.size()));

  buf_t ct;
  ASSERT_EQ(coinbase::api::pve::encrypt(base_pke, curve, ek, label, x_mem, ct), SUCCESS);
  ASSERT_GT(ct.size(), 0);

  buf_t Q_ct;
  ASSERT_EQ(coinbase::api::pve::get_public_key_compressed(ct, Q_ct), SUCCESS);

  buf_t L_ct;
  ASSERT_EQ(coinbase::api::pve::get_Label(ct, L_ct), SUCCESS);
  EXPECT_EQ(L_ct, label);

  const buf_t Q_expected = expected_Q(curve, x_mem);
  EXPECT_EQ(Q_ct, Q_expected);

  ASSERT_EQ(coinbase::api::pve::verify(base_pke, curve, ek, ct, Q_expected, label), SUCCESS);

  buf_t x_out;
  ASSERT_EQ(coinbase::api::pve::decrypt(base_pke, curve, dk, ek, ct, label, x_out), SUCCESS);
  EXPECT_EQ(x_out.size(), 32);
  EXPECT_EQ(x_out, buf_t(x_mem));
}

TEST(ApiPve, DecryptContinuesAfterRowDecryptFailure) {
  const first_decrypt_fails_base_pke_t base_pke;

  const curve_id curve = curve_id::secp256k1;
  const buf_t ek = buf_t("ek");
  const buf_t dk = buf_t("dk");
  const buf_t label = buf_t("label");

  std::array<uint8_t, 32> x_bytes{};
  for (int i = 0; i < 32; i++) x_bytes[static_cast<size_t>(i)] = static_cast<uint8_t>(0x20 + i);
  const mem_t x_mem(x_bytes.data(), static_cast<int>(x_bytes.size()));

  buf_t ct;
  ASSERT_EQ(coinbase::api::pve::encrypt(base_pke, curve, ek, label, x_mem, ct), SUCCESS);

  const buf_t Q_expected = expected_Q(curve, x_mem);
  ASSERT_EQ(coinbase::api::pve::verify(base_pke, curve, ek, ct, Q_expected, label), SUCCESS);

  buf_t x_out;
  ASSERT_EQ(coinbase::api::pve::decrypt(base_pke, curve, dk, ek, ct, label, x_out), SUCCESS);
  EXPECT_GE(base_pke.decrypt_calls(), 2);
  EXPECT_EQ(x_out, buf_t(x_mem));
}

TEST(ApiPve, EncVerDec_DefBasePke_EciesBlob) {
  const curve_id curve = curve_id::secp256k1;
  const buf_t label = buf_t("label");

  std::array<uint8_t, 32> x_bytes{};
  for (int i = 0; i < 32; i++) x_bytes[static_cast<size_t>(i)] = static_cast<uint8_t>(0xA0 + i);
  const mem_t x_mem(x_bytes.data(), static_cast<int>(x_bytes.size()));

  buf_t ek_blob;
  buf_t dk_blob;
  ASSERT_EQ(coinbase::api::pve::generate_base_pke_ecies_p256_keypair(ek_blob, dk_blob), SUCCESS);

  buf_t ct;
  ASSERT_EQ(coinbase::api::pve::encrypt(curve, ek_blob, label, x_mem, ct), SUCCESS);

  const buf_t Q_expected = expected_Q(curve, x_mem);
  ASSERT_EQ(coinbase::api::pve::verify(curve, ek_blob, ct, Q_expected, label), SUCCESS);

  buf_t x_out;
  ASSERT_EQ(coinbase::api::pve::decrypt(curve, dk_blob, ek_blob, ct, label, x_out), SUCCESS);
  EXPECT_EQ(x_out.size(), 32);
  EXPECT_EQ(x_out, buf_t(x_mem));
}

TEST(ApiPve, EncVerDec_DefBasePke_RsaBlob) {
  const curve_id curve = curve_id::secp256k1;
  const buf_t label = buf_t("label");

  std::array<uint8_t, 32> x_bytes{};
  for (int i = 0; i < 32; i++) x_bytes[static_cast<size_t>(i)] = static_cast<uint8_t>(0x11 + i);
  const mem_t x_mem(x_bytes.data(), static_cast<int>(x_bytes.size()));

  buf_t ek_blob;
  buf_t dk_blob;
  ASSERT_EQ(coinbase::api::pve::generate_base_pke_rsa_keypair(ek_blob, dk_blob), SUCCESS);

  buf_t ct;
  ASSERT_EQ(coinbase::api::pve::encrypt(curve, ek_blob, label, x_mem, ct), SUCCESS);

  const buf_t Q_expected = expected_Q(curve, x_mem);
  ASSERT_EQ(coinbase::api::pve::verify(curve, ek_blob, ct, Q_expected, label), SUCCESS);

  buf_t x_out;
  ASSERT_EQ(coinbase::api::pve::decrypt(curve, dk_blob, ek_blob, ct, label, x_out), SUCCESS);
  EXPECT_EQ(x_out.size(), 32);
  EXPECT_EQ(x_out, buf_t(x_mem));
}

TEST(ApiPve, EncryptRejectsOversizedX) {
  const curve_id curve = curve_id::secp256k1;
  const buf_t label = buf_t("label");

  buf_t ek_blob;
  buf_t dk_blob;
  ASSERT_EQ(coinbase::api::pve::generate_base_pke_rsa_keypair(ek_blob, dk_blob), SUCCESS);

  // secp256k1 order is 32 bytes; ensure oversize inputs are rejected.
  std::array<uint8_t, 33> x_bytes{};
  for (int i = 0; i < 33; i++) x_bytes[static_cast<size_t>(i)] = static_cast<uint8_t>(i + 1);
  const mem_t x_mem(x_bytes.data(), static_cast<int>(x_bytes.size()));

  buf_t ct;
  EXPECT_EQ(coinbase::api::pve::encrypt(curve, ek_blob, label, x_mem, ct), E_RANGE);
}

TEST(ApiPve, DecryptRsaOaepHsm_UsesCallback) {
  struct ctx_t {
    coinbase::crypto::rsa_prv_key_t sk;
  } ctx;

  const curve_id curve = curve_id::secp256k1;
  const buf_t label = buf_t("label");

  std::array<uint8_t, 32> x_bytes{};
  for (int i = 0; i < 32; i++) x_bytes[static_cast<size_t>(i)] = static_cast<uint8_t>(0x22 + i);
  const mem_t x_mem(x_bytes.data(), static_cast<int>(x_bytes.size()));

  buf_t ek_blob;
  buf_t dk_blob;
  ASSERT_EQ(coinbase::api::pve::generate_base_pke_rsa_keypair(ek_blob, dk_blob), SUCCESS);
  ASSERT_EQ(parse_rsa_prv_from_dk_blob(dk_blob, ctx.sk), SUCCESS);

  buf_t ct;
  ASSERT_EQ(coinbase::api::pve::encrypt(curve, ek_blob, label, x_mem, ct), SUCCESS);

  coinbase::api::pve::rsa_oaep_hsm_decap_cb_t cb;
  cb.ctx = &ctx;
  cb.decap = +[](void* c, mem_t /*dk_handle*/, mem_t kem_ct, buf_t& out_kem_ss) -> error_t {
    auto* ctxp = static_cast<ctx_t*>(c);
    // OAEP label is empty per cbmpc's RSA KEM policy.
    return ctxp->sk.decrypt_oaep(kem_ct, coinbase::crypto::hash_e::sha256, coinbase::crypto::hash_e::sha256, mem_t(),
                                 out_kem_ss);
  };

  buf_t x_out;
  ASSERT_EQ(
      coinbase::api::pve::decrypt_rsa_oaep_hsm(curve, /*dk_handle=*/buf_t("hsm-handle"), ek_blob, ct, label, cb, x_out),
      SUCCESS);
  EXPECT_EQ(x_out, buf_t(x_mem));
}

TEST(ApiPve, RsaEkFromModulusEncryptsForHsmDecrypt) {
  struct ctx_t {
    coinbase::crypto::rsa_prv_key_t sk;
  } ctx;

  const curve_id curve = curve_id::secp256k1;
  const buf_t label = buf_t("modulus-label");

  std::array<uint8_t, 32> x_bytes{};
  for (int i = 0; i < 32; i++) x_bytes[static_cast<size_t>(i)] = static_cast<uint8_t>(0x55 + i);
  const mem_t x_mem(x_bytes.data(), static_cast<int>(x_bytes.size()));

  buf_t generated_ek_blob;
  buf_t dk_blob;
  ASSERT_EQ(coinbase::api::pve::generate_base_pke_rsa_keypair(generated_ek_blob, dk_blob), SUCCESS);
  ASSERT_EQ(parse_rsa_prv_from_dk_blob(dk_blob, ctx.sk), SUCCESS);

  const buf_t modulus = ctx.sk.get_n().to_bin(coinbase::crypto::RSA_KEY_LENGTH / 8);
  buf_t ek_from_modulus;
  ASSERT_EQ(coinbase::api::pve::base_pke_rsa_ek_from_modulus(modulus, ek_from_modulus), SUCCESS);

  buf_t ct;
  ASSERT_EQ(coinbase::api::pve::encrypt(curve, ek_from_modulus, label, x_mem, ct), SUCCESS);

  const buf_t Q_expected = expected_Q(curve, x_mem);
  ASSERT_EQ(coinbase::api::pve::verify(curve, ek_from_modulus, ct, Q_expected, label), SUCCESS);

  coinbase::api::pve::rsa_oaep_hsm_decap_cb_t cb;
  cb.ctx = &ctx;
  cb.decap = +[](void* c, mem_t /*dk_handle*/, mem_t kem_ct, buf_t& out_kem_ss) -> error_t {
    auto* ctxp = static_cast<ctx_t*>(c);
    return ctxp->sk.decrypt_oaep(kem_ct, coinbase::crypto::hash_e::sha256, coinbase::crypto::hash_e::sha256, mem_t(),
                                 out_kem_ss);
  };

  buf_t x_out;
  ASSERT_EQ(coinbase::api::pve::decrypt_rsa_oaep_hsm(curve, buf_t("hsm-handle"), ek_from_modulus, ct, label, cb, x_out),
            SUCCESS);
  EXPECT_EQ(x_out, buf_t(x_mem));
}

TEST(ApiPve, DecryptEciesP256Hsm_UsesCallback) {
  struct ctx_t {
    coinbase::crypto::ecc_prv_key_t sk;
  } ctx;

  const curve_id curve = curve_id::secp256k1;
  const buf_t label = buf_t("label");

  std::array<uint8_t, 32> x_bytes{};
  for (int i = 0; i < 32; i++) x_bytes[static_cast<size_t>(i)] = static_cast<uint8_t>(0x33 + i);
  const mem_t x_mem(x_bytes.data(), static_cast<int>(x_bytes.size()));

  buf_t ek_blob;
  buf_t dk_blob;
  ASSERT_EQ(coinbase::api::pve::generate_base_pke_ecies_p256_keypair(ek_blob, dk_blob), SUCCESS);
  ASSERT_EQ(parse_ecies_prv_from_dk_blob(dk_blob, ctx.sk), SUCCESS);

  buf_t ct;
  ASSERT_EQ(coinbase::api::pve::encrypt(curve, ek_blob, label, x_mem, ct), SUCCESS);

  coinbase::api::pve::ecies_p256_hsm_ecdh_cb_t cb;
  cb.ctx = &ctx;
  cb.ecdh = +[](void* c, mem_t /*dk_handle*/, mem_t kem_ct, buf_t& out_dh_x32) -> error_t {
    auto* ctxp = static_cast<ctx_t*>(c);
    coinbase::crypto::ecc_point_t E;
    error_t rv = E.from_oct(coinbase::crypto::curve_p256, kem_ct);
    if (rv) return rv;
    if (rv = coinbase::crypto::curve_p256.check(E)) return rv;
    out_dh_x32 = ctxp->sk.ecdh(E);
    return SUCCESS;
  };

  buf_t x_out;
  ASSERT_EQ(coinbase::api::pve::decrypt_ecies_p256_hsm(curve, /*dk_handle=*/buf_t("hsm-handle"), ek_blob, ct, label, cb,
                                                       x_out),
            SUCCESS);
  EXPECT_EQ(x_out, buf_t(x_mem));
}

TEST(ApiPve, RsaOaepHsmBasePkeAdapterEncryptsForCallbackDecrypt) {
  struct ctx_t {
    coinbase::crypto::rsa_prv_key_t sk;
  } ctx;

  buf_t ek_blob;
  buf_t dk_blob;
  ASSERT_EQ(coinbase::api::pve::generate_base_pke_rsa_keypair(ek_blob, dk_blob), SUCCESS);
  ASSERT_EQ(parse_rsa_prv_from_dk_blob(dk_blob, ctx.sk), SUCCESS);

  coinbase::api::pve::rsa_oaep_hsm_decap_cb_t cb;
  cb.ctx = &ctx;
  cb.decap = +[](void* c, mem_t /*dk_handle*/, mem_t kem_ct, buf_t& out_kem_ss) -> error_t {
    auto* ctxp = static_cast<ctx_t*>(c);
    return ctxp->sk.decrypt_oaep(kem_ct, coinbase::crypto::hash_e::sha256, coinbase::crypto::hash_e::sha256, mem_t(),
                                 out_kem_ss);
  };

  const coinbase::api::pve::detail::rsa_oaep_hsm_base_pke_t base_pke(cb);
  const buf_t label = buf_t("base-pke-label");
  const buf_t plain = buf_t("plaintext");
  const buf_t rho = coinbase::crypto::sha256_t::hash(mem_t("rsa hsm adapter rho"));

  buf_t ct;
  ASSERT_EQ(base_pke.encrypt(ek_blob, label, plain, rho, ct), SUCCESS);

  buf_t out_plain;
  ASSERT_EQ(base_pke.decrypt(buf_t("hsm-handle"), label, ct, out_plain), SUCCESS);
  EXPECT_EQ(out_plain, plain);
}

TEST(ApiPve, EciesP256HsmBasePkeAdapterEncryptsForCallbackDecrypt) {
  struct ctx_t {
    coinbase::crypto::ecc_prv_key_t sk;
  } ctx;

  buf_t ek_blob;
  buf_t dk_blob;
  ASSERT_EQ(coinbase::api::pve::generate_base_pke_ecies_p256_keypair(ek_blob, dk_blob), SUCCESS);
  ASSERT_EQ(parse_ecies_prv_from_dk_blob(dk_blob, ctx.sk), SUCCESS);

  coinbase::api::pve::ecies_p256_hsm_ecdh_cb_t cb;
  cb.ctx = &ctx;
  cb.ecdh = +[](void* c, mem_t /*dk_handle*/, mem_t kem_ct, buf_t& out_dh_x32) -> error_t {
    auto* ctxp = static_cast<ctx_t*>(c);
    coinbase::crypto::ecc_point_t E;
    error_t rv = E.from_oct(coinbase::crypto::curve_p256, kem_ct);
    if (rv) return rv;
    if (rv = coinbase::crypto::curve_p256.check(E)) return rv;
    out_dh_x32 = ctxp->sk.ecdh(E);
    return SUCCESS;
  };

  const coinbase::api::pve::detail::ecies_p256_hsm_base_pke_t base_pke(ctx.sk.pub().to_oct(), cb);
  const buf_t label = buf_t("base-pke-label");
  const buf_t plain = buf_t("plaintext");
  const buf_t rho = coinbase::crypto::sha256_t::hash(mem_t("ecies hsm adapter rho"));

  buf_t ct;
  ASSERT_EQ(base_pke.encrypt(ek_blob, label, plain, rho, ct), SUCCESS);

  buf_t out_plain;
  ASSERT_EQ(base_pke.decrypt(buf_t("hsm-handle"), label, ct, out_plain), SUCCESS);
  EXPECT_EQ(out_plain, plain);
}

TEST(ApiPve, VerifyRejectsWrongLabel) {
  const toy_base_pke_t base_pke(/*mutate=*/false);
  const curve_id curve = curve_id::secp256k1;
  const buf_t ek = buf_t("ek");
  const buf_t label = buf_t("label");

  std::array<uint8_t, 32> x_bytes{};
  const mem_t x_mem(x_bytes.data(), static_cast<int>(x_bytes.size()));

  buf_t ct;
  ASSERT_EQ(coinbase::api::pve::encrypt(base_pke, curve, ek, label, x_mem, ct), SUCCESS);

  const buf_t Q_expected = expected_Q(curve, x_mem);
  dylog_disable_scope_t no_log_err;
  EXPECT_NE(coinbase::api::pve::verify(base_pke, curve, ek, ct, Q_expected, /*label=*/buf_t("wrong")), SUCCESS);
}

TEST(ApiPve, VerifyRejectsWrongQ) {
  const toy_base_pke_t base_pke(/*mutate=*/false);
  const curve_id curve = curve_id::secp256k1;
  const buf_t ek = buf_t("ek");
  const buf_t label = buf_t("label");

  std::array<uint8_t, 32> x_bytes{};
  x_bytes[0] = 7;
  const mem_t x_mem(x_bytes.data(), static_cast<int>(x_bytes.size()));

  buf_t ct;
  ASSERT_EQ(coinbase::api::pve::encrypt(base_pke, curve, ek, label, x_mem, ct), SUCCESS);

  // Wrong Q: flip one byte.
  buf_t Q_wrong = expected_Q(curve, x_mem);
  Q_wrong[0] ^= 0x01;

  dylog_disable_scope_t no_log_err;
  EXPECT_NE(coinbase::api::pve::verify(base_pke, curve, ek, ct, Q_wrong, label), SUCCESS);
}

TEST(ApiPve, BasePkeMismatchRejected) {
  const toy_base_pke_t base_pke1(/*mutate=*/false);
  const toy_base_pke_t base_pke2(/*mutate=*/true);

  const curve_id curve = curve_id::secp256k1;
  const buf_t ek = buf_t("ek");
  const buf_t label = buf_t("label");

  std::array<uint8_t, 32> x_bytes{};
  x_bytes[0] = 9;
  const mem_t x_mem(x_bytes.data(), static_cast<int>(x_bytes.size()));

  buf_t ct;
  ASSERT_EQ(coinbase::api::pve::encrypt(base_pke1, curve, ek, label, x_mem, ct), SUCCESS);
  const buf_t Q_expected = expected_Q(curve, x_mem);

  // Verifying with a different base PKE should fail.
  dylog_disable_scope_t no_log_err;
  EXPECT_NE(coinbase::api::pve::verify(base_pke2, curve, ek, ct, Q_expected, label), SUCCESS);
}

// ------------ Disclaimer: All the following tests have been generated by AI ------------

TEST(ApiPveNeg, EncryptInvalidCurve) {
  const toy_base_pke_t base_pke(/*mutate=*/false);
  const buf_t ek = buf_t("ek");
  const buf_t label = buf_t("label");
  std::array<uint8_t, 32> x_bytes{};
  x_bytes[0] = 1;
  const mem_t x_mem(x_bytes.data(), static_cast<int>(x_bytes.size()));
  buf_t ct;
  dylog_disable_scope_t no_log_err;
  for (int c : {0, 4, 255}) {
    EXPECT_NE(coinbase::api::pve::encrypt(base_pke, static_cast<curve_id>(c), ek, label, x_mem, ct), SUCCESS);
  }
}

TEST(ApiPveNeg, EncryptEmptyEk) {
  const toy_base_pke_t base_pke(/*mutate=*/false);
  const buf_t label = buf_t("label");
  std::array<uint8_t, 32> x_bytes{};
  x_bytes[0] = 1;
  const mem_t x_mem(x_bytes.data(), static_cast<int>(x_bytes.size()));
  buf_t ct;
  dylog_disable_scope_t no_log_err;
  EXPECT_NE(coinbase::api::pve::encrypt(base_pke, curve_id::secp256k1, mem_t(), label, x_mem, ct), SUCCESS);
}

TEST(ApiPveNeg, EncryptEmptyLabel) {
  const toy_base_pke_t base_pke(/*mutate=*/false);
  const buf_t ek = buf_t("ek");
  std::array<uint8_t, 32> x_bytes{};
  x_bytes[0] = 1;
  const mem_t x_mem(x_bytes.data(), static_cast<int>(x_bytes.size()));
  buf_t ct;
  dylog_disable_scope_t no_log_err;
  EXPECT_NE(coinbase::api::pve::encrypt(base_pke, curve_id::secp256k1, ek, mem_t(), x_mem, ct), SUCCESS);
}

TEST(ApiPveNeg, EncryptEmptyX) {
  const toy_base_pke_t base_pke(/*mutate=*/false);
  const buf_t ek = buf_t("ek");
  const buf_t label = buf_t("label");
  buf_t ct;
  dylog_disable_scope_t no_log_err;
  EXPECT_NE(coinbase::api::pve::encrypt(base_pke, curve_id::secp256k1, ek, label, mem_t(), ct), SUCCESS);
}

TEST(ApiPveNeg, EncryptGarbageEk) {
  const uint8_t garbage[] = {0xDE, 0xAD, 0xBE, 0xEF};
  const buf_t label = buf_t("label");
  std::array<uint8_t, 32> x_bytes{};
  x_bytes[0] = 1;
  const mem_t x_mem(x_bytes.data(), static_cast<int>(x_bytes.size()));
  buf_t ct;
  dylog_disable_scope_t no_log_err;
  EXPECT_NE(coinbase::api::pve::encrypt(curve_id::secp256k1, mem_t(garbage, 4), label, x_mem, ct), SUCCESS);
}

TEST(ApiPveNeg, BuiltinRsaRejectsWrongModulusBitsInRawKeyBlobs) {
  using namespace coinbase::api::pve;
  const buf_t label("label"), plain("plain");
  const buf_t rho = coinbase::crypto::gen_random(32);
  const rsa_oaep_hsm_decap_cb_t cb{};
  const detail::rsa_oaep_hsm_base_pke_t hsm(cb);
  dylog_disable_scope_t no_log_err;
  for (int bits : {1024, 2040, 2047, 2048, 2049, 4096, 16384}) {
    SCOPED_TRACE(bits);
    forged_rsa_ek_blob_v1_t forged;
    forged.e = 65537;
    forged.n = (coinbase::crypto::bn_t(1) << (bits - 1)) + 1;
    const buf_t ek = coinbase::convert(forged);
    detail::base_pke_ek_blob_v1_t parsed;
    buf_t ct;
    const error_t expected = bits == 2048 ? SUCCESS : E_BADARG;
    EXPECT_EQ(detail::parse_ek_blob(ek, parsed), expected);
    EXPECT_EQ(base_pke_default().encrypt(ek, label, plain, rho, ct), expected);
    EXPECT_EQ(hsm.encrypt(ek, label, plain, rho, ct), expected);
    if (bits != 2048) {
      EXPECT_EQ(encrypt(curve_id::secp256k1, ek, label, plain, ct), E_BADARG);
    }
  }
}

TEST(ApiPveNeg, BuiltinRsaRejectsWrongModulusBitsInPrivateKeyBlob) {
  coinbase::api::pve::detail::base_pke_dk_blob_v1_t blob, parsed;
  blob.rsa_dk.generate(3072);
  const buf_t dk = coinbase::convert(blob);
  dylog_disable_scope_t no_log_err;
  EXPECT_EQ(coinbase::api::pve::detail::parse_dk_blob(dk, parsed), E_BADARG);
  buf_t plain;
  EXPECT_EQ(coinbase::api::pve::base_pke_default().decrypt(dk, buf_t("label"), buf_t("ct"), plain), E_BADARG);
}

TEST(ApiPveNeg, RsaModulusImporterRejectsShortBitLengthIn256Bytes) {
  std::array<uint8_t, 256> modulus{};
  modulus[0] = 0x40;  // 2047 bits, despite the 256-byte encoding.
  modulus.back() = 1;
  buf_t ek;
  EXPECT_EQ(coinbase::api::pve::base_pke_rsa_ek_from_modulus(mem_t(modulus.data(), 256), ek), E_BADARG);
}

TEST(ApiPveNeg, RsaModulusImporterRejectsEvenModulus) {
  std::array<uint8_t, 256> modulus{};
  modulus[0] = 0x80;  // 2048 bits, but even: the RSA key parser would reject it later.
  buf_t ek;
  dylog_disable_scope_t no_log_err;
  EXPECT_EQ(coinbase::api::pve::base_pke_rsa_ek_from_modulus(mem_t(modulus.data(), 256), ek), E_BADARG);
  modulus.back() = 1;  // Odd control: accepted, and the resulting blob parses under the same policy.
  ASSERT_EQ(coinbase::api::pve::base_pke_rsa_ek_from_modulus(mem_t(modulus.data(), 256), ek), SUCCESS);
  coinbase::api::pve::detail::base_pke_ek_blob_v1_t parsed;
  EXPECT_EQ(coinbase::api::pve::detail::parse_ek_blob(ek, parsed), SUCCESS);
}

TEST(ApiPveNeg, EncryptRejectsRsaEkWithInvalidExponent) {
  coinbase::crypto::rsa_prv_key_t sk;
  sk.generate(coinbase::crypto::RSA_KEY_LENGTH);

  forged_rsa_ek_blob_v1_t forged_ek;
  forged_ek.e = coinbase::crypto::bn_t(1);
  forged_ek.n = sk.get_n();
  const buf_t ek = coinbase::convert(forged_ek);

  const buf_t label = buf_t("label");
  std::array<uint8_t, 32> x_bytes{};
  x_bytes[0] = 1;
  const mem_t x_mem(x_bytes.data(), static_cast<int>(x_bytes.size()));
  buf_t ct;
  dylog_disable_scope_t no_log_err;
  EXPECT_NE(coinbase::api::pve::encrypt(curve_id::secp256k1, ek, label, x_mem, ct), SUCCESS);
}

TEST(ApiPveNeg, VerifyInvalidCurve) {
  const toy_base_pke_t base_pke(/*mutate=*/false);
  const buf_t ek = buf_t("ek");
  const buf_t label = buf_t("label");
  std::array<uint8_t, 32> x_bytes{};
  x_bytes[0] = 1;
  const mem_t x_mem(x_bytes.data(), static_cast<int>(x_bytes.size()));
  buf_t ct;
  ASSERT_EQ(coinbase::api::pve::encrypt(base_pke, curve_id::secp256k1, ek, label, x_mem, ct), SUCCESS);
  const buf_t Q = expected_Q(curve_id::secp256k1, x_mem);
  dylog_disable_scope_t no_log_err;
  for (int c : {0, 4, 255}) {
    EXPECT_NE(coinbase::api::pve::verify(base_pke, static_cast<curve_id>(c), ek, ct, Q, label), SUCCESS);
  }
}

TEST(ApiPveNeg, VerifyEmptyEk) {
  const toy_base_pke_t base_pke(/*mutate=*/false);
  const buf_t ek = buf_t("ek");
  const buf_t label = buf_t("label");
  std::array<uint8_t, 32> x_bytes{};
  x_bytes[0] = 1;
  const mem_t x_mem(x_bytes.data(), static_cast<int>(x_bytes.size()));
  buf_t ct;
  ASSERT_EQ(coinbase::api::pve::encrypt(base_pke, curve_id::secp256k1, ek, label, x_mem, ct), SUCCESS);
  const buf_t Q = expected_Q(curve_id::secp256k1, x_mem);
  dylog_disable_scope_t no_log_err;
  EXPECT_NE(coinbase::api::pve::verify(base_pke, curve_id::secp256k1, mem_t(), ct, Q, label), SUCCESS);
}

TEST(ApiPveNeg, VerifyEmptyCiphertext) {
  const toy_base_pke_t base_pke(/*mutate=*/false);
  const buf_t ek = buf_t("ek");
  const buf_t label = buf_t("label");
  const buf_t Q = buf_t("Q");
  dylog_disable_scope_t no_log_err;
  EXPECT_NE(coinbase::api::pve::verify(base_pke, curve_id::secp256k1, ek, mem_t(), Q, label), SUCCESS);
}

TEST(ApiPveNeg, VerifyEmptyQ) {
  const toy_base_pke_t base_pke(/*mutate=*/false);
  const buf_t ek = buf_t("ek");
  const buf_t label = buf_t("label");
  std::array<uint8_t, 32> x_bytes{};
  x_bytes[0] = 1;
  const mem_t x_mem(x_bytes.data(), static_cast<int>(x_bytes.size()));
  buf_t ct;
  ASSERT_EQ(coinbase::api::pve::encrypt(base_pke, curve_id::secp256k1, ek, label, x_mem, ct), SUCCESS);
  dylog_disable_scope_t no_log_err;
  EXPECT_NE(coinbase::api::pve::verify(base_pke, curve_id::secp256k1, ek, ct, mem_t(), label), SUCCESS);
}

TEST(ApiPveNeg, VerifyEmptyLabel) {
  const toy_base_pke_t base_pke(/*mutate=*/false);
  const buf_t ek = buf_t("ek");
  const buf_t label = buf_t("label");
  std::array<uint8_t, 32> x_bytes{};
  x_bytes[0] = 1;
  const mem_t x_mem(x_bytes.data(), static_cast<int>(x_bytes.size()));
  buf_t ct;
  ASSERT_EQ(coinbase::api::pve::encrypt(base_pke, curve_id::secp256k1, ek, label, x_mem, ct), SUCCESS);
  const buf_t Q = expected_Q(curve_id::secp256k1, x_mem);
  dylog_disable_scope_t no_log_err;
  EXPECT_NE(coinbase::api::pve::verify(base_pke, curve_id::secp256k1, ek, ct, Q, mem_t()), SUCCESS);
}

TEST(ApiPveNeg, VerifyGarbageCiphertext) {
  const toy_base_pke_t base_pke(/*mutate=*/false);
  const buf_t ek = buf_t("ek");
  const buf_t label = buf_t("label");
  const uint8_t garbage[] = {0xDE, 0xAD, 0xBE, 0xEF};
  const buf_t Q = buf_t("Q");
  dylog_disable_scope_t no_log_err;
  EXPECT_NE(coinbase::api::pve::verify(base_pke, curve_id::secp256k1, ek, mem_t(garbage, 4), Q, label), SUCCESS);
}

TEST(ApiPveNeg, DecryptInvalidCurve) {
  const toy_base_pke_t base_pke(/*mutate=*/false);
  const buf_t ek = buf_t("ek");
  const buf_t dk = buf_t("dk");
  const buf_t label = buf_t("label");
  std::array<uint8_t, 32> x_bytes{};
  x_bytes[0] = 1;
  const mem_t x_mem(x_bytes.data(), static_cast<int>(x_bytes.size()));
  buf_t ct;
  ASSERT_EQ(coinbase::api::pve::encrypt(base_pke, curve_id::secp256k1, ek, label, x_mem, ct), SUCCESS);
  buf_t x_out;
  dylog_disable_scope_t no_log_err;
  for (int c : {0, 4, 255}) {
    EXPECT_NE(coinbase::api::pve::decrypt(base_pke, static_cast<curve_id>(c), dk, ek, ct, label, x_out), SUCCESS);
  }
}

TEST(ApiPveNeg, DecryptEmptyDk) {
  const toy_base_pke_t base_pke(/*mutate=*/false);
  const buf_t ek = buf_t("ek");
  const buf_t label = buf_t("label");
  std::array<uint8_t, 32> x_bytes{};
  x_bytes[0] = 1;
  const mem_t x_mem(x_bytes.data(), static_cast<int>(x_bytes.size()));
  buf_t ct;
  ASSERT_EQ(coinbase::api::pve::encrypt(base_pke, curve_id::secp256k1, ek, label, x_mem, ct), SUCCESS);
  buf_t x_out;
  dylog_disable_scope_t no_log_err;
  EXPECT_NE(coinbase::api::pve::decrypt(base_pke, curve_id::secp256k1, mem_t(), ek, ct, label, x_out), SUCCESS);
}

TEST(ApiPveNeg, DecryptEmptyEk) {
  const toy_base_pke_t base_pke(/*mutate=*/false);
  const buf_t dk = buf_t("dk");
  const buf_t label = buf_t("label");
  std::array<uint8_t, 32> x_bytes{};
  x_bytes[0] = 1;
  const mem_t x_mem(x_bytes.data(), static_cast<int>(x_bytes.size()));
  buf_t ct;
  ASSERT_EQ(coinbase::api::pve::encrypt(base_pke, curve_id::secp256k1, buf_t("ek"), label, x_mem, ct), SUCCESS);
  buf_t x_out;
  dylog_disable_scope_t no_log_err;
  EXPECT_NE(coinbase::api::pve::decrypt(base_pke, curve_id::secp256k1, dk, mem_t(), ct, label, x_out), SUCCESS);
}

TEST(ApiPveNeg, DecryptEmptyCiphertext) {
  const toy_base_pke_t base_pke(/*mutate=*/false);
  const buf_t dk = buf_t("dk");
  const buf_t ek = buf_t("ek");
  const buf_t label = buf_t("label");
  buf_t x_out;
  dylog_disable_scope_t no_log_err;
  EXPECT_NE(coinbase::api::pve::decrypt(base_pke, curve_id::secp256k1, dk, ek, mem_t(), label, x_out), SUCCESS);
}

TEST(ApiPveNeg, DecryptEmptyLabel) {
  const toy_base_pke_t base_pke(/*mutate=*/false);
  const buf_t ek = buf_t("ek");
  const buf_t dk = buf_t("dk");
  const buf_t label = buf_t("label");
  std::array<uint8_t, 32> x_bytes{};
  x_bytes[0] = 1;
  const mem_t x_mem(x_bytes.data(), static_cast<int>(x_bytes.size()));
  buf_t ct;
  ASSERT_EQ(coinbase::api::pve::encrypt(base_pke, curve_id::secp256k1, ek, label, x_mem, ct), SUCCESS);
  buf_t x_out;
  dylog_disable_scope_t no_log_err;
  EXPECT_NE(coinbase::api::pve::decrypt(base_pke, curve_id::secp256k1, dk, ek, ct, mem_t(), x_out), SUCCESS);
}

TEST(ApiPveNeg, DecryptGarbageCiphertext) {
  const toy_base_pke_t base_pke(/*mutate=*/false);
  const buf_t dk = buf_t("dk");
  const buf_t ek = buf_t("ek");
  const buf_t label = buf_t("label");
  const uint8_t garbage[] = {0xDE, 0xAD, 0xBE, 0xEF};
  buf_t x_out;
  dylog_disable_scope_t no_log_err;
  EXPECT_NE(coinbase::api::pve::decrypt(base_pke, curve_id::secp256k1, dk, ek, mem_t(garbage, 4), label, x_out),
            SUCCESS);
}

TEST(ApiPveNeg, DecryptRsaHsmEmptyDkHandle) {
  buf_t ek_blob, dk_blob;
  ASSERT_EQ(coinbase::api::pve::generate_base_pke_rsa_keypair(ek_blob, dk_blob), SUCCESS);
  std::array<uint8_t, 32> x_bytes{};
  x_bytes[0] = 1;
  const mem_t x_mem(x_bytes.data(), static_cast<int>(x_bytes.size()));
  buf_t ct;
  ASSERT_EQ(coinbase::api::pve::encrypt(curve_id::secp256k1, ek_blob, buf_t("label"), x_mem, ct), SUCCESS);
  coinbase::api::pve::rsa_oaep_hsm_decap_cb_t cb;
  cb.decap = +[](void*, mem_t, mem_t, buf_t&) -> error_t { return SUCCESS; };
  buf_t x_out;
  dylog_disable_scope_t no_log_err;
  EXPECT_NE(
      coinbase::api::pve::decrypt_rsa_oaep_hsm(curve_id::secp256k1, mem_t(), ek_blob, ct, buf_t("label"), cb, x_out),
      SUCCESS);
}

TEST(ApiPveNeg, DecryptRsaHsmNullCallback) {
  buf_t ek_blob, dk_blob;
  ASSERT_EQ(coinbase::api::pve::generate_base_pke_rsa_keypair(ek_blob, dk_blob), SUCCESS);
  std::array<uint8_t, 32> x_bytes{};
  x_bytes[0] = 1;
  const mem_t x_mem(x_bytes.data(), static_cast<int>(x_bytes.size()));
  buf_t ct;
  ASSERT_EQ(coinbase::api::pve::encrypt(curve_id::secp256k1, ek_blob, buf_t("label"), x_mem, ct), SUCCESS);
  coinbase::api::pve::rsa_oaep_hsm_decap_cb_t cb;
  buf_t x_out;
  dylog_disable_scope_t no_log_err;
  EXPECT_NE(coinbase::api::pve::decrypt_rsa_oaep_hsm(curve_id::secp256k1, buf_t("handle"), ek_blob, ct, buf_t("label"),
                                                     cb, x_out),
            SUCCESS);
}

TEST(ApiPveNeg, DecryptRsaHsmEkTypeMismatch) {
  buf_t ecies_ek, ecies_dk;
  ASSERT_EQ(coinbase::api::pve::generate_base_pke_ecies_p256_keypair(ecies_ek, ecies_dk), SUCCESS);
  std::array<uint8_t, 32> x_bytes{};
  x_bytes[0] = 1;
  const mem_t x_mem(x_bytes.data(), static_cast<int>(x_bytes.size()));
  buf_t ct;
  ASSERT_EQ(coinbase::api::pve::encrypt(curve_id::secp256k1, ecies_ek, buf_t("label"), x_mem, ct), SUCCESS);
  coinbase::api::pve::rsa_oaep_hsm_decap_cb_t cb;
  cb.decap = +[](void*, mem_t, mem_t, buf_t&) -> error_t { return SUCCESS; };
  buf_t x_out;
  dylog_disable_scope_t no_log_err;
  EXPECT_NE(coinbase::api::pve::decrypt_rsa_oaep_hsm(curve_id::secp256k1, buf_t("handle"), ecies_ek, ct, buf_t("label"),
                                                     cb, x_out),
            SUCCESS);
}

TEST(ApiPveNeg, DecryptEciesHsmEmptyDkHandle) {
  buf_t ek_blob, dk_blob;
  ASSERT_EQ(coinbase::api::pve::generate_base_pke_ecies_p256_keypair(ek_blob, dk_blob), SUCCESS);
  std::array<uint8_t, 32> x_bytes{};
  x_bytes[0] = 1;
  const mem_t x_mem(x_bytes.data(), static_cast<int>(x_bytes.size()));
  buf_t ct;
  ASSERT_EQ(coinbase::api::pve::encrypt(curve_id::secp256k1, ek_blob, buf_t("label"), x_mem, ct), SUCCESS);
  coinbase::api::pve::ecies_p256_hsm_ecdh_cb_t cb;
  cb.ecdh = +[](void*, mem_t, mem_t, buf_t&) -> error_t { return SUCCESS; };
  buf_t x_out;
  dylog_disable_scope_t no_log_err;
  EXPECT_NE(
      coinbase::api::pve::decrypt_ecies_p256_hsm(curve_id::secp256k1, mem_t(), ek_blob, ct, buf_t("label"), cb, x_out),
      SUCCESS);
}

TEST(ApiPveNeg, DecryptEciesHsmNullCallback) {
  buf_t ek_blob, dk_blob;
  ASSERT_EQ(coinbase::api::pve::generate_base_pke_ecies_p256_keypair(ek_blob, dk_blob), SUCCESS);
  std::array<uint8_t, 32> x_bytes{};
  x_bytes[0] = 1;
  const mem_t x_mem(x_bytes.data(), static_cast<int>(x_bytes.size()));
  buf_t ct;
  ASSERT_EQ(coinbase::api::pve::encrypt(curve_id::secp256k1, ek_blob, buf_t("label"), x_mem, ct), SUCCESS);
  coinbase::api::pve::ecies_p256_hsm_ecdh_cb_t cb;
  buf_t x_out;
  dylog_disable_scope_t no_log_err;
  EXPECT_NE(coinbase::api::pve::decrypt_ecies_p256_hsm(curve_id::secp256k1, buf_t("handle"), ek_blob, ct,
                                                       buf_t("label"), cb, x_out),
            SUCCESS);
}

TEST(ApiPveNeg, DecryptEciesHsmEkTypeMismatch) {
  buf_t rsa_ek, rsa_dk;
  ASSERT_EQ(coinbase::api::pve::generate_base_pke_rsa_keypair(rsa_ek, rsa_dk), SUCCESS);
  std::array<uint8_t, 32> x_bytes{};
  x_bytes[0] = 1;
  const mem_t x_mem(x_bytes.data(), static_cast<int>(x_bytes.size()));
  buf_t ct;
  ASSERT_EQ(coinbase::api::pve::encrypt(curve_id::secp256k1, rsa_ek, buf_t("label"), x_mem, ct), SUCCESS);
  coinbase::api::pve::ecies_p256_hsm_ecdh_cb_t cb;
  cb.ecdh = +[](void*, mem_t, mem_t, buf_t&) -> error_t { return SUCCESS; };
  buf_t x_out;
  dylog_disable_scope_t no_log_err;
  EXPECT_NE(coinbase::api::pve::decrypt_ecies_p256_hsm(curve_id::secp256k1, buf_t("handle"), rsa_ek, ct, buf_t("label"),
                                                       cb, x_out),
            SUCCESS);
}

TEST(ApiPveNeg, GetPublicKeyCompressedEmptyCiphertext) {
  buf_t Q;
  dylog_disable_scope_t no_log_err;
  EXPECT_NE(coinbase::api::pve::get_public_key_compressed(mem_t(), Q), SUCCESS);
}

TEST(ApiPveNeg, GetPublicKeyCompressedGarbageCiphertext) {
  const uint8_t garbage[] = {0xDE, 0xAD, 0xBE, 0xEF};
  buf_t Q;
  dylog_disable_scope_t no_log_err;
  EXPECT_NE(coinbase::api::pve::get_public_key_compressed(mem_t(garbage, 4), Q), SUCCESS);
}

TEST(ApiPveNeg, GetPublicKeyCompressedRejectsZeroCurveQ) {
  const toy_base_pke_t base_pke(/*mutate=*/false);
  const buf_t ek = buf_t("ek");
  const buf_t label = buf_t("label");
  std::array<uint8_t, 32> x_bytes{};
  x_bytes[0] = 1;
  const mem_t x_mem(x_bytes.data(), static_cast<int>(x_bytes.size()));

  buf_t ct;
  ASSERT_EQ(coinbase::api::pve::encrypt(base_pke, curve_id::secp256k1, ek, label, x_mem, ct), SUCCESS);

  pve_ciphertext_blob_v1_t blob;
  ASSERT_EQ(coinbase::convert(blob, ct), SUCCESS);
  ASSERT_EQ(blob.version, pve_ciphertext_version_v1);

  const int q_body_size = coinbase::crypto::curve_secp256k1.compressed_point_bin_size();
  ASSERT_GE(blob.ct.size(), 2 + q_body_size);

  buf_t malformed_ct;
  malformed_ct += blob.ct.range(0, 2);
  malformed_ct[0] = 0;
  malformed_ct[1] = 0;
  malformed_ct += blob.ct.skip(2 + q_body_size);
  blob.ct = malformed_ct;

  const buf_t malformed = coinbase::convert(blob);
  buf_t Q;
  dylog_disable_scope_t no_log_err;
  EXPECT_NE(coinbase::api::pve::get_public_key_compressed(malformed, Q), SUCCESS);
}

TEST(ApiPveNeg, GetLabelEmptyCiphertext) {
  buf_t label;
  dylog_disable_scope_t no_log_err;
  EXPECT_NE(coinbase::api::pve::get_Label(mem_t(), label), SUCCESS);
}

TEST(ApiPveNeg, GetLabelGarbageCiphertext) {
  const uint8_t garbage[] = {0xDE, 0xAD, 0xBE, 0xEF};
  buf_t label;
  dylog_disable_scope_t no_log_err;
  EXPECT_NE(coinbase::api::pve::get_Label(mem_t(garbage, 4), label), SUCCESS);
}

TEST(ApiPveNeg, EciesP256EkFromOctEmptyInput) {
  buf_t ek;
  dylog_disable_scope_t no_log_err;
  EXPECT_NE(coinbase::api::pve::base_pke_ecies_p256_ek_from_oct(mem_t(), ek), SUCCESS);
}

TEST(ApiPveNeg, EciesP256EkFromOctGarbageInput) {
  const uint8_t garbage[] = {0xDE, 0xAD, 0xBE, 0xEF};
  buf_t ek;
  dylog_disable_scope_t no_log_err;
  EXPECT_NE(coinbase::api::pve::base_pke_ecies_p256_ek_from_oct(mem_t(garbage, 4), ek), SUCCESS);
}

TEST(ApiPveNeg, EciesP256EkFromOctWrongSize) {
  std::array<uint8_t, 64> data{};
  buf_t ek;
  dylog_disable_scope_t no_log_err;
  EXPECT_NE(coinbase::api::pve::base_pke_ecies_p256_ek_from_oct(mem_t(data.data(), static_cast<int>(data.size())), ek),
            SUCCESS);
}

TEST(ApiPveNeg, EciesP256EkFromOctAllZero65) {
  std::array<uint8_t, 65> data{};
  buf_t ek;
  dylog_disable_scope_t no_log_err;
  EXPECT_NE(coinbase::api::pve::base_pke_ecies_p256_ek_from_oct(mem_t(data.data(), static_cast<int>(data.size())), ek),
            SUCCESS);
}

TEST(ApiPveNeg, RsaEkFromModulusEmptyInput) {
  buf_t ek;
  dylog_disable_scope_t no_log_err;
  EXPECT_NE(coinbase::api::pve::base_pke_rsa_ek_from_modulus(mem_t(), ek), SUCCESS);
}

TEST(ApiPveNeg, RsaEkFromModulusGarbageInput) {
  const uint8_t garbage[] = {0xDE, 0xAD, 0xBE, 0xEF};
  buf_t ek;
  dylog_disable_scope_t no_log_err;
  EXPECT_NE(coinbase::api::pve::base_pke_rsa_ek_from_modulus(mem_t(garbage, 4), ek), SUCCESS);
}

TEST(ApiPveNeg, RsaEkFromModulusWrongSize) {
  std::array<uint8_t, 128> data{};
  data[0] = 1;
  buf_t ek;
  dylog_disable_scope_t no_log_err;
  EXPECT_NE(coinbase::api::pve::base_pke_rsa_ek_from_modulus(mem_t(data.data(), static_cast<int>(data.size())), ek),
            SUCCESS);
}

TEST(ApiPveNeg, RsaEkFromModulusAllZero256) {
  std::array<uint8_t, 256> data{};
  buf_t ek;
  dylog_disable_scope_t no_log_err;
  EXPECT_NE(coinbase::api::pve::base_pke_rsa_ek_from_modulus(mem_t(data.data(), static_cast<int>(data.size())), ek),
            SUCCESS);
}
