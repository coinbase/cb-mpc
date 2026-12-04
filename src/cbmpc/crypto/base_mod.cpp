#include <cbmpc/internal/core/utils.h>
#include <cbmpc/internal/crypto/base.h>
#include <cbmpc/internal/crypto/base_bn256.h>
#include <cbmpc/internal/crypto/safegcd.h>

namespace coinbase::crypto {

static thread_local int vartime_scope = 0;

vartime_scope_t::vartime_scope_t() { vartime_scope++; }
vartime_scope_t::~vartime_scope_t() { vartime_scope--; }
bool is_vartime_scope() { return vartime_scope != 0; }

mod_t::mod_t() {}

mod_t::~mod_t() {
  if (mont) BN_MONT_CTX_free(mont);
}

bool mod_t::is_valid_modulus(const bn_t& m) {
  return m.sign() > 0 && m > 1 && m.get_bits_count() <= MAX_MODULUS_BITS && m.is_odd();
}

// Whether the constant-time Barrett path can reduce modulo `m`.
// barrett_reduce assumes µ = ⌊b^{2k}/m⌋ (b = 2^64, k = limb count of m) occupies exactly k+1
// limbs. This breaks for a limb-aligned power of two m = b^{k-1} = 2^{64·(k-1)}, where µ = b^{k+1}
// needs k+2 limbs. Moreover _mod repeatedly squares the modulus to reduce large operands, and
// squaring any power of two eventually yields such a limb-aligned power of two. Powers of two are
// therefore disallowed entirely; they must use a vartime scope that falls back to BN_div.
bool mod_t::is_valid_barrett_modulus(const bn_t& m) {
  if (m <= 1) return false;
  bool power_of_two = m == bn_t(1).mul_2_pow(m.get_bits_count() - 1);
  return !power_of_two;
}

void mod_t::convert(coinbase::converter_t& converter) {
  converter.convert(m);
  if (!converter.is_write()) {
    if (converter.is_error()) return;
    if (!is_valid_modulus(m)) {
      converter.set_error();
      return;
    }
    init(m, montgomery_mode_e::init_allowed, barrett_mode_e::init_allowed);
  }
}

mod_t::mod_t(const mod_t& src) : m(src.m), mu(src.mu) {
  if (src.mont) {
    mont = BN_MONT_CTX_new();
    if (!mont) throw std::bad_alloc();

    auto res = BN_MONT_CTX_copy(mont, src.mont);
    cb_assert(res);
  }
}

mod_t::mod_t(mod_t&& src) : m(std::move(src.m)), mu(std::move(src.mu)), mont(src.mont) { src.mont = nullptr; }

mod_t& mod_t::operator=(const mod_t& src) {
  if (&src != this) {
    if (src.mont) {
      if (!mont) mont = BN_MONT_CTX_new();
      if (!mont) throw std::bad_alloc();

      auto res = BN_MONT_CTX_copy(mont, src.mont);
      cb_assert(res);
    } else if (mont) {
      BN_MONT_CTX_free(mont);
      mont = nullptr;
    }
    m = src.m;
    mu = src.mu;
  }
  return *this;
}

mod_t& mod_t::operator=(mod_t&& src) {
  if (&src != this) {
    if (mont) BN_MONT_CTX_free(mont);
    mont = src.mont;
    src.mont = nullptr;
    m = std::move(src.m);
    mu = std::move(src.mu);
  }
  return *this;
}

void mod_t::check(const bn_t& a) const { cb_assert(is_in_range(a) && "out of range for constant-time operations"); }

bool mod_t::is_in_range(const bn_t& a) const { return !a.negative && a < m; }

bool bn_t::is_in_range_of(const mod_t& q) const { return q.is_in_range(*this); }

void mod_t::_add_long(bn_t& r, const bn_t& a, const bn_t& b) const {
  bool in_place = (&r == &a) || (&r == &b);
  if (vartime_scope && !(is_in_range(a) && is_in_range(b))) {
    int r_size = std::max({m.n, a.n, b.n}) + 1;
    BIGNUM rv = in_place ? r.inout_view(r_size) : r.out_view(r_size);
    BIGNUM av = a, bv = b, mv = m;
    int res = BN_mod_add(&rv, &av, &bv, &mv, bn_t::thread_local_storage_bn_ctx());
    cb_assert(res);
    r.commit(rv);
    return;
  }
  if (!vartime_scope) {
    check(a);
    check(b);
  }
  BIGNUM rv = in_place ? r.inout_view(m.n) : r.out_view(m.n);
  BIGNUM av = a, bv = b, mv = m;
  int res = bn_mod_add_fixed_top(&rv, &av, &bv, &mv);
  cb_assert(res);
  r.commit(rv);
}

void mod_t::_sub_long(bn_t& r, const bn_t& a, const bn_t& b) const {
  bool in_place = (&r == &a) || (&r == &b);
  if (vartime_scope && !(is_in_range(a) && is_in_range(b))) {
    // BN_mod_sub forms a - b before reduction; opposite signs need a spare carry limb.
    int r_size = std::max({m.n, a.n, b.n}) + 1;
    BIGNUM rv = in_place ? r.inout_view(r_size) : r.out_view(r_size);
    BIGNUM av = a, bv = b, mv = m;
    int res = BN_mod_sub(&rv, &av, &bv, &mv, bn_t::thread_local_storage_bn_ctx());
    cb_assert(res);
    r.commit(rv);
    return;
  }
  if (!vartime_scope) {
    check(a);
    check(b);
  }
  BIGNUM rv = in_place ? r.inout_view(m.n) : r.out_view(m.n);
  BIGNUM av = a, bv = b, mv = m;
  int res = bn_mod_sub_fixed_top(&rv, &av, &bv, &mv);
  cb_assert(res);
  r.commit(rv);
}

void mod_t::_neg_long(bn_t& r, const bn_t& a) const {
  bool in_place = (&r == &a);
  if (vartime_scope && !is_in_range(a)) {
    if (a.is_zero()) {
      r = a;
      return;
    }
    // The intermediate m - a may be wider than the final residue, including a carry limb.
    int r_size = std::max(m.n, a.n) + 1;
    BIGNUM rv = in_place ? r.inout_view(r_size) : r.out_view(r_size);
    BIGNUM av = a, mv = m;
    int res = BN_mod_sub(&rv, &mv, &av, &mv, bn_t::thread_local_storage_bn_ctx());
    cb_assert(res);
    r.commit(rv);
    return;
  }
  if (!vartime_scope) {
    check(a);
  }

  BIGNUM rv = in_place ? r.inout_view(m.n) : r.out_view(m.n);
  BIGNUM av = a, mv = m;
  int res = bn_mod_sub_fixed_top(&rv, &mv, &av, &mv);
  cb_assert(res);

  res = bn_mod_sub_fixed_top(&rv, &rv, &mv, &mv);
  cb_assert(res);
  r.commit(rv);
}

static BIGNUM bn_buf(BN_ULONG* ptr, int size) {
  BIGNUM a;
  a.d = ptr;
  a.top = a.dmax = size;
  a.flags = BN_FLG_STATIC_DATA | BN_FLG_CONSTTIME;
  a.neg = 0;
  return a;
}

static BIGNUM bn_skip(BIGNUM a, int n) {
  a.d += n;
  a.top -= n;
  a.dmax -= n;
  return a;
}

static void bn_copy(BIGNUM r, BIGNUM a) {
  int len = std::min(a.top, r.top);
  std::copy(a.d, a.d + len, r.d);
  if (r.top > len) std::fill(r.d + len, r.d + r.top, 0);
}

enum { BN_ULONG_BITS = sizeof(BN_ULONG) * 8 };
static constexpr int MAX_MODULUS_WORDS = (mod_t::MAX_MODULUS_BITS + BN_ULONG_BITS - 1) / BN_ULONG_BITS;

void mod_t::_mul_long(bn_t& r, const bn_t& a, const bn_t& b) const {
  bool in_place = (&r == &a) || (&r == &b);
  if (vartime_scope && !(is_in_range(a) && is_in_range(b))) {
    BIGNUM rv = in_place ? r.inout_view(m.n) : r.out_view(m.n);
    BIGNUM av = a, bv = b, mv = m;
    int res = BN_mod_mul(&rv, &av, &bv, &mv, bn_t::thread_local_storage_bn_ctx());
    cb_assert(res);
    r.commit(rv);
    return;
  }

  if (!vartime_scope) {
    check(a);
    check(b);
  }

  const int al = a.n;
  const int bl = b.n;

  cb_assert(al + bl <= 2 * MAX_MODULUS_WORDS);
  // Bounded VLA (capped by MAX_MODULUS_BITS): stack buffer avoids a hot-path heap alloc.
  BN_ULONG buf[al + bl];
  bn_mul_normal(buf, reinterpret_cast<const BN_ULONG*>(a.limbs()), al, reinterpret_cast<const BN_ULONG*>(b.limbs()),
                bl);

  BIGNUM temp = bn_buf(buf, bn_t::significant_limbs((const uint64_t*)buf, al + bl));
  barrett_reduce(r, temp);
}

bn_t mod_t::div(const bn_t& a, const bn_t& b) const { return mul(a, inv(b)); }

static BN_ULONG ct_bn_add_words(BN_ULONG* r, const BN_ULONG* a, const BN_ULONG* b, int n) {
  BN_ULONG carry = 0;
  for (int i = 0; i < n; i++) {
    r[i] = addx(a[i], b[i], (uint64_t&)carry);
  }
  return carry;
}

static BN_ULONG ct_bn_sub_words(BN_ULONG* r, const BN_ULONG* a, const BN_ULONG* b, int n) {
  BN_ULONG borrow = 0;
  for (int i = 0; i < n; i++) {
    r[i] = subx(a[i], b[i], (uint64_t&)borrow);
  }
  return borrow;
}

bool bn_t::safegcd_mod_inv(bn_t& res, const bn_t& in, const bn_t& m) {
  cb_assert(m.is_odd() && "safegcd_mod_inv requires an odd modulus");
  cb_assert(in < m);

  const int n = m.significant_limbs();
  cb_assert(n > 0 && n <= MAX_MODULUS_WORDS);
  const uint64_t* mword = m.limbs();

  // safegcd needs fixed-width n-limb operands; zero-extend the reduced input to m's width.
  const uint64_t* xd = in.limbs();
  const int xt = std::min(in.significant_limbs(), n);
  // Intentional bounded VLA: n <= MAX_MODULUS_WORDS.
  uint64_t a[n];
  safegcd::detail::scoped_limb_cleanse_t cleanse_a(a, n);
  std::copy(xd, xd + xt, a);
  std::fill(a + xt, a + n, 0);

  res.negative = false;
  uint64_t* out = res.alloc(n);
  std::fill(out + n, out + res.n, 0);  // alloc() may give wider capacity; safegcd writes n limbs

  return safegcd::invert_odd_mod_n</*VARTIME=*/false>(out, a, mword, n);
}

bool bn_t::mod_inv(bn_t& r, const bn_t& a, const bn_t& m) {
  if (is_vartime_scope()) {
    BIGNUM av = a, mv = m;
    BIGNUM rv = r.out_view(m.significant_limbs());
    bool ok = BN_mod_inverse(&rv, &av, &mv, thread_local_storage_bn_ctx());
    if (ok) r.commit(rv);
    return ok;
  }
  cb_assert(m.is_odd() && "bn_t::mod_inv: constant-time inverse requires an odd modulus");
  return safegcd_mod_inv(r, a, m);
}

bn_t bn_t::mod_inv(const bn_t& m) const {
  bn_t r;
  bool ok = bn_t::mod_inv(r, *this, m);
  cb_assert(ok && "bn_t::mod_inv: operand not invertible");
  return r;
}

bn_t bn_t::secret_mod_inv(const bn_t& m) const {
  const bn_t& a = *this;
  bn_t r;
  bool ok;
  if (is_vartime_scope())
    ok = mod_inv(r, a, m);
  else if (m.is_odd())
    ok = safegcd_mod_inv(r, a, m);
  else
    ok = secret_even_mod_inv(r, a, m);
  cb_assert(ok && "secret_mod_inv: operand not invertible");
  return r;
}

bn_t mod_t::pow(const bn_t& x, const bn_t& e) const {
  bn_t r;
  cb_assert(mont && "Montgomery context required (modulus must be odd)");
  cb_assert(e.sign() >= 0 && "only support non-negative exponent");
  BIGNUM xv = x, ev = e, mv = m;
  BIGNUM rv = r.out_view(m.n);
  int res = BN_mod_exp_mont_consttime(&rv, &xv, &ev, &mv, bn_t::thread_local_storage_bn_ctx(), mont);
  cb_assert(res);
  r.commit(rv);
  return r;
}

bn_t mod_t::rand() const {
  if (vartime_scope) return bn_t::rand(m);

  int n = coinbase::bits_to_bytes(m.get_bits_count() + SEC_P_COM);
  buf_t bin = crypto::gen_random(n);
  return from_mont(bn_t::from_bin(bin));
}

bn_t mod_t::to_mont(const bn_t& x) const {
  cb_assert(mont && "Montgomery context required (modulus must be odd)");
  BIGNUM xv = x;
  bn_t r;
  BIGNUM rv = r.out_view(m.n);
  int res = BN_to_montgomery(&rv, &xv, mont, bn_t::thread_local_storage_bn_ctx());
  cb_assert(res);
  r.commit(rv);
  return r;
}

bn_t mod_t::from_mont(const bn_t& x) const {
  cb_assert(mont && "Montgomery context required (modulus must be odd)");
  BIGNUM xv = x;
  bn_t r;
  BIGNUM rv = r.out_view(m.n);
  int res = BN_from_montgomery(&rv, &xv, mont, bn_t::thread_local_storage_bn_ctx());
  cb_assert(res);
  r.commit(rv);
  return r;
}

bn_t mod_t::mul_mont(const bn_t& x, const bn_t& y) const {
  cb_assert(mont && "Montgomery context required (modulus must be odd)");
  BIGNUM xv = x, yv = y;
  bn_t r;
  BIGNUM rv = r.out_view(m.n);
  int res = BN_mod_mul_montgomery(&rv, &xv, &yv, mont, bn_t::thread_local_storage_bn_ctx());
  cb_assert(res);
  r.commit(rv);
  return r;
}

void mod_t::init(const bn_t& m, montgomery_mode_e mont_mode, barrett_mode_e barrett_mode) {
  cb_assert(m.get_bits_count() <= MAX_MODULUS_BITS && "modulus too large");
  this->m = m;
  if (mont_mode != montgomery_mode_e::no_init) {
    bool is_odd = m.is_odd();
    if (mont_mode == montgomery_mode_e::init_enforced) cb_assert(is_odd && "Montgomery modulus must be odd");
    if (is_odd) {
      if (!mont) mont = BN_MONT_CTX_new();
      if (!mont) throw std::bad_alloc();

      BIGNUM mv = m;
      int res = BN_MONT_CTX_set(mont, &mv, bn_t::thread_local_storage_bn_ctx());
      cb_assert(res && "BN_MONT_CTX_set failed");
    }
  }
  if (barrett_mode != barrett_mode_e::no_init) {
    bool is_valid_barrett = is_valid_barrett_modulus(m);
    if (barrett_mode == barrett_mode_e::init_enforced)
      cb_assert(is_valid_barrett && "modulus not valid for Barrett reduction");
    if (is_valid_barrett) {
      int k = (m.get_bits_count() + 63) / 64;
      bn_t b_pow_2k = bn_t(1).mul_2_pow(2 * k * 64);  // b^{2k}
      vartime_scope_t vartime_scope;
      mu = b_pow_2k / m;  // µ = ⌊b^{2k} / m⌋
    }
  }
  cb_assert(barrett_is_initialized() || mont);
}

static void barrett_partial_mul(int ResultLength, BN_ULONG r[], int M, const BN_ULONG u[], int N, const BN_ULONG v[]) {
  using TT = unsigned __int128;
  std::fill(r, r + ResultLength, 0);

  for (int j = 0; j < N; ++j) {
    uint64_t k = 0;
    const auto m = std::min(M, ResultLength - j);
    for (auto i = 0; i < m; ++i) {
      TT t = TT(u[i]) * TT(v[j]) + r[i + j] + k;
      r[i + j] = uint64_t(t);
      k = t >> 64;
    }
    if (j + M < ResultLength) r[j + M] = k;
  }
}

void mod_t::_mod(bn_t& r, const bn_t& x) const {
  if (vartime_scope) {
    r = x % m;
    return;
  }

  // Reduction accepts unreduced magnitudes, but not negative values.
  cb_assert(!x.negative && "nonnegative input required for constant-time modular reduction");

  BIGNUM xv = x;
  bn_t temp;
  int ml = m.significant_limbs();
  if (x.significant_limbs() > 2 * ml) {
    bn_t mSquare;
    const BN_ULONG* mp = reinterpret_cast<const BN_ULONG*>(m.limbs());
    bn_mul_normal(reinterpret_cast<BN_ULONG*>(mSquare.alloc(2 * ml)), mp, ml, mp, ml);

    mod_t mBig;
    mBig.init_barrett(mSquare);
    mBig._mod(temp, x);
    xv = temp;
  }

  if (is_256bit() && m.significant_limbs() == 4 && xv.top <= 8) {
    uint64_t t[8];
    for (int i = 0; i < xv.top; i++) t[i] = xv.d[i];
    for (int i = xv.top; i < 8; i++) t[i] = 0;
    r.free_long_storage();
    r.negative = false;
    barrett_reduce_raw256(r.w, t, m.w, mu.limbs());
  } else
    barrett_reduce(r, xv);
}

void mod_t::barrett_reduce(bn_t& r, const BIGNUM& x) const {
  cb_assert(barrett_is_initialized() && "Barrett reduction requires an initialized modulus");
  cb_assert(!x.neg);

  BIGNUM mu = this->mu;
  BIGNUM mm = m;
  cb_assert(mu.top == mm.top + 1);
  cb_assert(x.top <= 2 * mm.top);

  const int k = mm.top;
  if (x.top < k) {
    r = bn_t::make(&x);
    return;
  }

  BIGNUM q1 = bn_skip(x, k - 1);  // q1 = x / b^(k-1)

  int q2_len = q1.top + mu.top;
  cb_assert(k <= MAX_MODULUS_WORDS);
  cb_assert(q2_len <= 2 * MAX_MODULUS_WORDS + 2);
  // Intentional bounded VLA: q2_len is derived from operands capped by MAX_MODULUS_BITS.
  BN_ULONG q2_buf[q2_len];
  BIGNUM q2 = bn_buf(q2_buf, q2_len);
  bn_mul_normal(q2.d, q1.d, q1.top, mu.d, mu.top);  // q2 = q1 * mu;

  BIGNUM q3 = bn_skip(q2, k + 1);  // q3 = q2 / b^(k+1)

  // Intentional bounded VLA: k <= MAX_MODULUS_WORDS.
  BN_ULONG r2_buf[k + 1];
  BIGNUM r2 = bn_buf(r2_buf, k + 1);
  barrett_partial_mul(r2.top, r2.d, q3.top, q3.d, mm.top, mm.d);  // r2 = partial_mul<k + 1>(q3, modulus);

  BIGNUM r1 = bn_buf(q2_buf, k + 1);
  bn_copy(r1, x);  // r1 = x mod b^(k+1)

  uint64_t borrow = ct_bn_sub_words(r1.d, r1.d, r2.d, k + 1);

  r2 = bn_buf(r2_buf, k);
  borrow = ct_bn_sub_words(r2.d, r1.d, mm.d, k);
  borrow &= (r1.d[k] == 0);
  uint64_t mask = constant_time_mask_64(borrow);
  for (int i = 0; i < k; i++) {
    r1.d[i] = masked_select(mask, r1.d[i], r2.d[i]);
  }

  borrow = ct_bn_sub_words(r2.d, r1.d, mm.d, k);
  mask = constant_time_mask_64(borrow);
  for (int i = 0; i < k; i++) {
    r1.d[i] = masked_select(mask, r1.d[i], r2.d[i]);
  }

  uint64_t* rp = r.alloc(k);
  for (int i = 0; i < r.n; i++) rp[i] = (i < k) ? r1.d[i] : 0;
  r.negative = false;
}

bool mod_t::coprime(const bn_t& a, const mod_t& m) {
  if (vartime_scope) {
    return bn_t::gcd(a, m.m) == 1;
  }
  bn_t r;
  return bn_t::mod_inv(r, m.mod(a), m.m);
}

// Constant-time inverse mod a SECRET EVEN modulus `m` (used for N^-1 mod phi(N):
// a = N odd/public, m = phi(N) even/secret). safegcd needs an odd modulus, so exploit
// that d := a - m and a = m + d are both odd and reduce to two safegcd inversions:
//   alpha = m^-1 mod d, beta = d^-1 mod a, result = beta + alpha - d.
bool bn_t::secret_even_mod_inv(bn_t& r, const bn_t& a, const bn_t& m) {
  if (is_vartime_scope()) return mod_inv(r, a, m);
  cb_assert(!m.is_odd());
  cb_assert(a.is_odd());
  // Sub-inverses are combined over the fixed field LARGEST_PRIME_MOD_2048, so m (result < m)
  // must fit below it; fail loud on oversized (>2048-bit) even moduli rather than wrap.
  cb_assert(m < LARGEST_PRIME_MOD_2048.value() &&
            "secret_even_mod_inv: even modulus exceeds LARGEST_PRIME_MOD_2048 field size");
  bn_t d, alpha, beta;
  MODULO(LARGEST_PRIME_MOD_2048) d = a - m;  // d = a - m  (odd)
  alpha = (m % d).mod_inv(d);                // alpha = m^{-1} mod d
  beta = d.mod_inv(a);                       // beta  = d^{-1} mod a
  MODULO(LARGEST_PRIME_MOD_2048) { r = beta + alpha - d; }
  return true;
}

}  // namespace coinbase::crypto
