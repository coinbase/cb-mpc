#include <algorithm>

#include <cbmpc/internal/crypto/base.h>
#include <cbmpc/internal/crypto/base_bn256.h>

namespace coinbase::crypto {

static thread_local scoped_ptr_t<BN_CTX> g_tls_bn_ctx = nullptr;

static thread_local const mod_t* g_thread_local_storage_modo = nullptr;
const mod_t* thread_local_storage_mod() { return g_thread_local_storage_modo; }
/**
 * @notes:
 * - Static analysis flags this as dangerous because it is a single thread-local pointer that affects all `bn_t`
 *   arithmetic on the current thread.
 * - `MODULO(q) { ... }` wraps this pointer in a scope guard so operations inside the block are performed
 *   modulo `q`, and the previous modulus is restored on scope exit.
 * - Manual calls to `bn_t::set_modulo()` / `reset_modulo()` bypass that guard and should be avoided.
 */
static void thread_local_storage_set_mod(const mod_t* ptr) { g_thread_local_storage_modo = ptr; }

namespace detail {

modulo_scope_t::modulo_scope_t(const mod_t& mod) : previous_mod_(thread_local_storage_mod()) {
  thread_local_storage_set_mod(&mod);
}

modulo_scope_t::~modulo_scope_t() { thread_local_storage_set_mod(previous_mod_); }

}  // namespace detail

BN_CTX* bn_t::thread_local_storage_bn_ctx() {  // static
  BN_CTX* ctx = g_tls_bn_ctx;
  if (!ctx) {
    g_tls_bn_ctx = ctx = BN_CTX_new();
  }
  return ctx;
}

// Small-value-optimized storage helpers

static void secure_bzero_limbs(uint64_t* p, int n) { coinbase::secure_bzero(byte_ptr(p), n * 8); }

void bn_t::free_long_storage() {
  if (n > 4) {
    secure_bzero_limbs(d, dmax);
    delete[] d;
    n = 4;
  }
}

int bn_t::significant_limbs(const uint64_t* p, int s) {  // static
  while (s > 0 && p[s - 1] == 0) s--;
  return s;
}

int bn_t::significant_limbs() const { return significant_limbs(limbs(), n); }

uint64_t* bn_t::alloc(int len) {
  if (n > 4 && len > 4 && len <= dmax) {
    n = len;
    return d;
  }
  free_long_storage();
  if (len > 4) {
    d = new uint64_t[len];
    n = dmax = len;
    return d;
  }
  return w;
}

uint64_t* bn_t::realloc(int len) {
  if (n > 4 && len > 4 && len <= dmax) {
    for (int i = n; i < len; i++) d[i] = 0;
    n = len;
    return d;
  }
  len = std::max(len, 4);
  const int t = significant_limbs();
  cb_assert(len >= t);

  if (len == 4) {
    const uint64_t* src = limbs();
    uint64_t t0 = src[0], t1 = src[1], t2 = src[2], t3 = src[3];
    free_long_storage();
    w[0] = t0;
    w[1] = t1;
    w[2] = t2;
    w[3] = t3;
    return w;
  }

  uint64_t* p = new uint64_t[len];
  const uint64_t* src = limbs();
  std::copy(src, src + t, p);
  std::fill(p + t, p + len, 0);
  free_long_storage();
  d = p;
  n = dmax = len;
  return d;
}

BIGNUM bn_t::view() const {
  BIGNUM b;
  b.d = reinterpret_cast<BN_ULONG*>(const_cast<uint64_t*>(limbs()));
  b.top = significant_limbs();
  b.dmax = n > 4 ? dmax : 4;
  b.neg = negative && b.top;
  b.flags = BN_FLG_STATIC_DATA | (is_vartime_scope() ? 0 : BN_FLG_CONSTTIME);
  return b;
}

BIGNUM bn_t::out_view(int cap) {
  BIGNUM b;
  b.d = reinterpret_cast<BN_ULONG*>(alloc(cap));
  b.top = 0;
  b.dmax = n > 4 ? dmax : 4;
  b.neg = 0;
  b.flags = BN_FLG_STATIC_DATA | (is_vartime_scope() ? 0 : BN_FLG_CONSTTIME);
  return b;
}

BIGNUM bn_t::inout_view(int cap) {
  BIGNUM b;
  cap = std::max(cap, n);
  b.d = reinterpret_cast<BN_ULONG*>(realloc(cap));
  b.top = 0;
  b.dmax = n > 4 ? dmax : 4;
  b.neg = 0;
  b.flags = BN_FLG_STATIC_DATA | (is_vartime_scope() ? 0 : BN_FLG_CONSTTIME);
  return b;
}

void bn_t::commit(const BIGNUM& v) {
  int t = std::max(v.top, 0);
  const bool neg = (v.neg != 0) && (t != 0);
  if (n == 4) {
    for (int i = t; i < 4; i++) w[i] = 0;
  } else if (t <= 4) {
    uint64_t t0 = t > 0 ? d[0] : 0;
    uint64_t t1 = t > 1 ? d[1] : 0;
    uint64_t t2 = t > 2 ? d[2] : 0;
    uint64_t t3 = t > 3 ? d[3] : 0;
    free_long_storage();
    w[0] = t0;
    w[1] = t1;
    w[2] = t2;
    w[3] = t3;
  } else {
    n = t;
  }
  negative = neg;
}

bn_t bn_t::make(const BIGNUM* src) {  // static
  bn_t r;
  if (!src || src->top <= 0) return r;

  int t = src->top;
  const uint64_t* sp = reinterpret_cast<const uint64_t*>(src->d);
  while (t > 0 && sp[t - 1] == 0) t--;
  std::copy(sp, sp + t, r.alloc(t));
  r.negative = (src->neg != 0) && (t != 0);
  return r;
}

bn_t::operator BIGNUM() const { return view(); }

// Construction / assignment

bn_t::bn_t(mem_t src) : n(4) { *this = from_bin(src); }

bn_t::bn_t(buf128_t src) noexcept(true) : n(4), negative(false) {
  w[0] = __builtin_bswap64(src.hi());
  w[1] = __builtin_bswap64(src.lo());
  w[2] = 0;
  w[3] = 0;
}

bn_t::bn_t(buf256_t src) noexcept(true) : n(4), negative(false) {
  w[0] = __builtin_bswap64(src.hi.hi());
  w[1] = __builtin_bswap64(src.hi.lo());
  w[2] = __builtin_bswap64(src.lo.hi());
  w[3] = __builtin_bswap64(src.lo.lo());
}

bn_t::bn_t(int src) noexcept(true) : n(4) { set_int64(src); }

int64_t bn_t::get_int64() const {
  cb_assert(get_bits_count() <= 64);
  const uint64_t abs_val = limbs()[0];
  if (!negative) {
    cb_assert(abs_val <= static_cast<uint64_t>(INT64_MAX));
    return static_cast<int64_t>(abs_val);
  }
  cb_assert(abs_val <= static_cast<uint64_t>(INT64_MAX) + 1);
  if (abs_val == static_cast<uint64_t>(INT64_MAX) + 1) return INT64_MIN;
  return -static_cast<int64_t>(abs_val);
}

void bn_t::set_int64(int64_t src) {
  free_long_storage();
  bool neg = src < 0;
  uint64_t abs_val = neg ? -static_cast<uint64_t>(src) : static_cast<uint64_t>(src);
  w[0] = abs_val;
  w[1] = w[2] = w[3] = 0;
  negative = neg && (abs_val != 0);
}

bn_t::operator int() const {
  int64_t val = get_int64();
  cb_assert(val >= INT_MIN && val <= INT_MAX);
  return static_cast<int>(val);
}

bn_t& bn_t::operator=(int src) {
  set_int64(src);
  return *this;
}

bool bn_t::operator==(const bn_t& src2) const { return equal(*this, src2); }
bool bn_t::operator!=(const bn_t& src2) const { return !equal(*this, src2); }
bool bn_t::operator>(const bn_t& src2) const { return less(src2, *this); }
bool bn_t::operator<(const bn_t& src2) const { return less(*this, src2); }
bool bn_t::operator>=(const bn_t& src2) const { return !less(*this, src2); }
bool bn_t::operator<=(const bn_t& src2) const { return !less(src2, *this); }

bool bn_t::operator==(int src2) const { return equal(*this, bn_t(src2)); }
bool bn_t::operator!=(int src2) const { return !equal(*this, bn_t(src2)); }
bool bn_t::operator>(int src2) const { return less(bn_t(src2), *this); }
bool bn_t::operator<(int src2) const { return less(*this, bn_t(src2)); }
bool bn_t::operator>=(int src2) const { return !less(*this, bn_t(src2)); }
bool bn_t::operator<=(int src2) const { return !less(bn_t(src2), *this); }

bn_t& bn_t::operator+=(const bn_t& src2) {
  const mod_t* mod = thread_local_storage_mod();
  if (mod) {
    mod->add_in_place(*this, src2);
    return *this;
  }

  int len = significant_limbs();
  realloc(std::max(len, src2.significant_limbs()) + 1);
  BIGNUM a = *this, b = src2;
  a.top = len;
  int res = BN_add(&a, &a, &b);
  cb_assert(res);
  commit(a);
  return *this;
}
bn_t& bn_t::operator-=(const bn_t& src2) {
  const mod_t* mod = thread_local_storage_mod();
  if (mod) {
    mod->sub_in_place(*this, src2);
    return *this;
  }
  return *this = *this - src2;
}
bn_t& bn_t::operator*=(const bn_t& src2) {
  const mod_t* mod = thread_local_storage_mod();
  if (mod) {
    mod->mul_in_place(*this, src2);
    return *this;
  }
  return *this = *this * src2;
}
bn_t& bn_t::operator/=(const bn_t& src2) { return *this = *this / src2; }
bn_t& bn_t::operator%=(const mod_t& src2) { return *this = src2.mod(*this); }

bn_t& bn_t::operator++() { return *this = *this + 1; }

const bn_t bn_t::operator++(int dummy) {
  bn_t old = *this;
  operator++();
  return old;
}

bn_t& bn_t::operator+=(int src2) { return *this = *this + src2; }
bn_t& bn_t::operator-=(int src2) { return *this = *this - src2; }
bn_t& bn_t::operator*=(int src2) { return *this = *this * src2; }
bn_t& bn_t::operator/=(int src2) { return *this = *this / src2; }

bn_t operator+(const bn_t& src1, const bn_t& src2) {
  const mod_t* mod = thread_local_storage_mod();
  if (mod) return mod->add(src1, src2);

  bn_t result;
  BIGNUM a = src1, b = src2;
  BIGNUM r = result.out_view(std::max(src1.significant_limbs(), src2.significant_limbs()) + 1);
  int res = BN_add(&r, &a, &b);
  cb_assert(res);
  result.commit(r);
  return result;
}

bn_t operator+(const bn_t& src1, int src2) {
  const mod_t* mod = thread_local_storage_mod();
  if (mod) return mod->add(src1, mod->from_small_int(src2));
  return src1 + bn_t(src2);
}

bn_t operator-(const bn_t& src1, const bn_t& src2) {
  const mod_t* mod = thread_local_storage_mod();
  if (mod) return mod->sub(src1, src2);

  bn_t result;
  BIGNUM a = src1, b = src2;
  BIGNUM r = result.out_view(std::max(src1.significant_limbs(), src2.significant_limbs()) + 1);
  int res = BN_sub(&r, &a, &b);
  cb_assert(res);
  result.commit(r);
  return result;
}

bn_t operator-(const bn_t& src1, int src2) {
  const mod_t* mod = thread_local_storage_mod();
  if (mod) return mod->sub(src1, mod->from_small_int(src2));
  return src1 - bn_t(src2);
}

bn_t operator*(const bn_t& src1, const bn_t& src2) {
  const mod_t* mod = thread_local_storage_mod();
  if (mod) return mod->mul(src1, src2);

  const int al = src1.significant_limbs();
  const int bl = src2.significant_limbs();

  bn_t result;
  if (al == 0 || bl == 0) return result;

  bn_mul_normal(reinterpret_cast<BN_ULONG*>(result.alloc(al + bl)), reinterpret_cast<const BN_ULONG*>(src1.limbs()), al,
                reinterpret_cast<const BN_ULONG*>(src2.limbs()), bl);
  result.negative = src1.negative ^ src2.negative;
  return result;
}

bn_t operator*(const bn_t& src1, int src2) {
  const mod_t* mod = thread_local_storage_mod();
  if (mod) return mod->mul(src1, mod->from_small_int(src2));
  return src1 * bn_t(src2);
}

bn_t operator/(const bn_t& src1, const bn_t& src2) {
  const mod_t* mod = thread_local_storage_mod();
  if (mod) return mod->div(src1, src2);

  cb_assert(is_vartime_scope());
  bn_t result;
  BIGNUM a = src1, b = src2;
  BIGNUM q = result.out_view(std::max(src1.significant_limbs(), 1));
  int res = BN_div(&q, nullptr, &a, &b, bn_t::thread_local_storage_bn_ctx());
  cb_assert(res);
  result.commit(q);
  return result;
}

bn_t operator/(const bn_t& src1, int src2) {
  const mod_t* mod = thread_local_storage_mod();
  if (mod) return mod->div(src1, mod->from_small_int(src2));

  return src1 / bn_t(src2);
}

bn_t operator%(const bn_t& src1, const mod_t& src2) { return src2.mod(src1); }

bn_t operator%(const bn_t& src1, const bn_t& src2) {
  if (is_vartime_scope()) {
    bn_t rem;
    BIGNUM a = src1, b = src2;
    BIGNUM r = rem.out_view(std::max(src2.significant_limbs(), 1));
    int res = BN_div(nullptr, &r, &a, &b, bn_t::thread_local_storage_bn_ctx());
    cb_assert(res);
    rem.commit(r);
    return rem;
  }

  mod_t m;
  m.init_barrett(src2);
  return m.mod(src1);
}

int operator%(const bn_t& src1, int src2) {
  cb_assert(is_vartime_scope());
  cb_assert(src2 > 0);
  BIGNUM a = src1;
  BN_ULONG r = BN_mod_word(&a, static_cast<BN_ULONG>(src2));
  cb_assert(r != (BN_ULONG)-1);
  return static_cast<int>(r);
}

bn_t operator-(const bn_t& src1) { return src1.neg(); }

bn_t bn_t::pow(const bn_t& exp) const { return pow(*this, exp); }

bn_t bn_t::pow(const bn_t& src1, const bn_t& src2) {  // static
  const mod_t* mod = thread_local_storage_mod();
  if (mod) return mod->pow(src1, src2);

  scoped_ptr_t<BIGNUM> r = BN_new();
  BIGNUM a = src1, e = src2;
  // BN_exp refuses BN_FLG_CONSTTIME operands; plain pow is not constant-time anyway.
  a.flags &= ~BN_FLG_CONSTTIME;
  e.flags &= ~BN_FLG_CONSTTIME;
  int res = BN_exp(r, &a, &e, thread_local_storage_bn_ctx());
  cb_assert(res);
  return make(r);
}

bn_t& bn_t::operator<<=(int value) { return *this = lshift(value); }

bn_t& bn_t::operator>>=(int value) { return *this = rshift(value); }

bn_t bn_t::lshift(int nbits) const {
  if (nbits <= 0) return *this;

  bn_t result;
  BIGNUM a = *this;
  BIGNUM r = result.out_view(significant_limbs() + nbits / 64 + 2);
  int res = BN_lshift(&r, &a, nbits);
  cb_assert(res);
  result.commit(r);
  return result;
}

bn_t bn_t::rshift(int nbits) const {
  if (nbits <= 0) return *this;

  bn_t result;
  BIGNUM a = *this;
  BIGNUM r = result.out_view(std::max(significant_limbs(), 1));
  int res = BN_rshift(&r, &a, nbits);
  cb_assert(res);
  result.commit(r);
  return result;
}

void bn_t::set_bit(int pos, bool bit) {
  if (pos < 0) return;
  const int limb = pos / 64;
  const int off = pos % 64;
  if (bit) {
    if (limb >= n) realloc(limb + 1);
    limbs()[limb] |= (static_cast<uint64_t>(1) << off);
  } else {
    if (limb < n) limbs()[limb] &= ~(static_cast<uint64_t>(1) << off);
  }
}

bool bn_t::is_bit_set(int pos) const {
  if (pos < 0) return false;
  const int limb = pos / 64;
  if (limb < 0 || limb >= n) return false;
  return ((limbs()[limb] >> (pos % 64)) & 1) != 0;
}

bool bn_t::is_odd() const { return (limbs()[0] & 1) != 0; }

bool bn_t::is_zero() const { return significant_limbs() == 0; }

void bn_t::cnd_assign_256bit(bool flag, const bn_t& x) {
  cb_assert(is_256bit() && x.is_256bit() && "cnd_assign_256bit: operands must use 256-bit inline storage");
  cb_assert(!negative && !x.negative && "cnd_assign_256bit: operands must be nonnegative");
  const uint64_t mask = constant_time_mask_64(flag);
  for (int i = 0; i < 4; i++) w[i] ^= (w[i] ^ x.w[i]) & mask;
}

bn_t bn_t::neg() const {
  const mod_t* mod = thread_local_storage_mod();
  if (mod) return mod->neg(*this);

  bn_t result = *this;
  if (!result.is_zero()) result.negative = !result.negative;
  return result;
}

void bn_t::set_sign(int new_s) {
  int s = sign();
  if (s == new_s || s == 0) return;
  if (new_s == 0)
    *this = 0;
  else
    negative = new_s < 0;
}

bn_t bn_t::rand_bitlen(int bits, bool top_bit_set) {
  bn_t r;
  BIGNUM rv = r.out_view((bits + 63) / 64);
  int top = top_bit_set ? 1 : -1;
  int res = BN_rand(&rv, bits, top, 0);
  cb_assert(res > 0);
  r.commit(rv);
  return r;
}

bn_t bn_t::rand(const bn_t& range) {  // static
  const int k = range.significant_limbs();
  BIGNUM rangev = range;
  bn_t r;

  if (k <= 4) {
    // <= 256-bit: draw into a 5-limb stack scratch (room for the transient extra limb),
    // then copy back so the result stays inline (out_view(k) would have no spare limb).
    uint64_t scratch[5];
    BIGNUM sv;
    sv.d = (BN_ULONG*)scratch;
    sv.top = 0;
    sv.dmax = 5;
    sv.neg = 0;
    sv.flags = BN_FLG_STATIC_DATA | (is_vartime_scope() ? 0 : BN_FLG_CONSTTIME);
    int res = BN_rand_range(&sv, &rangev);
    cb_assert(res > 0);
    r = make(&sv);
    secure_bzero_limbs(scratch, 5);
    return r;
  }

  BIGNUM rv = r.out_view(k + 1);
  int res = BN_rand_range(&rv, &rangev);
  cb_assert(res > 0);
  r.commit(rv);
  return r;
}

bn_t bn_t::pow_mod(const bn_t& exp, const mod_t& mod) const { return mod.pow(*this, exp); }

bn_t bn_t::inv() const {  // only valid for modulo
  const mod_t* mod = thread_local_storage_mod();
  cb_assert(mod);
  return mod->inv(*this);
}

int bn_t::get_bit(int pos) const { return is_bit_set(pos) ? 1 : 0; }

int bn_t::get_bin_size() const { return (get_bits_count() + 7) / 8; }

int bn_t::get_bits_count() const {
  const int t = significant_limbs();
  if (t == 0) return 0;
  const uint64_t hi = limbs()[t - 1];  // non-zero: significant_limbs() trims leading zero limbs
  return (t - 1) * 64 + (64 - __builtin_clzll(hi));
}

int bn_t::to_bin(byte_ptr dst) const {
  BIGNUM v = *this;
  return BN_bn2bin(&v, dst);
}

void bn_t::to_bin(byte_ptr dst, int size) const {
  BIGNUM v = *this;
  int res = BN_bn2binpad(&v, dst, size);  // big-endian, left zero-padded to `size`
  cb_assert(res == size);
}

buf_t bn_t::to_bin() const {
  buf_t out(get_bin_size());
  to_bin(out.data());
  return out;
}

buf_t bn_t::to_bin(int size) const {
  buf_t out(size);
  to_bin(out.data(), size);
  return out;
}

buf_t bn_t::vector_to_bin(const std::vector<bn_t>& vals, int val_size) {
  size_t count = vals.size();
  cb_assert(count <= INT_MAX / val_size);
  buf_t out(val_size * count);
  mem_t out_mem = out;
  for (size_t i = 0; i < count; i++, out_mem = out_mem.skip(val_size)) vals[i].to_bin(out_mem.take(val_size));
  return out;
}

bn_t bn_t::from_bin(mem_t mem) {  // static
  bn_t result;
  const int size = mem.size;
  if (size <= 0) return result;
  const int words = (size + 7) / 8;
  BIGNUM r = result.out_view(words);
  BIGNUM* res = BN_bin2bn(mem.data, size, &r);
  cb_assert(res == &r);
  result.commit(r);
  return result;
}

std::vector<bn_t> bn_t::vector_from_bin(mem_t mem, int n, int size, const mod_t& q) {  // static
  std::vector<bn_t> result;
  const error_t rv = vector_from_bin(mem, n, size, q, result);
  if (rv) return {};
  return result;
}

error_t bn_t::vector_from_bin(mem_t mem, int n, int size, const mod_t& q, std::vector<bn_t>& out) {  // static
  if (n < 0) return coinbase::error(E_BADARG, "vector_from_bin: negative n");
  if (size < 0) return coinbase::error(E_BADARG, "vector_from_bin: negative element size");
  if (mem.size < 0) return coinbase::error(E_BADARG, "vector_from_bin: negative input size");

  const int64_t expected_size = static_cast<int64_t>(n) * static_cast<int64_t>(size);
  if (expected_size != static_cast<int64_t>(mem.size))
    return coinbase::error(E_BADARG, "vector_from_bin: input size mismatch");

  out.resize(n);
  for (int i = 0; i < n; i++, mem = mem.skip(size)) out[i] = bn_t::from_bin(mem.take(size)) % q;
  return SUCCESS;
}

bn_t bn_t::from_bin_bitlen(mem_t mem, int bits) {  // static
  cb_assert(mem.size == coinbase::bits_to_bytes(bits));
  // Handle the 0-bit / empty-input case without indexing into `mem`.
  if (mem.size == 0) return from_bin(mem);
  int unused_bits = bytes_to_bits(mem.size) - bits;
  byte_t mask = 0xff >> unused_bits;
  if (mem[0] == (mem[0] & mask)) return from_bin(mem);

  buf_t temp = mem;
  temp[0] &= mask;
  return from_bin(temp);
}

std::string bn_t::to_string() const {
  BIGNUM v = *this;
  char* s = BN_bn2dec(&v);
  if (!s) throw std::bad_alloc();
  std::string result = s;
  OPENSSL_free(s);
  return result;
}

std::string bn_t::to_hex() const {
  BIGNUM v = *this;
  char* s = BN_bn2hex(&v);
  if (!s) throw std::bad_alloc();
  std::string result = s;
  OPENSSL_free(s);
  return result;
}

error_t bn_t::from_string(const_char_ptr str, bn_t& result) {
  if (!str || *str == '\0') return coinbase::error(E_BADARG, "from_string: empty or null input");
  BIGNUM* ptr = nullptr;
  int n = BN_dec2bn(&ptr, str);
  scoped_ptr_t<BIGNUM> guard;
  guard.attach(ptr);
  if (n <= 0 || static_cast<size_t>(n) != strlen(str))
    return coinbase::error(E_BADARG, "from_string: invalid decimal string");
  result = make(ptr);
  return SUCCESS;
}

bn_t bn_t::from_string(const_char_ptr str) {
  bn_t result;
  error_t rv = from_string(str, result);
  cb_assert(rv == 0);
  return result;
}

error_t bn_t::from_hex(const_char_ptr str, bn_t& result) {
  if (!str || *str == '\0') return coinbase::error(E_BADARG, "from_hex: empty or null input");
  BIGNUM* ptr = nullptr;
  int n = BN_hex2bn(&ptr, str);
  scoped_ptr_t<BIGNUM> guard;
  guard.attach(ptr);
  if (n <= 0 || static_cast<size_t>(n) != strlen(str))
    return coinbase::error(E_BADARG, "from_hex: invalid hexadecimal string");
  result = make(ptr);
  return SUCCESS;
}

bn_t bn_t::from_hex(const_char_ptr str) {
  bn_t result;
  error_t rv = from_hex(str, result);
  cb_assert(rv == 0);
  return result;
}

int bn_t::sign() const {
  if (is_zero()) return 0;
  if (negative) return -1;
  return +1;
}

bn_t operator<<(const bn_t& src1, int src2) { return src1.lshift(src2); }

bn_t operator>>(const bn_t& src1, int src2) { return src1.rshift(src2); }

void bn_t::convert(coinbase::converter_t& converter) {
  static_assert(MAX_SERIALIZED_BIGNUM_BYTES <= (coinbase::converter_t::MAX_CONVERT_LEN >> 1),
                "CBMPC_MAX_SERIALIZED_BIGNUM_BYTES must be <= converter_t::MAX_CONVERT_LEN / 2");

  if (converter.is_write()) {
    const uint32_t neg = sign() < 0 ? 1u : 0u;
    const int value_size = get_bin_size();
    cb_assert(value_size >= 0);
    cb_assert(static_cast<uint32_t>(value_size) <= MAX_SERIALIZED_BIGNUM_BYTES);

    uint32_t header = (static_cast<uint32_t>(value_size) << 1) | neg;
    converter.convert_len(header);
    if (!converter.is_calc_size()) to_bin(converter.reserve(value_size));
    converter.forward(value_size);
    return;
  }

  uint32_t header = 0;
  converter.convert_len(header);

  const uint32_t neg = header & 1;
  const uint32_t value_size_u32 = header >> 1;
  if (value_size_u32 > MAX_SERIALIZED_BIGNUM_BYTES || value_size_u32 > static_cast<uint32_t>(INT_MAX)) {
    converter.set_error();
    return;
  }
  const int value_size = static_cast<int>(value_size_u32);

  if (converter.is_error() || !converter.at_least(value_size)) {
    converter.set_error();
    return;
  }
  if (value_size == 0 && neg) {
    converter.set_error();
    return;
  }
  *this = from_bin(mem_t(converter.current(), value_size));
  if (neg && !is_zero()) negative = true;
  converter.forward(value_size);
}

bn_t bn_t::generate_prime(int bits, bool safe) {
  scoped_ptr_t<BIGNUM> result = BN_new();

  int res = BN_generate_prime_ex(result, bits, safe, NULL, NULL, NULL);
  cb_assert(res);

  bn_t out = make(result);
  cb_assert(out.get_bits_count() == bits);

  return out;
}

bool bn_t::prime() const {
  BIGNUM v = *this;
  return BN_check_prime(&v, thread_local_storage_bn_ctx(), NULL) ? true : false;
}

bn_t bn_t::gcd(const bn_t& src1, const bn_t& src2) {
  // Don't out_view() here: OpenSSL's const-time gcd expands its output internally, which
  // fails on our BN_FLG_STATIC_DATA buffer. Let OpenSSL own the expandable result BIGNUM.
  scoped_ptr_t<BIGNUM> result = BN_new();
  BIGNUM a = src1, b = src2;
  int res = BN_gcd(result, &a, &b, thread_local_storage_bn_ctx());
  // This will act as returning an error, since the GCD is never 0.
  if (res == 0) return 0;
  return make(result);
}

int bn_t::jacobi(const bn_t& a, const bn_t& b) {
  if (b <= 0) return -2;
  BIGNUM av = a, bv = b;
  return BN_kronecker(&av, &bv, thread_local_storage_bn_ctx());
}

void bn_t::set_modulo(const mod_t& mod) { thread_local_storage_set_mod(&mod); }
bool bn_t::check_modulo(const mod_t& mod) { return thread_local_storage_mod() != nullptr; }
void bn_t::reset_modulo(const mod_t& mod) { thread_local_storage_set_mod(nullptr); }

std::ostream& operator<<(std::ostream& os, const bn_t& obj) {
  os << obj.to_string();
  return os;
}

bool bn_t::less(const bn_t& x, const bn_t& y) {  // static, constant-time
  if (x.negative != y.negative) {
    cb_assert(is_vartime_scope());
    return x.negative;
  }
  const bn_t& a = x.negative ? y : x;
  const bn_t& b = x.negative ? x : y;

  int len = std::min(a.n, b.n);
  const uint64_t* ap = a.limbs();
  const uint64_t* bp = b.limbs();
  uint64_t borrow = 0;
  for (int i = 0; i < len; i++) subx(ap[i], bp[i], borrow);
  for (int i = len; i < a.n; i++) subx(ap[i], 0, borrow);
  for (int i = len; i < b.n; i++) subx(0, bp[i], borrow);
  return borrow;
}

bool bn_t::equal(const bn_t& a, const bn_t& b) {  // static, constant-time
  uint64_t res = a.negative ^ b.negative;
  int len = std::min(a.n, b.n);
  const uint64_t* ap = a.limbs();
  const uint64_t* bp = b.limbs();
  for (int i = 0; i < len; i++) res |= ap[i] ^ bp[i];
  for (int i = len; i < a.n; i++) res |= ap[i];
  for (int i = len; i < b.n; i++) res |= bp[i];
  return res == 0;
}

// min <= x <= max
error_t check_closed_range(const bn_t& min, const bn_t& x, const bn_t& max) {
  if (x < min || x > max) return coinbase::error(E_CRYPTO, "check_closed_range failed");
  return SUCCESS;
}

// min <= x < max
error_t check_right_open_range(const bn_t& min, const bn_t& x, const bn_t& max) {
  if (x < min || x >= max) return coinbase::error(E_CRYPTO, "check_right_open_range failed");
  return SUCCESS;
}

// min < x < max
error_t check_open_range(const bn_t& min, const bn_t& x, const bn_t& max) {
  if (x <= min || x >= max) return coinbase::error(E_CRYPTO, "check_open_range failed");
  return SUCCESS;
}

};  // namespace coinbase::crypto
