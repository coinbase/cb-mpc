#include <gtest/gtest.h>

#include <cbmpc/internal/protocol/random_vole.h>

#include "utils/test_macros.h"

using namespace coinbase;
using namespace coinbase::mpc;

namespace {

TEST(RVOLE, OT_BASED) {
  const mod_t& q = crypto::curve_secp256k1.order();
  const int n = 2;
  std::vector<bn_t> b_in(n);
  for (int i = 0; i < n; i++) b_in[i] = bn_t::rand(q);

  buf_t sid = crypto::gen_random(32);
  bn_t a_in;
  std::vector<bn_t> a_out, b_out;

  ot_rvole_2p_t ctx1, ctx2;
  ot_rvole_2p_t::msg0_t msg0;
  ot_rvole_2p_t::msg1_t msg1;
  ot_rvole_2p_t::msg2_t msg2;

  EXPECT_OK(ctx2.step0_P2_to_P1(sid, msg0));
  EXPECT_OK(ctx1.step1_P1_to_P2(msg0, sid, q, a_in, msg1));
  EXPECT_OK(ctx2.step2_P2_to_P1(msg1, q, b_in, b_out, msg2));
  EXPECT_OK(ctx1.output_P1(msg2, n, a_out));

  for (int i = 0; i < n; i++) {
    MODULO(q) EXPECT_EQ(a_out[i] + b_out[i], a_in * b_in[i]);
  }
}

TEST(RVOLE, RejectsWrongBTildeInnerSize) {
  const mod_t& q = crypto::curve_secp256k1.order();
  const int n = 2;
  std::vector<bn_t> b_in(n);
  for (int i = 0; i < n; i++) b_in[i] = bn_t::rand(q);

  buf_t sid = crypto::gen_random(32);
  bn_t a_in;
  std::vector<bn_t> b_out;

  ot_rvole_2p_t ctx1, ctx2;
  ot_rvole_2p_t::msg0_t msg0;
  ot_rvole_2p_t::msg1_t msg1;
  ot_rvole_2p_t::msg2_t msg2;

  ASSERT_OK(ctx2.step0_P2_to_P1(sid, msg0));
  ASSERT_OK(ctx1.step1_P1_to_P2(msg0, sid, q, a_in, msg1));
  ASSERT_OK(ctx2.step2_P2_to_P1(msg1, q, b_in, b_out, msg2));

  msg2.b_tilde[0].pop_back();
  std::vector<bn_t> a_out;
  EXPECT_ER_MSG(ctx1.output_P1(msg2, n, a_out), "wrong b_tilde[j] size");
}

TEST(RVOLE, RejectsOutOfRangeEtaWithoutThrowing) {
  const mod_t& q = crypto::curve_secp256k1.order();
  const int n = 2;
  std::vector<bn_t> b_in(n);
  for (int i = 0; i < n; i++) b_in[i] = bn_t::rand(q);

  buf_t sid = crypto::gen_random(32);
  bn_t a_in;
  std::vector<bn_t> b_out;

  ot_rvole_2p_t ctx1, ctx2;
  ot_rvole_2p_t::msg0_t msg0;
  ot_rvole_2p_t::msg1_t msg1;
  ot_rvole_2p_t::msg2_t msg2;

  ASSERT_OK(ctx2.step0_P2_to_P1(sid, msg0));
  ASSERT_OK(ctx1.step1_P1_to_P2(msg0, sid, q, a_in, msg1));
  ASSERT_OK(ctx2.step2_P2_to_P1(msg1, q, b_in, b_out, msg2));

  std::vector<bn_t> invalid_eta = {bn_t(-1), q.value(), bn_t(1) << 264};
  for (const bn_t& value : invalid_eta) {
    ot_rvole_2p_t::msg2_t malformed_msg2 = msg2;
    malformed_msg2.eta[0] = value;

    error_t rv = UNINITIALIZED_ERROR;
    std::vector<bn_t> a_out;
    EXPECT_NO_THROW(rv = ctx1.output_P1(malformed_msg2, n, a_out));
    EXPECT_EQ(rv, E_CRYPTO);
    EXPECT_TRUE(a_out.empty());
  }
}

TEST(RVOLE, RejectsNonCanonicalFieldElements) {
  const mod_t& q = crypto::curve_secp256k1.order();
  const int n = 2;
  std::vector<bn_t> b_in(n);
  for (int i = 0; i < n; i++) b_in[i] = bn_t::rand(q);

  buf_t sid = crypto::gen_random(32);
  bn_t a_in;

  ot_rvole_2p_t ctx1, ctx2;
  ot_rvole_2p_t::msg0_t msg0;
  ot_rvole_2p_t::msg1_t msg1;
  ot_rvole_2p_t::msg2_t msg2;

  ASSERT_OK(ctx2.step0_P2_to_P1(sid, msg0));
  ASSERT_OK(ctx1.step1_P1_to_P2(msg0, sid, q, a_in, msg1));

  const std::vector<bn_t> non_canonical = {bn_t(-1), q.value(), (bn_t(1) << 256) - 1, bn_t(1) << 264};

  // P2 must reject a g_j outside [0, q) before using it.
  for (const auto& value : non_canonical) {
    ot_rvole_2p_t::msg1_t malformed_msg1 = msg1;
    malformed_msg1.g[0] = value;

    error_t rv = UNINITIALIZED_ERROR;
    std::vector<bn_t> b_out;
    ot_rvole_2p_t::msg2_t unused;
    EXPECT_NO_THROW(rv = ctx2.step2_P2_to_P1(malformed_msg1, q, b_in, b_out, unused));
    EXPECT_EQ(rv, E_CRYPTO);
  }

  std::vector<bn_t> b_out;
  ASSERT_OK(ctx2.step2_P2_to_P1(msg1, q, b_in, b_out, msg2));

  // P1 must reject a b_tilde entry outside [0, q) before using it.
  for (const auto& value : non_canonical) {
    ot_rvole_2p_t::msg2_t malformed_msg2 = msg2;
    malformed_msg2.b_tilde[0][0] = value;

    error_t rv = UNINITIALIZED_ERROR;
    std::vector<bn_t> a_out;
    EXPECT_NO_THROW(rv = ctx1.output_P1(malformed_msg2, n, a_out));
    EXPECT_EQ(rv, E_CRYPTO);
    EXPECT_TRUE(a_out.empty());
  }

  // The untampered messages still complete the RVOLE correctly.
  std::vector<bn_t> a_out;
  ASSERT_OK(ctx1.output_P1(msg2, n, a_out));
  for (int i = 0; i < n; i++) {
    MODULO(q) EXPECT_EQ(a_out[i] + b_out[i], a_in * b_in[i]);
  }
}

}  // namespace
