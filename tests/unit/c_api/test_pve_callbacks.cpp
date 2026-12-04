// Contracts for caller-supplied PVE callbacks (HSM decapsulation / ECDH and custom KEMs).
//
// The callbacks are implemented by integrators (often in another language), so the library must reject
// failing or malformed callback results, free anything the callback allocated, and never return partial
// output. Encryption propagates the callback's error. Decryption tries every PVE row and reports a uniform
// E_CRYPTO when none decrypts, however the callback failed. The sanitizer CI job turns any leak on these
// paths into a failure.

#include <array>
#include <cstring>
#include <gtest/gtest.h>

#include <cbmpc/c_api/pve_base_pke.h>
#include <cbmpc/c_api/pve_batch_single_recipient.h>
#include <cbmpc/core/error.h>
#include <cbmpc/internal/core/log.h>
#include <cbmpc/internal/crypto/base.h>
#include <cbmpc/internal/crypto/base_ecc.h>
#include <cbmpc/internal/crypto/base_rsa.h>

#include "pve_test_keys.h"

namespace {

using coinbase::buf_t;
using coinbase::mem_t;
using coinbase::testutils::pve::parse_ecies_prv_from_dk_blob;
using coinbase::testutils::pve::parse_rsa_prv_from_dk_blob;

constexpr cbmpc_curve_id_t curve = CBMPC_CURVE_SECP256K1;
const cmem_t label = {reinterpret_cast<uint8_t*>(const_cast<char*>("label")), 5};
const cmem_t dk_handle = {reinterpret_cast<uint8_t*>(const_cast<char*>("hsm-key-7")), 9};

// How a stub callback misbehaves.
enum class fault_e {
  none,
  error_after_alloc,    // allocates an output, then reports an error
  null_data_with_size,  // reports success with size > 0 but no buffer
  negative_size,        // reports success with an allocated buffer and a negative size
  wrong_secret,         // reports success with a well-formed but incorrect secret
  short_secret,         // reports success with a secret one byte too short
};

cmem_t malloc_copy(mem_t src) {
  cmem_t out{static_cast<uint8_t*>(cbmpc_malloc(static_cast<size_t>(src.size))), src.size};
  if (out.data) std::memmove(out.data, src.data, static_cast<size_t>(src.size));
  return out;
}

// Applies `fault` to a correct callback output.
cbmpc_error_t emit(fault_e fault, mem_t correct, cmem_t* out) {
  switch (fault) {
    case fault_e::none:
      *out = malloc_copy(correct);
      return CBMPC_SUCCESS;
    case fault_e::error_after_alloc:
      *out = malloc_copy(correct);
      return E_NOT_FOUND;
    case fault_e::null_data_with_size:
      *out = cmem_t{nullptr, correct.size};
      return CBMPC_SUCCESS;
    case fault_e::negative_size:
      *out = malloc_copy(correct);
      out->size = -1;
      return CBMPC_SUCCESS;
    case fault_e::wrong_secret: {
      *out = malloc_copy(correct);
      out->data[0] ^= 0x01;
      return CBMPC_SUCCESS;
    }
    case fault_e::short_secret:
      *out = malloc_copy(mem_t(correct.data, correct.size - 1));
      return CBMPC_SUCCESS;
  }
  return E_GENERAL;
}

struct rsa_hsm_t {
  coinbase::crypto::rsa_prv_key_t sk;
  fault_e fault = fault_e::none;
  int calls = 0;
  buf_t last_handle;
};

cbmpc_error_t rsa_hsm_decap(void* ctx, cmem_t handle, cmem_t kem_ct, cmem_t* out_kem_ss) {
  auto* hsm = static_cast<rsa_hsm_t*>(ctx);
  *out_kem_ss = cmem_t{nullptr, 0};
  hsm->calls++;
  hsm->last_handle = buf_t(handle.data, handle.size);
  buf_t kem_ss;
  const coinbase::error_t rv = hsm->sk.decrypt_oaep(mem_t(kem_ct.data, kem_ct.size), coinbase::crypto::hash_e::sha256,
                                                    coinbase::crypto::hash_e::sha256, mem_t(), kem_ss);
  if (rv) return rv;
  return emit(hsm->fault, kem_ss, out_kem_ss);
}

struct ecies_hsm_t {
  coinbase::crypto::ecc_prv_key_t sk;
  fault_e fault = fault_e::none;
  int calls = 0;
};

cbmpc_error_t ecies_hsm_ecdh(void* ctx, cmem_t /*handle*/, cmem_t kem_ct, cmem_t* out_dh_x32) {
  auto* hsm = static_cast<ecies_hsm_t*>(ctx);
  *out_dh_x32 = cmem_t{nullptr, 0};
  hsm->calls++;
  coinbase::crypto::ecc_point_t E;
  coinbase::error_t rv = E.from_oct(coinbase::crypto::curve_p256, mem_t(kem_ct.data, kem_ct.size));
  if (rv) return rv;
  if (rv = coinbase::crypto::curve_p256.check(E)) return rv;
  const buf_t dh = hsm->sk.ecdh(E);
  return emit(hsm->fault, dh, out_dh_x32);
}

// A batch of distinct 32-byte scalars.
struct batch_t {
  static constexpr int n = 3;
  std::array<uint8_t, n * 32> flat{};
  std::array<int, n> sizes{};
  batch_t() {
    for (int i = 0; i < n; i++) {
      sizes[static_cast<size_t>(i)] = 32;
      for (int j = 0; j < 32; j++) flat[static_cast<size_t>(i * 32 + j)] = static_cast<uint8_t>(0x30 + 7 * i + j);
    }
  }
  cmems_t view() { return cmems_t{n, flat.data(), sizes.data()}; }
};

void expect_batch_equals(cmems_t out, const batch_t& expected) {
  ASSERT_EQ(out.count, batch_t::n);
  int off = 0;
  for (int i = 0; i < batch_t::n; i++) {
    ASSERT_EQ(out.sizes[i], 32);
    EXPECT_EQ(std::memcmp(out.data + off, expected.flat.data() + i * 32, 32), 0) << "entry " << i;
    off += out.sizes[i];
  }
}

void expect_cleared(cmems_t out) {
  EXPECT_EQ(out.count, 0);
  EXPECT_EQ(out.data, nullptr);
  EXPECT_EQ(out.sizes, nullptr);
}

// A key pair and a batch ciphertext under the library's default base PKE.
struct batch_fixture_t {
  cmem_t ek{nullptr, 0};
  cmem_t dk{nullptr, 0};
  cmem_t ct{nullptr, 0};
  batch_t xs;
  ~batch_fixture_t() {
    cbmpc_cmem_free(ct);
    cbmpc_cmem_free(dk);
    cbmpc_cmem_free(ek);
  }
};

void make_rsa_batch(batch_fixture_t& f, rsa_hsm_t& hsm) {
  ASSERT_EQ(cbmpc_pve_generate_base_pke_rsa_keypair(&f.ek, &f.dk), CBMPC_SUCCESS);
  ASSERT_EQ(parse_rsa_prv_from_dk_blob(f.dk, hsm.sk), CBMPC_SUCCESS);
  ASSERT_EQ(cbmpc_pve_batch_encrypt(/*base_pke=*/nullptr, curve, f.ek, label, f.xs.view(), &f.ct), CBMPC_SUCCESS);
}

void make_ecies_batch(batch_fixture_t& f, ecies_hsm_t& hsm) {
  ASSERT_EQ(cbmpc_pve_generate_base_pke_ecies_p256_keypair(&f.ek, &f.dk), CBMPC_SUCCESS);
  ASSERT_EQ(parse_ecies_prv_from_dk_blob(f.dk, hsm.sk), CBMPC_SUCCESS);
  ASSERT_EQ(cbmpc_pve_batch_encrypt(/*base_pke=*/nullptr, curve, f.ek, label, f.xs.view(), &f.ct), CBMPC_SUCCESS);
}

// ---------------------------------------------------------------------------------------------------
// Batch decryption through HSM callbacks
// ---------------------------------------------------------------------------------------------------

TEST(CApiPveBatchHsm, RsaOaepHsmDecryptsBatchAndPassesHandle) {
  rsa_hsm_t hsm;
  batch_fixture_t f;
  ASSERT_NO_FATAL_FAILURE(make_rsa_batch(f, hsm));
  const cbmpc_pve_rsa_oaep_hsm_decap_t cb = {&hsm, rsa_hsm_decap};

  cmems_t xs{0, nullptr, nullptr};
  ASSERT_EQ(cbmpc_pve_batch_decrypt_rsa_oaep_hsm(curve, dk_handle, f.ek, f.ct, label, &cb, &xs), CBMPC_SUCCESS);
  expect_batch_equals(xs, f.xs);
  cbmpc_cmems_free(xs);

  EXPECT_GT(hsm.calls, 0);
  EXPECT_EQ(hsm.last_handle, buf_t(dk_handle.data, dk_handle.size));

  // The HSM path and the software path agree.
  cmems_t xs_sw{0, nullptr, nullptr};
  ASSERT_EQ(cbmpc_pve_batch_decrypt(/*base_pke=*/nullptr, curve, f.dk, f.ek, f.ct, label, &xs_sw), CBMPC_SUCCESS);
  expect_batch_equals(xs_sw, f.xs);
  cbmpc_cmems_free(xs_sw);
}

TEST(CApiPveBatchHsm, EciesP256HsmDecryptsBatch) {
  ecies_hsm_t hsm;
  batch_fixture_t f;
  ASSERT_NO_FATAL_FAILURE(make_ecies_batch(f, hsm));
  const cbmpc_pve_ecies_p256_hsm_ecdh_t cb = {&hsm, ecies_hsm_ecdh};

  cmems_t xs{0, nullptr, nullptr};
  ASSERT_EQ(cbmpc_pve_batch_decrypt_ecies_p256_hsm(curve, dk_handle, f.ek, f.ct, label, &cb, &xs), CBMPC_SUCCESS);
  expect_batch_equals(xs, f.xs);
  cbmpc_cmems_free(xs);
  EXPECT_GT(hsm.calls, 0);
}

TEST(CApiPveBatchHsm, RsaOaepHsmCallbackFaultsAreRejected) {
  rsa_hsm_t hsm;
  batch_fixture_t f;
  ASSERT_NO_FATAL_FAILURE(make_rsa_batch(f, hsm));
  const cbmpc_pve_rsa_oaep_hsm_decap_t cb = {&hsm, rsa_hsm_decap};
  dylog_disable_scope_t no_log;

  for (fault_e fault : {fault_e::error_after_alloc, fault_e::null_data_with_size, fault_e::negative_size,
                        fault_e::wrong_secret, fault_e::short_secret}) {
    SCOPED_TRACE(static_cast<int>(fault));
    hsm.fault = fault;
    cmems_t xs{3, reinterpret_cast<uint8_t*>(0x1), reinterpret_cast<int*>(0x1)};
    EXPECT_EQ(cbmpc_pve_batch_decrypt_rsa_oaep_hsm(curve, dk_handle, f.ek, f.ct, label, &cb, &xs),
              static_cast<cbmpc_error_t>(E_CRYPTO));
    expect_cleared(xs);
  }
}

TEST(CApiPveBatchHsm, EciesP256HsmCallbackFaultsAreRejected) {
  ecies_hsm_t hsm;
  batch_fixture_t f;
  ASSERT_NO_FATAL_FAILURE(make_ecies_batch(f, hsm));
  const cbmpc_pve_ecies_p256_hsm_ecdh_t cb = {&hsm, ecies_hsm_ecdh};
  dylog_disable_scope_t no_log;

  for (fault_e fault : {fault_e::error_after_alloc, fault_e::null_data_with_size, fault_e::negative_size,
                        fault_e::wrong_secret, fault_e::short_secret}) {
    SCOPED_TRACE(static_cast<int>(fault));
    hsm.fault = fault;
    cmems_t xs{3, reinterpret_cast<uint8_t*>(0x1), reinterpret_cast<int*>(0x1)};
    EXPECT_EQ(cbmpc_pve_batch_decrypt_ecies_p256_hsm(curve, dk_handle, f.ek, f.ct, label, &cb, &xs),
              static_cast<cbmpc_error_t>(E_CRYPTO));
    expect_cleared(xs);
  }
}

TEST(CApiPveBatchHsm, ValidatesArguments) {
  rsa_hsm_t rsa;
  ecies_hsm_t ecies;
  const cbmpc_pve_rsa_oaep_hsm_decap_t rsa_cb = {&rsa, rsa_hsm_decap};
  const cbmpc_pve_rsa_oaep_hsm_decap_t rsa_cb_null_fn = {&rsa, nullptr};
  const cbmpc_pve_ecies_p256_hsm_ecdh_t ecies_cb = {&ecies, ecies_hsm_ecdh};
  const cbmpc_pve_ecies_p256_hsm_ecdh_t ecies_cb_null_fn = {&ecies, nullptr};
  uint8_t bytes[4] = {1, 2, 3, 4};
  const cmem_t blob = {bytes, 4};
  const cmem_t negative = {bytes, -1};
  const cmem_t dangling = {nullptr, 4};
  dylog_disable_scope_t no_log;

  EXPECT_EQ(cbmpc_pve_batch_decrypt_rsa_oaep_hsm(curve, dk_handle, blob, blob, label, &rsa_cb, nullptr), E_BADARG);
  EXPECT_EQ(cbmpc_pve_batch_decrypt_ecies_p256_hsm(curve, dk_handle, blob, blob, label, &ecies_cb, nullptr), E_BADARG);

  const auto check_rsa = [&](cmem_t handle, cmem_t ek, cmem_t ct, cmem_t lbl, const cbmpc_pve_rsa_oaep_hsm_decap_t* cb,
                             cbmpc_curve_id_t c) {
    cmems_t xs{3, reinterpret_cast<uint8_t*>(0x1), reinterpret_cast<int*>(0x1)};
    EXPECT_NE(cbmpc_pve_batch_decrypt_rsa_oaep_hsm(c, handle, ek, ct, lbl, cb, &xs), CBMPC_SUCCESS);
    expect_cleared(xs);
    EXPECT_EQ(rsa.calls, 0) << "the callback must not run on invalid arguments";
  };
  const auto check_ecies = [&](cmem_t handle, cmem_t ek, cmem_t ct, cmem_t lbl,
                               const cbmpc_pve_ecies_p256_hsm_ecdh_t* cb, cbmpc_curve_id_t c) {
    cmems_t xs{3, reinterpret_cast<uint8_t*>(0x1), reinterpret_cast<int*>(0x1)};
    EXPECT_NE(cbmpc_pve_batch_decrypt_ecies_p256_hsm(c, handle, ek, ct, lbl, cb, &xs), CBMPC_SUCCESS);
    expect_cleared(xs);
    EXPECT_EQ(ecies.calls, 0) << "the callback must not run on invalid arguments";
  };

  check_rsa(dk_handle, blob, blob, label, nullptr, curve);
  check_rsa(dk_handle, blob, blob, label, &rsa_cb_null_fn, curve);
  check_rsa(negative, blob, blob, label, &rsa_cb, curve);
  check_rsa(dk_handle, dangling, blob, label, &rsa_cb, curve);
  check_rsa(dk_handle, blob, negative, label, &rsa_cb, curve);
  check_rsa(dk_handle, blob, blob, dangling, &rsa_cb, curve);
  check_rsa(dk_handle, blob, blob, label, &rsa_cb, static_cast<cbmpc_curve_id_t>(0));
  check_rsa(dk_handle, blob, blob, label, &rsa_cb, curve);  // garbage ek / ciphertext

  check_ecies(dk_handle, blob, blob, label, nullptr, curve);
  check_ecies(dk_handle, blob, blob, label, &ecies_cb_null_fn, curve);
  check_ecies(negative, blob, blob, label, &ecies_cb, curve);
  check_ecies(dk_handle, negative, blob, label, &ecies_cb, curve);
  check_ecies(dk_handle, blob, dangling, label, &ecies_cb, curve);
  check_ecies(dk_handle, blob, blob, negative, &ecies_cb, curve);
  check_ecies(dk_handle, blob, blob, label, &ecies_cb, static_cast<cbmpc_curve_id_t>(255));
  check_ecies(dk_handle, blob, blob, label, &ecies_cb, curve);  // garbage ek / ciphertext
}

// ---------------------------------------------------------------------------------------------------
// Custom KEM callbacks
// ---------------------------------------------------------------------------------------------------

// A deterministic toy KEM: ct = ss = rho32 XOR tag. Faults are injected separately into encap and decap.
struct toy_kem_t {
  uint8_t tag = 0x3c;
  fault_e encap_ct_fault = fault_e::none;
  fault_e encap_ss_fault = fault_e::none;
  fault_e decap_fault = fault_e::none;
};

cbmpc_error_t toy_encap(void* ctx, cmem_t /*ek*/, cmem_t rho32, cmem_t* out_ct, cmem_t* out_ss) {
  const auto* kem = static_cast<const toy_kem_t*>(ctx);
  *out_ct = cmem_t{nullptr, 0};
  *out_ss = cmem_t{nullptr, 0};
  std::array<uint8_t, 32> v{};
  for (int i = 0; i < 32; i++) v[static_cast<size_t>(i)] = static_cast<uint8_t>(rho32.data[i] ^ kem->tag);
  const cbmpc_error_t rv_ct = emit(kem->encap_ct_fault, mem_t(v.data(), 32), out_ct);
  const cbmpc_error_t rv_ss = emit(kem->encap_ss_fault, mem_t(v.data(), 32), out_ss);
  return rv_ct ? rv_ct : rv_ss;
}

cbmpc_error_t toy_decap(void* ctx, cmem_t /*dk*/, cmem_t kem_ct, cmem_t* out_ss) {
  const auto* kem = static_cast<const toy_kem_t*>(ctx);
  *out_ss = cmem_t{nullptr, 0};
  if (kem_ct.size != 32) return E_FORMAT;
  return emit(kem->decap_fault, mem_t(kem_ct.data, 32), out_ss);
}

const cmem_t toy_ek = {reinterpret_cast<uint8_t*>(const_cast<char*>("ek")), 2};
const cmem_t toy_dk = {reinterpret_cast<uint8_t*>(const_cast<char*>("dk")), 2};

TEST(CApiPveKem, EncapFaultsAreRejected) {
  std::array<uint8_t, 32> x_bytes{};
  x_bytes[31] = 7;
  const cmem_t x = {x_bytes.data(), 32};
  dylog_disable_scope_t no_log;

  struct case_t {
    fault_e ct_fault;
    fault_e ss_fault;
    uint32_t expected;
  };
  for (const auto& c : {case_t{fault_e::error_after_alloc, fault_e::none, E_NOT_FOUND},
                        case_t{fault_e::none, fault_e::error_after_alloc, E_NOT_FOUND},
                        case_t{fault_e::null_data_with_size, fault_e::none, E_FORMAT},
                        case_t{fault_e::none, fault_e::null_data_with_size, E_FORMAT},
                        case_t{fault_e::negative_size, fault_e::none, E_FORMAT},
                        case_t{fault_e::none, fault_e::negative_size, E_FORMAT}}) {
    SCOPED_TRACE(static_cast<int>(c.ct_fault) * 10 + static_cast<int>(c.ss_fault));
    toy_kem_t state;
    state.encap_ct_fault = c.ct_fault;
    state.encap_ss_fault = c.ss_fault;
    const cbmpc_pve_base_kem_t kem = {&state, toy_encap, toy_decap};
    uint8_t sentinel = 0;
    cmem_t ct{&sentinel, 1};
    EXPECT_EQ(cbmpc_pve_encrypt_with_kem(&kem, curve, toy_ek, label, x, &ct), static_cast<cbmpc_error_t>(c.expected));
    EXPECT_EQ(ct.data, nullptr);
    EXPECT_EQ(ct.size, 0);
  }
}

TEST(CApiPveKem, DecapFaultsAreRejected) {
  std::array<uint8_t, 32> x_bytes{};
  for (int i = 0; i < 32; i++) x_bytes[static_cast<size_t>(i)] = static_cast<uint8_t>(0x80 + i);
  const cmem_t x = {x_bytes.data(), 32};

  toy_kem_t state;
  const cbmpc_pve_base_kem_t kem = {&state, toy_encap, toy_decap};
  cmem_t ct{nullptr, 0};
  ASSERT_EQ(cbmpc_pve_encrypt_with_kem(&kem, curve, toy_ek, label, x, &ct), CBMPC_SUCCESS);

  {
    cmem_t x_out{nullptr, 0};
    ASSERT_EQ(cbmpc_pve_decrypt_with_kem(&kem, curve, toy_dk, toy_ek, ct, label, &x_out), CBMPC_SUCCESS);
    ASSERT_EQ(x_out.size, 32);
    EXPECT_EQ(std::memcmp(x_out.data, x_bytes.data(), 32), 0);
    cbmpc_cmem_free(x_out);
  }

  dylog_disable_scope_t no_log;
  for (fault_e fault : {fault_e::error_after_alloc, fault_e::null_data_with_size, fault_e::negative_size,
                        fault_e::wrong_secret, fault_e::short_secret}) {
    SCOPED_TRACE(static_cast<int>(fault));
    state.decap_fault = fault;
    uint8_t sentinel = 0;
    cmem_t x_out{&sentinel, 1};
    EXPECT_EQ(cbmpc_pve_decrypt_with_kem(&kem, curve, toy_dk, toy_ek, ct, label, &x_out),
              static_cast<cbmpc_error_t>(E_CRYPTO));
    EXPECT_EQ(x_out.data, nullptr);
    EXPECT_EQ(x_out.size, 0);
  }
  cbmpc_cmem_free(ct);
}

}  // namespace
