#include <array>
#include <cstddef>
#include <gtest/gtest.h>
#include <sstream>
#include <string>
#include <vector>

#include <cbmpc/internal/crypto/base.h>

using namespace coinbase;
using namespace coinbase::crypto;

namespace {

// ---------------------------------------------------------------------------
// Test-vector data (embedded)
// ---------------------------------------------------------------------------
//
// The *.vec / *.txt vectors are compiled directly into the test binary with
// `#embed`, so the test has no runtime dependency on the source tree or a
// working directory. The files are resolved relative to this source file (like
// `#include "..."`), so no extra include path is needed.
//
// `#embed` is a C23 preprocessor directive that Clang/GCC also accept in C++
// mode as an extension; silence the pedantic diagnostic so it builds under
// `-Werror`. (It requires Clang >= 19 / GCC >= 15.)
#if defined(__clang__)
#pragma clang diagnostic push
#pragma clang diagnostic ignored "-Wc23-extensions"
#endif

// One embedded byte array per vector file.
static const unsigned char kv_add_vec[] = {
#embed "add.vec"
};
static const unsigned char kv_sum_txt[] = {
#embed "sum.txt"
};
static const unsigned char kv_sub_vec[] = {
#embed "sub.vec"
};
static const unsigned char kv_div_vec[] = {
#embed "div.vec"
};
static const unsigned char kv_div_txt[] = {
#embed "div.txt"
};
static const unsigned char kv_mod_vec[] = {
#embed "mod.vec"
};
static const unsigned char kv_mul_vec[] = {
#embed "mul.vec"
};
static const unsigned char kv_product_txt[] = {
#embed "product.txt"
};
static const unsigned char kv_square_txt[] = {
#embed "square.txt"
};
static const unsigned char kv_sqr_vec[] = {
#embed "sqr.vec"
};
static const unsigned char kv_rshift_vec[] = {
#embed "rshift.vec"
};
static const unsigned char kv_rshift_txt[] = {
#embed "rshift.txt"
};
static const unsigned char kv_lshift_vec[] = {
#embed "lshift.vec"
};
static const unsigned char kv_lshift1_txt[] = {
#embed "lshift1.txt"
};
static const unsigned char kv_lshift_txt[] = {
#embed "lshift.txt"
};
static const unsigned char kv_jacobi_vec[] = {
#embed "jacobi.vec"
};
static const unsigned char kv_gcd_vec[] = {
#embed "gcd.vec"
};
static const unsigned char kv_gcd_txt[] = {
#embed "gcd.txt"
};
static const unsigned char kv_invmod_vec[] = {
#embed "invmod.vec"
};
static const unsigned char kv_invmod_txt[] = {
#embed "invmod.txt"
};
static const unsigned char kv_powmod_vec[] = {
#embed "powmod.vec"
};
static const unsigned char kv_powmod_txt[] = {
#embed "powmod.txt"
};
static const unsigned char kv_mulmod_txt[] = {
#embed "mulmod.txt"
};
static const unsigned char kv_prime_vec[] = {
#embed "prime.vec"
};
static const unsigned char kv_notprime_vec[] = {
#embed "notprime.vec"
};

#if defined(__clang__)
#pragma clang diagnostic pop
#endif

// Encoding of a test-vector file, used as the `test_vector_t` template argument:
//   ossl -> *.vec: this project's own decimal / 0x-hex encoding
//   bssl -> *.txt: BoringSSL encoding (raw hex, no 0x prefix)
constexpr bool ossl = false;
constexpr bool bssl = true;

template <bool is_bssl = ossl>
class test_vector_t {
 public:
  test_vector_t(const unsigned char* data, size_t size) {
    std::stringstream ss(std::string(reinterpret_cast<const char*>(data), size));
    std::string s;
    while (std::getline(ss, s)) {
      if (!s.empty() && s.back() == '\r') s.pop_back();  // tolerate CRLF
      if (s.empty() || s[0] == '#') continue;
      const auto eq = s.find(" = ");
      if (eq == std::string::npos) continue;
      size_t pos = eq + 3;
      bool negative = false;
      if (pos < s.size() && s[pos] == '-') {
        negative = true;
        pos++;
      }
      bn_t x;
      if constexpr (is_bssl) {
        x = bn_t::from_hex(s.substr(pos).c_str());
      } else if (pos + 2 <= s.length() && s[pos] == '0' && s[pos + 1] == 'x') {
        x = bn_t::from_hex(s.substr(pos + 2).c_str());
      } else {
        x = bn_t::from_string(s.substr(pos).c_str());
      }
      if (negative) x = -x;
      lines.push_back(x);
    }
  }

  bool end() const { return index == int(lines.size()); }

  template <int args_count>
  std::array<bn_t, args_count> get_next() {
    std::array<bn_t, args_count> out;
    for (int i = 0; i < args_count; i++) out[i] = lines[index++];
    return out;
  }

 private:
  std::vector<bn_t> lines;
  int index = 0;
};

// ---------------------------------------------------------------------------
// Small helpers filling in for APIs that live elsewhere in the reference code
// ---------------------------------------------------------------------------

bn_t bn_abs(const bn_t& x) { return x.sign() < 0 ? -x : x; }

}  // namespace

// ---------------------------------------------------------------------------
// Tests
// ---------------------------------------------------------------------------

TEST(Math, Add) {
  {
    test_vector_t<ossl> tv(kv_add_vec, sizeof(kv_add_vec));
    while (!tv.end()) {
      auto [in1, in2, out] = tv.get_next<3>();
      EXPECT_EQ(in1 + in2, out);
      vartime_scope_t vt;
      EXPECT_EQ(in1 + in2, out);
    }
  }
  {
    test_vector_t<bssl> tv(kv_sum_txt, sizeof(kv_sum_txt));
    while (!tv.end()) {
      auto [out, in1, in2] = tv.get_next<3>();
      EXPECT_EQ(in1 + in2, out);
      vartime_scope_t vt;
      EXPECT_EQ(in1 + in2, out);
    }
  }
}

TEST(Math, Sub) {
  test_vector_t<ossl> tv(kv_sub_vec, sizeof(kv_sub_vec));
  while (!tv.end()) {
    auto [in1, in2, out] = tv.get_next<3>();
    EXPECT_EQ(in1 - in2, out);
    vartime_scope_t vt;
    EXPECT_EQ(in1 - in2, out);
  }
}

TEST(Math, Div) {
  {
    test_vector_t<ossl> tv(kv_div_vec, sizeof(kv_div_vec));
    while (!tv.end()) {
      auto [in1, in2, out] = tv.get_next<3>();
      if (in1.sign() > 0 && in2.sign() > 0) {
        vartime_scope_t vt;
        EXPECT_EQ(in1 / in2, out);
      }
    }
  }
  {
    test_vector_t<bssl> tv(kv_div_txt, sizeof(kv_div_txt));
    while (!tv.end()) {
      auto [out1, out2, in1, in2] = tv.get_next<4>();
      if (in1.sign() > 0 && in2.sign() > 0) {
        vartime_scope_t vt;
        EXPECT_EQ(in1 / in2, out1);
        EXPECT_EQ(in1 % in2, out2);
      }
    }
  }
}

TEST(Math, Mod) {
  test_vector_t<ossl> tv(kv_mod_vec, sizeof(kv_mod_vec));
  while (!tv.end()) {
    auto [in1, in2, out] = tv.get_next<3>();
    if (in1.sign() > 0 && in2.sign() > 0) {
      if (mod_t::is_valid_barrett_modulus(in2)) EXPECT_EQ(in1 % in2, out);
      {
        vartime_scope_t vt;
        EXPECT_EQ(in1 % in2, out);
      }
      // mod_t() initializes Montgomery, which requires an odd modulus.
      if (in2.is_odd()) EXPECT_EQ(in1 % mod_t(in2), out);
    }
  }
}

TEST(Math, Mul) {
  {
    test_vector_t<ossl> tv(kv_mul_vec, sizeof(kv_mul_vec));
    while (!tv.end()) {
      auto [in1, in2, out] = tv.get_next<3>();
      EXPECT_EQ(in1 * in2, out);
      vartime_scope_t vt;
      EXPECT_EQ(in1 * in2, out);
    }
  }
  {
    test_vector_t<bssl> tv(kv_product_txt, sizeof(kv_product_txt));
    while (!tv.end()) {
      auto [out, in1, in2] = tv.get_next<3>();
      EXPECT_EQ(in1 * in2, out);
      vartime_scope_t vt;
      EXPECT_EQ(in1 * in2, out);
    }
  }
  {
    test_vector_t<bssl> tv(kv_square_txt, sizeof(kv_square_txt));
    while (!tv.end()) {
      auto [out, in1] = tv.get_next<2>();
      EXPECT_EQ(in1 * in1, out);
      vartime_scope_t vt;
      EXPECT_EQ(in1 * in1, out);
    }
  }
}

TEST(Math, Sqr) {
  test_vector_t<ossl> tv(kv_sqr_vec, sizeof(kv_sqr_vec));
  while (!tv.end()) {
    auto [in, out] = tv.get_next<2>();
    EXPECT_EQ(in * in, out);
    vartime_scope_t vt;
    EXPECT_EQ(in * in, out);
  }
}

TEST(Math, Rshift) {
  {
    test_vector_t<ossl> tv(kv_rshift_vec, sizeof(kv_rshift_vec));
    while (!tv.end()) {
      auto [in1, in2, out] = tv.get_next<3>();
      EXPECT_EQ(in1 >> int(in2), out);
    }
  }
  {
    test_vector_t<bssl> tv(kv_rshift_txt, sizeof(kv_rshift_txt));
    while (!tv.end()) {
      auto [out, in1, in2] = tv.get_next<3>();
      EXPECT_EQ(in1 >> int(in2), out);
    }
  }
}

TEST(Math, Lshift) {
  {
    test_vector_t<ossl> tv(kv_lshift_vec, sizeof(kv_lshift_vec));
    while (!tv.end()) {
      auto [in1, in2, out] = tv.get_next<3>();
      EXPECT_EQ(in1 << int(in2), out);
    }
  }
  {
    test_vector_t<bssl> tv(kv_lshift1_txt, sizeof(kv_lshift1_txt));
    while (!tv.end()) {
      auto [out, in1] = tv.get_next<2>();
      EXPECT_EQ(in1 << 1, out);
    }
  }
  {
    test_vector_t<bssl> tv(kv_lshift_txt, sizeof(kv_lshift_txt));
    while (!tv.end()) {
      auto [out, in1, in2] = tv.get_next<3>();
      EXPECT_EQ(in1 << int(in2), out);
    }
  }
}

TEST(Math, Jacobi) {
  test_vector_t<ossl> tv(kv_jacobi_vec, sizeof(kv_jacobi_vec));
  while (!tv.end()) {
    auto [in1, in2, out] = tv.get_next<3>();
    EXPECT_EQ(bn_t::jacobi(in1, in2), int(out));
  }
}

TEST(Math, Gcd) {
  {
    test_vector_t<ossl> tv(kv_gcd_vec, sizeof(kv_gcd_vec));
    while (!tv.end()) {
      auto [in1, in2, out] = tv.get_next<3>();
      if (in1 == 0 || in2 == 0) continue;
      EXPECT_EQ(bn_t::gcd(in1, in2), out);
      vartime_scope_t vt;
      EXPECT_EQ(bn_t::gcd(in1, in2), out);
    }
  }
  {
    test_vector_t<bssl> tv(kv_gcd_txt, sizeof(kv_gcd_txt));
    while (!tv.end()) {
      auto [out, in1, in2, dummy] = tv.get_next<4>();
      (void)dummy;
      if (in1 == 0 || in2 == 0) continue;
      EXPECT_EQ(bn_t::gcd(in1, in2), out);
      vartime_scope_t vt;
      EXPECT_EQ(bn_t::gcd(in1, in2), out);
    }
  }
}

TEST(Math, InvMod) {
  {
    test_vector_t<ossl> tv(kv_invmod_vec, sizeof(kv_invmod_vec));
    while (!tv.end()) {
      auto [in1, in2, out] = tv.get_next<3>();
      if (out == 0) continue;
      if (!in2.is_odd()) continue;

      mod_t m(in2);
      bn_t a;
      // inv() (const-time) requires a reduced, non-negative input in [0, m).
      {
        vartime_scope_t vt;
        a = in1 % m;
        if (a < 0) a += in2;
      }
      // Constant-time inverse (safegcd): deterministic and valid for any odd
      // modulus, including the tiny ones in these vectors.
      bn_t test = m.inv(a);
      EXPECT_EQ(test, out);
    }
  }
  {
    test_vector_t<bssl> tv(kv_invmod_txt, sizeof(kv_invmod_txt));
    while (!tv.end()) {
      auto [out, in1, in2] = tv.get_next<3>();
      if (out == 0) continue;
      if (!in2.is_odd()) continue;

      mod_t m(in2);
      bn_t a;
      {
        vartime_scope_t vt;
        a = in1 % m;
        if (a < 0) a += in2;
      }
      bn_t test = m.inv(a);
      EXPECT_EQ(test, out);
    }
  }
}

TEST(Math, PowMod) {
  {
    test_vector_t<ossl> tv(kv_powmod_vec, sizeof(kv_powmod_vec));
    while (!tv.end()) {
      auto [base, exp, mod, out] = tv.get_next<4>();
      if (!mod.is_odd() || mod <= 1) continue;  // mod == 1 is a valid Montgomery but invalid Barrett modulus
      mod_t m(mod);
      {
        vartime_scope_t vt;
        base = base % m;
      }
      bn_t test;
      MODULO(m) test = base.pow(exp);
      EXPECT_EQ(test, out);
    }
  }
  {
    test_vector_t<bssl> tv(kv_powmod_txt, sizeof(kv_powmod_txt));
    while (!tv.end()) {
      auto [out, base, exp, mod] = tv.get_next<4>();
      if (!mod.is_odd() || mod <= 1) continue;  // mod == 1 is a valid Montgomery but invalid Barrett modulus
      mod_t m(mod);
      {
        vartime_scope_t vt;
        if (base < 0) base += mod * (bn_abs(base) / mod + 1);
        base = base % m;
      }
      bn_t test;
      MODULO(m) test = base.pow(exp);
      EXPECT_EQ(test, out);
    }
  }
}

TEST(Math, MulMod) {
  test_vector_t<bssl> tv(kv_mulmod_txt, sizeof(kv_mulmod_txt));
  while (!tv.end()) {
    auto [out, a, b, mod] = tv.get_next<4>();

    {
      vartime_scope_t vt;
      if (a < 0) a += mod * (bn_abs(a) / mod + 1);
      if (b < 0) b += mod * (bn_abs(b) / mod + 1);
      ASSERT_TRUE(a >= 0);
      ASSERT_TRUE(b >= 0);
      EXPECT_EQ((a * b) % mod, out);
    }

    if (!mod.is_odd()) continue;

    mod_t m(mod);
    a %= m;
    b %= m;

    bn_t test;
    MODULO(m) test = a * b;
    EXPECT_EQ(test, out);
    if (a == b) {
      MODULO(m) test = a * a;
      EXPECT_EQ(test, out);
    }
  }
}

TEST(Math, Prime) {
  {
    test_vector_t<ossl> tv(kv_prime_vec, sizeof(kv_prime_vec));
    while (!tv.end()) {
      bn_t x = tv.get_next<1>()[0];
      EXPECT_TRUE(x.prime());
    }
  }
  {
    test_vector_t<ossl> tv(kv_notprime_vec, sizeof(kv_notprime_vec));
    while (!tv.end()) {
      bn_t x = tv.get_next<1>()[0];
      EXPECT_FALSE(x.prime());
    }
  }
}

// sqrt_mod has no direct equivalent in this project's public bn_t API yet, so the
// sqrtmod.vec / sqrtmod.txt vectors are retained but not exercised.
TEST(Math, DISABLED_SqrtMod) { GTEST_SKIP() << "bn_t has no sqrt_mod equivalent in cb-mpc"; }
