// Bernstein–Yang modular inverse (crypto-bigint safegcd.rs port), variable limb count
#pragma once

#include <algorithm>
#include <cstdint>
#include <cstring>
#include <tuple>
#include <vector>

#include "base_bn256.h"  // uint128_t, coinbase::crypto::subx

namespace coinbase::crypto::safegcd {

namespace detail {

// Non-owning scope guard for explicit limb scratch buffers, including failure exits.
// Volatile word stores cannot be elided, matching bn_t's inline-storage cleansing.
class scoped_limb_cleanse_t {
 public:
  scoped_limb_cleanse_t(uint64_t* data, int count) noexcept : data_(data), count_(count) {}
  ~scoped_limb_cleanse_t() noexcept {
    for (int i = 0; i < count_; ++i) static_cast<volatile uint64_t&>(data_[i]) = 0;
  }

  scoped_limb_cleanse_t(const scoped_limb_cleanse_t&) = delete;
  scoped_limb_cleanse_t& operator=(const scoped_limb_cleanse_t&) = delete;

 private:
  uint64_t* data_;
  int count_;
};

// -------------------------- jump -------------------

inline constexpr uint32_t kGcdBatchSize = 62;

inline constexpr uint32_t iterations(int bits) noexcept { return (45907 * bits + 30179) / 19929; }

inline constexpr uint64_t ct_sel64(uint64_t a, uint64_t b, uint64_t mask) noexcept { return (a & ~mask) | (b & mask); }

// Conditional negate: returns -a when mask is all-ones, a when mask is 0.
inline constexpr uint64_t ct_neg64(uint64_t a, uint64_t mask) noexcept { return (a ^ mask) - mask; }

inline constexpr uint64_t invert_mod_u64(uint64_t m) noexcept {
  uint64_t x = m;
  x *= 2 - m * x;
  x *= 2 - m * x;
  x *= 2 - m * x;
  x *= 2 - m * x;
  x *= 2 - m * x;
  return x;
}

inline bool is_zero_raw(const uint64_t a[], int len) {
  uint64_t z = 0;
  for (int i = 0; i < len; i++) z |= a[i];
  return z == 0;
}

inline bool is_one_raw(const uint64_t a[], int len) { return is_zero_raw(a + 1, len - 1) && a[0] == 1; }

inline void set_int_raw(uint64_t a[], int len, uint64_t x) {
  a[0] = x;
  std::fill(a + 1, a + len, 0);
}

inline uint64_t sub_raw(uint64_t r[], const uint64_t a[], int an, const uint64_t b[], int bn) {
  uint64_t borrow = 0;
  int min_n = std::min(an, bn);

  for (int i = 0; i < min_n; i++) r[i] = coinbase::crypto::subx(a[i], b[i], borrow);

  if (an > bn) {
    for (int i = min_n; i < an; i++) r[i] = coinbase::crypto::subx(a[i], 0, borrow);
  } else {
    for (int i = min_n; i < bn; i++) r[i] = coinbase::crypto::subx(0, b[i], borrow);
  }
  return borrow;
}

inline void right_shift_raw(uint64_t* r, int len, int shift) {
  if (!shift) return;
  int n = shift / 64;
  if (n >= len) {
    std::fill(r, r + len, 0);
    return;
  }

  shift &= 63;
  if (shift == 0) {
    std::copy(r + n, r + len, r);
  } else {
    for (int i = 0; i < len - n - 1; i++) r[i] = (r[i + n] >> shift) | (r[i + n + 1] << (64 - shift));
    r[len - n - 1] = r[len - 1] >> shift;
  }
  std::fill(r + len - n, r + len, 0);
}

struct Matrix {
  uint64_t d00, d01, d10, d11;
};

inline std::tuple<int64_t, int64_t, int64_t, Matrix> jump_step(int64_t f, int64_t g, int64_t delta, Matrix t) noexcept {
  uint64_t d_gtz = ~uint64_t((delta - 1) >> 63);  // all-ones iff delta > 0
  uint64_t g_odd = -(uint64_t(g) & 1);            // all-ones iff g is odd
  uint64_t swap = d_gtz & g_odd;
  uint64_t g_adj = uint64_t(f) & g_odd;

  delta = int64_t(ct_neg64(uint64_t(delta), swap)) + 2;  // (swap ? -delta : delta) + 2
  f = int64_t(ct_sel64(uint64_t(f), uint64_t(g), swap));
  g = int64_t(uint64_t(g) + ct_neg64(g_adj, swap)) >> 1;  // (g ± g_adj) / 2, g even here

  uint64_t x0 = ct_neg64(t.d00, d_gtz);
  uint64_t x1 = ct_neg64(t.d01, d_gtz);
  Matrix nt;
  nt.d00 = ct_sel64(t.d00, t.d10, swap) << 1;
  nt.d01 = ct_sel64(t.d01, t.d11, swap) << 1;
  nt.d10 = t.d10 + (x0 & g_odd);
  nt.d11 = t.d11 + (x1 & g_odd);
  return {f, g, delta, nt};
}

inline std::tuple<int64_t, int64_t, int64_t, Matrix> jump_step_vartime(int64_t f, int64_t g, int64_t delta,
                                                                       Matrix t) noexcept {
  if ((g & 1) != 0) {
    if (delta > 0) {
      int64_t nf = g;
      int64_t ng = g - f;
      int64_t nd = 2 - delta;
      Matrix nt;
      nt.d00 = t.d10;
      nt.d01 = t.d11;
      nt.d10 = t.d10 - t.d00;
      nt.d11 = t.d11 - t.d01;
      f = nf;
      g = ng;
      delta = nd;
      t = nt;
    } else {
      int64_t ng = g + f;
      int64_t nd = 2 + delta;
      Matrix nt{};
      nt.d00 = t.d00;
      nt.d01 = t.d01;
      nt.d10 = t.d10 + t.d00;
      nt.d11 = t.d11 + t.d01;
      g = ng;
      delta = nd;
      t = nt;
    }
  } else {
    delta = 2 + delta;
  }
  g >>= 1;
  t.d00 = t.d00 << 1;
  t.d01 = t.d01 << 1;
  return {f, g, delta, t};
}

template <bool VARTIME>
std::tuple<int64_t, Matrix> jump(int64_t f, int64_t g, int64_t delta, uint32_t batch) noexcept {
  Matrix t;
  t.d01 = 0;
  t.d00 = 1;
  t.d10 = 0;
  t.d11 = 1;
  for (uint32_t i = 0; i < batch; i++) {
    if constexpr (VARTIME)
      std::tie(f, g, delta, t) = jump_step_vartime(f, g, delta, t);
    else
      std::tie(f, g, delta, t) = jump_step(f, g, delta, t);
  }
  return {delta, t};
}

inline constexpr int iterations_for_limbs(int n) noexcept { return iterations(n * 64); }

inline void mul_n_u64(const uint64_t* a, int n, uint64_t c, uint64_t* lo, uint64_t& hi) noexcept {
  uint128_t carry = 0;
  for (int i = 0; i < n; i++) {
    uint128_t p = uint128_t(a[i]) * c + carry;
    lo[i] = uint64_t(p);
    carry = p >> 64;
  }
  hi = uint64_t(carry);
}

inline void i64_abs_sign(int64_t c, uint64_t& abs_out, uint64_t& sign_mask) noexcept {
  sign_mask = -(int64_t)(c < 0);
  abs_out = ct_sel64(c, -c, sign_mask);
}

inline void conditional_negate_wide(uint64_t* lo, int n, uint64_t& hi, uint64_t mask, uint64_t* nlo_scratch) noexcept {
  uint64_t borrow = 0;
  for (int i = 0; i < n; ++i) nlo_scratch[i] = coinbase::crypto::subx(0, lo[i], borrow);
  uint64_t nhi = coinbase::crypto::subx(0, hi, borrow);
  for (int i = 0; i < n; ++i) lo[i] = ct_sel64(lo[i], nlo_scratch[i], mask);
  hi = ct_sel64(hi, nhi, mask);
}

inline void shr_in_place_wide(uint64_t* lo, int n, uint64_t& hi, int shift) noexcept {
  if (shift == 0 || n <= 0) return;
  uint64_t copy = hi << (64 - shift);
  hi >>= shift;
  right_shift_raw(lo, n, shift);
  lo[n - 1] |= copy;
}

struct signed_bn_ref_t {
  signed_bn_ref_t(uint64_t* p) : mag(p) {}
  uint64_t sign = 0;
  uint64_t* mag;

  void copy(const signed_bn_ref_t& src, int n) {
    copy_limbs(src.mag, n);
    sign = src.sign;
  }

  void copy_limbs(const uint64_t* p, int n) {
    std::copy(p, p + n, mag);
    sign = 0;
  }
};

inline void lincomb_int(const signed_bn_ref_t& a, const signed_bn_ref_t& b, int n, int64_t c_i, int64_t d_i,
                        uint64_t* out_lo, uint64_t& out_hi, uint64_t& out_sign, uint64_t* y_scratch,
                        uint64_t* neg_scratch) noexcept {
  uint64_t c_abs, c_sign, d_abs, d_sign;
  i64_abs_sign(c_i, c_abs, c_sign);
  i64_abs_sign(d_i, d_abs, d_sign);

  uint64_t x_neg = a.sign ^ c_sign;
  uint64_t y_neg = b.sign ^ d_sign;

  uint64_t x_hi, y_hi;
  mul_n_u64(a.mag, n, c_abs, out_lo, x_hi);     // X = |c| * a  -> out_lo
  mul_n_u64(b.mag, n, d_abs, y_scratch, y_hi);  // Y = |d| * b  -> y_scratch

  uint64_t odd_neg = x_neg ^ y_neg;
  uint64_t carry = odd_neg & 1;
  for (int i = 0; i < n; i++) out_lo[i] = coinbase::crypto::addx(out_lo[i], y_scratch[i] ^ odd_neg, carry);
  out_hi = coinbase::crypto::addx(x_hi, y_hi ^ odd_neg, carry);

  uint64_t swap = (-(carry ^ 1)) & odd_neg;
  conditional_negate_wide(out_lo, n, out_hi, swap, neg_scratch);
  out_sign = ct_sel64(x_neg, y_neg, swap);
}

inline int64_t lowest63(const signed_bn_ref_t& s) noexcept {
  uint64_t mag63 = s.mag[0] & 0x7fffffffffffffff;
  return ct_sel64(mag63, -mag63, s.sign);
}

inline void lincomb_reduce_shift(signed_bn_ref_t& out, const signed_bn_ref_t& a, const signed_bn_ref_t& b, int n,
                                 int64_t c, int64_t d, uint32_t shift, uint64_t* y_scratch,
                                 uint64_t* neg_scratch) noexcept {
  uint64_t hi = 0;
  uint64_t sign = 0;
  lincomb_int(a, b, n, c, d, out.mag, hi, sign, y_scratch, neg_scratch);
  shr_in_place_wide(out.mag, n, hi, shift);
  out.sign = sign;
}

inline void try_sub_with_carry_n(uint64_t* x, int n, uint64_t carry, const uint64_t* m) noexcept {
  uint64_t tmp[n];
  scoped_limb_cleanse_t cleanse_tmp(tmp, n);
  uint64_t borrow = sub_raw(tmp, x, n, m, n);
  // Restore x only on borrow with no high carry; & intentionally avoids short-circuiting.
  uint64_t revert = -(borrow & uint64_t(carry == 0));
  for (int i = 0; i < n; ++i) x[i] = ct_sel64(tmp[i], x[i], revert);
}

inline void lincomb_reduce_shift_mod(signed_bn_ref_t& out, const signed_bn_ref_t& a, const signed_bn_ref_t& b, int n,
                                     int64_t c, int64_t d, uint32_t shift, const uint64_t* m, uint64_t mi,
                                     uint64_t* xa_lo, uint64_t* y_scratch, uint64_t* neg_scratch) noexcept {
  uint64_t x_hi = 0;
  uint64_t x_sign = 0;
  lincomb_int(a, b, n, c, d, out.mag, x_hi, x_sign, y_scratch, neg_scratch);

  uint64_t x_lo64 = out.mag[0];
  uint64_t mf = x_lo64 * mi;
  uint64_t mask = (shift >= 64) ? ~0ull : ((1ULL << shift) - 1ULL);
  mf &= mask;

  uint64_t xa_hi = 0;
  mul_n_u64(m, n, mf, xa_lo, xa_hi);

  uint64_t borrow = 0;
  for (int i = 0; i < n; ++i) out.mag[i] = coinbase::crypto::subx(out.mag[i], xa_lo[i], borrow);
  x_hi = coinbase::crypto::subx(x_hi, xa_hi, borrow);

  uint64_t swap = -borrow;
  conditional_negate_wide(out.mag, n, x_hi, swap, neg_scratch);
  x_sign ^= swap;

  shr_in_place_wide(out.mag, n, x_hi, shift);
  try_sub_with_carry_n(out.mag, n, x_hi, m);
  out.sign = x_sign;
}

inline void norm_n(uint64_t* out, const uint64_t* mag, int n, uint64_t self_sign, uint64_t f_sign,
                   const uint64_t* m) noexcept {
  uint64_t nz = -(uint64_t)!is_zero_raw(mag, n);
  uint64_t swap = (f_sign ^ self_sign) & nz;
  uint64_t neg[n];
  scoped_limb_cleanse_t cleanse_neg(neg, n);
  sub_raw(neg, m, n, mag, n);
  for (int i = 0; i < n; ++i) out[i] = ct_sel64(mag[i], neg[i], swap);
}

inline void update_fg(signed_bn_ref_t& f, signed_bn_ref_t& g, const Matrix& t, uint32_t batch, int n,
                      uint64_t* y_scratch, uint64_t* neg_scratch) noexcept {
  uint64_t f_old_buf[n];
  uint64_t g_old_buf[n];
  scoped_limb_cleanse_t cleanse_f_old(f_old_buf, n), cleanse_g_old(g_old_buf, n);
  signed_bn_ref_t f_old(f_old_buf);
  f_old.copy(f, n);
  signed_bn_ref_t g_old(g_old_buf);
  g_old.copy(g, n);
  lincomb_reduce_shift(f, f_old, g_old, n, t.d00, t.d01, batch, y_scratch, neg_scratch);
  lincomb_reduce_shift(g, f_old, g_old, n, t.d10, t.d11, batch, y_scratch, neg_scratch);
}

inline void update_de(signed_bn_ref_t& d, signed_bn_ref_t& e, const uint64_t* m, uint64_t mi, const Matrix& t,
                      uint32_t batch, int n, uint64_t* xa_buf, uint64_t* y_scratch, uint64_t* neg_scratch) noexcept {
  uint64_t d_old_buf[n];
  uint64_t e_old_buf[n];
  scoped_limb_cleanse_t cleanse_d_old(d_old_buf, n), cleanse_e_old(e_old_buf, n);
  signed_bn_ref_t d_old(d_old_buf);
  d_old.copy(d, n);
  signed_bn_ref_t e_old(e_old_buf);
  e_old.copy(e, n);
  lincomb_reduce_shift_mod(d, d_old, e_old, n, t.d00, t.d01, batch, m, mi, xa_buf, y_scratch, neg_scratch);
  lincomb_reduce_shift_mod(e, d_old, e_old, n, t.d10, t.d11, batch, m, mi, xa_buf, y_scratch, neg_scratch);
}

}  // namespace detail

template <bool VARTIME>
inline bool invert_odd_mod_n(uint64_t* out, const uint64_t* a, const uint64_t* m, int n) noexcept {
  using namespace detail;
  if (n <= 0 || n > 128) {
    return false;
  }
  if ((m[0] & 1) == 0) {
    return false;
  }
  // This early return intentionally reveals (via timing) whether a == 0 even when !VARTIME. That is not treated as
  // a leak: zero is never invertible, so the same fact is already public through the return value, which callers
  // either assert on (mod_inv) or return (coprime). All invertible inputs take the same constant-time path below.
  if (is_zero_raw(a, n)) {
    return false;
  }

  uint64_t f_buf[n];
  uint64_t g_buf[n];
  uint64_t d_buf[n];
  uint64_t e_buf[n];
  scoped_limb_cleanse_t cleanse_f(f_buf, n), cleanse_g(g_buf, n);
  scoped_limb_cleanse_t cleanse_d(d_buf, n), cleanse_e(e_buf, n);
  signed_bn_ref_t f(f_buf), g(g_buf), d(d_buf), e(e_buf);

  f.copy_limbs(m, n);
  g.copy_limbs(a, n);
  set_int_raw(d.mag, n, 0);
  set_int_raw(e.mag, n, 1);
  set_int_raw(out, n, 0);

  uint64_t mi = invert_mod_u64(m[0]);
  uint32_t steps = iterations_for_limbs(n);
  int64_t delta = 1;

  uint64_t y_scratch[n];
  uint64_t neg_scratch[n];
  uint64_t xa_buf[n];
  scoped_limb_cleanse_t cleanse_y(y_scratch, n), cleanse_neg(neg_scratch, n), cleanse_xa(xa_buf, n);

  while (steps > 0) {
    uint32_t batch = std::min(steps, kGcdBatchSize);
    auto [delta_new, t] = jump<VARTIME>(lowest63(f), lowest63(g), delta, batch);
    delta = delta_new;
    update_fg(f, g, t, batch, n, y_scratch, neg_scratch);
    update_de(d, e, m, mi, t, batch, n, xa_buf, y_scratch, neg_scratch);
    steps -= batch;
  }

  norm_n(out, d.mag, n, d.sign, f.sign, m);
  if (!is_one_raw(f.mag, n)) return false;
  return !is_zero_raw(a, n);
}

template <bool VARTIME>
inline bool invert_odd_mod_u256_by_safegcd(uint64_t out[4], const uint64_t a[4], const uint64_t m[4]) noexcept {
  return invert_odd_mod_n<VARTIME>(out, a, m, 4);
}

}  // namespace coinbase::crypto::safegcd
