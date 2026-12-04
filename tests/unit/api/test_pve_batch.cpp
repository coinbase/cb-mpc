#include <array>
#include <gtest/gtest.h>

#include <cbmpc/api/curve_util.h>
#include <cbmpc/api/pve_base_pke.h>
#include <cbmpc/api/pve_batch_ac.h>
#include <cbmpc/api/pve_batch_single_recipient.h>
#include <cbmpc/core/macros.h>
#include <cbmpc/internal/core/convert.h>
#include <cbmpc/internal/core/log.h>
#include <cbmpc/internal/crypto/base_ecc.h>
#include <cbmpc/internal/crypto/base_rsa.h>

namespace {

using coinbase::buf_t;
using coinbase::error_t;
using coinbase::mem_t;

using coinbase::api::curve_id;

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

class toy_base_pke_t final : public coinbase::api::pve::base_pke_i {
 public:
  error_t encrypt(mem_t /*ek*/, mem_t /*label*/, mem_t plain, mem_t /*rho*/, buf_t& out_ct) const override {
    out_ct = buf_t(plain);
    return SUCCESS;
  }

  error_t decrypt(mem_t /*dk*/, mem_t /*label*/, mem_t ct, buf_t& out_plain) const override {
    out_plain = buf_t(ct);
    return SUCCESS;
  }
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

// Mirror of the cbmpc base-PKE key blob format used by `coinbase::api::pve`.
// Test-only plumbing so HSM callback tests can decapsulate with software keys.
constexpr uint32_t base_pke_key_blob_version_v1 = 1;
enum class base_pke_key_type_v1 : uint32_t {
  rsa_oaep_2048 = 1,
  ecies_p256 = 2,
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

TEST(ApiPveBatch, CompressedPointPolicyMatchesBatchAndAc) {
  using namespace coinbase::api;
  const toy_base_pke_t base_pke;
  const buf_t ek("ek"), label("label");
  const uint8_t x = 1;
  const std::vector<mem_t> xs{mem_t(&x, 1)};
  const auto ac = access_structure_t::Threshold(2, {access_structure_t::leaf("p1"), access_structure_t::leaf("p2")});
  const pve::leaf_keys_t keys{{"p1", ek}, {"p2", ek}};
  for (const auto cid : {curve_id::p256, curve_id::secp256k1, curve_id::ed25519}) {
    SCOPED_TRACE(static_cast<int>(cid));
    const auto curve = detail::to_internal_curve(cid);
    const coinbase::crypto::ecc_point_t point = coinbase::crypto::bn_t(1) * curve.generator();
    const buf_t compressed = point.to_compressed_bin();
    buf_t batch_ct, ac_ct;
    ASSERT_EQ(pve::encrypt_batch(base_pke, cid, ek, label, xs, batch_ct), SUCCESS);
    ASSERT_EQ(pve::encrypt_ac(base_pke, cid, ac, keys, label, xs, ac_ct), SUCCESS);
    EXPECT_EQ(pve::verify_batch(base_pke, cid, ek, batch_ct, {compressed}, label), SUCCESS);
    EXPECT_EQ(pve::verify_ac(base_pke, cid, ac, keys, ac_ct, {compressed}, label), SUCCESS);
    buf_t oversized = compressed + buf_t("x");
    if (cid != curve_id::ed25519) {
      oversized = point.to_bin();  // Previously accepted 65-byte uncompressed SEC1 encoding.
      ASSERT_EQ(oversized.size(), 65);
    }
    EXPECT_EQ(pve::verify_batch(base_pke, cid, ek, batch_ct, {oversized}, label), E_RANGE);
    EXPECT_EQ(pve::verify_ac(base_pke, cid, ac, keys, ac_ct, {oversized}, label), E_RANGE);
  }
}

TEST(ApiPveBatch, VerifyRejectsOversizedCountBeforeOtherInputs) {
  const std::vector<mem_t> points(coinbase::converter_t::MAX_CONTAINER_ELEMENTS + 1);
  EXPECT_EQ(coinbase::api::pve::verify_batch(curve_id::secp256k1, {}, {}, points, {}), E_RANGE);
  EXPECT_EQ(coinbase::api::pve::verify_ac(curve_id::secp256k1, {}, {}, {}, points, {}), E_RANGE);
}

TEST(ApiPveBatch, EncVerDec_DefBasePke_RsaBlob) {
  const curve_id curve = curve_id::secp256k1;
  const buf_t label = buf_t("label");

  buf_t ek_blob;
  buf_t dk_blob;
  ASSERT_EQ(coinbase::api::pve::generate_base_pke_rsa_keypair(ek_blob, dk_blob), SUCCESS);

  constexpr int n = 4;
  std::array<std::array<uint8_t, 32>, n> xs_bytes{};
  for (int i = 0; i < n; i++) {
    for (int j = 0; j < 32; j++) xs_bytes[static_cast<size_t>(i)][static_cast<size_t>(j)] = static_cast<uint8_t>(i + j);
  }
  std::vector<mem_t> xs;
  xs.reserve(n);
  for (int i = 0; i < n; i++) xs.emplace_back(xs_bytes[static_cast<size_t>(i)].data(), 32);

  buf_t ct;
  ASSERT_EQ(coinbase::api::pve::encrypt_batch(curve, ek_blob, label, xs, ct), SUCCESS);

  int batch_count = 0;
  ASSERT_EQ(coinbase::api::pve::get_batch_count(ct, batch_count), SUCCESS);
  ASSERT_EQ(batch_count, n);

  buf_t label_extracted;
  ASSERT_EQ(coinbase::api::pve::get_Label_batch(ct, label_extracted), SUCCESS);
  ASSERT_EQ(label_extracted, label);

  std::vector<buf_t> Qs_extracted;
  ASSERT_EQ(coinbase::api::pve::get_public_keys_compressed_batch(ct, Qs_extracted), SUCCESS);
  ASSERT_EQ(Qs_extracted.size(), static_cast<size_t>(n));

  std::vector<buf_t> Qs_expected;
  Qs_expected.reserve(n);
  for (int i = 0; i < n; i++) Qs_expected.push_back(expected_Q(curve, xs[static_cast<size_t>(i)]));

  for (int i = 0; i < n; i++) EXPECT_EQ(Qs_extracted[static_cast<size_t>(i)], Qs_expected[static_cast<size_t>(i)]);

  std::vector<mem_t> Qs_expected_mem;
  Qs_expected_mem.reserve(n);
  for (const auto& q : Qs_expected) Qs_expected_mem.emplace_back(q.data(), q.size());

  ASSERT_EQ(coinbase::api::pve::verify_batch(curve, ek_blob, ct, Qs_expected_mem, label), SUCCESS);

  std::vector<buf_t> xs_out;
  ASSERT_EQ(coinbase::api::pve::decrypt_batch(curve, dk_blob, ek_blob, ct, label, xs_out), SUCCESS);
  ASSERT_EQ(xs_out.size(), static_cast<size_t>(n));
  for (int i = 0; i < n; i++) EXPECT_EQ(xs_out[static_cast<size_t>(i)], buf_t(xs[static_cast<size_t>(i)]));
}

TEST(ApiPveBatch, DecryptContinuesAfterRowDecryptFailure) {
  const first_decrypt_fails_base_pke_t base_pke;

  const curve_id curve = curve_id::secp256k1;
  const buf_t ek = buf_t("ek");
  const buf_t dk = buf_t("dk");
  const buf_t label = buf_t("label");

  constexpr int n = 3;
  std::array<std::array<uint8_t, 32>, n> xs_bytes{};
  for (int i = 0; i < n; i++) {
    for (int j = 0; j < 32; j++)
      xs_bytes[static_cast<size_t>(i)][static_cast<size_t>(j)] = static_cast<uint8_t>(0x30 + i + j);
  }
  std::vector<mem_t> xs;
  xs.reserve(n);
  for (int i = 0; i < n; i++) xs.emplace_back(xs_bytes[static_cast<size_t>(i)].data(), 32);

  buf_t ct;
  ASSERT_EQ(coinbase::api::pve::encrypt_batch(base_pke, curve, ek, label, xs, ct), SUCCESS);

  std::vector<buf_t> Qs_expected;
  Qs_expected.reserve(n);
  for (int i = 0; i < n; i++) Qs_expected.push_back(expected_Q(curve, xs[static_cast<size_t>(i)]));

  std::vector<mem_t> Qs_expected_mem;
  Qs_expected_mem.reserve(n);
  for (const auto& q : Qs_expected) Qs_expected_mem.emplace_back(q.data(), q.size());

  ASSERT_EQ(coinbase::api::pve::verify_batch(base_pke, curve, ek, ct, Qs_expected_mem, label), SUCCESS);

  std::vector<buf_t> xs_out;
  ASSERT_EQ(coinbase::api::pve::decrypt_batch(base_pke, curve, dk, ek, ct, label, xs_out), SUCCESS);
  EXPECT_GE(base_pke.decrypt_calls(), 2);
  ASSERT_EQ(xs_out.size(), static_cast<size_t>(n));
  for (int i = 0; i < n; i++) EXPECT_EQ(xs_out[static_cast<size_t>(i)], buf_t(xs[static_cast<size_t>(i)]));
}

TEST(ApiPveBatch, DecryptRsaOaepHsm_UsesCallback) {
  struct ctx_t {
    coinbase::crypto::rsa_prv_key_t sk;
  } ctx;

  const curve_id curve = curve_id::secp256k1;
  const buf_t label = buf_t("label");

  constexpr int n = 3;
  std::array<std::array<uint8_t, 32>, n> xs_bytes{};
  for (int i = 0; i < n; i++) {
    for (int j = 0; j < 32; j++)
      xs_bytes[static_cast<size_t>(i)][static_cast<size_t>(j)] = static_cast<uint8_t>(0x41 + i + j);
  }
  std::vector<mem_t> xs;
  xs.reserve(n);
  for (int i = 0; i < n; i++) xs.emplace_back(xs_bytes[static_cast<size_t>(i)].data(), 32);

  buf_t ek_blob;
  buf_t dk_blob;
  ASSERT_EQ(coinbase::api::pve::generate_base_pke_rsa_keypair(ek_blob, dk_blob), SUCCESS);
  ASSERT_EQ(parse_rsa_prv_from_dk_blob(dk_blob, ctx.sk), SUCCESS);

  buf_t ct;
  ASSERT_EQ(coinbase::api::pve::encrypt_batch(curve, ek_blob, label, xs, ct), SUCCESS);

  coinbase::api::pve::rsa_oaep_hsm_decap_cb_t cb;
  cb.ctx = &ctx;
  cb.decap = +[](void* c, mem_t /*dk_handle*/, mem_t kem_ct, buf_t& out_kem_ss) -> error_t {
    auto* ctxp = static_cast<ctx_t*>(c);
    return ctxp->sk.decrypt_oaep(kem_ct, coinbase::crypto::hash_e::sha256, coinbase::crypto::hash_e::sha256, mem_t(),
                                 out_kem_ss);
  };

  std::vector<buf_t> xs_out;
  ASSERT_EQ(coinbase::api::pve::decrypt_batch_rsa_oaep_hsm(curve, /*dk_handle=*/buf_t("hsm-handle"), ek_blob, ct, label,
                                                           cb, xs_out),
            SUCCESS);
  ASSERT_EQ(xs_out.size(), static_cast<size_t>(n));
  for (int i = 0; i < n; i++) EXPECT_EQ(xs_out[static_cast<size_t>(i)], buf_t(xs[static_cast<size_t>(i)]));
}

TEST(ApiPveBatch, DecryptEciesP256Hsm_UsesCallback) {
  struct ctx_t {
    coinbase::crypto::ecc_prv_key_t sk;
  } ctx;

  const curve_id curve = curve_id::secp256k1;
  const buf_t label = buf_t("label");

  constexpr int n = 3;
  std::array<std::array<uint8_t, 32>, n> xs_bytes{};
  for (int i = 0; i < n; i++) {
    for (int j = 0; j < 32; j++)
      xs_bytes[static_cast<size_t>(i)][static_cast<size_t>(j)] = static_cast<uint8_t>(0x62 + i + j);
  }
  std::vector<mem_t> xs;
  xs.reserve(n);
  for (int i = 0; i < n; i++) xs.emplace_back(xs_bytes[static_cast<size_t>(i)].data(), 32);

  buf_t ek_blob;
  buf_t dk_blob;
  ASSERT_EQ(coinbase::api::pve::generate_base_pke_ecies_p256_keypair(ek_blob, dk_blob), SUCCESS);
  ASSERT_EQ(parse_ecies_prv_from_dk_blob(dk_blob, ctx.sk), SUCCESS);

  buf_t ct;
  ASSERT_EQ(coinbase::api::pve::encrypt_batch(curve, ek_blob, label, xs, ct), SUCCESS);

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

  std::vector<buf_t> xs_out;
  ASSERT_EQ(coinbase::api::pve::decrypt_batch_ecies_p256_hsm(curve, /*dk_handle=*/buf_t("hsm-handle"), ek_blob, ct,
                                                             label, cb, xs_out),
            SUCCESS);
  ASSERT_EQ(xs_out.size(), static_cast<size_t>(n));
  for (int i = 0; i < n; i++) EXPECT_EQ(xs_out[static_cast<size_t>(i)], buf_t(xs[static_cast<size_t>(i)]));
}

TEST(ApiPveBatch, EncryptRejectsOversizedX) {
  const curve_id curve = curve_id::secp256k1;
  const buf_t label = buf_t("label");

  buf_t ek_blob;
  buf_t dk_blob;
  ASSERT_EQ(coinbase::api::pve::generate_base_pke_rsa_keypair(ek_blob, dk_blob), SUCCESS);

  std::array<uint8_t, 33> x_bytes{};
  for (int i = 0; i < 33; i++) x_bytes[static_cast<size_t>(i)] = static_cast<uint8_t>(0x10 + i);
  std::vector<mem_t> xs;
  xs.emplace_back(x_bytes.data(), static_cast<int>(x_bytes.size()));

  buf_t ct;
  EXPECT_EQ(coinbase::api::pve::encrypt_batch(curve, ek_blob, label, xs, ct), E_RANGE);
}

TEST(ApiPveBatch, EncryptVerifyDecrypt_CustomBasePke) {
  const toy_base_pke_t base_pke;

  const curve_id curve = curve_id::secp256k1;
  const buf_t ek = buf_t("ek");
  const buf_t dk = buf_t("dk");
  const buf_t label = buf_t("label");

  constexpr int n = 3;
  std::array<std::array<uint8_t, 32>, n> xs_bytes{};
  for (int i = 0; i < n; i++) {
    for (int j = 0; j < 32; j++)
      xs_bytes[static_cast<size_t>(i)][static_cast<size_t>(j)] = static_cast<uint8_t>(0x77 + i + j);
  }
  std::vector<mem_t> xs;
  xs.reserve(n);
  for (int i = 0; i < n; i++) xs.emplace_back(xs_bytes[static_cast<size_t>(i)].data(), 32);

  buf_t ct;
  ASSERT_EQ(coinbase::api::pve::encrypt_batch(base_pke, curve, ek, label, xs, ct), SUCCESS);

  std::vector<buf_t> Qs_expected;
  Qs_expected.reserve(n);
  for (int i = 0; i < n; i++) Qs_expected.push_back(expected_Q(curve, xs[static_cast<size_t>(i)]));

  std::vector<mem_t> Qs_expected_mem;
  Qs_expected_mem.reserve(n);
  for (const auto& q : Qs_expected) Qs_expected_mem.emplace_back(q.data(), q.size());

  ASSERT_EQ(coinbase::api::pve::verify_batch(base_pke, curve, ek, ct, Qs_expected_mem, label), SUCCESS);

  std::vector<buf_t> xs_out;
  ASSERT_EQ(coinbase::api::pve::decrypt_batch(base_pke, curve, dk, ek, ct, label, xs_out), SUCCESS);
  ASSERT_EQ(xs_out.size(), static_cast<size_t>(n));
  for (int i = 0; i < n; i++) EXPECT_EQ(xs_out[static_cast<size_t>(i)], buf_t(xs[static_cast<size_t>(i)]));
}

// ------------ Disclaimer: All the following tests have been generated by AI ------------

TEST(ApiPveBatchNeg, EncryptBatchInvalidCurve) {
  const toy_base_pke_t base_pke;
  const buf_t ek = buf_t("ek");
  const buf_t label = buf_t("label");
  std::array<uint8_t, 32> x_bytes{};
  x_bytes[0] = 1;
  std::vector<mem_t> xs;
  xs.emplace_back(x_bytes.data(), static_cast<int>(x_bytes.size()));
  buf_t ct;
  dylog_disable_scope_t no_log_err;
  for (int c : {0, 4, 255}) {
    EXPECT_NE(coinbase::api::pve::encrypt_batch(base_pke, static_cast<curve_id>(c), ek, label, xs, ct), SUCCESS);
  }
}

TEST(ApiPveBatchNeg, EncryptBatchEmptyEk) {
  const toy_base_pke_t base_pke;
  const buf_t label = buf_t("label");
  std::array<uint8_t, 32> x_bytes{};
  x_bytes[0] = 1;
  std::vector<mem_t> xs;
  xs.emplace_back(x_bytes.data(), static_cast<int>(x_bytes.size()));
  buf_t ct;
  dylog_disable_scope_t no_log_err;
  EXPECT_NE(coinbase::api::pve::encrypt_batch(base_pke, curve_id::secp256k1, mem_t(), label, xs, ct), SUCCESS);
}

TEST(ApiPveBatchNeg, EncryptBatchEmptyLabel) {
  const toy_base_pke_t base_pke;
  const buf_t ek = buf_t("ek");
  std::array<uint8_t, 32> x_bytes{};
  x_bytes[0] = 1;
  std::vector<mem_t> xs;
  xs.emplace_back(x_bytes.data(), static_cast<int>(x_bytes.size()));
  buf_t ct;
  dylog_disable_scope_t no_log_err;
  EXPECT_NE(coinbase::api::pve::encrypt_batch(base_pke, curve_id::secp256k1, ek, mem_t(), xs, ct), SUCCESS);
}

TEST(ApiPveBatchNeg, EncryptBatchEmptyXsVector) {
  const toy_base_pke_t base_pke;
  const buf_t ek = buf_t("ek");
  const buf_t label = buf_t("label");
  std::vector<mem_t> xs;
  buf_t ct;
  dylog_disable_scope_t no_log_err;
  EXPECT_NE(coinbase::api::pve::encrypt_batch(base_pke, curve_id::secp256k1, ek, label, xs, ct), SUCCESS);
}

TEST(ApiPveBatchNeg, EncryptBatchXsWithEmptyElement) {
  const toy_base_pke_t base_pke;
  const buf_t ek = buf_t("ek");
  const buf_t label = buf_t("label");
  std::vector<mem_t> xs;
  xs.emplace_back(mem_t());
  buf_t ct;
  dylog_disable_scope_t no_log_err;
  EXPECT_NE(coinbase::api::pve::encrypt_batch(base_pke, curve_id::secp256k1, ek, label, xs, ct), SUCCESS);
}

TEST(ApiPveBatchNeg, VerifyBatchInvalidCurve) {
  const toy_base_pke_t base_pke;
  const buf_t ek = buf_t("ek");
  const buf_t label = buf_t("label");
  std::array<uint8_t, 32> x_bytes{};
  x_bytes[0] = 1;
  std::vector<mem_t> xs;
  xs.emplace_back(x_bytes.data(), static_cast<int>(x_bytes.size()));
  buf_t ct;
  ASSERT_EQ(coinbase::api::pve::encrypt_batch(base_pke, curve_id::secp256k1, ek, label, xs, ct), SUCCESS);
  const buf_t Q = expected_Q(curve_id::secp256k1, xs[0]);
  std::vector<mem_t> Qs;
  Qs.emplace_back(Q.data(), Q.size());
  dylog_disable_scope_t no_log_err;
  for (int c : {0, 4, 255}) {
    EXPECT_NE(coinbase::api::pve::verify_batch(base_pke, static_cast<curve_id>(c), ek, ct, Qs, label), SUCCESS);
  }
}

TEST(ApiPveBatchNeg, VerifyBatchEmptyEk) {
  const toy_base_pke_t base_pke;
  const buf_t ek = buf_t("ek");
  const buf_t label = buf_t("label");
  std::array<uint8_t, 32> x_bytes{};
  x_bytes[0] = 1;
  std::vector<mem_t> xs;
  xs.emplace_back(x_bytes.data(), static_cast<int>(x_bytes.size()));
  buf_t ct;
  ASSERT_EQ(coinbase::api::pve::encrypt_batch(base_pke, curve_id::secp256k1, ek, label, xs, ct), SUCCESS);
  const buf_t Q = expected_Q(curve_id::secp256k1, xs[0]);
  std::vector<mem_t> Qs;
  Qs.emplace_back(Q.data(), Q.size());
  dylog_disable_scope_t no_log_err;
  EXPECT_NE(coinbase::api::pve::verify_batch(base_pke, curve_id::secp256k1, mem_t(), ct, Qs, label), SUCCESS);
}

TEST(ApiPveBatchNeg, VerifyBatchEmptyCiphertext) {
  const toy_base_pke_t base_pke;
  const buf_t ek = buf_t("ek");
  const buf_t label = buf_t("label");
  const buf_t Q = buf_t("Q");
  std::vector<mem_t> Qs;
  Qs.emplace_back(Q.data(), Q.size());
  dylog_disable_scope_t no_log_err;
  EXPECT_NE(coinbase::api::pve::verify_batch(base_pke, curve_id::secp256k1, ek, mem_t(), Qs, label), SUCCESS);
}

TEST(ApiPveBatchNeg, VerifyBatchEmptyQsVector) {
  const toy_base_pke_t base_pke;
  const buf_t ek = buf_t("ek");
  const buf_t label = buf_t("label");
  std::array<uint8_t, 32> x_bytes{};
  x_bytes[0] = 1;
  std::vector<mem_t> xs;
  xs.emplace_back(x_bytes.data(), static_cast<int>(x_bytes.size()));
  buf_t ct;
  ASSERT_EQ(coinbase::api::pve::encrypt_batch(base_pke, curve_id::secp256k1, ek, label, xs, ct), SUCCESS);
  std::vector<mem_t> Qs;
  dylog_disable_scope_t no_log_err;
  EXPECT_NE(coinbase::api::pve::verify_batch(base_pke, curve_id::secp256k1, ek, ct, Qs, label), SUCCESS);
}

TEST(ApiPveBatchNeg, VerifyBatchEmptyLabel) {
  const toy_base_pke_t base_pke;
  const buf_t ek = buf_t("ek");
  const buf_t label = buf_t("label");
  std::array<uint8_t, 32> x_bytes{};
  x_bytes[0] = 1;
  std::vector<mem_t> xs;
  xs.emplace_back(x_bytes.data(), static_cast<int>(x_bytes.size()));
  buf_t ct;
  ASSERT_EQ(coinbase::api::pve::encrypt_batch(base_pke, curve_id::secp256k1, ek, label, xs, ct), SUCCESS);
  const buf_t Q = expected_Q(curve_id::secp256k1, xs[0]);
  std::vector<mem_t> Qs;
  Qs.emplace_back(Q.data(), Q.size());
  dylog_disable_scope_t no_log_err;
  EXPECT_NE(coinbase::api::pve::verify_batch(base_pke, curve_id::secp256k1, ek, ct, Qs, mem_t()), SUCCESS);
}

TEST(ApiPveBatchNeg, VerifyBatchGarbageCiphertext) {
  const toy_base_pke_t base_pke;
  const buf_t ek = buf_t("ek");
  const buf_t label = buf_t("label");
  const uint8_t garbage[] = {0xDE, 0xAD, 0xBE, 0xEF};
  const buf_t Q = buf_t("Q");
  std::vector<mem_t> Qs;
  Qs.emplace_back(Q.data(), Q.size());
  dylog_disable_scope_t no_log_err;
  EXPECT_NE(coinbase::api::pve::verify_batch(base_pke, curve_id::secp256k1, ek, mem_t(garbage, 4), Qs, label), SUCCESS);
}

TEST(ApiPveBatchNeg, DecryptBatchInvalidCurve) {
  const toy_base_pke_t base_pke;
  const buf_t ek = buf_t("ek");
  const buf_t dk = buf_t("dk");
  const buf_t label = buf_t("label");
  std::array<uint8_t, 32> x_bytes{};
  x_bytes[0] = 1;
  std::vector<mem_t> xs;
  xs.emplace_back(x_bytes.data(), static_cast<int>(x_bytes.size()));
  buf_t ct;
  ASSERT_EQ(coinbase::api::pve::encrypt_batch(base_pke, curve_id::secp256k1, ek, label, xs, ct), SUCCESS);
  std::vector<buf_t> xs_out;
  dylog_disable_scope_t no_log_err;
  for (int c : {0, 4, 255}) {
    EXPECT_NE(coinbase::api::pve::decrypt_batch(base_pke, static_cast<curve_id>(c), dk, ek, ct, label, xs_out),
              SUCCESS);
  }
}

TEST(ApiPveBatchNeg, DecryptBatchEmptyDk) {
  const toy_base_pke_t base_pke;
  const buf_t ek = buf_t("ek");
  const buf_t label = buf_t("label");
  std::array<uint8_t, 32> x_bytes{};
  x_bytes[0] = 1;
  std::vector<mem_t> xs;
  xs.emplace_back(x_bytes.data(), static_cast<int>(x_bytes.size()));
  buf_t ct;
  ASSERT_EQ(coinbase::api::pve::encrypt_batch(base_pke, curve_id::secp256k1, ek, label, xs, ct), SUCCESS);
  std::vector<buf_t> xs_out;
  dylog_disable_scope_t no_log_err;
  EXPECT_NE(coinbase::api::pve::decrypt_batch(base_pke, curve_id::secp256k1, mem_t(), ek, ct, label, xs_out), SUCCESS);
}

TEST(ApiPveBatchNeg, DecryptBatchEmptyEk) {
  const toy_base_pke_t base_pke;
  const buf_t dk = buf_t("dk");
  const buf_t label = buf_t("label");
  std::array<uint8_t, 32> x_bytes{};
  x_bytes[0] = 1;
  std::vector<mem_t> xs;
  xs.emplace_back(x_bytes.data(), static_cast<int>(x_bytes.size()));
  buf_t ct;
  ASSERT_EQ(coinbase::api::pve::encrypt_batch(base_pke, curve_id::secp256k1, buf_t("ek"), label, xs, ct), SUCCESS);
  std::vector<buf_t> xs_out;
  dylog_disable_scope_t no_log_err;
  EXPECT_NE(coinbase::api::pve::decrypt_batch(base_pke, curve_id::secp256k1, dk, mem_t(), ct, label, xs_out), SUCCESS);
}

TEST(ApiPveBatchNeg, DecryptBatchEmptyCiphertext) {
  const toy_base_pke_t base_pke;
  const buf_t dk = buf_t("dk");
  const buf_t ek = buf_t("ek");
  const buf_t label = buf_t("label");
  std::vector<buf_t> xs_out;
  dylog_disable_scope_t no_log_err;
  EXPECT_NE(coinbase::api::pve::decrypt_batch(base_pke, curve_id::secp256k1, dk, ek, mem_t(), label, xs_out), SUCCESS);
}

TEST(ApiPveBatchNeg, DecryptBatchEmptyLabel) {
  const toy_base_pke_t base_pke;
  const buf_t ek = buf_t("ek");
  const buf_t dk = buf_t("dk");
  const buf_t label = buf_t("label");
  std::array<uint8_t, 32> x_bytes{};
  x_bytes[0] = 1;
  std::vector<mem_t> xs;
  xs.emplace_back(x_bytes.data(), static_cast<int>(x_bytes.size()));
  buf_t ct;
  ASSERT_EQ(coinbase::api::pve::encrypt_batch(base_pke, curve_id::secp256k1, ek, label, xs, ct), SUCCESS);
  std::vector<buf_t> xs_out;
  dylog_disable_scope_t no_log_err;
  EXPECT_NE(coinbase::api::pve::decrypt_batch(base_pke, curve_id::secp256k1, dk, ek, ct, mem_t(), xs_out), SUCCESS);
}

TEST(ApiPveBatchNeg, DecryptBatchGarbageCiphertext) {
  const toy_base_pke_t base_pke;
  const buf_t dk = buf_t("dk");
  const buf_t ek = buf_t("ek");
  const buf_t label = buf_t("label");
  const uint8_t garbage[] = {0xDE, 0xAD, 0xBE, 0xEF};
  std::vector<buf_t> xs_out;
  dylog_disable_scope_t no_log_err;
  EXPECT_NE(coinbase::api::pve::decrypt_batch(base_pke, curve_id::secp256k1, dk, ek, mem_t(garbage, 4), label, xs_out),
            SUCCESS);
}

TEST(ApiPveBatchNeg, GetBatchCountEmptyCiphertext) {
  int count = 0;
  dylog_disable_scope_t no_log_err;
  EXPECT_NE(coinbase::api::pve::get_batch_count(mem_t(), count), SUCCESS);
}

TEST(ApiPveBatchNeg, GetBatchCountGarbageCiphertext) {
  const uint8_t garbage[] = {0xDE, 0xAD, 0xBE, 0xEF};
  int count = 0;
  dylog_disable_scope_t no_log_err;
  EXPECT_NE(coinbase::api::pve::get_batch_count(mem_t(garbage, 4), count), SUCCESS);
}

TEST(ApiPveBatchNeg, GetPublicKeysCompressedBatchEmptyCiphertext) {
  std::vector<buf_t> Qs;
  dylog_disable_scope_t no_log_err;
  EXPECT_NE(coinbase::api::pve::get_public_keys_compressed_batch(mem_t(), Qs), SUCCESS);
}

TEST(ApiPveBatchNeg, GetPublicKeysCompressedBatchGarbageCiphertext) {
  const uint8_t garbage[] = {0xDE, 0xAD, 0xBE, 0xEF};
  std::vector<buf_t> Qs;
  dylog_disable_scope_t no_log_err;
  EXPECT_NE(coinbase::api::pve::get_public_keys_compressed_batch(mem_t(garbage, 4), Qs), SUCCESS);
}

TEST(ApiPveBatchNeg, GetLabelBatchEmptyCiphertext) {
  buf_t label;
  dylog_disable_scope_t no_log_err;
  EXPECT_NE(coinbase::api::pve::get_Label_batch(mem_t(), label), SUCCESS);
}

TEST(ApiPveBatchNeg, GetLabelBatchGarbageCiphertext) {
  const uint8_t garbage[] = {0xDE, 0xAD, 0xBE, 0xEF};
  buf_t label;
  dylog_disable_scope_t no_log_err;
  EXPECT_NE(coinbase::api::pve::get_Label_batch(mem_t(garbage, 4), label), SUCCESS);
}
