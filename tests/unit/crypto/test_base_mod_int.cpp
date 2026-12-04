#include <gtest/gtest.h>
#include <limits>
#include <type_traits>
#include <utility>

#include <cbmpc/internal/core/log.h>
#include <cbmpc/internal/crypto/base.h>

#include "utils/test_macros.h"

using namespace coinbase;
using namespace coinbase::crypto;

namespace {

template <typename T, typename = void>
struct can_call_mod : std::false_type {};

template <typename T>
struct can_call_mod<T, std::void_t<decltype(std::declval<const mod_t&>().mod(std::declval<T>()))>> : std::true_type {};

// Retiring mod(int) must not silently select mod(bn_t), especially for negative inputs.
static_assert(!can_call_mod<int>::value);
static_assert(!can_call_mod<const int&>::value);
static_assert(can_call_mod<const bn_t&>::value);

bn_t openssl_int_residue(const mod_t& q, int value) {
  bn_t input(value);
  BIGNUM av = input, mv = q.value();
  scoped_ptr_t<BIGNUM> result = BN_new();
  cb_assert(result);
  cb_assert(BN_nnmod(result, &av, &mv, bn_t::thread_local_storage_bn_ctx()));
  return bn_t::make(result);
}

TEST(ModSmallInt, BoundedConversionMatchesOpenSSL) {
  const auto verify = [] {
    for (const ecurve_t& curve : {curve_p256, curve_p384, curve_p521, curve_secp256k1, curve_ed25519}) {
      SCOPED_TRACE(curve.get_name());
      const mod_t& q = curve.order();
      for (int value : {std::numeric_limits<int>::min(), -100, -2, -1, 0, 1, 2, 100, std::numeric_limits<int>::max()}) {
        SCOPED_TRACE(value);
        EXPECT_EQ(q.from_small_int(value), openssl_int_residue(q, value));
      }
    }
    for (int modulus : {7, 37, 100}) {
      SCOPED_TRACE(modulus);
      const mod_t q(modulus);
      for (int value = 1 - modulus; value < modulus; ++value) {
        SCOPED_TRACE(value);
        EXPECT_EQ(q.from_small_int(value), openssl_int_residue(q, value));
      }
    }
  };
  verify();
  vartime_scope_t vartime;
  verify();
}

void verify_integer_operators(const mod_t& q, int value) {
  SCOPED_TRACE(value);
  const bn_t a = 3;
  const bn_t scalar = openssl_int_residue(q, value);
  const bn_t expected_add = q.add(a, scalar);
  const bn_t expected_sub = q.sub(a, scalar);
  const bn_t expected_mul = q.mul(a, scalar);
  bn_t result;
  MODULO(q) { result = a + value; }
  EXPECT_EQ(result, expected_add);
  MODULO(q) { result = a - value; }
  EXPECT_EQ(result, expected_sub);
  MODULO(q) { result = a * value; }
  EXPECT_EQ(result, expected_mul);

  result = a;
  MODULO(q) { result += value; }
  EXPECT_EQ(result, expected_add);
  result = a;
  MODULO(q) { result -= value; }
  EXPECT_EQ(result, expected_sub);
  result = a;
  MODULO(q) { result *= value; }
  EXPECT_EQ(result, expected_mul);
  if (value != 0) {
    const bn_t expected_div = q.div(a, scalar);
    MODULO(q) { result = a / value; }
    EXPECT_EQ(result, expected_div);
    result = a;
    MODULO(q) { result /= value; }
    EXPECT_EQ(result, expected_div);
  }
}

TEST(ModSmallInt, IntegerOperatorsUseBoundedConversion) {
  const auto verify = [] {
    const mod_t small(7);
    for (int value = -6; value <= 6; ++value) verify_integer_operators(small, value);
    for (const ecurve_t& curve : {curve_secp256k1, curve_ed25519, curve_p521}) {
      SCOPED_TRACE(curve.get_name());
      for (int value : {std::numeric_limits<int>::min(), -1, 0, 1, std::numeric_limits<int>::max()}) {
        verify_integer_operators(curve.order(), value);
      }
    }
  };
  verify();
  vartime_scope_t vartime;
  verify();
}

TEST(ModSmallInt, ExplicitBigNumberReductionSupportsSmallModuli) {
  const auto verify = [] {
    for (int modulus : {7, 37, 100}) {
      const mod_t q(modulus);
      for (int value : {std::numeric_limits<int>::min(), -38, -37, -10, -7, -1, 0, 7, 10, 37, 38,
                        std::numeric_limits<int>::max()}) {
        SCOPED_TRACE(modulus);
        SCOPED_TRACE(value);
        bn_t magnitude;
        magnitude.set_int64(value < 0 ? -static_cast<int64_t>(value) : value);
        const bn_t reduced = q.mod(magnitude);
        // General signed normalization explicitly reduces the magnitude before field negation.
        const bn_t normalized = value < 0 ? q.neg(reduced) : reduced;
        EXPECT_EQ(normalized, openssl_int_residue(q, value));
      }
    }
    const mod_t q(7);
    EXPECT_EQ(q.mod(bn_t(10)), 3);
    EXPECT_EQ(q.neg(q.mod(bn_t(10))), 4);
    const bn_t reduced = q.mod(bn_t(10));
    bn_t result = 5;
    MODULO(q) { result += reduced; }
    EXPECT_EQ(result, 1);
  };
  verify();
  vartime_scope_t vartime;
  verify();
}

TEST(ModSmallInt, OrdinaryIntegerArithmeticIsUnchanged) {
  ASSERT_EQ(thread_local_storage_mod(), nullptr);
  const bn_t a = 10;
  EXPECT_EQ(a + -20, -10);
  EXPECT_EQ(a - 20, -10);
  EXPECT_EQ(a * -2, -20);
  vartime_scope_t vartime;
  EXPECT_EQ(a / -2, -5);
}

TEST(ModSmallInt, RejectsUnreducedMagnitudes) {
  dylog_disable_scope_t no_log;
  const auto verify = [] {
    for (int modulus : {7, 37, 100}) {
      const mod_t q(modulus);
      for (int value : {modulus, -modulus, modulus + 1, -modulus - 1, std::numeric_limits<int>::min(),
                        std::numeric_limits<int>::max()}) {
        SCOPED_TRACE(modulus);
        SCOPED_TRACE(value);
        bn_t result = 4;
        EXPECT_CB_ASSERT(result = q.from_small_int(value), "small integer magnitude must be less than modulus");
        EXPECT_EQ(result, 4);
      }
    }
  };
  verify();
  vartime_scope_t vartime;
  verify();
}

TEST(ModSmallInt, IntegerOperatorsRejectBeforeMutation) {
  dylog_disable_scope_t no_log;
  const auto verify = [] {
    const mod_t q(7);
    const bn_t a = 3;
    const char* message = "small integer magnitude must be less than modulus";
    for (int value : {7, -7, 10, -10, std::numeric_limits<int>::min(), std::numeric_limits<int>::max()}) {
      SCOPED_TRACE(value);
      bn_t result = a;
      MODULO(q) {
        EXPECT_CB_ASSERT(result = a + value, message);
        EXPECT_EQ(result, a);
        EXPECT_CB_ASSERT(result = a - value, message);
        EXPECT_EQ(result, a);
        EXPECT_CB_ASSERT(result = a * value, message);
        EXPECT_EQ(result, a);
        EXPECT_CB_ASSERT(result = a / value, message);
        EXPECT_EQ(result, a);
        EXPECT_CB_ASSERT(result += value, message);
        EXPECT_EQ(result, a);
        EXPECT_CB_ASSERT(result -= value, message);
        EXPECT_EQ(result, a);
        EXPECT_CB_ASSERT(result *= value, message);
        EXPECT_EQ(result, a);
        EXPECT_CB_ASSERT(result /= value, message);
        EXPECT_EQ(result, a);
      }
    }
  };
  verify();
  vartime_scope_t vartime;
  verify();
}

TEST(ModSmallInt, AcceptsAnyIntForWideModuli) {
  const mod_t& q = curve_secp256k1.order();
  for (int value : {std::numeric_limits<int>::min(), -1, 0, 1, std::numeric_limits<int>::max()}) {
    SCOPED_TRACE(value);
    bn_t expected;
    {
      vartime_scope_t vartime;
      expected = bn_t(value) % q.value();
      if (expected.sign() < 0) expected += q.value();
    }
    EXPECT_EQ(q.from_small_int(value), expected);
  }
}

}  // namespace
