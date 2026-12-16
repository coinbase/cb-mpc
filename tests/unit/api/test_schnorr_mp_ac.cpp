#include <gtest/gtest.h>
#include <memory>
#include <string>
#include <vector>

#include <cbmpc/api/schnorr_mp.h>
#include <cbmpc/core/access_structure.h>
#include <cbmpc/internal/core/log.h>
#include <cbmpc/internal/crypto/base_ecc_secp256k1.h>

#include "test_transport_harness.h"

namespace {

using coinbase::buf_t;
using coinbase::error_t;

using coinbase::api::curve_id;
using coinbase::api::job_mp_t;
using coinbase::api::party_idx_t;

using coinbase::testutils::mpc_net_context_t;
using coinbase::testutils::api_harness::failing_transport_t;
using coinbase::testutils::api_harness::local_api_transport_t;
using coinbase::testutils::api_harness::run_mp;

}  // namespace

TEST(ApiSchnorrMpAc, DkgRefreshSign4p) {
  constexpr int n = 4;

  std::vector<std::shared_ptr<mpc_net_context_t>> peers;
  peers.reserve(n);
  for (int i = 0; i < n; i++) peers.push_back(std::make_shared<mpc_net_context_t>(i));
  for (const auto& p : peers) p->init_with_peers(peers);

  std::vector<std::shared_ptr<local_api_transport_t>> transports;
  transports.reserve(n);
  for (const auto& p : peers) transports.push_back(std::make_shared<local_api_transport_t>(p));

  std::vector<std::string> names = {"p0", "p1", "p2", "p3"};
  std::vector<std::string_view> name_views;
  name_views.reserve(names.size());
  for (const auto& name : names) name_views.emplace_back(name);

  // THRESHOLD[2](p0, p1, p2, p3)
  const coinbase::api::access_structure_t ac =
      coinbase::api::access_structure_t::Threshold(2, {
                                                          coinbase::api::access_structure_t::leaf(names[0]),
                                                          coinbase::api::access_structure_t::leaf(names[1]),
                                                          coinbase::api::access_structure_t::leaf(names[2]),
                                                          coinbase::api::access_structure_t::leaf(names[3]),
                                                      });

  // Only p0 and p1 actively contribute to the DKG/refresh.
  const std::vector<std::string_view> quorum_party_names = {names[0], names[1]};

  std::vector<buf_t> key_blobs(n);
  std::vector<buf_t> sids(n);
  const buf_t sid_sentinel(coinbase::mem_t("caller-supplied-sid"));
  for (auto& sid : sids) sid = sid_sentinel;
  std::vector<error_t> rvs;

  run_mp(
      peers,
      [&](int i) {
        job_mp_t job{static_cast<party_idx_t>(i), name_views, *transports[static_cast<size_t>(i)]};
        return coinbase::api::schnorr_mp::dkg_ac(job, curve_id::secp256k1, sids[static_cast<size_t>(i)], ac,
                                                 quorum_party_names, key_blobs[static_cast<size_t>(i)]);
      },
      rvs);
  for (auto rv : rvs) ASSERT_EQ(rv, SUCCESS);
  EXPECT_NE(sids[0], sid_sentinel);
  for (int i = 1; i < n; i++) EXPECT_EQ(sids[0], sids[static_cast<size_t>(i)]);

  buf_t pub0;
  ASSERT_EQ(coinbase::api::schnorr_mp::get_public_key_compressed(key_blobs[0], pub0), SUCCESS);
  EXPECT_EQ(pub0.size(), 33);
  for (int i = 1; i < n; i++) {
    buf_t pub_i;
    ASSERT_EQ(coinbase::api::schnorr_mp::get_public_key_compressed(key_blobs[static_cast<size_t>(i)], pub_i), SUCCESS);
    EXPECT_EQ(pub_i, pub0);
  }

  coinbase::crypto::ecc_point_t Q;
  ASSERT_EQ(Q.from_bin(coinbase::crypto::curve_secp256k1, pub0), SUCCESS);

  buf_t msg(32);
  for (int i = 0; i < msg.size(); i++) msg[i] = static_cast<uint8_t>(i);

  std::vector<std::shared_ptr<mpc_net_context_t>> sign_peers = {peers[0], peers[1]};
  std::vector<std::shared_ptr<local_api_transport_t>> sign_transports = {transports[0], transports[1]};

  constexpr int quorum_n = 2;
  std::vector<buf_t> sigs(quorum_n);
  run_mp(
      sign_peers,
      [&](int i) {
        job_mp_t job{static_cast<party_idx_t>(i), quorum_party_names, *sign_transports[static_cast<size_t>(i)]};
        return coinbase::api::schnorr_mp::sign_ac(job, key_blobs[static_cast<size_t>(i)], ac, msg, /*sig_receiver=*/0,
                                                  sigs[static_cast<size_t>(i)]);
      },
      rvs);
  for (auto rv : rvs) ASSERT_EQ(rv, SUCCESS);
  ASSERT_EQ(sigs[0].size(), 64);
  EXPECT_EQ(sigs[1].size(), 0);
  ASSERT_EQ(coinbase::crypto::bip340::verify(Q, msg, sigs[0]), SUCCESS);

  // Threshold refresh.
  std::vector<buf_t> new_key_blobs(n);
  std::vector<buf_t> refresh_sids(n);
  for (auto& sid : refresh_sids) sid = sid_sentinel;
  run_mp(
      peers,
      [&](int i) {
        job_mp_t job{static_cast<party_idx_t>(i), name_views, *transports[static_cast<size_t>(i)]};
        return coinbase::api::schnorr_mp::refresh_ac(job, refresh_sids[static_cast<size_t>(i)],
                                                     key_blobs[static_cast<size_t>(i)], ac, quorum_party_names,
                                                     new_key_blobs[static_cast<size_t>(i)]);
      },
      rvs);
  for (auto rv : rvs) ASSERT_EQ(rv, SUCCESS);
  EXPECT_NE(refresh_sids[0], sid_sentinel);
  for (int i = 1; i < n; i++) EXPECT_EQ(refresh_sids[0], refresh_sids[static_cast<size_t>(i)]);

  for (int i = 0; i < n; i++) {
    buf_t pub_i;
    ASSERT_EQ(coinbase::api::schnorr_mp::get_public_key_compressed(new_key_blobs[static_cast<size_t>(i)], pub_i),
              SUCCESS);
    EXPECT_EQ(pub_i, pub0);
  }

  std::vector<buf_t> changed_key_blobs(n);
  std::vector<buf_t> change_sids(n);
  run_mp(
      peers,
      [&](int i) {
        job_mp_t job{static_cast<party_idx_t>(i), name_views, *transports[static_cast<size_t>(i)]};
        return coinbase::api::schnorr_mp::change_ac(job, curve_id::secp256k1, change_sids[static_cast<size_t>(i)],
                                                    new_key_blobs[static_cast<size_t>(i)], ac, ac, quorum_party_names,
                                                    changed_key_blobs[static_cast<size_t>(i)]);
      },
      rvs);
  for (auto rv : rvs) ASSERT_EQ(rv, SUCCESS);
  for (int i = 1; i < n; i++) EXPECT_EQ(change_sids[0], change_sids[static_cast<size_t>(i)]);

  std::vector<buf_t> sigs2(quorum_n);
  run_mp(
      sign_peers,
      [&](int i) {
        job_mp_t job{static_cast<party_idx_t>(i), quorum_party_names, *sign_transports[static_cast<size_t>(i)]};
        return coinbase::api::schnorr_mp::sign_ac(job, changed_key_blobs[static_cast<size_t>(i)], ac, msg,
                                                  /*sig_receiver=*/0, sigs2[static_cast<size_t>(i)]);
      },
      rvs);
  for (auto rv : rvs) ASSERT_EQ(rv, SUCCESS);
  ASSERT_EQ(sigs2[0].size(), 64);
  EXPECT_EQ(sigs2[1].size(), 0);
  ASSERT_EQ(coinbase::crypto::bip340::verify(Q, msg, sigs2[0]), SUCCESS);
}

TEST(ApiSchnorrMpAc, KeyBlobPrivScalar_NoPubSign) {
  constexpr int n = 4;

  std::vector<std::shared_ptr<mpc_net_context_t>> peers;
  peers.reserve(n);
  for (int i = 0; i < n; i++) peers.push_back(std::make_shared<mpc_net_context_t>(i));
  for (const auto& p : peers) p->init_with_peers(peers);

  std::vector<std::shared_ptr<local_api_transport_t>> transports;
  transports.reserve(n);
  for (const auto& p : peers) transports.push_back(std::make_shared<local_api_transport_t>(p));

  std::vector<std::string> names = {"p0", "p1", "p2", "p3"};
  std::vector<std::string_view> name_views;
  name_views.reserve(names.size());
  for (const auto& name : names) name_views.emplace_back(name);

  // THRESHOLD[2](p0, p1, p2, p3)
  const coinbase::api::access_structure_t ac =
      coinbase::api::access_structure_t::Threshold(2, {
                                                          coinbase::api::access_structure_t::leaf(names[0]),
                                                          coinbase::api::access_structure_t::leaf(names[1]),
                                                          coinbase::api::access_structure_t::leaf(names[2]),
                                                          coinbase::api::access_structure_t::leaf(names[3]),
                                                      });
  const std::vector<std::string_view> quorum_party_names = {names[0], names[1]};

  std::vector<buf_t> key_blobs(n);
  std::vector<buf_t> sids(n);
  std::vector<error_t> rvs;

  run_mp(
      peers,
      [&](int i) {
        job_mp_t job{static_cast<party_idx_t>(i), name_views, *transports[static_cast<size_t>(i)]};
        return coinbase::api::schnorr_mp::dkg_ac(job, curve_id::secp256k1, sids[static_cast<size_t>(i)], ac,
                                                 quorum_party_names, key_blobs[static_cast<size_t>(i)]);
      },
      rvs);
  for (auto rv : rvs) ASSERT_EQ(rv, SUCCESS);

  buf_t pub0;
  ASSERT_EQ(coinbase::api::schnorr_mp::get_public_key_compressed(key_blobs[0], pub0), SUCCESS);
  coinbase::crypto::ecc_point_t Q;
  ASSERT_EQ(Q.from_bin(coinbase::crypto::curve_secp256k1, pub0), SUCCESS);

  std::vector<buf_t> public_blobs(n);
  std::vector<buf_t> x_fixed(n);
  std::vector<buf_t> merged(n);
  for (int i = 0; i < n; i++) {
    ASSERT_EQ(coinbase::api::schnorr_mp::detach_private_scalar(key_blobs[static_cast<size_t>(i)], public_blobs[i],
                                                               x_fixed[i]),
              SUCCESS);
    EXPECT_GT(public_blobs[i].size(), 0);
    EXPECT_EQ(x_fixed[i].size(), 32);  // secp256k1 order size

    buf_t Qi_full;
    buf_t Qi_public;
    ASSERT_EQ(coinbase::api::schnorr_mp::get_public_share_compressed(key_blobs[static_cast<size_t>(i)], Qi_full),
              SUCCESS);
    ASSERT_EQ(coinbase::api::schnorr_mp::get_public_share_compressed(public_blobs[i], Qi_public), SUCCESS);
    EXPECT_EQ(Qi_full, Qi_public);

    ASSERT_EQ(coinbase::api::schnorr_mp::attach_private_scalar(public_blobs[i], x_fixed[i], Qi_full, merged[i]),
              SUCCESS);
    EXPECT_GT(merged[i].size(), 0);
  }

  // Public blob should not be usable for signing.
  // Avoid spinning up a full protocol run here: sign_ac rejects at key blob parsing
  // before any transport calls, so a single local call is sufficient.
  buf_t msg(32);
  for (int i = 0; i < msg.size(); i++) msg[i] = static_cast<uint8_t>(i);
  {
    failing_transport_t t;
    job_mp_t job{/*self=*/0, quorum_party_names, t};
    buf_t sig;
    EXPECT_NE(coinbase::api::schnorr_mp::sign_ac(job, public_blobs[0], ac, msg, /*sig_receiver=*/0, sig), SUCCESS);
  }

  // Merged blobs should be usable for signing.
  std::vector<std::shared_ptr<mpc_net_context_t>> sign_peers = {peers[0], peers[1]};
  std::vector<std::shared_ptr<local_api_transport_t>> sign_transports = {transports[0], transports[1]};
  constexpr int quorum_n = 2;
  std::vector<buf_t> sigs(quorum_n);
  run_mp(
      sign_peers,
      [&](int i) {
        job_mp_t job{static_cast<party_idx_t>(i), quorum_party_names, *sign_transports[static_cast<size_t>(i)]};
        return coinbase::api::schnorr_mp::sign_ac(job, merged[static_cast<size_t>(i)], ac, msg, /*sig_receiver=*/0,
                                                  sigs[static_cast<size_t>(i)]);
      },
      rvs);
  for (auto rv : rvs) ASSERT_EQ(rv, SUCCESS);
  ASSERT_EQ(sigs[0].size(), 64);
  EXPECT_EQ(sigs[1].size(), 0);
  ASSERT_EQ(coinbase::crypto::bip340::verify(Q, msg, sigs[0]), SUCCESS);

  // Negative: merging the wrong scalar should fail.
  buf_t Qi0;
  ASSERT_EQ(coinbase::api::schnorr_mp::get_public_share_compressed(key_blobs[0], Qi0), SUCCESS);
  buf_t bad_x = x_fixed[0];
  bad_x[0] ^= 0x01;
  buf_t bad_merged;
  EXPECT_NE(coinbase::api::schnorr_mp::attach_private_scalar(public_blobs[0], bad_x, Qi0, bad_merged), SUCCESS);
}

// ------------ Disclaimer: All the following tests have been generated by AI ------------

TEST(ApiSchnorrMpAcNeg, DkgAcInvalidCurve) {
  failing_transport_t ft;
  std::vector<std::string_view> names = {"p0", "p1", "p2"};
  job_mp_t job{/*self=*/0, names, ft};
  const coinbase::api::access_structure_t ac = coinbase::api::access_structure_t::Threshold(
      2, {coinbase::api::access_structure_t::leaf("p0"), coinbase::api::access_structure_t::leaf("p1"),
          coinbase::api::access_structure_t::leaf("p2")});
  const std::vector<std::string_view> quorum = {"p0", "p1"};
  buf_t key, sid;
  dylog_disable_scope_t no_log_err;
  EXPECT_NE(coinbase::api::schnorr_mp::dkg_ac(job, curve_id(0), sid, ac, quorum, key), SUCCESS);
  EXPECT_NE(coinbase::api::schnorr_mp::dkg_ac(job, curve_id(4), sid, ac, quorum, key), SUCCESS);
  EXPECT_NE(coinbase::api::schnorr_mp::dkg_ac(job, curve_id(255), sid, ac, quorum, key), SUCCESS);
}

TEST(ApiSchnorrMpAcNeg, SignAcMsg31Bytes) {
  failing_transport_t ft;
  std::vector<std::string_view> names = {"p0", "p1", "p2"};
  job_mp_t job{/*self=*/0, names, ft};
  const coinbase::api::access_structure_t ac = coinbase::api::access_structure_t::Threshold(
      2, {coinbase::api::access_structure_t::leaf("p0"), coinbase::api::access_structure_t::leaf("p1"),
          coinbase::api::access_structure_t::leaf("p2")});
  buf_t msg(31);
  buf_t sig;
  dylog_disable_scope_t no_log_err;
  EXPECT_NE(coinbase::api::schnorr_mp::sign_ac(job, coinbase::mem_t(), ac, msg, /*sig_receiver=*/0, sig), SUCCESS);
}

TEST(ApiSchnorrMpAcNeg, SignAcMsg33Bytes) {
  failing_transport_t ft;
  std::vector<std::string_view> names = {"p0", "p1", "p2"};
  job_mp_t job{/*self=*/0, names, ft};
  const coinbase::api::access_structure_t ac = coinbase::api::access_structure_t::Threshold(
      2, {coinbase::api::access_structure_t::leaf("p0"), coinbase::api::access_structure_t::leaf("p1"),
          coinbase::api::access_structure_t::leaf("p2")});
  buf_t msg(33);
  buf_t sig;
  dylog_disable_scope_t no_log_err;
  EXPECT_NE(coinbase::api::schnorr_mp::sign_ac(job, coinbase::mem_t(), ac, msg, /*sig_receiver=*/0, sig), SUCCESS);
}

TEST(ApiSchnorrMpAcNeg, SignAcMsg0Bytes) {
  failing_transport_t ft;
  std::vector<std::string_view> names = {"p0", "p1", "p2"};
  job_mp_t job{/*self=*/0, names, ft};
  const coinbase::api::access_structure_t ac = coinbase::api::access_structure_t::Threshold(
      2, {coinbase::api::access_structure_t::leaf("p0"), coinbase::api::access_structure_t::leaf("p1"),
          coinbase::api::access_structure_t::leaf("p2")});
  buf_t sig;
  dylog_disable_scope_t no_log_err;
  EXPECT_NE(coinbase::api::schnorr_mp::sign_ac(job, coinbase::mem_t(), ac, coinbase::mem_t(), /*sig_receiver=*/0, sig),
            SUCCESS);
}

TEST(ApiSchnorrMpAcNeg, SignAcInvalidSigReceiverNeg1) {
  failing_transport_t ft;
  std::vector<std::string_view> names = {"p0", "p1", "p2"};
  job_mp_t job{/*self=*/0, names, ft};
  const coinbase::api::access_structure_t ac = coinbase::api::access_structure_t::Threshold(
      2, {coinbase::api::access_structure_t::leaf("p0"), coinbase::api::access_structure_t::leaf("p1"),
          coinbase::api::access_structure_t::leaf("p2")});
  buf_t msg(32);
  buf_t sig;
  dylog_disable_scope_t no_log_err;
  EXPECT_NE(coinbase::api::schnorr_mp::sign_ac(job, coinbase::mem_t(), ac, msg, /*sig_receiver=*/-1, sig), SUCCESS);
}

TEST(ApiSchnorrMpAcNeg, SignAcInvalidSigReceiverTooLarge) {
  failing_transport_t ft;
  std::vector<std::string_view> names = {"p0", "p1", "p2"};
  job_mp_t job{/*self=*/0, names, ft};
  const coinbase::api::access_structure_t ac = coinbase::api::access_structure_t::Threshold(
      2, {coinbase::api::access_structure_t::leaf("p0"), coinbase::api::access_structure_t::leaf("p1"),
          coinbase::api::access_structure_t::leaf("p2")});
  buf_t msg(32);
  buf_t sig;
  dylog_disable_scope_t no_log_err;
  EXPECT_NE(coinbase::api::schnorr_mp::sign_ac(job, coinbase::mem_t(), ac, msg, /*sig_receiver=*/5, sig), SUCCESS);
}

TEST(ApiSchnorrMpAcNeg, SignAcEmptyKeyBlob) {
  failing_transport_t ft;
  std::vector<std::string_view> names = {"p0", "p1", "p2"};
  job_mp_t job{/*self=*/0, names, ft};
  const coinbase::api::access_structure_t ac = coinbase::api::access_structure_t::Threshold(
      2, {coinbase::api::access_structure_t::leaf("p0"), coinbase::api::access_structure_t::leaf("p1"),
          coinbase::api::access_structure_t::leaf("p2")});
  buf_t msg(32);
  buf_t sig;
  dylog_disable_scope_t no_log_err;
  EXPECT_NE(coinbase::api::schnorr_mp::sign_ac(job, coinbase::mem_t(), ac, msg, /*sig_receiver=*/0, sig), SUCCESS);
}

TEST(ApiSchnorrMpAcNeg, SignAcGarbageKeyBlob) {
  failing_transport_t ft;
  std::vector<std::string_view> names = {"p0", "p1", "p2"};
  job_mp_t job{/*self=*/0, names, ft};
  const coinbase::api::access_structure_t ac = coinbase::api::access_structure_t::Threshold(
      2, {coinbase::api::access_structure_t::leaf("p0"), coinbase::api::access_structure_t::leaf("p1"),
          coinbase::api::access_structure_t::leaf("p2")});
  const uint8_t garbage[] = {0xDE, 0xAD, 0xBE, 0xEF};
  buf_t msg(32);
  buf_t sig;
  dylog_disable_scope_t no_log_err;
  EXPECT_NE(coinbase::api::schnorr_mp::sign_ac(job, coinbase::mem_t(garbage, 4), ac, msg, /*sig_receiver=*/0, sig),
            SUCCESS);
}

// ==========================================================================
// Refresh outputs on failure: cleared, unless they alias the input blob (in-place).
// ==========================================================================

class ApiSchnorrMpRefreshOutput : public ::testing::Test {
 protected:
  static const std::vector<std::string_view>& names() {
    static const std::vector<std::string_view> v = {"p0", "p1"};
    return v;
  }
  static coinbase::api::access_structure_t ac() {
    return coinbase::api::access_structure_t::And(
        {coinbase::api::access_structure_t::leaf("p0"), coinbase::api::access_structure_t::leaf("p1")});
  }

  // Runs `f(job, i)` for both parties over local transports and returns each party's result.
  template <typename F>
  static std::vector<error_t> run_parties(F&& f) {
    std::vector<std::shared_ptr<mpc_net_context_t>> peers;
    for (int i = 0; i < 2; i++) peers.push_back(std::make_shared<mpc_net_context_t>(i));
    for (const auto& p : peers) p->init_with_peers(peers);
    std::vector<std::shared_ptr<local_api_transport_t>> transports;
    for (const auto& p : peers) transports.push_back(std::make_shared<local_api_transport_t>(p));
    std::vector<error_t> rvs;
    run_mp(
        peers,
        [&](int i) {
          job_mp_t job{static_cast<party_idx_t>(i), names(), *transports[static_cast<size_t>(i)]};
          return f(job, static_cast<size_t>(i));
        },
        rvs);
    return rvs;
  }

  static void SetUpTestSuite() {
    additive_.resize(2);
    ac_.resize(2);
    std::vector<buf_t> sids(2);
    for (auto rv : run_parties([&](const job_mp_t& job, size_t i) {
           return coinbase::api::schnorr_mp::dkg_additive(job, curve_id::secp256k1, additive_[i], sids[i]);
         }))
      ASSERT_EQ(rv, SUCCESS);
    const auto access = ac();
    for (auto rv : run_parties([&](const job_mp_t& job, size_t i) {
           return coinbase::api::schnorr_mp::dkg_ac(job, curve_id::secp256k1, sids[i], access, names(), ac_[i]);
         }))
      ASSERT_EQ(rv, SUCCESS);
  }

  static std::vector<buf_t> additive_;
  static std::vector<buf_t> ac_;
};
std::vector<buf_t> ApiSchnorrMpRefreshOutput::additive_;
std::vector<buf_t> ApiSchnorrMpRefreshOutput::ac_;

TEST_F(ApiSchnorrMpRefreshOutput, RefreshAdditiveFailureOutputs) {
  failing_transport_t t;
  job_mp_t job{/*self=*/0, names(), t};
  {
    // Protocol failure on an in-place call keeps the old share.
    buf_t sid, blob = additive_[0];
    EXPECT_NE(coinbase::api::schnorr_mp::refresh_additive(job, sid, blob, blob), SUCCESS);
    EXPECT_EQ(blob, additive_[0]);
  }
  {
    // Protocol failure with a separate output clears it.
    buf_t sid, out(coinbase::mem_t::from_string("stale key blob"));
    EXPECT_NE(coinbase::api::schnorr_mp::refresh_additive(job, sid, additive_[0], out), SUCCESS);
    EXPECT_TRUE(out.empty());
  }
  {
    // Validation failure with a separate output clears it.
    const uint8_t garbage[] = {0xde, 0xad, 0xbe, 0xef};
    buf_t sid, out(coinbase::mem_t::from_string("stale key blob"));
    EXPECT_NE(coinbase::api::schnorr_mp::refresh_additive(job, sid, coinbase::mem_t(garbage, sizeof(garbage)), out),
              SUCCESS);
    EXPECT_TRUE(out.empty());
  }
}

TEST_F(ApiSchnorrMpRefreshOutput, RefreshAcFailureOutputs) {
  failing_transport_t t;
  job_mp_t job{/*self=*/0, names(), t};
  const auto access = ac();
  {
    buf_t sid, blob = ac_[0];
    EXPECT_NE(coinbase::api::schnorr_mp::refresh_ac(job, sid, blob, access, names(), blob), SUCCESS);
    EXPECT_EQ(blob, ac_[0]);
  }
  {
    buf_t sid, out(coinbase::mem_t::from_string("stale key blob"));
    EXPECT_NE(coinbase::api::schnorr_mp::refresh_ac(job, sid, ac_[0], access, names(), out), SUCCESS);
    EXPECT_TRUE(out.empty());
  }
  {
    const uint8_t garbage[] = {0xde, 0xad, 0xbe, 0xef};
    buf_t sid, out(coinbase::mem_t::from_string("stale key blob"));
    EXPECT_NE(coinbase::api::schnorr_mp::refresh_ac(job, sid, coinbase::mem_t(garbage, sizeof(garbage)), access,
                                                    names(), out),
              SUCCESS);
    EXPECT_TRUE(out.empty());
  }
}

TEST_F(ApiSchnorrMpRefreshOutput, RefreshInPlaceSucceeds) {
  buf_t pub_old;
  ASSERT_EQ(coinbase::api::schnorr_mp::get_public_key_compressed(additive_[0], pub_old), SUCCESS);

  std::vector<buf_t> blobs = additive_;
  std::vector<buf_t> sids(2);
  for (auto rv : run_parties([&](const job_mp_t& job, size_t i) {
         return coinbase::api::schnorr_mp::refresh_additive(job, sids[i], blobs[i], blobs[i]);
       }))
    ASSERT_EQ(rv, SUCCESS);

  std::vector<buf_t> ac_blobs = ac_;
  std::vector<buf_t> ac_sids(2);
  const auto access = ac();
  for (auto rv : run_parties([&](const job_mp_t& job, size_t i) {
         return coinbase::api::schnorr_mp::refresh_ac(job, ac_sids[i], ac_blobs[i], access, names(), ac_blobs[i]);
       }))
    ASSERT_EQ(rv, SUCCESS);

  buf_t pub_ac_old;
  ASSERT_EQ(coinbase::api::schnorr_mp::get_public_key_compressed(ac_[0], pub_ac_old), SUCCESS);
  for (size_t i = 0; i < 2; i++) {
    EXPECT_NE(blobs[i], additive_[i]);
    EXPECT_NE(ac_blobs[i], ac_[i]);
    buf_t pub, pub_ac;
    ASSERT_EQ(coinbase::api::schnorr_mp::get_public_key_compressed(blobs[i], pub), SUCCESS);
    ASSERT_EQ(coinbase::api::schnorr_mp::get_public_key_compressed(ac_blobs[i], pub_ac), SUCCESS);
    EXPECT_EQ(pub, pub_old);
    EXPECT_EQ(pub_ac, pub_ac_old);
  }
}
