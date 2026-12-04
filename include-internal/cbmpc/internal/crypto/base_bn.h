#pragma once

#include <cstdint>
#include <cstring>
#include <openssl/bn.h>
#include <openssl/crypto.h>
#include <ostream>
#include <string>
#include <vector>

#include <cbmpc/core/buf.h>

#if OPENSSL_VERSION_MAJOR != 4 || OPENSSL_VERSION_MINOR != 0 || OPENSSL_VERSION_PATCH != 3
#error "cb-mpc copied OpenSSL BN internals require OpenSSL 4.0.3"
#endif

struct bignum_st {
  BN_ULONG* d; /* Pointer to an array of 'BN_BITS2' bit
                * chunks. */
  int top;     /* Index of last used d +1. */
  /* The next are internal book keeping for bn_expand. */
  int dmax; /* Size of the d array. */
  int neg;  /* one if the number is negative */
  int flags;
};

struct bn_mont_ctx_st {
  BIGNUM RR;      /* used to convert to montgomery form,
                     possibly zero-padded */
  BIGNUM N;       /* The modulus */
  BIGNUM Ni;      /* R*(1/R mod N) - N*Ni = 1 (Ni is only
                   * stored for bignum algorithm) */
  BN_ULONG n0[2]; /* least significant word(s) of Ni; (type
                   * changed with 0.9.9, was "BN_ULONG n0;"
                   * before) */
  int ri;         /* number of bits in R */
  int flags;
};

namespace coinbase::crypto {

constexpr int div_ceil(int a, int b) { return (a + b - 1) / b; }

class mod_t;
class paillier_t;
class ecdsa_signature_t;
class ecurve_t;
class ecc_point_t;
namespace ro {
class hash_number_t;
}

class bn_t {
  friend class ecp_t;
  friend class crypto::ecurve_t;
  friend class crypto::ecc_point_t;
  friend class crypto::paillier_t;
  friend class crypto::ecdsa_signature_t;
  friend class montgomery_t;
  friend class crypto::mod_t;
  friend class booth_wnaf_t;
  friend class drbg_aes_ctr_t;
  friend class ro::hash_number_t;
  friend std::ostream& operator<<(std::ostream& os, const bn_t& obj);

 public:
  operator BIGNUM() const;
  static bn_t make(const BIGNUM* src);

  bn_t() noexcept(true) : n(4), negative(false) { w[0] = w[1] = w[2] = w[3] = 0; }
  explicit bn_t(mem_t src);
  explicit bn_t(buf128_t src) noexcept(true);
  explicit bn_t(buf256_t src) noexcept(true);

  ~bn_t() {
    if (n > 4) {
      coinbase::secure_bzero(byte_ptr(d), dmax * 8);
      delete[] d;
    }
    static_cast<volatile uint64_t&>(w[0]) = 0;
    static_cast<volatile uint64_t&>(w[1]) = 0;
    static_cast<volatile uint64_t&>(w[2]) = 0;
    static_cast<volatile uint64_t&>(w[3]) = 0;
  }
  bn_t(int src) noexcept(true);
  bn_t(const bn_t& src) : n(4), negative(src.negative) {
    if (src.n == 4) {
      w[0] = src.w[0];
      w[1] = src.w[1];
      w[2] = src.w[2];
      w[3] = src.w[3];
    } else {
      d = new uint64_t[src.n];
      std::copy(src.d, src.d + src.n, d);
      n = dmax = src.n;
    }
  }
  // After a non-self move, src may only be destroyed or assigned a new value.
  // Its local storage is cleansed by its destructor; heap storage belongs to the destination.
  bn_t(bn_t&& src) noexcept(true) : n(src.n), negative(src.negative) {  // move constructor
    // Copy the union storage; in heap mode only d and dmax are used.
    w[0] = src.w[0];
    w[1] = src.w[1];
    w[2] = src.w[2];
    w[3] = src.w[3];
    // Relinquish heap ownership without freeing the transferred storage.
    src.n = 4;
  }
  // Internal/full-API narrowing: requires INT_MIN <= *this <= INT_MAX.
  // An out-of-range value triggers cb_assert (also in release builds); no error is returned.
  // Validate externally supplied values before conversion, including implicit conversions.
  // Not constant-time; do not use on secret values.
  operator int() const;

  // Requires INT64_MIN <= *this <= INT64_MAX; otherwise cb_assert throws.
  // INT64_MIN is supported without signed overflow. Not an untrusted-input validation API.
  // Not constant-time; do not use on secret values.
  int64_t get_int64() const;
  void set_int64(int64_t value);

  bn_t& operator=(int src);
  bn_t& operator=(const bn_t& src) {
    if (this != &src) {
      if (src.n == 4) {
        free_long_storage();
        w[0] = src.w[0];
        w[1] = src.w[1];
        w[2] = src.w[2];
        w[3] = src.w[3];
      } else {
        std::copy(src.d, src.d + src.n, alloc(src.n));
      }
      negative = src.negative;
    }
    return *this;
  }
  bn_t& operator=(bn_t&& src) {  // move assignment
    if (this != &src) {
      free_long_storage();
      n = src.n;
      negative = src.negative;
      w[0] = src.w[0];
      w[1] = src.w[1];
      w[2] = src.w[2];
      w[3] = src.w[3];
      // Same moved-from contract as the move constructor; cleansing is deferred.
      src.n = 4;
    }
    return *this;
  }
  bool operator==(const bn_t& val) const;
  bool operator!=(const bn_t& val) const;
  bool operator>(const bn_t& val) const;
  bool operator<(const bn_t& val) const;
  bool operator>=(const bn_t& val) const;
  bool operator<=(const bn_t& val) const;
  bool operator==(int val) const;
  bool operator!=(int val) const;
  bool operator>(int val) const;
  bool operator<(int val) const;
  bool operator>=(int val) const;
  bool operator<=(int val) const;

  bn_t& operator+=(const bn_t& val);
  bn_t& operator-=(const bn_t& val);
  bn_t& operator*=(const bn_t& val);
  bn_t& operator/=(const bn_t& val);
  // Outside vartime_scope_t, the dividend must be nonnegative; see mod_t::mod.
  bn_t& operator%=(const mod_t& val);
  bn_t& operator++();
  const bn_t operator++(int dummy);
  bn_t& operator+=(int val);
  bn_t& operator-=(int val);
  bn_t& operator*=(int val);
  bn_t& operator/=(int val);
  bn_t& operator<<=(int val);
  bn_t& operator>>=(int val);

  static bn_t pow(const bn_t& base, const bn_t& exp);
  static bn_t rand(const bn_t& range);
  static bn_t rand_bitlen(int bits, bool top_bit_set = false);

  bn_t neg() const;
  void set_sign(int sign);
  bool is_odd() const;
  // True iff 0 <= *this < q, i.e. *this is the canonical representative of an element of Z_q.
  bool is_in_range_of(const mod_t& q) const;
  // Constant-time conditional assignment: *this = flag ? x : *this. Both values must be
  // nonnegative and fit in 256 bits (inline storage), which holds for any canonical element of
  // Z_q with a 256-bit q. Intended for selecting on secret bits without branching.
  void cnd_assign_256bit(bool flag, const bn_t& x);

  // Feed this value into a hash state as exactly 32 bytes: its four 64-bit limbs in memory
  // order, i.e. the little-endian encoding. The length does not depend on the value, so it is
  // suitable for secret-dependent values. The value must be nonnegative and fit in 256 bits.
  template <typename STATE>
  void update_hash_256bit(STATE& state) const {
    static_assert(__BYTE_ORDER__ == __ORDER_LITTLE_ENDIAN__, "update_hash_256bit hashes limbs in memory order");
    cb_assert(is_256bit() && !negative && "update_hash_256bit: value must be nonnegative and fit in 256 bits");
    state.update(mem_t(const_byte_ptr(w), int(sizeof(w))));
  }

  bool is_zero() const;
  bn_t pow(const bn_t& exp) const;

  bn_t mul_2_pow(int n) const { return lshift(n); }
  bn_t div_2_pow(int n) const { return rshift(n); }

  bn_t inv() const;  // only valid for in MODULO(p) scopes

  static bool mod_inv(bn_t& r, const bn_t& a, const bn_t& m);
  bn_t mod_inv(const bn_t& m) const;
  bn_t secret_mod_inv(const bn_t& m) const;

  bn_t pow_mod(const bn_t& exp, const mod_t& mod) const;

  bn_t lshift(int n) const;
  bn_t rshift(int n) const;
  bool is_bit_set(int n) const;
  void set_bit(int n, bool bit);

  static bn_t generate_prime(int bits, bool safe);
  bool prime() const;
  static bn_t gcd(const bn_t& val1, const bn_t& val2);
  static int jacobi(const bn_t& a, const bn_t& b);

  int get_bit(int n) const;
  int get_bin_size() const;
  int get_bits_count() const;
  buf_t to_bin() const;
  buf_t to_bin(int size) const;
  static buf_t vector_to_bin(const std::vector<bn_t>& vals, int val_size);
  int to_bin(byte_ptr dst) const;
  void to_bin(byte_ptr dst, int size) const;
  void to_bin(mem_t mem) const { to_bin(const_cast<byte_ptr>(mem.data), mem.size); }
  static bn_t from_bin(mem_t mem);
  static error_t vector_from_bin(mem_t mem, int n, int size, const mod_t& q, std::vector<bn_t>& out);
  static std::vector<bn_t> vector_from_bin(mem_t mem, int n, int size, const mod_t& q);
  static bn_t from_bin_bitlen(mem_t mem, int bits);

  std::string to_string() const;
  std::string to_hex() const;

  // Internal/full-API convenience parsers for trusted, valid decimal/hexadecimal text.
  // Invalid input triggers cb_assert; use the error-returning overloads for runtime input.
  // C strings must be NUL-terminated; std::string must contain no embedded NUL bytes,
  // since parsing stops at the first NUL. Callers must enforce input-size limits.
  static bn_t from_string(const_char_ptr str);
  static bn_t from_string(const std::string& str) { return from_string(str.c_str()); }
  static bn_t from_hex(const_char_ptr str);

  // Return E_BADARG for null/empty input or a parse that does not consume the C string;
  // result is unchanged on error. std::string delegates to c_str(): reject embedded NULs
  // before calling when the entire length-delimited input must be validated.
  // Text syntax is decimal/hex digits with optional leading '-', no whitespace or '0x'.
  static error_t from_string(const_char_ptr str, bn_t& result);
  static error_t from_string(const std::string& str, bn_t& result) { return from_string(str.c_str(), result); }
  static error_t from_hex(const_char_ptr str, bn_t& result);

  int sign() const;

  friend bn_t operator+(const bn_t& val1, const bn_t& val2);
  friend bn_t operator-(const bn_t& val1, const bn_t& val2);
  friend bn_t operator*(const bn_t& val1, const bn_t& val2);
  friend bn_t operator/(const bn_t& val1, const bn_t& val2);
  // Outside vartime_scope_t, require a nonnegative dividend (not necessarily reduced); see mod_t::mod.
  friend bn_t operator%(const bn_t& val1, const mod_t& val2);
  friend bn_t operator%(const bn_t& val1, const bn_t& val2);
  friend int operator%(const bn_t& val1, int val2);
  friend bn_t operator-(const bn_t& val);

  friend bn_t operator+(const bn_t& val1, int val2);
  friend bn_t operator-(const bn_t& val1, int val2);
  friend bn_t operator*(const bn_t& val1, int val2);
  friend bn_t operator/(const bn_t& val1, int val2);

  friend bn_t operator<<(const bn_t& val1, int val2);
  friend bn_t operator>>(const bn_t& val1, int val2);

  static void set_modulo(const bn_t& n) = delete;
  static bool check_modulo(const bn_t& n) = delete;
  static void reset_modulo(const bn_t& n) = delete;

  static void set_modulo(const mod_t& n);
  static bool check_modulo(const mod_t& n);
  static void reset_modulo(const mod_t& n);

  // Maximum number of bytes allowed when (de)serializing a `bn_t`.
  //
  // This is a defense-in-depth bound against attacker-controlled inputs causing excessive allocations or crashes
  // during deserialization. Override at build time by defining `CBMPC_MAX_SERIALIZED_BIGNUM_BYTES`.
  inline static constexpr uint32_t MAX_SERIALIZED_BIGNUM_BYTES =
#if defined(CBMPC_MAX_SERIALIZED_BIGNUM_BYTES)
      CBMPC_MAX_SERIALIZED_BIGNUM_BYTES;
#else
      1024 * 1024;  // 1 MiB
#endif

  void convert(converter_t& converter);

  // thread local storage for BN_CTX
  static BN_CTX* thread_local_storage_bn_ctx();

 private:
  union {
    uint64_t w[4];
    struct {
      uint64_t* d;
      int dmax;
    };
  };
  int n;
  bool negative;

  uint64_t* limbs() { return n == 4 ? w : d; }
  const uint64_t* limbs() const { return n == 4 ? w : d; }

  bool is_256bit() const { return n == 4; }

  void free_long_storage();
  uint64_t* alloc256() {
    free_long_storage();
    negative = false;
    return w;
  }

  uint64_t* alloc(int len);
  uint64_t* realloc(int len);
  int significant_limbs() const;
  static int significant_limbs(const uint64_t* p, int s);
  // Constant-time comparisons (magnitude via subx borrow chains).
  static bool less(const bn_t& a, const bn_t& b);
  static bool equal(const bn_t& a, const bn_t& b);

  BIGNUM view() const;
  BIGNUM out_view(int cap);
  BIGNUM inout_view(int cap);
  void commit(const BIGNUM& v);

  static bool safegcd_mod_inv(bn_t& r, const bn_t& a, const bn_t& m);
  static bool secret_even_mod_inv(bn_t& r, const bn_t& a, const bn_t& m);
};

namespace detail {

class modulo_scope_t {
 public:
  explicit modulo_scope_t(const mod_t& mod);
  ~modulo_scope_t();
  explicit operator bool() const { return active_; }
  void done() { active_ = false; }

  modulo_scope_t(const modulo_scope_t&) = delete;
  modulo_scope_t& operator=(const modulo_scope_t&) = delete;
  modulo_scope_t(modulo_scope_t&&) = delete;
  modulo_scope_t& operator=(modulo_scope_t&&) = delete;

 private:
  bool active_ = true;
  const mod_t* previous_mod_ = nullptr;
};

}  // namespace detail

/**
 * `MODULO(n)` temporarily sets a thread-local modulus for all `bn_t` arithmetic in the current thread.
 *
 * The previous modulus is restored whenever the statement scope exits, including early `return`, `break`,
 * `continue`, `throw`, and nested `MODULO(...)` scopes.
 *
 * Prefer this macro over manually calling `bn_t::set_modulo()` / `reset_modulo()`.
 */
#define MODULO(n) \
  for (coinbase::crypto::detail::modulo_scope_t cbmpc_modulo_scope(n); cbmpc_modulo_scope; cbmpc_modulo_scope.done())

const mod_t* thread_local_storage_mod();

bn_t operator+(const bn_t& b1, const bn_t& b2);
bn_t operator-(const bn_t& b1, const bn_t& b2);
bn_t operator*(const bn_t& b1, const bn_t& b2);
bn_t operator/(const bn_t& b1, const bn_t& b2);
bn_t operator%(const bn_t& b1, const mod_t& b2);
bn_t operator%(const bn_t& b1, const bn_t& b2);
int operator%(const bn_t& b1, int b2);
bn_t operator-(const bn_t& b1);

// In MODULO, these overloads and their compound forms require |int64_t(b2)| < the modulus.
// They use mod_t::from_small_int, not general reduction, even inside vartime_scope_t.
// Outside MODULO, ordinary signed integer arithmetic is unchanged.
bn_t operator+(const bn_t& b1, int b2);
bn_t operator-(const bn_t& b1, int b2);
bn_t operator*(const bn_t& b1, int b2);
bn_t operator/(const bn_t& b1, int b2);

error_t check_closed_range(const bn_t& min, const bn_t& x, const bn_t& max);      // min <= x <= max
error_t check_right_open_range(const bn_t& min, const bn_t& x, const bn_t& max);  // min <= x < max
error_t check_open_range(const bn_t& min, const bn_t& x, const bn_t& max);        // min <  x < max

}  // namespace coinbase::crypto
