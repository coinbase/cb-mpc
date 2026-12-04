#include <array>
#include <gtest/gtest.h>

#include <cbmpc/internal/core/log.h>
#include <cbmpc/internal/crypto/base.h>

#include "utils/test_macros.h"

using namespace coinbase;
using namespace coinbase::crypto;

namespace {

std::array<mod_t, 4> reduction_moduli() {
  return {mod_t(37), curve_ed25519.order(), curve_secp256k1.order(), mod_t((bn_t(1) << 521) - 1)};
}

TEST(ModPreconditions, ValidRaw256ArithmeticMatchesOpenSSL) {
  for (const mod_t& q : {curve_ed25519.order(), curve_secp256k1.order()}) {
    const bn_t values[] = {0, 1, q.value() - 1};
    for (const bn_t& a : values) {
      bn_t expected_neg;
      {
        vartime_scope_t vartime;
        expected_neg = (-a) % q.value();
        // BN_div preserves the sign of the remainder; normalize the reference into the field.
        if (expected_neg.sign() < 0) expected_neg += q.value();
      }
      EXPECT_EQ(q.neg(a), expected_neg);
      for (const bn_t& b : values) {
        bn_t expected_add, expected_sub, expected_mul;
        {
          vartime_scope_t vartime;
          expected_add = (a + b) % q.value();
          expected_sub = (a - b) % q.value();
          if (expected_sub.sign() < 0) expected_sub += q.value();
          expected_mul = (a * b) % q.value();
        }
        EXPECT_EQ(q.add(a, b), expected_add);
        EXPECT_EQ(q.sub(a, b), expected_sub);
        EXPECT_EQ(q.mul(a, b), expected_mul);

        bn_t output;
        q.add(output, a, b);
        EXPECT_EQ(output, expected_add);
        q.sub(output, a, b);
        EXPECT_EQ(output, expected_sub);
        q.mul(output, a, b);
        EXPECT_EQ(output, expected_mul);

        output = a;
        q.add_in_place(output, b);
        EXPECT_EQ(output, expected_add);
        output = a;
        q.sub_in_place(output, b);
        EXPECT_EQ(output, expected_sub);
        output = a;
        q.mul_in_place(output, b);
        EXPECT_EQ(output, expected_mul);
      }
    }
    // Keep the complete expression in the field instead of reducing a signed difference.
    EXPECT_EQ(q.sub(5, q.mul(3, 4)), q.value() - 7);
  }
}

TEST(ModPreconditions, VartimeModuloUsesCanonicalFieldOperands) {
  for (const mod_t& q : {curve_ed25519.order(), curve_secp256k1.order()}) {
    vartime_scope_t vartime;
    bn_t sum, product, difference, negated;
    MODULO(q) {
      // Field negation produces a canonical residue; constructing bn_t(-5) does not.
      sum = -bn_t(5) + 10;
      product = -bn_t(2) * 3;
      difference = bn_t(3) - 5;
      negated = -bn_t(5);
    }
    EXPECT_EQ(sum, 5);
    EXPECT_EQ(product, q.value() - 6);
    EXPECT_EQ(difference, q.value() - 2);
    EXPECT_EQ(negated, q.value() - 5);
  }
}

TEST(ModPreconditions, ReductionAcceptsNonnegativeUnreducedInputs) {
  for (const mod_t& q : reduction_moduli()) {
    const bn_t m = q.value();
    const bn_t inputs[] = {0, m - 1, m, m + 1, m * m + 5, (bn_t(1) << 1200) + 17};
    for (const bn_t& input : inputs) {
      bn_t expected;
      {
        vartime_scope_t vartime;
        expected = input % m;
      }
      EXPECT_EQ(q.mod(input), expected);
      EXPECT_EQ(input % q, expected);
      EXPECT_EQ(input % m, expected);
      bn_t in_place = input;
      in_place %= q;
      EXPECT_EQ(in_place, expected);
    }
  }
}

TEST(ModPreconditions, VartimeReductionPreservesSignedRemainders) {
  for (const mod_t& q : reduction_moduli()) {
    vartime_scope_t vartime;
    EXPECT_EQ(q.mod(bn_t(-5)), -5);
    EXPECT_EQ(q.mod(-(q.value() + 5)), -5);
    EXPECT_EQ(bn_t(-5) % q, -5);
    bn_t in_place = -5;
    in_place %= q;
    EXPECT_EQ(in_place, -5);
  }
}

#ifdef _DEBUG
TEST(ModPreconditions, Raw256ArithmeticRejectsNonCanonicalOperandsInDebug) {
  dylog_disable_scope_t no_log;
  const mod_t& q = curve_ed25519.order();
  const bn_t invalid[] = {-5, q.value(), q.value() + 1};
  const auto verify = [&] {
    for (const bn_t& bad : invalid) {
      EXPECT_CB_ASSERT(q.add(bad, 1), "out of range for constant-time operations");
      EXPECT_CB_ASSERT(q.add(1, bad), "out of range for constant-time operations");
      EXPECT_CB_ASSERT(q.sub(bad, 1), "out of range for constant-time operations");
      EXPECT_CB_ASSERT(q.sub(1, bad), "out of range for constant-time operations");
      EXPECT_CB_ASSERT(q.mul(bad, 1), "out of range for constant-time operations");
      EXPECT_CB_ASSERT(q.mul(1, bad), "out of range for constant-time operations");
      EXPECT_CB_ASSERT(q.neg(bad), "out of range for constant-time operations");
    }
  };
  verify();
  // A vartime scope does not relax raw256 arithmetic preconditions.
  vartime_scope_t vartime;
  verify();
}

TEST(ModPreconditions, VartimeModuloRejectsNonCanonicalOperandsInDebug) {
  dylog_disable_scope_t no_log;
  const char* message = "out of range for constant-time operations";
  for (const mod_t& q : {curve_ed25519.order(), curve_secp256k1.order()}) {
    vartime_scope_t vartime;
    // Construct invalid values before entering MODULO, so they are not field expressions.
    const bn_t invalid[] = {-5, q.value(), q.value() + 1};
    bn_t result = 7;
    MODULO(q) {
      EXPECT_CB_ASSERT(result = bn_t(-5) + 10, message);
      EXPECT_EQ(result, 7);
      EXPECT_CB_ASSERT(result = bn_t(-2) * 3, message);
      EXPECT_EQ(result, 7);
      for (const bn_t& bad : invalid) {
        EXPECT_CB_ASSERT(result = bad + 1, message);
        EXPECT_CB_ASSERT(result = bn_t(1) + bad, message);
        EXPECT_CB_ASSERT(result = bad - 1, message);
        EXPECT_CB_ASSERT(result = bn_t(1) - bad, message);
        EXPECT_CB_ASSERT(result = bad * 1, message);
        EXPECT_CB_ASSERT(result = bn_t(1) * bad, message);
        EXPECT_CB_ASSERT(result = -bad, message);
        EXPECT_EQ(result, 7);
        EXPECT_CB_ASSERT(result += bad, message);
        EXPECT_CB_ASSERT(result -= bad, message);
        EXPECT_CB_ASSERT(result *= bad, message);
        EXPECT_EQ(result, 7);
      }
    }
  }
}

TEST(ModPreconditions, AliasedArithmeticRejectsBeforeMutationInDebug) {
  dylog_disable_scope_t no_log;
  const mod_t& q = curve_ed25519.order();
  const bn_t invalid[] = {-5, q.value(), q.value() + 1};
  using operation_t = void (mod_t::*)(bn_t&, const bn_t&, const bn_t&) const;
  const operation_t operations[] = {static_cast<operation_t>(&mod_t::add), static_cast<operation_t>(&mod_t::sub),
                                    static_cast<operation_t>(&mod_t::mul)};
  for (const bn_t& bad : invalid) {
    for (operation_t operation : operations) {
      bn_t a = bad, b = 1;
      EXPECT_CB_ASSERT((q.*operation)(a, a, b), "out of range for constant-time operations");
      EXPECT_EQ(a, bad);
      EXPECT_EQ(b, 1);
      a = 1;
      b = bad;
      EXPECT_CB_ASSERT((q.*operation)(b, a, b), "out of range for constant-time operations");
      EXPECT_EQ(a, 1);
      EXPECT_EQ(b, bad);
    }
  }
}

#endif

TEST(ModPreconditions, ReductionRejectsNegativeInputs) {
  dylog_disable_scope_t no_log;
  const char* message = "nonnegative input required for constant-time modular reduction";
  const bn_t invalid[] = {-5, -(bn_t(1) << 300), -((bn_t(1) << 600) + 3)};
  for (const mod_t& q : reduction_moduli()) {
    for (const bn_t& bad : invalid) {
      EXPECT_CB_ASSERT(q.mod(bad), message);
      EXPECT_CB_ASSERT(bad % q, message);
      EXPECT_CB_ASSERT(bad % q.value(), message);
      bn_t in_place = bad;
      EXPECT_CB_ASSERT(in_place %= q, message);
      EXPECT_EQ(in_place, bad);
    }
  }
}

TEST(ModPreconditions, SignedExpressionOutsideModuloIsRejected) {
  dylog_disable_scope_t no_log;
  const mod_t& q = curve_ed25519.order();
  const bn_t r = 5, e = 3, w = 4;
  EXPECT_CB_ASSERT((r - e * w) % q, "nonnegative input required for constant-time modular reduction");
}

TEST(ModPreconditions, IsInRangeOf) {
  for (const mod_t& q : reduction_moduli()) {
    const bn_t m = q.value();
    EXPECT_TRUE(bn_t(0).is_in_range_of(q));
    EXPECT_TRUE((m - 1).is_in_range_of(q));
    EXPECT_FALSE(m.is_in_range_of(q));
    EXPECT_FALSE((m + 1).is_in_range_of(q));
    EXPECT_FALSE(bn_t(-1).is_in_range_of(q));
  }
}

}  // namespace
