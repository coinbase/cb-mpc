#include <algorithm>
#include <array>
#include <gtest/gtest.h>
#include <utility>

#include <cbmpc/internal/crypto/base.h>

using namespace coinbase;
using namespace coinbase::crypto;

namespace {

bn_t openssl_mod_sub(const bn_t& a, const bn_t& b, const bn_t& modulus) {
  // Unlike bn_t's static output views, this reference BIGNUM can grow as needed.
  scoped_ptr_t<BIGNUM> result = BN_new();
  cb_assert(result);
  BIGNUM av = a, bv = b, mv = modulus;
  cb_assert(BN_mod_sub(result, &av, &bv, &mv, bn_t::thread_local_storage_bn_ctx()));
  return bn_t::make(result);
}

std::array<mod_t, 4> vartime_moduli() {
  return {mod_t(37), curve_ed25519.order(), curve_secp256k1.order(), mod_t((bn_t(1) << 521) - 1)};
}

bn_t wide_operand(const mod_t& q) {
  // Force the long path even for small moduli, and fill the top limb for carry cases.
  int bits = std::max(320, ((q.get_bits_count() + 63) / 64 + 1) * 64);
  return (bn_t(1) << bits) - 1;
}

TEST(ModVartime, WideSubtractionMatchesOpenSSLAndSupportsAliasing) {
  vartime_scope_t vartime;
  for (const mod_t& q : vartime_moduli()) {
    SCOPED_TRACE(q.get_bits_count());
    const bn_t wide = wide_operand(q);
    const std::pair<bn_t, bn_t> cases[] = {{wide, 1},  {1, wide},     {wide, -1},    {-1, wide},   {-wide, 1},
                                           {1, -wide}, {wide, -wide}, {-wide, wide}, {wide, wide}, {-wide, -wide}};
    for (const auto& [a, b] : cases) {
      SCOPED_TRACE(a.to_hex() + " - " + b.to_hex());
      const bn_t expected = openssl_mod_sub(a, b, q.value());
      EXPECT_EQ(q.sub(a, b), expected);

      bn_t output;
      q.sub(output, a, b);
      EXPECT_EQ(output, expected);
      bn_t left = a;
      q.sub(left, left, b);
      EXPECT_EQ(left, expected);
      bn_t right = b;
      q.sub(right, a, right);
      EXPECT_EQ(right, expected);
      bn_t in_place = a;
      q.sub_in_place(in_place, b);
      EXPECT_EQ(in_place, expected);

      MODULO(q) { output = a - b; }
      EXPECT_EQ(output, expected);
      in_place = a;
      MODULO(q) { in_place -= b; }
      EXPECT_EQ(in_place, expected);
    }
    bn_t self = wide;
    q.sub(self, self, self);
    EXPECT_EQ(self, 0);
  }
}

TEST(ModVartime, WideNegationMatchesOpenSSL) {
  vartime_scope_t vartime;
  for (const mod_t& q : vartime_moduli()) {
    SCOPED_TRACE(q.get_bits_count());
    const bn_t wide = wide_operand(q);
    for (const bn_t& value : {wide, -wide, wide + 1, -(wide + 1)}) {
      SCOPED_TRACE(value.to_hex());
      const bn_t expected = openssl_mod_sub(0, value, q.value());
      EXPECT_EQ(q.neg(value), expected);
      bn_t output;
      MODULO(q) { output = -value; }
      EXPECT_EQ(output, expected);
      bn_t in_place = value;
      MODULO(q) { in_place = -in_place; }
      EXPECT_EQ(in_place, expected);
    }
  }
}

TEST(ModVartime, OppositeSignsReserveACarryLimb) {
  vartime_scope_t vartime;
  const mod_t q((bn_t(1) << 512) - 17);
  const bn_t a = q.value() - 1;
  // BN_uadd reserves a carry limb even when the final sum does not overflow.
  for (int magnitude : {5, 32}) {
    const bn_t b = -magnitude;
    EXPECT_EQ(q.sub(a, b), magnitude - 1);
    EXPECT_EQ(q.neg(b), magnitude);
    bn_t left = a;
    q.sub_in_place(left, b);
    EXPECT_EQ(left, magnitude - 1);
    bn_t right = b;
    q.sub(right, a, right);
    EXPECT_EQ(right, magnitude - 1);
  }
}

TEST(ModVartime, WideModuloExpressions) {
  vartime_scope_t vartime;
  for (const mod_t& q : {curve_ed25519.order(), curve_secp256k1.order()}) {
    const bn_t wide = bn_t(1) << 300;
    const bn_t expected_sub = openssl_mod_sub(wide, 1, q.value());
    const bn_t expected_neg = openssl_mod_sub(0, wide, q.value());
    bn_t result;
    MODULO(q) { result = (bn_t(1) << 300) - 1; }
    EXPECT_EQ(result, expected_sub);
    MODULO(q) { result = -(bn_t(1) << 300); }
    EXPECT_EQ(result, expected_neg);
  }
}

}  // namespace
