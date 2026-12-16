#pragma once
#include "base_bn.h"

using uint128_t = unsigned __int128;

namespace coinbase::crypto {

#ifdef __x86_64__
bool support_x64_mulx();
#endif

inline uint64_t addx(uint64_t x, uint64_t y, uint64_t& carry) {
#ifdef __x86_64__
  unsigned long long z;
  carry = _addcarry_u64(uint8_t(carry), x, y, &z);
  return z;
#else
#if __has_builtin(__builtin_addcl)
  return __builtin_addcl(x, y, carry, (unsigned long int*)&carry);
#else
  auto r = uint128_t(x) + y + carry;
  carry = uint64_t(r >> 64);
  return uint64_t(r);
#endif
#endif
}

inline uint64_t subx(uint64_t x, uint64_t y, uint64_t& borrow) {
#ifdef __x86_64__
  unsigned long long z;
  borrow = _subborrow_u64(uint8_t(borrow), x, y, &z);
  return z;
#else
#if __has_builtin(__builtin_subcl)
  return __builtin_subcl(x, y, borrow, (unsigned long int*)&borrow);
#else
  auto r = uint128_t(x) - y - borrow;
  borrow = uint64_t(r >> 64) & 1;
  return uint64_t(r);
#endif
#endif
}

struct alignas(32) uint256_t {
  uint64_t w0, w1, w2, w3;
  // Internal/full-API trusted-input helpers, not validating deserializers.
  // Require valid decimal/hex text with no embedded NULs and a value in [0, 2^256 - 1].
  // Values above 2^256 - 1 trigger cb_assert; negative values are silently converted
  // to their absolute value. These wrappers return no recoverable errors.
  static uint256_t from_hex(const std::string& hex) { return from_bn(bn_t::from_hex(hex.c_str())); }
  static uint256_t from_str(const std::string& str) { return from_bn(bn_t::from_string(str.c_str())); }

  void to_bin(byte_ptr bin) const;
  buf_t to_bin() const;
  static uint256_t from_bin(mem_t bin);
  void to_bin_le(byte_ptr bin) const;
  buf_t to_bin_le() const;
  static uint256_t from_bin_le(mem_t bin);
  bn_t to_bn() const;
  static uint256_t from_bn(const bn_t& bn);

  bool is_zero() const;
  bool is_odd() const;
  bool operator==(const uint256_t& b) const;
  bool operator!=(const uint256_t& b) const;
  void cnd_assign(bool flag, const uint256_t& b);
  uint64_t mul_add_regular(const uint256_t& a, uint64_t b);
  uint64_t div_by_two();
  void inv_mod(const uint256_t& x, const uint256_t& m);

  static void mul_noasm(uint64_t r[8], const uint256_t& a, const uint256_t& b);
  static void mul(uint64_t r[8], const uint256_t& a, const uint256_t& b);
  static void sqr_noasm(uint64_t r[8], const uint256_t& a);
  static void sqr(uint64_t r[8], const uint256_t& a);

  static uint256_t make(uint64_t w0, uint64_t w1 = 0, uint64_t w2 = 0, uint64_t w3 = 0);

 private:
  uint64_t add_raw(const uint256_t& a, const uint256_t& b);
  uint64_t sub_raw(const uint256_t& a, const uint256_t& b);
  uint64_t cnd_add_raw(bool flag, const uint256_t& a);
  uint64_t cnd_sub_raw(bool flag, const uint256_t& a);
  uint64_t cnd_neg_raw(bool flag);
  static void cnd_swap(bool flag, uint256_t& a, uint256_t& b);
};

inline void add_mod_raw256(uint64_t r[], const uint64_t a[], const uint64_t b[], const uint64_t m[]) {
  uint64_t carry = 0;
  uint64_t s0 = addx(a[0], b[0], carry);
  uint64_t s1 = addx(a[1], b[1], carry);
  uint64_t s2 = addx(a[2], b[2], carry);
  uint64_t s3 = addx(a[3], b[3], carry);
  uint64_t borrow = 0;
  uint64_t d0 = subx(s0, m[0], borrow);
  uint64_t d1 = subx(s1, m[1], borrow);
  uint64_t d2 = subx(s2, m[2], borrow);
  uint64_t d3 = subx(s3, m[3], borrow);
  subx(carry, 0, borrow);
  uint64_t mask = -borrow;
  r[0] = d0 ^ ((d0 ^ s0) & mask);
  r[1] = d1 ^ ((d1 ^ s1) & mask);
  r[2] = d2 ^ ((d2 ^ s2) & mask);
  r[3] = d3 ^ ((d3 ^ s3) & mask);
}

inline void sub_mod_raw256(uint64_t r[], const uint64_t a[], const uint64_t b[], const uint64_t m[]) {
  uint64_t borrow = 0;
  uint64_t d0 = subx(a[0], b[0], borrow);
  uint64_t d1 = subx(a[1], b[1], borrow);
  uint64_t d2 = subx(a[2], b[2], borrow);
  uint64_t d3 = subx(a[3], b[3], borrow);
  uint64_t mask = -borrow;
  uint64_t m0 = m[0] & mask;
  uint64_t m1 = m[1] & mask;
  uint64_t m2 = m[2] & mask;
  uint64_t m3 = m[3] & mask;
  uint64_t carry = 0;
  r[0] = addx(d0, m0, carry);
  r[1] = addx(d1, m1, carry);
  r[2] = addx(d2, m2, carry);
  r[3] = addx(d3, m3, carry);
}

inline void neg_mod_raw256(uint64_t r[], const uint64_t a[], const uint64_t m[]) {
  uint64_t borrow = 0;
  uint64_t d0 = subx(0, a[0], borrow);
  uint64_t d1 = subx(0, a[1], borrow);
  uint64_t d2 = subx(0, a[2], borrow);
  uint64_t d3 = subx(0, a[3], borrow);
  uint64_t mask = -borrow;
  uint64_t m0 = m[0] & mask;
  uint64_t m1 = m[1] & mask;
  uint64_t m2 = m[2] & mask;
  uint64_t m3 = m[3] & mask;
  uint64_t carry = 0;
  r[0] = addx(d0, m0, carry);
  r[1] = addx(d1, m1, carry);
  r[2] = addx(d2, m2, carry);
  r[3] = addx(d3, m3, carry);
}

int cmp_raw256(const uint64_t a[], const uint64_t b[]);
void mul_mod_raw256(uint64_t r[4], const uint64_t a[4], const uint64_t b[4], const uint64_t m[4], const uint64_t mu[5]);
void barrett_reduce_raw256(uint64_t r[4], uint64_t x[8], const uint64_t m[4], const uint64_t mu[5]);

}  // namespace coinbase::crypto
