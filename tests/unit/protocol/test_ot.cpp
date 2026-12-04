#include <gtest/gtest.h>

#include <cbmpc/internal/crypto/base.h>
#include <cbmpc/internal/crypto/ro.h>
#include <cbmpc/internal/protocol/ot.h>

#include "utils/test_macros.h"

using namespace coinbase;
using namespace coinbase::mpc;

namespace {

TEST(OT_Base, PVW) {
  const int u = 256;
  base_ot_protocol_pvw_ctx_t ot;
  bits_t b = crypto::gen_random_bits(u);
  std::vector<buf_t> x0, x1, x_out;
  x0.resize(u);
  x1.resize(u);
  for (int j = 0; j < u; ++j) {
    x0[j] = crypto::gen_random(16);
    x1[j] = crypto::gen_random(16);
  }
  ot.sid = crypto::gen_random(16);
  EXPECT_OK(ot.step1_R2S(b));
  EXPECT_OK(ot.step2_S2R(x0, x1));
  EXPECT_OK(ot.output_R(x_out));
  for (int j = 0; j < u; ++j) {
    buf_t x_truth = b[j] ? x1[j] : x0[j];
    EXPECT_EQ(x_truth, x_out[j]);
  }
}

TEST(OT_Base, RejectsMalformedVLengths) {
  const int u = 4;
  base_ot_protocol_pvw_ctx_t ot;
  bits_t b = crypto::gen_random_bits(u);
  std::vector<buf_t> x0(u), x1(u), x_out;
  for (int j = 0; j < u; ++j) {
    x0[j] = crypto::gen_random(16);
    x1[j] = crypto::gen_random(16);
  }
  ot.sid = crypto::gen_random(16);
  EXPECT_OK(ot.step1_R2S(b));
  EXPECT_OK(ot.step2_S2R(x0, x1));

  ot.V0[0] = buf_t(8);
  EXPECT_NE(ot.output_R(x_out), SUCCESS);

  EXPECT_OK(ot.step2_S2R(x0, x1));
  ot.V1[0] = buf_t(8);
  EXPECT_NE(ot.output_R(x_out), SUCCESS);

  EXPECT_OK(ot.step2_S2R(x0, x1));
  ot.V0[0] = buf_t(16);
  ot.V1[0] = buf_t(8);
  EXPECT_NE(ot.output_R(x_out), SUCCESS);
}

TEST(OT_Base, RejectsMalformedSenderInputs) {
  base_ot_protocol_pvw_ctx_t ot;
  bits_t b = crypto::gen_random_bits(1);
  std::vector<buf_t> x0 = {crypto::gen_random(16)};
  std::vector<buf_t> x1 = {buf_t(8)};
  ot.sid = crypto::gen_random(16);
  EXPECT_OK(ot.step1_R2S(b));
  EXPECT_NE(ot.step2_S2R(x0, x1), SUCCESS);
}

TEST(OT_Helpers, MatrixAccessorsAndMessageTuples) {
  const int requested_cols = 17;
  h_matrix_256rows_t h_matrix;
  h_matrix.alloc(requested_cols);
  EXPECT_EQ(h_matrix.rows(), 256);
  EXPECT_EQ(h_matrix.cols(), coinbase::bytes_to_bits(coinbase::bits_to_bytes(requested_cols)));

  const buf_t row = crypto::gen_random(coinbase::bits_to_bytes(requested_cols));
  h_matrix.set_row(3, row);
  EXPECT_EQ(buf_t(h_matrix.get_row(3)), row);

  v_matrix_256cols_t v_matrix;
  v_matrix.alloc(2);
  crypto::gen_random(v_matrix[0]);
  crypto::gen_random(v_matrix[1]);
  const v_matrix_256cols_t& const_v_matrix = v_matrix;
  EXPECT_EQ(const_v_matrix.rows(), 2);
  EXPECT_EQ(const_v_matrix.cols(), 256);
  EXPECT_EQ(const_v_matrix[0], v_matrix[0]);
  EXPECT_EQ(const_v_matrix[1], v_matrix[1]);

  ot_ext_protocol_ctx_t ext;
  ext.w0 = {buf_t("w0")};
  ext.w1 = {buf_t("w1")};
  auto ext_msg2 = ext.msg2();
  EXPECT_EQ(std::get<0>(ext_msg2), ext.w0);
  EXPECT_EQ(std::get<1>(ext_msg2), ext.w1);

  ot_protocol_pvw_ctx_t full_ot;
  full_ot.ext.w0 = {buf_t("full-w0")};
  full_ot.ext.w1 = {buf_t("full-w1")};
  auto full_msg3 = full_ot.msg3();
  EXPECT_EQ(std::get<0>(full_msg3), full_ot.ext.w0);
  EXPECT_EQ(std::get<1>(full_msg3), full_ot.ext.w1);
}

TEST(OT_Extension, Main) {
  const int u = 256;
  const int m = 1 << 16;
  auto curve = crypto::curve_secp256k1;
  auto q = curve.order();
  ot_ext_protocol_ctx_t ot;
  bits_t s = crypto::gen_random_bits(u);
  std::vector<buf_t> sigma0, sigma1, sigma, x_out;
  sigma0.resize(u);
  sigma1.resize(u);
  sigma.resize(u);
  for (int j = 0; j < u; ++j) {
    sigma0[j] = crypto::gen_random(16);
    sigma1[j] = crypto::gen_random(16);
  }
  for (int j = 0; j < u; ++j) {
    sigma[j] = s[j] ? sigma1[j] : sigma0[j];
  }
  std::vector<buf_t> x0, x1;
  x0.resize(m);
  x1.resize(m);
  for (int j = 0; j < m; ++j) {
    x0[j] = crypto::gen_random(16);
    x1[j] = crypto::gen_random(16);
  }
  // Start of OT Extension
  std::vector<buf_t> x_bin;
  buf_t sid = crypto::gen_random(16);
  bits_t r = crypto::gen_random_bits(m);
  int l = x0[0].size() * 8;
  EXPECT_OK(ot.step1_R2S(sid, sigma0, sigma1, r, l));
  EXPECT_OK(ot.step2_S2R(sid, s, sigma, x0, x1));
  EXPECT_OK(ot.output_R(m, x_bin));

  for (int j = 0; j < m; ++j) {
    buf_t x = r[j] ? x1[j] : x0[j];
    EXPECT_EQ(x, x_bin[j]);
  }
}

TEST(OT_Extension, SenderOneInputRandom) {
  const int u = 256;
  const int m = 1 << 16;
  auto curve = crypto::curve_secp256k1;
  auto q = curve.order();
  ot_ext_protocol_ctx_t ot;
  bits_t s = crypto::gen_random_bits(u);
  std::vector<buf_t> sigma0, sigma1, sigma, x_out;
  sigma0.resize(u);
  sigma1.resize(u);
  sigma.resize(u);
  for (int j = 0; j < u; ++j) {
    sigma0[j] = crypto::gen_random(16);
    sigma1[j] = crypto::gen_random(16);
  }
  for (int j = 0; j < u; ++j) {
    sigma[j] = s[j] ? sigma1[j] : sigma0[j];
  }
  std::vector<bn_t> delta(m);
  for (int j = 0; j < m; ++j) delta[j] = bn_t::rand(q);
  // Start of OT Extension
  std::vector<bn_t> x0, x1;
  std::vector<buf_t> x_bin;
  buf_t sid = crypto::gen_random(16);
  bits_t r = crypto::gen_random_bits(m);
  int l = q.get_bits_count();

  EXPECT_OK(ot.step1_R2S(sid, sigma0, sigma1, r, l));
  EXPECT_OK(ot.step2_S2R_sender_one_input_random(sid, s, sigma, delta, q, x0, x1));
  EXPECT_OK(ot.output_R(m, x_bin));
  for (int j = 0; j < m; ++j) {
    bn_t x = r[j] ? x1[j] : x0[j];
    EXPECT_EQ(x, bn_t::from_bin(x_bin[j]));
    EXPECT_EQ(x1[j], (x0[j] + delta[j]) % q);
  }
}

TEST(OT_Extension, SenderRandom) {
  const int u = 256;
  const int m = 1 << 16;
  auto curve = crypto::curve_secp256k1;
  auto q = curve.order();
  ot_ext_protocol_ctx_t ot;
  bits_t s = crypto::gen_random_bits(u);
  std::vector<buf_t> sigma0, sigma1, sigma, x, x_out;
  sigma0.resize(u);
  sigma1.resize(u);
  sigma.resize(u);
  for (int j = 0; j < u; ++j) {
    sigma0[j] = crypto::gen_random(16);
    sigma1[j] = crypto::gen_random(16);
    x.push_back(crypto::gen_random(16));
  }
  for (int j = 0; j < u; ++j) {
    sigma[j] = s[j] ? sigma1[j] : sigma0[j];
  }
  std::vector<bn_t> delta(m);
  for (int j = 0; j < m; ++j) delta[j] = bn_t::rand(q);
  // Start of OT Extension
  std::vector<buf_t> x0_bin, x1_bin;
  buf_t sid = crypto::gen_random(16);
  bits_t r = crypto::gen_random_bits(m);
  int l = q.get_bits_count();

  EXPECT_OK(ot.sender_random_step1_R2S(sid, sigma0, sigma1, r, l, x));
  EXPECT_OK(ot.sender_random_output_S(sid, s, sigma, m, l, x0_bin, x1_bin));
  for (int j = 0; j < m; ++j) {
    EXPECT_EQ(r[j] ? x1_bin[j] : x0_bin[j], x[j]);
  }
}

TEST(OT, FullOT2P) {
  const int u = 256;
  const int m = 1 << 16;
  auto curve = crypto::curve_secp256k1;
  auto q = curve.order();
  int l = q.get_bits_count();
  bits_t r = crypto::gen_random_bits(m);

  std::vector<bn_t> x0, x1;
  x0.resize(m);
  x1.resize(m);
  for (int j = 0; j < m; ++j) {
    x0[j] = bn_t::rand(q);
    x1[j] = bn_t::rand(q);
  }

  // Start of OT
  std::vector<buf_t> x_bin;
  ot_protocol_pvw_ctx_t ot(curve);
  ot.base.sid = crypto::gen_random(16);
  EXPECT_OK(ot.step1_S2R());
  EXPECT_OK(ot.step2_R2S(r, l));
  EXPECT_OK(ot.step3_S2R(x0, x1, l));
  EXPECT_OK(ot.output_R(m, x_bin));
  for (int j = 0; j < m; ++j) {
    bn_t x = r[j] ? x1[j] : x0[j];
    EXPECT_EQ(x, bn_t::from_bin(x_bin[j]));
  }
}

TEST(OT, FullOT2PBnOutputWrapper) {
  const int m = 16;
  auto curve = crypto::curve_secp256k1;
  auto q = curve.order();
  int l = q.get_bits_count();
  bits_t r = crypto::gen_random_bits(m);

  std::vector<bn_t> x0(m), x1(m);
  for (int j = 0; j < m; ++j) {
    x0[j] = bn_t::rand(q);
    x1[j] = bn_t::rand(q);
  }

  std::vector<bn_t> x_out;
  ot_protocol_pvw_ctx_t ot(curve);
  ot.base.sid = crypto::gen_random(16);
  EXPECT_OK(ot.step1_S2R());
  EXPECT_OK(ot.step2_R2S(r, l));
  EXPECT_OK(ot.step3_S2R(x0, x1, l));
  EXPECT_OK(ot.output_R(m, x_out));
  ASSERT_EQ(x_out.size(), size_t(m));

  for (int j = 0; j < m; ++j) EXPECT_EQ(x_out[j], r[j] ? x1[j] : x0[j]);
}

TEST(OT, SenderOneInputRandomOT2P) {
  const int u = 256;
  const int m = 1 << 16;
  auto curve = crypto::curve_secp256k1;
  auto q = curve.order();
  int l = q.get_bits_count();
  bits_t r = crypto::gen_random_bits(m);

  std::vector<bn_t> x0, x1;
  std::vector<bn_t> delta(m);
  for (int j = 0; j < m; ++j) delta[j] = bn_t::rand(q);

  // Start of OT
  std::vector<buf_t> x_bin;
  ot_protocol_pvw_ctx_t ot(curve);
  ot.base.sid = crypto::gen_random(16);
  EXPECT_OK(ot.step1_S2R());
  EXPECT_OK(ot.step2_R2S(r, l));
  EXPECT_OK(ot.step3_S2R(delta, q, x0, x1));
  EXPECT_OK(ot.output_R(m, x_bin));
  for (int j = 0; j < m; ++j) {
    bn_t x = r[j] ? x1[j] : x0[j];
    EXPECT_EQ(x, bn_t::from_bin(x_bin[j]));
    EXPECT_EQ(x1[j], (x0[j] + delta[j]) % q);
  }
}

TEST(OT, RandomSender) {
  const int m = 1536;
  const int l = 128;

  std::vector<buf_t> x0(m);
  std::vector<buf_t> x1(m);

  for (int i = 0; i < m; i++) {
    x0[i] = crypto::gen_random(16);
    x1[i] = crypto::gen_random(16);
  }

  std::vector<buf_t> x;
  coinbase::bits_t r = crypto::gen_random_bits(m);
  buf_t sid = crypto::gen_random(32);

  mpc::ot_protocol_random_sender_ctx_t S, R;
  mpc::ot_protocol_random_sender_ctx_t::msg1_t msg1;
  mpc::ot_protocol_random_sender_ctx_t::msg2_t msg2;

  EXPECT_OK(S.step1_S2R(m, l, sid, msg1));
  EXPECT_OK(R.step2_R2S(msg1, r, l, sid, x, msg2));
  EXPECT_OK(S.output_S(msg2, x0, x1));

  // test
  for (int i = 0; i < m; i++) {
    buf_t xx = r[i] ? x1[i] : x0[i];
    EXPECT_EQ(xx, x[i]);
  }
}

}  // namespace
