#include <gtest/gtest.h>

#include <cbmpc/internal/crypto/base.h>
#include <cbmpc/internal/crypto/base_bn256.h>
#include <cbmpc/internal/crypto/base_mod.h>
#include <cbmpc/internal/crypto/ro.h>

#include "utils/test_macros.h"

using namespace coinbase;
using namespace coinbase::crypto;

namespace {

bn_t limbs_to_bn(const uint64_t limbs[8]) {
  buf_t bin(64);
  for (int i = 0; i < 8; ++i) coinbase::be_set_8(bin.data() + 8 * (7 - i), limbs[i]);
  return bn_t::from_bin(bin);
}

TEST(BigNumber256, LimbAddAndSubUseFullWidth) {
  uint64_t carry = 1;
  EXPECT_EQ(addx(0x12345678ffffffffULL, 0, carry), 0x1234567900000000ULL);
  EXPECT_EQ(carry, 0);

  carry = 0;
  EXPECT_EQ(addx(0xffffffffffffffffULL, 1, carry), 0);
  EXPECT_EQ(carry, 1);

  uint64_t borrow = 1;
  EXPECT_EQ(subx(0x1234567800000000ULL, 0, borrow), 0x12345677ffffffffULL);
  EXPECT_EQ(borrow, 0);

  borrow = 0;
  EXPECT_EQ(subx(0, 1, borrow), 0xffffffffffffffffULL);
  EXPECT_EQ(borrow, 1);
}

TEST(BigNumber256, UInt256StringHelpersAndLittleEndianRoundTrip) {
  const uint256_t from_hex = uint256_t::from_hex("010203");
  const uint256_t from_dec = uint256_t::from_str("66051");
  EXPECT_TRUE(from_hex == from_dec);
  EXPECT_FALSE(from_hex.is_zero());
  EXPECT_TRUE(from_hex.is_odd());

  const buf_t little_endian = from_hex.to_bin_le();
  ASSERT_EQ(little_endian.size(), 32);
  const uint256_t roundtrip = uint256_t::from_bin_le(little_endian);
  EXPECT_TRUE(roundtrip == from_hex);
}

TEST(BigNumber256, UInt256ReferenceOperations) {
  const uint256_t a = uint256_t::from_hex("1234567890abcdeffedcba0987654321112233445566778899aabbccddeeff01");
  const uint256_t b = uint256_t::from_hex("0fedcba98765432100112233445566778899aabbccddeeff1020304050607080");
  EXPECT_EQ(a.to_bn(), bn_t::from_hex("1234567890abcdeffedcba0987654321112233445566778899aabbccddeeff01"));
  EXPECT_TRUE(a != b);

  uint256_t acc = uint256_t::make(5);
  const uint64_t carry = acc.mul_add_regular(a, 7);
  EXPECT_EQ(acc.to_bn() + (bn_t(int(carry)) << 256), bn_t(5) + a.to_bn() * 7);

  uint64_t mul_regular[8] = {0};
  uint256_t::mul(mul_regular, a, b);
  EXPECT_EQ(limbs_to_bn(mul_regular), a.to_bn() * b.to_bn());

  uint64_t sqr_noasm[8] = {0};
  uint64_t sqr_regular[8] = {0};
  uint256_t::sqr_noasm(sqr_noasm, a);
  uint256_t::sqr(sqr_regular, a);
  EXPECT_EQ(limbs_to_bn(sqr_noasm), a.to_bn() * a.to_bn());
  EXPECT_EQ(limbs_to_bn(sqr_regular), a.to_bn() * a.to_bn());
}

// ------------------------------------------------------------------------------------------------
// raw256 modular arithmetic (the fast path of mod_t for moduli with exactly four 64-bit limbs).
//
// Each check compares the dispatched implementation (AArch64 assembly, x86-64 BMI2/ADX assembly, or the
// portable fallback, depending on the CPU) against an OpenSSL reference, so a carry bug in whichever path
// the platform runs is caught.
// ------------------------------------------------------------------------------------------------

void bn_to_limbs(const bn_t& v, uint64_t* out, int count) {
  const buf_t bin = v.to_bin(8 * count);
  for (int i = 0; i < count; ++i) out[i] = coinbase::be_get_8(bin.data() + 8 * (count - 1 - i));
}

bn_t limbs4_to_bn(const uint64_t limbs[4]) {
  buf_t bin(32);
  for (int i = 0; i < 4; ++i) coinbase::be_set_8(bin.data() + 8 * (3 - i), limbs[i]);
  return bn_t::from_bin(bin);
}

bn_t reference_mod(const bn_t& x, const bn_t& m) {
  vartime_scope_t vartime;
  return x % m;
}

struct raw256_modulus_t {
  bn_t m;
  uint64_t m_limbs[4];
  uint64_t mu_limbs[5];
};

raw256_modulus_t make_raw256_modulus(const bn_t& m) {
  raw256_modulus_t r;
  r.m = m;
  const mod_t mod(m);
  EXPECT_GT(m.get_bits_count(), 192);
  EXPECT_LE(m.get_bits_count(), 256);
  EXPECT_LE(mod.get_barrett_mu().get_bits_count(), 320);
  bn_to_limbs(m, r.m_limbs, 4);
  bn_to_limbs(mod.get_barrett_mu(), r.mu_limbs, 5);
  return r;
}

// Odd moduli with exactly four significant limbs: curve fields and orders, both ends of the
// four-limb range (where the Barrett quotient estimate is least tight), and random sizes in between.
std::vector<bn_t> raw256_moduli() {
  std::vector<bn_t> moduli = {
      bn_t::from_hex("FFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFEFFFFFC2F"),  // secp256k1 p
      bn_t::from_hex("FFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFEBAAEDCE6AF48A03BBFD25E8CD0364141"),  // secp256k1 n
      bn_t::from_hex("FFFFFFFF00000001000000000000000000000000FFFFFFFFFFFFFFFFFFFFFFFF"),  // P-256 p
      bn_t::from_hex("FFFFFFFF00000000FFFFFFFFFFFFFFFFBCE6FAADA7179E84F3B9CAC2FC632551"),  // P-256 n
      bn_t::from_hex("7FFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFED"),  // ed25519 p
      bn_t::from_hex("1000000000000000000000000000000014DEF9DEA2F79CD65812631A5CF5D3ED"),  // ed25519 l
      bn_t::from_hex("FFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFF"),  // 2^256 - 1
      bn_t::from_hex("1000000000000000000000000000000000000000000000001"),                 // 2^192 + 1
      bn_t::from_hex("1FFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFF"),                 // 2^193 - 1
  };
  for (int bits : {193, 200, 224, 255, 256}) {
    for (int i = 0; i < 4; i++) {
      bn_t m = bn_t::rand_bitlen(bits, /*top_bit_set=*/true);
      if (!m.is_odd()) m += 1;
      moduli.push_back(m);
    }
  }
  return moduli;
}

void expect_reduce_matches_reference(const raw256_modulus_t& mod, const bn_t& x) {
  ASSERT_LE(x.get_bits_count(), 512);
  uint64_t x_limbs[8];
  bn_to_limbs(x, x_limbs, 8);
  const bn_t expected = reference_mod(x, mod.m);

  // The reduction may use `x` as scratch space.
  uint64_t r[4];
  barrett_reduce_raw256(r, x_limbs, mod.m_limbs, mod.mu_limbs);
  EXPECT_EQ(limbs4_to_bn(r), expected) << "m=" << mod.m.to_hex() << " x=" << x.to_hex();
}

TEST(BigNumber256, BarrettReduceRaw256MatchesReference) {
  const bn_t two_512 = bn_t(1) << 512;
  for (const bn_t& m : raw256_moduli()) {
    SCOPED_TRACE(m.to_hex());
    const raw256_modulus_t mod = make_raw256_modulus(m);
    const bn_t m_minus_1 = m - 1;

    // Edge inputs: zero, values around multiples of m, the largest square of a reduced value, and the
    // largest 512-bit input (well above m^2 for the smaller moduli).
    for (const bn_t& x : {bn_t(0), bn_t(1), m_minus_1, m, m + 1, m * 2 - 1, m * m_minus_1, m_minus_1 * m_minus_1,
                          m * m - 1, (bn_t(1) << 256) - 1, two_512 - 1, two_512 - m}) {
      expect_reduce_matches_reference(mod, x);
    }
    for (int i = 0; i < 200; i++) {
      expect_reduce_matches_reference(mod, bn_t::rand_bitlen(512));
      expect_reduce_matches_reference(mod, bn_t::rand(m) * bn_t::rand(m));
    }
  }
}

TEST(BigNumber256, MulModRaw256MatchesReference) {
  for (const bn_t& m : raw256_moduli()) {
    SCOPED_TRACE(m.to_hex());
    const raw256_modulus_t mod = make_raw256_modulus(m);

    std::vector<std::pair<bn_t, bn_t>> operands = {
        {bn_t(0), m - 1}, {bn_t(1), m - 1}, {m - 1, m - 1}, {m - 2, m - 1}, {(m - 1) >> 1, bn_t(2)}};
    for (int i = 0; i < 200; i++) operands.emplace_back(bn_t::rand(m), bn_t::rand(m));

    for (const auto& [a, b] : operands) {
      uint64_t a_limbs[4], b_limbs[4];
      bn_to_limbs(a, a_limbs, 4);
      bn_to_limbs(b, b_limbs, 4);

      const bn_t expected = reference_mod(a * b, m);
      uint64_t r[4];
      mul_mod_raw256(r, a_limbs, b_limbs, mod.m_limbs, mod.mu_limbs);
      EXPECT_EQ(limbs4_to_bn(r), expected) << "a=" << a.to_hex() << " b=" << b.to_hex();
    }
  }
}

// End to end through mod_t, whose multiplication and reduction take the raw256 path for these moduli.
TEST(BigNumber256, ModTFourLimbFastPathMatchesReference) {
  for (const bn_t& m : raw256_moduli()) {
    SCOPED_TRACE(m.to_hex());
    const mod_t mod(m);
    for (int i = 0; i < 50; i++) {
      const bn_t a = bn_t::rand(m);
      const bn_t b = bn_t::rand(m);
      bn_t product;
      MODULO(mod) product = a * b;
      EXPECT_EQ(product, reference_mod(a * b, m));

      const bn_t wide = bn_t::rand_bitlen(512);
      EXPECT_EQ(mod.mod(wide), reference_mod(wide, m));
    }
  }
}

}  // namespace
