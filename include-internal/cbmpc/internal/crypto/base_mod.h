#pragma once

#include <cbmpc/internal/crypto/base_bn.h>
#include <cbmpc/internal/crypto/base_bn256.h>

namespace coinbase::crypto {

// This is a dangerous function and should be used only if you know what are you doing!
class vartime_scope_t {
 public:
  vartime_scope_t();
  ~vartime_scope_t();

  vartime_scope_t(const vartime_scope_t&) = delete;
  vartime_scope_t& operator=(const vartime_scope_t&) = delete;
  vartime_scope_t(vartime_scope_t&&) = delete;
  vartime_scope_t& operator=(vartime_scope_t&&) = delete;
};

bool is_vartime_scope();

#define CBMPC_EVAL_VARTIME(expr)                           \
  ([&]() {                                                 \
    coinbase::crypto::vartime_scope_t cbmpc_vartime_scope; \
    return (expr);                                         \
  }())

class mod_t {
 public:
  inline static constexpr int MAX_MODULUS_BITS = 8192;

  mod_t();
  ~mod_t();

  mod_t(const mod_t& src);
  mod_t(mod_t&& src);

  mod_t& operator=(const mod_t& src);
  mod_t& operator=(mod_t&& src);

  mod_t(const bn_t& m) { init(m, montgomery_mode_e::init_allowed, barrett_mode_e::init_allowed); }
  // Explicit initialization is one-shot; assignment replaces the complete value and its caches.
  void init_barrett(const bn_t& m) {
    cb_assert(!mont && !barrett_is_initialized() && "modulus already initialized");
    init(m, montgomery_mode_e::no_init, barrett_mode_e::init_enforced);
  }
  void convert(coinbase::converter_t&);
  static bool is_valid_modulus(const bn_t& m);
  static bool is_valid_barrett_modulus(const bn_t& m);

  // add/sub/neg/mul, including output-parameter and in-place forms, require operands
  // in [0, m), except that long vartime paths retain normalization. The raw256 paths
  // require reduced operands even inside vartime_scope_t. Callers must establish
  // these invariants and validate untrusted inputs at protocol/API boundaries in Release.
  // Debug checks are diagnostics only: Release fast paths may silently return incorrect
  // results for invalid operands. Do not rely on rejection being identical across paths.
  void add(bn_t& r, const bn_t& a, const bn_t& b) const {
    if (is_256bit() && a.is_256bit() && b.is_256bit()) {
      debug_check(a);
      debug_check(b);
      add_mod_raw256(r.alloc256(), a.w, b.w, m.w);
    } else
      _add_long(r, a, b);
  }
  bn_t add(const bn_t& a, const bn_t& b) const {
    bn_t r;
    add(r, a, b);
    return r;
  }
  void sub(bn_t& r, const bn_t& a, const bn_t& b) const {
    if (is_256bit() && a.is_256bit() && b.is_256bit()) {
      debug_check(a);
      debug_check(b);
      sub_mod_raw256(r.alloc256(), a.w, b.w, m.w);
    } else
      _sub_long(r, a, b);
  }
  bn_t sub(const bn_t& a, const bn_t& b) const {
    bn_t r;
    sub(r, a, b);
    return r;
  }
  bn_t neg(const bn_t& a) const {
    bn_t r;
    if (is_256bit() && a.is_256bit()) {
      debug_check(a);
      neg_mod_raw256(r.alloc256(), a.w, m.w);
    } else
      _neg_long(r, a);
    return r;
  }
  void mul(bn_t& r, const bn_t& a, const bn_t& b) const {
    if (is_256bit() && m.significant_limbs() == 4 && a.is_256bit() && b.is_256bit()) {
      debug_check(a);
      debug_check(b);
      mul_mod_raw256(r.alloc256(), a.w, b.w, m.w, mu.limbs());
    } else
      _mul_long(r, a, b);
  }
  bn_t mul(const bn_t& a, const bn_t& b) const {
    bn_t r;
    mul(r, a, b);
    return r;
  }

  void add_in_place(bn_t& a, const bn_t& b) const { add(a, a, b); }
  void sub_in_place(bn_t& a, const bn_t& b) const { sub(a, a, b); }
  void mul_in_place(bn_t& a, const bn_t& b) const { mul(a, a, b); }

  bn_t div(const bn_t& a, const bn_t& b) const;
  bn_t inv(const bn_t& a) const { return a.mod_inv(m); }
  bn_t pow(const bn_t& x, const bn_t& e) const;

  // Outside vartime_scope_t, a must be nonnegative, but need not be reduced to [0, m).
  // This is not signed normalization. Negative inputs are rejected with cb_assert in all builds.
  // Inside vartime_scope_t, reduction instead retains signed remainder semantics.
  // The same contract applies to bn_t remainder operators (% and %=).
  bn_t mod(const bn_t& a) const {
    bn_t r;
    _mod(r, a);
    return r;
  }
  // Require an explicit bn_t for reduction instead of silently changing signed-int semantics.
  bn_t mod(int a) const = delete;

  // Signed operand conversion, not general reduction: |int64_t(a)| must be less than m,
  // even in vartime_scope_t. Violations are rejected with cb_assert in all builds.
  bn_t from_small_int(int a) const {
    // Cheap check: any modulus wider than one limb exceeds every int magnitude.
    const uint64_t magnitude = a < 0 ? static_cast<uint64_t>(-static_cast<int64_t>(a)) : static_cast<uint64_t>(a);
    cb_assert((m.significant_limbs() > 1 || magnitude < m.limbs()[0]) &&
              "small integer magnitude must be less than modulus");
    // NOTE: Avoid `-INT_MIN` signed overflow / UB when `a == INT_MIN`.
    if (a >= 0) return bn_t(a);
    bn_t tmp;
    tmp.set_int64(-static_cast<int64_t>(a));
    return neg(tmp);
  }

  static bool coprime(const bn_t& a, const mod_t& m);

  bn_t rand() const;

  operator const bn_t&() const { return m; }
  bool is_valid() const { return mont != nullptr; }
  bool barrett_is_initialized() const { return !mu.is_zero(); }
  int get_bin_size() const { return m.get_bin_size(); }
  int get_bits_count() const { return m.get_bits_count(); }

  bool operator==(const bn_t& val) const { return m == val; }
  bool operator!=(const bn_t& val) const { return m != val; }
  bool operator>(const bn_t& val) const { return m > val; }
  bool operator<(const bn_t& val) const { return m < val; }
  bool operator>=(const bn_t& val) const { return m >= val; }
  bool operator<=(const bn_t& val) const { return m <= val; }
  bool operator==(int val) const { return m == val; }
  bool operator!=(int val) const { return m != val; }
  bool operator>(int val) const { return m > val; }
  bool operator<(int val) const { return m < val; }
  bool operator>=(int val) const { return m >= val; }
  bool operator<=(int val) const { return m <= val; }
  bn_t operator<<(int val2) const { return m << val2; }
  bn_t operator>>(int val2) const { return m >> val2; }

  bool is_in_range(const bn_t& a) const;

  bn_t to_mont(const bn_t& x) const;
  bn_t from_mont(const bn_t& x) const;
  bn_t mul_mont(const bn_t& x, const bn_t& y) const;

  BN_MONT_CTX* get_mont_ctx() const { return mont; }
  const bn_t& value() const { return m; }
  const bn_t& get_barrett_mu() const { return mu; }

 private:
  friend class bn_t;

  bn_t m;
  bn_t mu;
  BN_MONT_CTX* mont = nullptr;

  enum class montgomery_mode_e { no_init, init_allowed, init_enforced };
  enum class barrett_mode_e { no_init, init_allowed, init_enforced };

  void init(const bn_t& m, montgomery_mode_e mont_mode, barrett_mode_e barrett_mode);
  void check(const bn_t& a) const;
  // Vartime scopes do not relax raw256 input preconditions. Keep these assertions
  // debug-only so misuse is diagnosed without adding validation work to Release hot paths.
  void debug_check(const bn_t& a) const {
#ifdef _DEBUG
    check(a);
#endif
  }

  void _add_long(bn_t& r, const bn_t& a, const bn_t& b) const;
  void _sub_long(bn_t& r, const bn_t& a, const bn_t& b) const;
  void _neg_long(bn_t& r, const bn_t& a) const;
  void _mul_long(bn_t& r, const bn_t& a, const bn_t& b) const;

  bool is_256bit() const { return m.is_256bit(); }
  void _inv(bn_t& r, const bn_t& a) const;
  void barrett_reduce(bn_t& r, const BIGNUM& a) const;
  void _mod(bn_t& r, const bn_t& a) const;
};

// clang-format off
inline const mod_t LARGEST_PRIME_MOD_2048 = bn_t::from_string("64634012142622014601429753377339903920888205339430968064260690855049310277735781786394402823045826927377435921843796038988239118300981842190176304772896566241261754734601992183500395500779304213592115276768135136553584437285239512323676188676952340941163291704072610085775151783082131617215104798247860771043828666779336684841369949573129138989712352070652644116155611318662052385416920628300517185728354233451887207436923714715196702304603291808807395226466574462454251369421640419450314203453862646939357085161313395870091994536705997276431050332778874671087204270866459209290636957209904296387111707222119192459863");
// clang-format on

extern "C" int bn_mod_add_fixed_top(BIGNUM* r, const BIGNUM* a, const BIGNUM* b, const BIGNUM* m);
extern "C" int bn_mod_sub_fixed_top(BIGNUM* r, const BIGNUM* a, const BIGNUM* b, const BIGNUM* m);
extern "C" void bn_mul_normal(BN_ULONG* r, const BN_ULONG* a, int na, const BN_ULONG* b, int nb);
extern "C" BN_ULONG bn_sub_words(BN_ULONG* r, const BN_ULONG* a, const BN_ULONG* b, int n);
extern "C" BIGNUM* bn_wexpand(BIGNUM* a, int words);

}  // namespace coinbase::crypto
