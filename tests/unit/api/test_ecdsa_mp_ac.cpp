#include <gtest/gtest.h>
#include <memory>
#include <string>
#include <vector>

#include <cbmpc/api/ecdsa_mp.h>
#include <cbmpc/api/eddsa_mp.h>
#include <cbmpc/api/schnorr_mp.h>
#include <cbmpc/core/access_structure.h>
#include <cbmpc/internal/core/log.h>
#include <cbmpc/internal/crypto/base_ecc.h>
#include <cbmpc/internal/zk/zk_elgamal_com.h>

#include "test_transport_harness.h"

namespace {

using coinbase::buf_t;
using coinbase::error_t;
using coinbase::mem_t;

using coinbase::api::curve_id;
using coinbase::api::job_mp_t;
using coinbase::api::party_idx_t;

using coinbase::api::data_transport_i;
using coinbase::testutils::mpc_net_context_t;
using coinbase::testutils::api_harness::failing_transport_t;
using coinbase::testutils::api_harness::local_api_transport_t;
using coinbase::testutils::api_harness::run_mp;

static std::vector<std::shared_ptr<mpc_net_context_t>> make_peers(int n) {
  std::vector<std::shared_ptr<mpc_net_context_t>> peers;
  peers.reserve(n);
  for (int i = 0; i < n; i++) peers.push_back(std::make_shared<mpc_net_context_t>(i));
  for (const auto& p : peers) p->init_with_peers(peers);
  return peers;
}

static std::vector<std::shared_ptr<local_api_transport_t>> make_transports(
    const std::vector<std::shared_ptr<mpc_net_context_t>>& peers) {
  std::vector<std::shared_ptr<local_api_transport_t>> transports;
  transports.reserve(peers.size());
  for (const auto& p : peers) transports.push_back(std::make_shared<local_api_transport_t>(p));
  return transports;
}

static buf_t make_msg_hash32() {
  buf_t msg_hash(32);
  for (int i = 0; i < msg_hash.size(); i++) msg_hash[i] = static_cast<uint8_t>(i);
  return msg_hash;
}

}  // namespace

TEST(ApiRefreshAc, RejectsKeyBlobSidOverlap) {
  using refresh_ac_fn_t = error_t (*)(const job_mp_t&, buf_t&, mem_t, const coinbase::api::access_structure_t&,
                                      const std::vector<std::string_view>&, buf_t&);
  const refresh_ac_fn_t refresh_functions[] = {
      coinbase::api::ecdsa_mp::refresh_ac,
      coinbase::api::eddsa_mp::refresh_ac,
      coinbase::api::schnorr_mp::refresh_ac,
  };

  failing_transport_t transport;
  job_mp_t job{0, {"p0", "p1"}, transport};
  const coinbase::api::access_structure_t ac;
  const std::vector<std::string_view> quorum;

  for (const auto refresh_ac : refresh_functions) {
    buf_t sid(mem_t("old-key"));
    buf_t new_key(mem_t("new-key"));
    const buf_t sid_before = sid;
    const buf_t new_key_before = new_key;

    EXPECT_EQ(refresh_ac(job, sid, sid.range(1, sid.size() - 1), ac, quorum, new_key), E_BADARG);
    EXPECT_EQ(sid, sid_before);
    EXPECT_EQ(new_key, new_key_before);
  }
}

TEST(ApiChangeAc, RejectsAllInputOutputOverlaps) {
  using change_ac_fn_t =
      error_t (*)(const job_mp_t&, curve_id, buf_t&, mem_t, const coinbase::api::access_structure_t&,
                  const coinbase::api::access_structure_t&, const std::vector<std::string_view>&, buf_t&);
  struct test_case_t {
    change_ac_fn_t change_ac;
    curve_id curve;
  };
  const test_case_t test_cases[] = {
      {coinbase::api::ecdsa_mp::change_ac, curve_id::secp256k1},
      {coinbase::api::eddsa_mp::change_ac, curve_id::ed25519},
      {coinbase::api::schnorr_mp::change_ac, curve_id::secp256k1},
  };

  failing_transport_t transport;
  job_mp_t job{0, {"p0", "p1"}, transport};
  const coinbase::api::access_structure_t ac;
  const std::vector<std::string_view> quorum;

  for (const auto& test_case : test_cases) {
    buf_t sid(mem_t("old-key"));
    buf_t new_key(mem_t("new-key"));
    const buf_t sid_before = sid;
    const buf_t new_key_before = new_key;
    EXPECT_EQ(test_case.change_ac(job, test_case.curve, sid, sid.range(1, sid.size() - 1), ac, ac, quorum, new_key),
              E_BADARG);
    EXPECT_EQ(sid, sid_before);
    EXPECT_EQ(new_key, new_key_before);

    sid = mem_t("sid");
    new_key = mem_t("old-key");
    const buf_t sid_before_second = sid;
    const buf_t new_key_before_second = new_key;
    EXPECT_EQ(test_case.change_ac(job, test_case.curve, sid, new_key, ac, ac, quorum, new_key), E_BADARG);
    EXPECT_EQ(sid, sid_before_second);
    EXPECT_EQ(new_key, new_key_before_second);

    buf_t shared(mem_t("shared-output"));
    const buf_t shared_before = shared;
    EXPECT_EQ(test_case.change_ac(job, test_case.curve, shared, mem_t(), ac, ac, quorum, shared), E_BADARG);
    EXPECT_EQ(shared, shared_before);
  }
}

TEST(ApiEcdsaMpAc, DkgRefreshSign4p) {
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
  std::vector<error_t> rvs;

  run_mp(
      peers,
      [&](int i) {
        job_mp_t job{static_cast<party_idx_t>(i), name_views, *transports[static_cast<size_t>(i)]};
        return coinbase::api::ecdsa_mp::dkg_ac(job, curve_id::secp256k1, sids[static_cast<size_t>(i)], ac,
                                               quorum_party_names, key_blobs[static_cast<size_t>(i)]);
      },
      rvs);
  for (auto rv : rvs) ASSERT_EQ(rv, SUCCESS);
  for (int i = 1; i < n; i++) EXPECT_EQ(sids[0], sids[static_cast<size_t>(i)]);

  buf_t pub0;
  ASSERT_EQ(coinbase::api::ecdsa_mp::get_public_key_compressed(key_blobs[0], pub0), SUCCESS);
  EXPECT_EQ(pub0.size(), 33);
  for (int i = 1; i < n; i++) {
    buf_t pub_i;
    ASSERT_EQ(coinbase::api::ecdsa_mp::get_public_key_compressed(key_blobs[static_cast<size_t>(i)], pub_i), SUCCESS);
    EXPECT_EQ(pub_i, pub0);
  }

  // Verify a signature using only the online signing quorum parties.
  coinbase::crypto::ecc_point_t Q;
  ASSERT_EQ(Q.from_bin(coinbase::crypto::curve_secp256k1, pub0), SUCCESS);
  const coinbase::crypto::ecc_pub_key_t verify_key(Q);

  buf_t msg_hash(32);
  for (int i = 0; i < msg_hash.size(); i++) msg_hash[i] = static_cast<uint8_t>(i);

  std::vector<std::shared_ptr<mpc_net_context_t>> sign_peers = {peers[0], peers[1]};
  std::vector<std::shared_ptr<local_api_transport_t>> sign_transports = {transports[0], transports[1]};

  constexpr int quorum_n = 2;
  std::vector<buf_t> sigs(quorum_n);
  run_mp(
      sign_peers,
      [&](int i) {
        job_mp_t job{static_cast<party_idx_t>(i), quorum_party_names, *sign_transports[static_cast<size_t>(i)]};
        return coinbase::api::ecdsa_mp::sign_ac(job, key_blobs[static_cast<size_t>(i)], ac, msg_hash,
                                                /*sig_receiver=*/0, sigs[static_cast<size_t>(i)]);
      },
      rvs);
  for (auto rv : rvs) ASSERT_EQ(rv, SUCCESS);
  ASSERT_GT(sigs[0].size(), 0);
  EXPECT_EQ(sigs[1].size(), 0);
  ASSERT_EQ(verify_key.verify(msg_hash, sigs[0]), SUCCESS);

  // Threshold refresh.
  std::vector<buf_t> new_key_blobs(n);
  std::vector<buf_t> refresh_sids(n);
  run_mp(
      peers,
      [&](int i) {
        job_mp_t job{static_cast<party_idx_t>(i), name_views, *transports[static_cast<size_t>(i)]};
        return coinbase::api::ecdsa_mp::refresh_ac(job, refresh_sids[static_cast<size_t>(i)],
                                                   key_blobs[static_cast<size_t>(i)], ac, quorum_party_names,
                                                   new_key_blobs[static_cast<size_t>(i)]);
      },
      rvs);
  for (auto rv : rvs) ASSERT_EQ(rv, SUCCESS);
  for (int i = 1; i < n; i++) EXPECT_EQ(refresh_sids[0], refresh_sids[static_cast<size_t>(i)]);

  for (int i = 0; i < n; i++) {
    buf_t pub_i;
    ASSERT_EQ(coinbase::api::ecdsa_mp::get_public_key_compressed(new_key_blobs[static_cast<size_t>(i)], pub_i),
              SUCCESS);
    EXPECT_EQ(pub_i, pub0);
  }

  std::vector<buf_t> sigs2(quorum_n);
  run_mp(
      sign_peers,
      [&](int i) {
        job_mp_t job{static_cast<party_idx_t>(i), quorum_party_names, *sign_transports[static_cast<size_t>(i)]};
        return coinbase::api::ecdsa_mp::sign_ac(job, new_key_blobs[static_cast<size_t>(i)], ac, msg_hash,
                                                /*sig_receiver=*/0, sigs2[static_cast<size_t>(i)]);
      },
      rvs);
  for (auto rv : rvs) ASSERT_EQ(rv, SUCCESS);
  ASSERT_GT(sigs2[0].size(), 0);
  EXPECT_EQ(sigs2[1].size(), 0);
  ASSERT_EQ(verify_key.verify(msg_hash, sigs2[0]), SUCCESS);
}

TEST(ApiEcdsaMpAc, ChangeAccessStructureAddsAndRemovesParties) {
  // Phase 1: Generate a key under the old 2-of-3 access structure {p0, p1, p2}.
  const std::vector<std::string> old_names = {"p0", "p1", "p2"};
  std::vector<std::string_view> old_name_views;
  for (const auto& name : old_names) old_name_views.emplace_back(name);
  const auto old_ac = coinbase::api::access_structure_t::Threshold(
      2, {coinbase::api::access_structure_t::leaf(old_names[0]), coinbase::api::access_structure_t::leaf(old_names[1]),
          coinbase::api::access_structure_t::leaf(old_names[2])});
  const std::vector<std::string_view> old_quorum = {old_names[0], old_names[1]};

  auto old_peers = make_peers(static_cast<int>(old_names.size()));
  auto old_transports = make_transports(old_peers);
  std::vector<buf_t> old_key_blobs(old_names.size());
  std::vector<buf_t> old_sids(old_names.size());
  const buf_t sid_sentinel(mem_t("caller-supplied-sid"));
  for (auto& sid : old_sids) sid = sid_sentinel;
  std::vector<error_t> rvs;
  run_mp(
      old_peers,
      [&](int i) {
        job_mp_t job{static_cast<party_idx_t>(i), old_name_views, *old_transports[static_cast<size_t>(i)]};
        return coinbase::api::ecdsa_mp::dkg_ac(job, curve_id::secp256k1, old_sids[static_cast<size_t>(i)], old_ac,
                                               old_quorum, old_key_blobs[static_cast<size_t>(i)]);
      },
      rvs);
  for (auto rv : rvs) ASSERT_EQ(rv, SUCCESS);
  ASSERT_FALSE(old_sids[0].empty());
  EXPECT_NE(old_sids[0], sid_sentinel);
  for (size_t i = 1; i < old_sids.size(); i++) EXPECT_EQ(old_sids[0], old_sids[i]);

  buf_t old_public_key;
  ASSERT_EQ(coinbase::api::ecdsa_mp::get_public_key_compressed(old_key_blobs[0], old_public_key), SUCCESS);

  // Phase 2: Refresh the key without changing the old access structure.
  std::vector<buf_t> refreshed_key_blobs(old_names.size());
  std::vector<buf_t> refresh_sids(old_names.size());
  for (auto& sid : refresh_sids) sid = sid_sentinel;
  run_mp(
      old_peers,
      [&](int i) {
        job_mp_t job{static_cast<party_idx_t>(i), old_name_views, *old_transports[static_cast<size_t>(i)]};
        return coinbase::api::ecdsa_mp::refresh_ac(job, refresh_sids[static_cast<size_t>(i)],
                                                   old_key_blobs[static_cast<size_t>(i)], old_ac, old_quorum,
                                                   refreshed_key_blobs[static_cast<size_t>(i)]);
      },
      rvs);
  for (auto rv : rvs) ASSERT_EQ(rv, SUCCESS);
  ASSERT_FALSE(refresh_sids[0].empty());
  EXPECT_NE(refresh_sids[0], sid_sentinel);
  for (size_t i = 1; i < refresh_sids.size(); i++) EXPECT_EQ(refresh_sids[0], refresh_sids[i]);
  old_key_blobs = std::move(refreshed_key_blobs);

  // Phase 3: Change to {p1, p2, p3}, using old-key holders {p0, p1} as the active quorum.
  const std::vector<std::string> caller_names = {"p0", "p1", "p2", "p3"};
  std::vector<std::string_view> caller_name_views;
  for (const auto& name : caller_names) caller_name_views.emplace_back(name);
  const auto new_ac =
      coinbase::api::access_structure_t::Threshold(2, {coinbase::api::access_structure_t::leaf(caller_names[1]),
                                                       coinbase::api::access_structure_t::leaf(caller_names[2]),
                                                       coinbase::api::access_structure_t::leaf(caller_names[3])});
  const std::vector<std::string_view> change_quorum = {caller_names[0], caller_names[1]};

  auto change_peers = make_peers(static_cast<int>(caller_names.size()));
  auto change_transports = make_transports(change_peers);
  std::vector<buf_t> new_key_blobs(caller_names.size());
  std::vector<buf_t> change_sids(caller_names.size());
  run_mp(
      change_peers,
      [&](int i) {
        job_mp_t job{static_cast<party_idx_t>(i), caller_name_views, *change_transports[static_cast<size_t>(i)]};
        const mem_t old_key_blob = i < static_cast<int>(old_key_blobs.size())
                                       ? static_cast<mem_t>(old_key_blobs[static_cast<size_t>(i)])
                                       : mem_t();
        return coinbase::api::ecdsa_mp::change_ac(job, curve_id::secp256k1, change_sids[static_cast<size_t>(i)],
                                                  old_key_blob, old_ac, new_ac, change_quorum,
                                                  new_key_blobs[static_cast<size_t>(i)]);
      },
      rvs);
  for (auto rv : rvs) ASSERT_EQ(rv, SUCCESS);
  ASSERT_FALSE(change_sids[0].empty());
  for (size_t i = 1; i < change_sids.size(); i++) EXPECT_EQ(change_sids[0], change_sids[i]);

  EXPECT_TRUE(new_key_blobs[0].empty());
  for (size_t i = 1; i < new_key_blobs.size(); i++) {
    buf_t public_key;
    ASSERT_EQ(coinbase::api::ecdsa_mp::get_public_key_compressed(new_key_blobs[i], public_key), SUCCESS);
    EXPECT_EQ(public_key, old_public_key);
  }

  // Phase 4: Sign under the new access structure and verify against the original public key.
  const std::vector<std::string_view> signing_names = {caller_names[2], caller_names[3]};
  auto sign_peers = make_peers(static_cast<int>(signing_names.size()));
  auto sign_transports = make_transports(sign_peers);
  const buf_t msg_hash = make_msg_hash32();
  std::vector<buf_t> signatures(signing_names.size());
  run_mp(
      sign_peers,
      [&](int i) {
        job_mp_t job{static_cast<party_idx_t>(i), signing_names, *sign_transports[static_cast<size_t>(i)]};
        return coinbase::api::ecdsa_mp::sign_ac(job, new_key_blobs[static_cast<size_t>(i) + 2], new_ac, msg_hash,
                                                /*sig_receiver=*/0, signatures[static_cast<size_t>(i)]);
      },
      rvs);
  for (auto rv : rvs) ASSERT_EQ(rv, SUCCESS);
  ASSERT_FALSE(signatures[0].empty());

  coinbase::crypto::ecc_point_t Q;
  ASSERT_EQ(Q.from_bin(coinbase::crypto::curve_secp256k1, old_public_key), SUCCESS);
  ASSERT_EQ(coinbase::crypto::ecc_pub_key_t(Q).verify(msg_hash, signatures[0]), SUCCESS);
}

TEST(ApiEcdsaMpAc, RejectsAccessStructureLeafMismatch) {
  constexpr int n = 3;

  std::vector<std::shared_ptr<mpc_net_context_t>> peers;
  peers.reserve(n);
  for (int i = 0; i < n; i++) peers.push_back(std::make_shared<mpc_net_context_t>(i));
  for (const auto& p : peers) p->init_with_peers(peers);

  std::vector<std::shared_ptr<local_api_transport_t>> transports;
  transports.reserve(n);
  for (const auto& p : peers) transports.push_back(std::make_shared<local_api_transport_t>(p));

  std::vector<std::string> names = {"p0", "p1", "p2"};
  std::vector<std::string_view> name_views;
  name_views.reserve(names.size());
  for (const auto& name : names) name_views.emplace_back(name);

  // Missing leaf "p2" -> should reject before protocol starts.
  const coinbase::api::access_structure_t bad_ac = coinbase::api::access_structure_t::And({
      coinbase::api::access_structure_t::leaf(names[0]),
      coinbase::api::access_structure_t::leaf(names[1]),
  });
  const std::vector<std::string_view> quorum_party_names = {names[0], names[1]};

  std::vector<buf_t> key_blobs(n);
  std::vector<buf_t> sids(n);
  std::vector<error_t> rvs;

  run_mp(
      peers,
      [&](int i) {
        job_mp_t job{static_cast<party_idx_t>(i), name_views, *transports[static_cast<size_t>(i)]};
        return coinbase::api::ecdsa_mp::dkg_ac(job, curve_id::secp256k1, sids[static_cast<size_t>(i)], bad_ac,
                                               quorum_party_names, key_blobs[static_cast<size_t>(i)]);
      },
      rvs);
  for (auto rv : rvs) ASSERT_EQ(rv, E_BADARG);
}

TEST(ApiEcdsaMpAc, ComplexAccess_DkgRefreshSign4p) {
  constexpr int n = 4;

  std::vector<std::shared_ptr<mpc_net_context_t>> peers = make_peers(n);
  std::vector<std::shared_ptr<local_api_transport_t>> transports = make_transports(peers);

  std::vector<std::string> names = {"p0", "p1", "p2", "p3"};
  std::vector<std::string_view> name_views;
  name_views.reserve(names.size());
  for (const auto& name : names) name_views.emplace_back(name);

  // Access structure:
  // THRESHOLD[2](
  //   AND(p0, p1),
  //   OR(p2, p3)
  // )
  //
  // Equivalent policy: p0 AND p1 AND (p2 OR p3).
  const coinbase::api::access_structure_t ac =
      coinbase::api::access_structure_t::Threshold(2, {
                                                          coinbase::api::access_structure_t::And({
                                                              coinbase::api::access_structure_t::leaf(names[0]),
                                                              coinbase::api::access_structure_t::leaf(names[1]),
                                                          }),
                                                          coinbase::api::access_structure_t::Or({
                                                              coinbase::api::access_structure_t::leaf(names[2]),
                                                              coinbase::api::access_structure_t::leaf(names[3]),
                                                          }),
                                                      });

  // DKG quorum must satisfy the access structure. Choose {p0, p1, p2}.
  const std::vector<std::string_view> dkg_quorum_party_names = {names[0], names[1], names[2]};

  std::vector<buf_t> key_blobs(n);
  std::vector<buf_t> sids(n);
  std::vector<error_t> rvs;

  run_mp(
      peers,
      [&](int i) {
        job_mp_t job{static_cast<party_idx_t>(i), name_views, *transports[static_cast<size_t>(i)]};
        return coinbase::api::ecdsa_mp::dkg_ac(job, curve_id::secp256k1, sids[static_cast<size_t>(i)], ac,
                                               dkg_quorum_party_names, key_blobs[static_cast<size_t>(i)]);
      },
      rvs);
  for (auto rv : rvs) ASSERT_EQ(rv, SUCCESS);
  for (int i = 1; i < n; i++) EXPECT_EQ(sids[0], sids[static_cast<size_t>(i)]);

  buf_t pub0;
  ASSERT_EQ(coinbase::api::ecdsa_mp::get_public_key_compressed(key_blobs[0], pub0), SUCCESS);
  EXPECT_EQ(pub0.size(), 33);
  for (int i = 1; i < n; i++) {
    buf_t pub_i;
    ASSERT_EQ(coinbase::api::ecdsa_mp::get_public_key_compressed(key_blobs[static_cast<size_t>(i)], pub_i), SUCCESS);
    EXPECT_EQ(pub_i, pub0);
  }

  coinbase::crypto::ecc_point_t Q;
  ASSERT_EQ(Q.from_bin(coinbase::crypto::curve_secp256k1, pub0), SUCCESS);
  const coinbase::crypto::ecc_pub_key_t verify_key(Q);
  const buf_t msg_hash = make_msg_hash32();

  // Signing quorum A: {p0, p1, p2} (satisfies OR via p2).
  const std::vector<std::string_view> quorum_a = {names[0], names[1], names[2]};

  {
    std::vector<std::shared_ptr<mpc_net_context_t>> sign_peers = make_peers(static_cast<int>(quorum_a.size()));
    std::vector<std::shared_ptr<local_api_transport_t>> sign_transports = make_transports(sign_peers);

    std::vector<buf_t> sigs(quorum_a.size());
    run_mp(
        sign_peers,
        [&](int i) {
          job_mp_t job{static_cast<party_idx_t>(i), quorum_a, *sign_transports[static_cast<size_t>(i)]};
          return coinbase::api::ecdsa_mp::sign_ac(job, key_blobs[static_cast<size_t>(i)], ac, msg_hash,
                                                  /*sig_receiver=*/0, sigs[static_cast<size_t>(i)]);
        },
        rvs);
    for (auto rv : rvs) ASSERT_EQ(rv, SUCCESS);
    ASSERT_GT(sigs[0].size(), 0);
    for (size_t i = 1; i < sigs.size(); i++) EXPECT_EQ(sigs[i].size(), 0);
    ASSERT_EQ(verify_key.verify(msg_hash, sigs[0]), SUCCESS);
  }

  // Signing quorum B: {p0, p1, p3} (satisfies OR via p3).
  const std::vector<std::string_view> quorum_b = {names[0], names[1], names[3]};
  const std::vector<size_t> quorum_b_key_blob_indices = {0, 1, 3};

  {
    std::vector<std::shared_ptr<mpc_net_context_t>> sign_peers = make_peers(static_cast<int>(quorum_b.size()));
    std::vector<std::shared_ptr<local_api_transport_t>> sign_transports = make_transports(sign_peers);

    std::vector<buf_t> sigs(quorum_b.size());
    run_mp(
        sign_peers,
        [&](int i) {
          job_mp_t job{static_cast<party_idx_t>(i), quorum_b, *sign_transports[static_cast<size_t>(i)]};
          const size_t key_blob_idx = quorum_b_key_blob_indices[static_cast<size_t>(i)];
          return coinbase::api::ecdsa_mp::sign_ac(job, key_blobs[key_blob_idx], ac, msg_hash, /*sig_receiver=*/0,
                                                  sigs[static_cast<size_t>(i)]);
        },
        rvs);
    for (auto rv : rvs) ASSERT_EQ(rv, SUCCESS);
    ASSERT_GT(sigs[0].size(), 0);
    for (size_t i = 1; i < sigs.size(); i++) EXPECT_EQ(sigs[i].size(), 0);
    ASSERT_EQ(verify_key.verify(msg_hash, sigs[0]), SUCCESS);
  }

  // Threshold refresh with a different quorum that still satisfies the access structure.
  // Choose {p0, p1, p3}.
  std::vector<buf_t> new_key_blobs(n);
  std::vector<buf_t> refresh_sids(n);
  run_mp(
      peers,
      [&](int i) {
        job_mp_t job{static_cast<party_idx_t>(i), name_views, *transports[static_cast<size_t>(i)]};
        return coinbase::api::ecdsa_mp::refresh_ac(job, refresh_sids[static_cast<size_t>(i)],
                                                   key_blobs[static_cast<size_t>(i)], ac, quorum_b,
                                                   new_key_blobs[static_cast<size_t>(i)]);
      },
      rvs);
  for (auto rv : rvs) ASSERT_EQ(rv, SUCCESS);
  for (int i = 1; i < n; i++) EXPECT_EQ(refresh_sids[0], refresh_sids[static_cast<size_t>(i)]);

  for (int i = 0; i < n; i++) {
    buf_t pub_i;
    ASSERT_EQ(coinbase::api::ecdsa_mp::get_public_key_compressed(new_key_blobs[static_cast<size_t>(i)], pub_i),
              SUCCESS);
    EXPECT_EQ(pub_i, pub0);
  }

  // Ensure we can still sign using `sign_ac` for quorum B after refresh.

  {
    std::vector<std::shared_ptr<mpc_net_context_t>> sign_peers = make_peers(static_cast<int>(quorum_b.size()));
    std::vector<std::shared_ptr<local_api_transport_t>> sign_transports = make_transports(sign_peers);

    std::vector<buf_t> sigs(quorum_b.size());
    run_mp(
        sign_peers,
        [&](int i) {
          job_mp_t job{static_cast<party_idx_t>(i), quorum_b, *sign_transports[static_cast<size_t>(i)]};
          const size_t key_blob_idx = quorum_b_key_blob_indices[static_cast<size_t>(i)];
          return coinbase::api::ecdsa_mp::sign_ac(job, new_key_blobs[key_blob_idx], ac, msg_hash, /*sig_receiver=*/0,
                                                  sigs[static_cast<size_t>(i)]);
        },
        rvs);
    for (auto rv : rvs) ASSERT_EQ(rv, SUCCESS);
    ASSERT_GT(sigs[0].size(), 0);
    for (size_t i = 1; i < sigs.size(); i++) EXPECT_EQ(sigs[i].size(), 0);
    ASSERT_EQ(verify_key.verify(msg_hash, sigs[0]), SUCCESS);
  }
}

TEST(ApiEcdsaMpAc, RejectsMalformedAccessStructure) {
  failing_transport_t t;
  std::vector<std::string_view> names = {"p0", "p1"};
  job_mp_t job{/*self=*/0, names, t};
  const std::vector<std::string_view> quorum = {names[0], names[1]};

  buf_t sid;
  buf_t key_blob;

  // Root leaf is not supported.
  {
    const auto ac = coinbase::api::access_structure_t::leaf(names[0]);
    EXPECT_EQ(coinbase::api::ecdsa_mp::dkg_ac(job, curve_id::secp256k1, sid, ac, quorum, key_blob), E_BADARG);
  }

  // Leaf node with children.
  {
    coinbase::api::access_structure_t ac = coinbase::api::access_structure_t::And({
        coinbase::api::access_structure_t::leaf(names[0]),
        coinbase::api::access_structure_t::leaf(names[1]),
    });
    ac.children[0].children.push_back(coinbase::api::access_structure_t::leaf("x"));
    EXPECT_EQ(coinbase::api::ecdsa_mp::dkg_ac(job, curve_id::secp256k1, sid, ac, quorum, key_blob), E_BADARG);
  }

  // Internal node with no children.
  {
    coinbase::api::access_structure_t ac;
    ac.type = coinbase::api::access_structure_t::node_type::and_node;
    EXPECT_EQ(coinbase::api::ecdsa_mp::dkg_ac(job, curve_id::secp256k1, sid, ac, quorum, key_blob), E_BADARG);
  }

  // Invalid threshold_k.
  {
    coinbase::api::access_structure_t ac = coinbase::api::access_structure_t::Threshold(
        /*k=*/0, {
                     coinbase::api::access_structure_t::leaf(names[0]),
                     coinbase::api::access_structure_t::leaf(names[1]),
                 });
    EXPECT_EQ(coinbase::api::ecdsa_mp::dkg_ac(job, curve_id::secp256k1, sid, ac, quorum, key_blob), E_BADARG);
  }

  // Duplicate leaf names should be rejected.
  {
    coinbase::api::access_structure_t ac = coinbase::api::access_structure_t::And({
        coinbase::api::access_structure_t::leaf(names[0]),
        coinbase::api::access_structure_t::leaf(names[0]),
        coinbase::api::access_structure_t::leaf(names[1]),
    });
    EXPECT_EQ(coinbase::api::ecdsa_mp::dkg_ac(job, curve_id::secp256k1, sid, ac, quorum, key_blob), E_BADARG);
  }
}

TEST(ApiEcdsaMpAc, RejectDkgQuorumInsufficient) {
  failing_transport_t t;
  std::vector<std::string_view> names = {"p0", "p1", "p2", "p3"};
  job_mp_t job{/*self=*/0, names, t};

  const coinbase::api::access_structure_t ac =
      coinbase::api::access_structure_t::Threshold(2, {
                                                          coinbase::api::access_structure_t::And({
                                                              coinbase::api::access_structure_t::leaf(names[0]),
                                                              coinbase::api::access_structure_t::leaf(names[1]),
                                                          }),
                                                          coinbase::api::access_structure_t::Or({
                                                              coinbase::api::access_structure_t::leaf(names[2]),
                                                              coinbase::api::access_structure_t::leaf(names[3]),
                                                          }),
                                                      });

  // Missing p1 => does not satisfy AND(p0, p1).
  const std::vector<std::string_view> bad_quorum = {names[0], names[2], names[3]};

  buf_t sid;
  buf_t key_blob;
  EXPECT_EQ(coinbase::api::ecdsa_mp::dkg_ac(job, curve_id::secp256k1, sid, ac, bad_quorum, key_blob), E_BADARG);
}

TEST(ApiEcdsaMpAc, RejectsDkgQuorumUnknownPartyName) {
  failing_transport_t t;
  std::vector<std::string_view> names = {"p0", "p1", "p2"};
  job_mp_t job{/*self=*/0, names, t};

  const coinbase::api::access_structure_t ac =
      coinbase::api::access_structure_t::Threshold(2, {
                                                          coinbase::api::access_structure_t::leaf(names[0]),
                                                          coinbase::api::access_structure_t::leaf(names[1]),
                                                          coinbase::api::access_structure_t::leaf(names[2]),
                                                      });

  const std::vector<std::string_view> bad_quorum = {names[0], "unknown"};

  buf_t sid;
  buf_t key_blob;
  EXPECT_EQ(coinbase::api::ecdsa_mp::dkg_ac(job, curve_id::secp256k1, sid, ac, bad_quorum, key_blob), E_BADARG);
}

TEST(ApiEcdsaMpAc, KeyBlobPrivScalar_NoPubSign) {
  constexpr int n = 5;

  std::vector<std::shared_ptr<mpc_net_context_t>> peers = make_peers(n);
  std::vector<std::shared_ptr<local_api_transport_t>> transports = make_transports(peers);

  std::vector<std::string> names = {"p0", "p1", "p2", "p3", "p4"};
  std::vector<std::string_view> name_views;
  name_views.reserve(names.size());
  for (const auto& name : names) name_views.emplace_back(name);

  // THRESHOLD[3](p0, p1, p2, p3, p4)
  const coinbase::api::access_structure_t ac =
      coinbase::api::access_structure_t::Threshold(3, {
                                                          coinbase::api::access_structure_t::leaf(names[0]),
                                                          coinbase::api::access_structure_t::leaf(names[1]),
                                                          coinbase::api::access_structure_t::leaf(names[2]),
                                                          coinbase::api::access_structure_t::leaf(names[3]),
                                                          coinbase::api::access_structure_t::leaf(names[4]),
                                                      });

  const std::vector<std::string_view> quorum_party_names = {names[0], names[1], names[2]};

  std::vector<buf_t> key_blobs(n);
  std::vector<buf_t> sids(n);
  std::vector<error_t> rvs;

  run_mp(
      peers,
      [&](int i) {
        job_mp_t job{static_cast<party_idx_t>(i), name_views, *transports[static_cast<size_t>(i)]};
        return coinbase::api::ecdsa_mp::dkg_ac(job, curve_id::secp256k1, sids[static_cast<size_t>(i)], ac,
                                               quorum_party_names, key_blobs[static_cast<size_t>(i)]);
      },
      rvs);
  for (auto rv : rvs) ASSERT_EQ(rv, SUCCESS);

  // Detach/attach private scalar for each party and ensure the public blob preserves Qi_self extraction.
  std::vector<buf_t> redacted(n);
  std::vector<buf_t> x_fixed(n);
  std::vector<buf_t> merged(n);
  for (int i = 0; i < n; i++) {
    ASSERT_EQ(
        coinbase::api::ecdsa_mp::detach_private_scalar(key_blobs[static_cast<size_t>(i)], redacted[i], x_fixed[i]),
        SUCCESS);
    EXPECT_GT(redacted[i].size(), 0);
    EXPECT_EQ(x_fixed[i].size(), 32);  // secp256k1 order size

    buf_t Qi_full;
    buf_t Qi_redacted;
    ASSERT_EQ(coinbase::api::ecdsa_mp::get_public_share_compressed(key_blobs[static_cast<size_t>(i)], Qi_full),
              SUCCESS);
    ASSERT_EQ(coinbase::api::ecdsa_mp::get_public_share_compressed(redacted[i], Qi_redacted), SUCCESS);
    EXPECT_EQ(Qi_full, Qi_redacted);

    ASSERT_EQ(coinbase::api::ecdsa_mp::attach_private_scalar(redacted[i], x_fixed[i], Qi_full, merged[i]), SUCCESS);
    EXPECT_GT(merged[i].size(), 0);
  }

  // Public blob should not be usable for signing.
  // Avoid spinning up a full protocol run here: sign_ac rejects at key blob parsing
  // before any transport calls, so a single local call is sufficient.
  const buf_t msg_hash = make_msg_hash32();
  {
    failing_transport_t t;
    job_mp_t job{/*self=*/0, quorum_party_names, t};
    buf_t sig;
    EXPECT_NE(coinbase::api::ecdsa_mp::sign_ac(job, redacted[0], ac, msg_hash, /*sig_receiver=*/0, sig), SUCCESS);
  }

  // Merged blobs should be usable for signing.
  std::vector<std::shared_ptr<mpc_net_context_t>> sign_peers = {peers[0], peers[1], peers[2]};
  std::vector<std::shared_ptr<local_api_transport_t>> sign_transports = {transports[0], transports[1], transports[2]};
  std::vector<buf_t> sigs(quorum_party_names.size());
  run_mp(
      sign_peers,
      [&](int i) {
        job_mp_t job{static_cast<party_idx_t>(i), quorum_party_names, *sign_transports[static_cast<size_t>(i)]};
        return coinbase::api::ecdsa_mp::sign_ac(job, merged[static_cast<size_t>(i)], ac, msg_hash, /*sig_receiver=*/0,
                                                sigs[static_cast<size_t>(i)]);
      },
      rvs);
  for (auto rv : rvs) ASSERT_EQ(rv, SUCCESS);
  ASSERT_GT(sigs[0].size(), 0);
  for (size_t i = 1; i < sigs.size(); i++) EXPECT_EQ(sigs[i].size(), 0);

  // Negative: merging the wrong scalar should fail.
  buf_t Qi0;
  ASSERT_EQ(coinbase::api::ecdsa_mp::get_public_share_compressed(key_blobs[0], Qi0), SUCCESS);
  buf_t bad_x = x_fixed[0];
  bad_x[0] ^= 0x01;
  buf_t bad_merged;
  EXPECT_NE(coinbase::api::ecdsa_mp::attach_private_scalar(redacted[0], bad_x, Qi0, bad_merged), SUCCESS);
}

TEST(ApiEcdsaMpAc, SignAcAndRefreshNegativeCases) {
  constexpr int n = 4;

  std::vector<std::shared_ptr<mpc_net_context_t>> peers = make_peers(n);
  std::vector<std::shared_ptr<local_api_transport_t>> transports = make_transports(peers);

  std::vector<std::string> names = {"p0", "p1", "p2", "p3"};
  std::vector<std::string_view> name_views;
  name_views.reserve(names.size());
  for (const auto& name : names) name_views.emplace_back(name);

  // Strict access structure requires all 4 parties to satisfy: AND(p0, p1, p2, p3).
  const coinbase::api::access_structure_t strict_ac = coinbase::api::access_structure_t::And({
      coinbase::api::access_structure_t::leaf(names[0]),
      coinbase::api::access_structure_t::leaf(names[1]),
      coinbase::api::access_structure_t::leaf(names[2]),
      coinbase::api::access_structure_t::leaf(names[3]),
  });

  // DKG quorum must satisfy the access structure.
  const std::vector<std::string_view> dkg_quorum_party_names = {names[0], names[1], names[2], names[3]};

  std::vector<buf_t> key_blobs(n);
  std::vector<buf_t> sids(n);
  std::vector<error_t> rvs;

  run_mp(
      peers,
      [&](int i) {
        job_mp_t job{static_cast<party_idx_t>(i), name_views, *transports[static_cast<size_t>(i)]};
        return coinbase::api::ecdsa_mp::dkg_ac(job, curve_id::secp256k1, sids[static_cast<size_t>(i)], strict_ac,
                                               dkg_quorum_party_names, key_blobs[static_cast<size_t>(i)]);
      },
      rvs);
  for (auto rv : rvs) ASSERT_EQ(rv, SUCCESS);

  const buf_t msg_hash = make_msg_hash32();

  // `sign_ac` should reject when the key blob does not match `job.self`.
  {
    const std::vector<std::string_view> quorum_missing_self = {names[1], names[2]};
    failing_transport_t t;
    job_mp_t job{/*self=*/0, quorum_missing_self, t};  // self == "p1"
    buf_t sig;
    EXPECT_EQ(coinbase::api::ecdsa_mp::sign_ac(job, key_blobs[0], strict_ac, msg_hash, /*sig_receiver=*/0, sig),
              E_BADARG);
  }

  // `sign_ac` should reject when the online signing quorum does not satisfy the access structure.
  {
    const std::vector<std::string_view> insufficient_quorum = {names[0], names[1]};
    failing_transport_t t;
    job_mp_t job{/*self=*/0, insufficient_quorum, t};
    buf_t sig;
    EXPECT_EQ(coinbase::api::ecdsa_mp::sign_ac(job, key_blobs[0], strict_ac, msg_hash, /*sig_receiver=*/0, sig),
              E_INSUFFICIENT);
  }

  // refresh_ac should reject additive (v1) key blobs.
  {
    const std::vector<std::string_view> quorum = {names[0], names[1]};

    // Produce an additive-share (v1) key blob via additive DKG.
    constexpr int quorum_n = 2;
    std::vector<std::shared_ptr<mpc_net_context_t>> dkg_peers = make_peers(quorum_n);
    std::vector<std::shared_ptr<local_api_transport_t>> dkg_transports = make_transports(dkg_peers);

    std::vector<buf_t> additive_key_blobs(quorum_n);
    std::vector<buf_t> additive_sids(quorum_n);
    run_mp(
        dkg_peers,
        [&](int i) {
          job_mp_t job{static_cast<party_idx_t>(i), quorum, *dkg_transports[static_cast<size_t>(i)]};
          return coinbase::api::ecdsa_mp::dkg_additive(job, curve_id::secp256k1,
                                                       additive_key_blobs[static_cast<size_t>(i)],
                                                       additive_sids[static_cast<size_t>(i)]);
        },
        rvs);
    for (auto rv : rvs) ASSERT_EQ(rv, SUCCESS);

    failing_transport_t t;
    job_mp_t job{/*self=*/0, quorum, t};

    // Any access structure will do since the call should fail at key blob deserialization.
    const coinbase::api::access_structure_t quorum_ac = coinbase::api::access_structure_t::And({
        coinbase::api::access_structure_t::leaf(quorum[0]),
        coinbase::api::access_structure_t::leaf(quorum[1]),
    });

    buf_t sid;
    buf_t new_key_blob;
    EXPECT_EQ(coinbase::api::ecdsa_mp::refresh_ac(job, sid, additive_key_blobs[0], quorum_ac, quorum, new_key_blob),
              E_FORMAT);
  }
}

TEST(ApiEcdsaMpAc, SignAcRejectsWrongAccessStructure) {
  constexpr int n = 4;

  std::vector<std::shared_ptr<mpc_net_context_t>> peers = make_peers(n);
  std::vector<std::shared_ptr<local_api_transport_t>> transports = make_transports(peers);

  std::vector<std::string> names = {"p0", "p1", "p2", "p3"};
  std::vector<std::string_view> name_views;
  name_views.reserve(names.size());
  for (const auto& name : names) name_views.emplace_back(name);

  // DKG access structure requires all parties: AND(p0, p1, p2, p3)
  const coinbase::api::access_structure_t strict_ac = coinbase::api::access_structure_t::And({
      coinbase::api::access_structure_t::leaf(names[0]),
      coinbase::api::access_structure_t::leaf(names[1]),
      coinbase::api::access_structure_t::leaf(names[2]),
      coinbase::api::access_structure_t::leaf(names[3]),
  });
  const std::vector<std::string_view> strict_quorum = {names[0], names[1], names[2], names[3]};

  std::vector<buf_t> key_blobs(n);
  std::vector<buf_t> sids(n);
  std::vector<error_t> rvs;

  run_mp(
      peers,
      [&](int i) {
        job_mp_t job{static_cast<party_idx_t>(i), name_views, *transports[static_cast<size_t>(i)]};
        return coinbase::api::ecdsa_mp::dkg_ac(job, curve_id::secp256k1, sids[static_cast<size_t>(i)], strict_ac,
                                               strict_quorum, key_blobs[static_cast<size_t>(i)]);
      },
      rvs);
  for (auto rv : rvs) ASSERT_EQ(rv, SUCCESS);

  // Try to "weaken" the policy by supplying a different access structure that allows a 2-of-4 quorum.
  const coinbase::api::access_structure_t wrong_ac =
      coinbase::api::access_structure_t::Threshold(2, {
                                                          coinbase::api::access_structure_t::leaf(names[0]),
                                                          coinbase::api::access_structure_t::leaf(names[1]),
                                                          coinbase::api::access_structure_t::leaf(names[2]),
                                                          coinbase::api::access_structure_t::leaf(names[3]),
                                                      });
  const std::vector<std::string_view> wrong_quorum = {names[0], names[1]};

  failing_transport_t t;
  job_mp_t job{/*self=*/0, wrong_quorum, t};
  const uint8_t stale_signature[] = {0x53, 0x49, 0x47};
  buf_t sig_der(stale_signature, sizeof(stale_signature));
  const buf_t msg_hash = make_msg_hash32();
  EXPECT_NE(coinbase::api::ecdsa_mp::sign_ac(job, key_blobs[0], wrong_ac, msg_hash, /*sig_receiver=*/0, sig_der),
            SUCCESS);
  EXPECT_TRUE(sig_der.empty());
}

namespace {

static bool tamper_sign_round3_ek_l_curve_to_null(buf_t& msg) {
  buf_t pairwise_msg;
  buf_t broadcast_msg;
  if (coinbase::deser(msg, pairwise_msg, broadcast_msg)) return false;

  elg_com_t eK;
  elg_com_t eRHO;
  coinbase::zk::uc_elgamal_com_t pi_eK;
  coinbase::zk::uc_elgamal_com_t pi_eRHO;
  if (coinbase::deser(broadcast_msg, eK, eRHO, pi_eK, pi_eRHO)) return false;

  eK.L = coinbase::crypto::ecc_point_t();
  broadcast_msg = coinbase::ser(eK, eRHO, pi_eK, pi_eRHO);
  msg = coinbase::ser(pairwise_msg, broadcast_msg);
  return true;
}

class tamper_sign_round3_transport_t final : public data_transport_i {
 public:
  explicit tamper_sign_round3_transport_t(std::shared_ptr<mpc_net_context_t> ctx) : ctx_(std::move(ctx)) {}

  error_t send(party_idx_t receiver, mem_t msg) override {
    buf_t out(msg);
    if (receiver == static_cast<party_idx_t>(0) && ++sends_to_victim_ == 4) {
      if (!tamper_sign_round3_ek_l_curve_to_null(out)) return E_GENERAL;
      tampered_ = true;
    }
    ctx_->send(receiver, out);
    return SUCCESS;
  }

  error_t receive(party_idx_t sender, buf_t& msg) override { return ctx_->receive(sender, msg); }

  error_t receive_all(const std::vector<party_idx_t>& senders, std::vector<buf_t>& msgs) override {
    std::vector<coinbase::mpc::party_idx_t> s;
    s.reserve(senders.size());
    for (auto x : senders) s.push_back(static_cast<coinbase::mpc::party_idx_t>(x));
    return ctx_->receive_all(s, msgs);
  }

  bool tampered() const { return tampered_; }

 private:
  std::shared_ptr<mpc_net_context_t> ctx_;
  int sends_to_victim_ = 0;
  bool tampered_ = false;
};

}  // namespace

TEST(ApiEcdsaMpAc, SignRound3NullCurveElgComFromMaliciousPeerRejected) {
  constexpr int n = 2;

  const std::vector<std::shared_ptr<mpc_net_context_t>> dkg_peers = make_peers(n);
  const std::vector<std::shared_ptr<local_api_transport_t>> dkg_transports = make_transports(dkg_peers);

  const std::vector<std::string> names = {"p0", "p1"};
  std::vector<std::string_view> name_views;
  name_views.reserve(names.size());
  for (const auto& name : names) name_views.emplace_back(name);

  const coinbase::api::access_structure_t ac =
      coinbase::api::access_structure_t::Threshold(2, {
                                                          coinbase::api::access_structure_t::leaf(names[0]),
                                                          coinbase::api::access_structure_t::leaf(names[1]),
                                                      });
  const std::vector<std::string_view> quorum_party_names = {names[0], names[1]};

  std::vector<buf_t> key_blobs(n);
  std::vector<buf_t> sids(n);
  std::vector<error_t> rvs;
  run_mp(
      dkg_peers,
      [&](int i) {
        job_mp_t job{static_cast<party_idx_t>(i), name_views, *dkg_transports[static_cast<size_t>(i)]};
        return coinbase::api::ecdsa_mp::dkg_ac(job, curve_id::secp256k1, sids[static_cast<size_t>(i)], ac,
                                               quorum_party_names, key_blobs[static_cast<size_t>(i)]);
      },
      rvs);
  for (auto rv : rvs) ASSERT_EQ(rv, SUCCESS);

  const buf_t msg_hash = make_msg_hash32();

  std::vector<std::shared_ptr<mpc_net_context_t>> sign_peers;
  sign_peers.reserve(n);
  for (int i = 0; i < n; i++) sign_peers.push_back(std::make_shared<mpc_net_context_t>(i));
  for (const auto& p : sign_peers) p->init_with_peers(sign_peers);

  local_api_transport_t sign_t0(sign_peers[0]);
  tamper_sign_round3_transport_t sign_t1(sign_peers[1]);

  std::vector<buf_t> sigs(n);
  std::vector<error_t> sign_rvs;
  run_mp(
      sign_peers,
      [&](int i) {
        job_mp_t job{static_cast<party_idx_t>(i), quorum_party_names,
                     i == 0 ? static_cast<data_transport_i&>(sign_t0) : static_cast<data_transport_i&>(sign_t1)};
        dylog_disable_scope_t no_log_err;
        // This test tampers with HLNR round-3 ElGamal commitments, so it must select HLNR
        // explicitly: the default protocol for `sign_ac` is cb-DKLs, which has no such round.
        return coinbase::api::ecdsa_mp::sign_ac_using_protocol(
            job, key_blobs[static_cast<size_t>(i)], ac, msg_hash,
            /*sig_receiver=*/0, coinbase::api::ecdsa_mp::signing_protocol::hlnr, sigs[static_cast<size_t>(i)]);
      },
      sign_rvs);

  EXPECT_TRUE(sign_t1.tampered());
  EXPECT_EQ(sign_rvs[0], E_FORMAT);
  EXPECT_EQ(sigs[0].size(), 0);
}

// P-256 keys sign with cb-DKLs. HLNR needs constant-time point addition, which the P-256
// backend does not provide, so it must reject P-256 keys with E_BADARG before sending anything.
TEST(ApiEcdsaMpP256, AdditiveSignsWithCbDklsAndRejectsHlnr) {
  constexpr int n = 3;
  auto peers = make_peers(n);
  auto transports = make_transports(peers);
  const std::vector<std::string_view> names = {"p0", "p1", "p2"};

  std::vector<buf_t> keys(n);
  std::vector<buf_t> sids(n);
  std::vector<error_t> rvs;
  run_mp(
      peers,
      [&](int i) {
        job_mp_t job{static_cast<party_idx_t>(i), names, *transports[static_cast<size_t>(i)]};
        return coinbase::api::ecdsa_mp::dkg_additive(job, curve_id::p256, keys[static_cast<size_t>(i)],
                                                     sids[static_cast<size_t>(i)]);
      },
      rvs);
  for (auto rv : rvs) ASSERT_EQ(rv, SUCCESS);

  buf_t pub;
  ASSERT_EQ(coinbase::api::ecdsa_mp::get_public_key_compressed(keys[0], pub), SUCCESS);
  coinbase::crypto::ecc_point_t Q;
  ASSERT_EQ(Q.from_bin(coinbase::crypto::curve_p256, pub), SUCCESS);
  const coinbase::crypto::ecc_pub_key_t verify_key(Q);
  const buf_t msg_hash = make_msg_hash32();

  auto sign_default = [&](const std::vector<buf_t>& key_blobs) {
    std::vector<buf_t> sigs(n);
    run_mp(
        peers,
        [&](int i) {
          job_mp_t job{static_cast<party_idx_t>(i), names, *transports[static_cast<size_t>(i)]};
          return coinbase::api::ecdsa_mp::sign_additive(job, key_blobs[static_cast<size_t>(i)], msg_hash,
                                                        /*sig_receiver=*/0, sigs[static_cast<size_t>(i)]);
        },
        rvs);
    for (auto rv : rvs) ASSERT_EQ(rv, SUCCESS);
    ASSERT_GT(sigs[0].size(), 0);
    EXPECT_EQ(verify_key.verify(msg_hash, sigs[0]), SUCCESS);
  };
  sign_default(keys);

  // Refresh keeps working on P-256, and the refreshed shares still sign.
  std::vector<buf_t> new_keys(n);
  std::vector<buf_t> refresh_sids(n);
  run_mp(
      peers,
      [&](int i) {
        job_mp_t job{static_cast<party_idx_t>(i), names, *transports[static_cast<size_t>(i)]};
        return coinbase::api::ecdsa_mp::refresh_additive(
            job, refresh_sids[static_cast<size_t>(i)], keys[static_cast<size_t>(i)], new_keys[static_cast<size_t>(i)]);
      },
      rvs);
  for (auto rv : rvs) ASSERT_EQ(rv, SUCCESS);
  sign_default(new_keys);

  // HLNR rejects the P-256 key on every party, cleanly and without blocking.
  std::vector<buf_t> hlnr_sigs(n, buf_t(mem_t::from_string("stale")));
  run_mp(
      peers,
      [&](int i) {
        job_mp_t job{static_cast<party_idx_t>(i), names, *transports[static_cast<size_t>(i)]};
        return coinbase::api::ecdsa_mp::sign_additive_using_protocol(
            job, keys[static_cast<size_t>(i)], msg_hash, /*sig_receiver=*/0,
            coinbase::api::ecdsa_mp::signing_protocol::hlnr, hlnr_sigs[static_cast<size_t>(i)]);
      },
      rvs);
  for (auto rv : rvs) EXPECT_EQ(rv, E_BADARG);
  for (const auto& sig : hlnr_sigs) EXPECT_TRUE(sig.empty());

  // The rejection happens before any message: a transport that fails every send would
  // otherwise turn the error into E_GENERAL.
  failing_transport_t no_network;
  job_mp_t job{0, names, no_network};
  buf_t sig;
  EXPECT_EQ(coinbase::api::ecdsa_mp::sign_additive_using_protocol(job, keys[0], msg_hash, 0,
                                                                  coinbase::api::ecdsa_mp::signing_protocol::hlnr, sig),
            E_BADARG);
  EXPECT_TRUE(sig.empty());
}

TEST(ApiEcdsaMpP256, AcSignsWithCbDklsAndRejectsHlnr) {
  constexpr int n = 3;
  auto peers = make_peers(n);
  auto transports = make_transports(peers);
  const std::vector<std::string> names = {"p0", "p1", "p2"};
  const std::vector<std::string_view> name_views(names.begin(), names.end());
  const coinbase::api::access_structure_t ac =
      coinbase::api::access_structure_t::Threshold(2, {
                                                          coinbase::api::access_structure_t::leaf(names[0]),
                                                          coinbase::api::access_structure_t::leaf(names[1]),
                                                          coinbase::api::access_structure_t::leaf(names[2]),
                                                      });
  const std::vector<std::string_view> quorum = {name_views[0], name_views[1]};

  std::vector<buf_t> keys(n);
  std::vector<buf_t> sids(n);
  std::vector<error_t> rvs;
  run_mp(
      peers,
      [&](int i) {
        job_mp_t job{static_cast<party_idx_t>(i), name_views, *transports[static_cast<size_t>(i)]};
        return coinbase::api::ecdsa_mp::dkg_ac(job, curve_id::p256, sids[static_cast<size_t>(i)], ac, quorum,
                                               keys[static_cast<size_t>(i)]);
      },
      rvs);
  for (auto rv : rvs) ASSERT_EQ(rv, SUCCESS);

  buf_t pub;
  ASSERT_EQ(coinbase::api::ecdsa_mp::get_public_key_compressed(keys[0], pub), SUCCESS);
  coinbase::crypto::ecc_point_t Q;
  ASSERT_EQ(Q.from_bin(coinbase::crypto::curve_p256, pub), SUCCESS);
  const coinbase::crypto::ecc_pub_key_t verify_key(Q);
  const buf_t msg_hash = make_msg_hash32();

  std::vector<std::shared_ptr<mpc_net_context_t>> sign_peers = {peers[0], peers[1]};
  std::vector<std::shared_ptr<local_api_transport_t>> sign_transports = {transports[0], transports[1]};

  std::vector<buf_t> sigs(2);
  run_mp(
      sign_peers,
      [&](int i) {
        job_mp_t job{static_cast<party_idx_t>(i), quorum, *sign_transports[static_cast<size_t>(i)]};
        return coinbase::api::ecdsa_mp::sign_ac(job, keys[static_cast<size_t>(i)], ac, msg_hash,
                                                /*sig_receiver=*/0, sigs[static_cast<size_t>(i)]);
      },
      rvs);
  for (auto rv : rvs) ASSERT_EQ(rv, SUCCESS);
  ASSERT_GT(sigs[0].size(), 0);
  EXPECT_EQ(verify_key.verify(msg_hash, sigs[0]), SUCCESS);

  std::vector<buf_t> hlnr_sigs(2, buf_t(mem_t::from_string("stale")));
  run_mp(
      sign_peers,
      [&](int i) {
        job_mp_t job{static_cast<party_idx_t>(i), quorum, *sign_transports[static_cast<size_t>(i)]};
        return coinbase::api::ecdsa_mp::sign_ac_using_protocol(
            job, keys[static_cast<size_t>(i)], ac, msg_hash,
            /*sig_receiver=*/0, coinbase::api::ecdsa_mp::signing_protocol::hlnr, hlnr_sigs[static_cast<size_t>(i)]);
      },
      rvs);
  for (auto rv : rvs) EXPECT_EQ(rv, E_BADARG);
  for (const auto& sig : hlnr_sigs) EXPECT_TRUE(sig.empty());

  failing_transport_t no_network;
  job_mp_t job{0, quorum, no_network};
  buf_t sig;
  EXPECT_EQ(coinbase::api::ecdsa_mp::sign_ac_using_protocol(job, keys[0], ac, msg_hash, 0,
                                                            coinbase::api::ecdsa_mp::signing_protocol::hlnr, sig),
            E_BADARG);
  EXPECT_TRUE(sig.empty());
}

// ------------ Disclaimer: All the following tests have been generated by AI ------------

#include <cstring>

namespace {

using coinbase::mem_t;

static void generate_mp_ac_key_blobs(curve_id curve, int n, std::vector<buf_t>& blobs) {
  auto peers = make_peers(n);
  auto transports = make_transports(peers);

  std::vector<std::string> names;
  std::vector<std::string_view> name_views;
  for (int i = 0; i < n; i++) names.push_back("p" + std::to_string(i));
  for (const auto& nm : names) name_views.emplace_back(nm);

  const auto ac = coinbase::api::access_structure_t::Threshold(2, {
                                                                      coinbase::api::access_structure_t::leaf(names[0]),
                                                                      coinbase::api::access_structure_t::leaf(names[1]),
                                                                      coinbase::api::access_structure_t::leaf(names[2]),
                                                                      coinbase::api::access_structure_t::leaf(names[3]),
                                                                  });
  const std::vector<std::string_view> quorum = {names[0], names[1]};

  blobs.resize(n);
  std::vector<buf_t> sids(n);
  std::vector<error_t> rvs;
  run_mp(
      peers,
      [&](int i) {
        job_mp_t job{static_cast<party_idx_t>(i), name_views, *transports[static_cast<size_t>(i)]};
        return coinbase::api::ecdsa_mp::dkg_ac(job, curve, sids[static_cast<size_t>(i)], ac, quorum,
                                               blobs[static_cast<size_t>(i)]);
      },
      rvs);
  for (auto rv : rvs) ASSERT_EQ(rv, SUCCESS);
}

}  // namespace

class ApiEcdsaMpAcNegWithBlobs : public ::testing::Test {
 protected:
  static void SetUpTestSuite() { generate_mp_ac_key_blobs(curve_id::secp256k1, 4, blobs_); }
  static std::vector<buf_t> blobs_;
};

std::vector<buf_t> ApiEcdsaMpAcNegWithBlobs::blobs_;

TEST(ApiEcdsaMpAc, NegDkgEdwardsCurve) {
  failing_transport_t t;
  std::vector<std::string_view> names = {"p0", "p1"};
  job_mp_t job{/*self=*/0, names, t};
  const auto ac = coinbase::api::access_structure_t::And({
      coinbase::api::access_structure_t::leaf(names[0]),
      coinbase::api::access_structure_t::leaf(names[1]),
  });
  const std::vector<std::string_view> quorum = {names[0], names[1]};
  buf_t sid, key_blob;
  EXPECT_NE(coinbase::api::ecdsa_mp::dkg_ac(job, curve_id::ed25519, sid, ac, quorum, key_blob), SUCCESS);
}

TEST(ApiEcdsaMpAc, NegDkgInvalidCurveValues) {
  failing_transport_t t;
  std::vector<std::string_view> names = {"p0", "p1"};
  job_mp_t job{/*self=*/0, names, t};
  const auto ac = coinbase::api::access_structure_t::And({
      coinbase::api::access_structure_t::leaf(names[0]),
      coinbase::api::access_structure_t::leaf(names[1]),
  });
  const std::vector<std::string_view> quorum = {names[0], names[1]};
  for (uint32_t val : {0u, 4u, 255u}) {
    buf_t sid, key_blob;
    EXPECT_NE(coinbase::api::ecdsa_mp::dkg_ac(job, static_cast<curve_id>(val), sid, ac, quorum, key_blob), SUCCESS)
        << "Expected failure for curve_id=" << val;
  }
}

TEST(ApiEcdsaMpAc, NegDkgEmptyQuorum) {
  failing_transport_t t;
  std::vector<std::string_view> names = {"p0", "p1"};
  job_mp_t job{/*self=*/0, names, t};
  const auto ac = coinbase::api::access_structure_t::And({
      coinbase::api::access_structure_t::leaf(names[0]),
      coinbase::api::access_structure_t::leaf(names[1]),
  });
  const std::vector<std::string_view> empty_quorum;
  buf_t sid, key_blob;
  EXPECT_NE(coinbase::api::ecdsa_mp::dkg_ac(job, curve_id::secp256k1, sid, ac, empty_quorum, key_blob), SUCCESS);
}

TEST(ApiEcdsaMpAc, NegDkgSinglePartyJob) {
  failing_transport_t t;
  std::vector<std::string_view> names = {"p0"};
  job_mp_t job{/*self=*/0, names, t};
  const auto ac = coinbase::api::access_structure_t::Threshold(1, {
                                                                      coinbase::api::access_structure_t::leaf(names[0]),
                                                                  });
  const std::vector<std::string_view> quorum = {names[0]};
  buf_t sid, key_blob;
  EXPECT_NE(coinbase::api::ecdsa_mp::dkg_ac(job, curve_id::secp256k1, sid, ac, quorum, key_blob), SUCCESS);
}

TEST(ApiEcdsaMpAc, NegDkgEmptyPartyName) {
  failing_transport_t t;
  std::vector<std::string_view> names = {"p0", "", "p2"};
  job_mp_t job{/*self=*/0, names, t};
  const auto ac = coinbase::api::access_structure_t::And({
      coinbase::api::access_structure_t::leaf(names[0]),
      coinbase::api::access_structure_t::leaf(names[1]),
      coinbase::api::access_structure_t::leaf(names[2]),
  });
  const std::vector<std::string_view> quorum = {names[0], names[1], names[2]};
  buf_t sid, key_blob;
  EXPECT_NE(coinbase::api::ecdsa_mp::dkg_ac(job, curve_id::secp256k1, sid, ac, quorum, key_blob), SUCCESS);
}

TEST(ApiEcdsaMpAc, NegDkgThresholdExceedsChildren) {
  failing_transport_t t;
  std::vector<std::string_view> names = {"p0", "p1"};
  job_mp_t job{/*self=*/0, names, t};
  const auto ac = coinbase::api::access_structure_t::Threshold(3, {
                                                                      coinbase::api::access_structure_t::leaf(names[0]),
                                                                      coinbase::api::access_structure_t::leaf(names[1]),
                                                                  });
  const std::vector<std::string_view> quorum = {names[0], names[1]};
  buf_t sid, key_blob;
  EXPECT_EQ(coinbase::api::ecdsa_mp::dkg_ac(job, curve_id::secp256k1, sid, ac, quorum, key_blob), E_BADARG);
}

TEST(ApiEcdsaMpAc, NegDkgNegativeThreshold) {
  failing_transport_t t;
  std::vector<std::string_view> names = {"p0", "p1"};
  job_mp_t job{/*self=*/0, names, t};
  const auto ac =
      coinbase::api::access_structure_t::Threshold(-1, {
                                                           coinbase::api::access_structure_t::leaf(names[0]),
                                                           coinbase::api::access_structure_t::leaf(names[1]),
                                                       });
  const std::vector<std::string_view> quorum = {names[0], names[1]};
  buf_t sid, key_blob;
  EXPECT_EQ(coinbase::api::ecdsa_mp::dkg_ac(job, curve_id::secp256k1, sid, ac, quorum, key_blob), E_BADARG);
}

TEST(ApiEcdsaMpAc, NegSignAcEmptyKeyBlob) {
  failing_transport_t t;
  std::vector<std::string_view> names = {"p0", "p1"};
  job_mp_t job{/*self=*/0, names, t};
  const auto ac = coinbase::api::access_structure_t::And({
      coinbase::api::access_structure_t::leaf(names[0]),
      coinbase::api::access_structure_t::leaf(names[1]),
  });
  buf_t msg_hash = make_msg_hash32();
  buf_t sig = mem_t::from_string("stale signature");
  EXPECT_NE(coinbase::api::ecdsa_mp::sign_ac(job, mem_t(), ac, msg_hash, /*sig_receiver=*/0, sig), SUCCESS);
  EXPECT_TRUE(sig.empty());
}

TEST(ApiEcdsaMpAc, NegSignAcGarbageKeyBlob) {
  failing_transport_t t;
  std::vector<std::string_view> names = {"p0", "p1"};
  job_mp_t job{/*self=*/0, names, t};
  const auto ac = coinbase::api::access_structure_t::And({
      coinbase::api::access_structure_t::leaf(names[0]),
      coinbase::api::access_structure_t::leaf(names[1]),
  });
  uint8_t garbage[] = {0xDE, 0xAD, 0xBE, 0xEF};
  buf_t msg_hash = make_msg_hash32();
  buf_t sig;
  EXPECT_NE(
      coinbase::api::ecdsa_mp::sign_ac(job, mem_t(garbage, sizeof(garbage)), ac, msg_hash, /*sig_receiver=*/0, sig),
      SUCCESS);
}

TEST(ApiEcdsaMpAc, NegSignAcAllZeroKeyBlob) {
  failing_transport_t t;
  std::vector<std::string_view> names = {"p0", "p1"};
  job_mp_t job{/*self=*/0, names, t};
  const auto ac = coinbase::api::access_structure_t::And({
      coinbase::api::access_structure_t::leaf(names[0]),
      coinbase::api::access_structure_t::leaf(names[1]),
  });
  uint8_t zeros[64] = {};
  buf_t msg_hash = make_msg_hash32();
  buf_t sig;
  EXPECT_NE(coinbase::api::ecdsa_mp::sign_ac(job, mem_t(zeros, sizeof(zeros)), ac, msg_hash, /*sig_receiver=*/0, sig),
            SUCCESS);
}

TEST(ApiEcdsaMpAc, NegSignAcOversizedKeyBlob) {
  failing_transport_t t;
  std::vector<std::string_view> names = {"p0", "p1"};
  job_mp_t job{/*self=*/0, names, t};
  const auto ac = coinbase::api::access_structure_t::And({
      coinbase::api::access_structure_t::leaf(names[0]),
      coinbase::api::access_structure_t::leaf(names[1]),
  });
  buf_t big(1024 * 1024 + 1);
  std::memset(big.data(), 0xAB, static_cast<size_t>(big.size()));
  buf_t msg_hash = make_msg_hash32();
  buf_t sig;
  EXPECT_NE(coinbase::api::ecdsa_mp::sign_ac(job, big, ac, msg_hash, /*sig_receiver=*/0, sig), SUCCESS);
}

TEST(ApiEcdsaMpAc, NegSignAcEmptyMsgHash) {
  failing_transport_t t;
  std::vector<std::string_view> names = {"p0", "p1"};
  job_mp_t job{/*self=*/0, names, t};
  const auto ac = coinbase::api::access_structure_t::And({
      coinbase::api::access_structure_t::leaf(names[0]),
      coinbase::api::access_structure_t::leaf(names[1]),
  });
  uint8_t garbage[] = {0xDE, 0xAD, 0xBE, 0xEF};
  buf_t sig;
  EXPECT_NE(
      coinbase::api::ecdsa_mp::sign_ac(job, mem_t(garbage, sizeof(garbage)), ac, mem_t(), /*sig_receiver=*/0, sig),
      SUCCESS);
}

TEST(ApiEcdsaMpAc, NegSignAcOversizedMsgHash) {
  failing_transport_t t;
  std::vector<std::string_view> names = {"p0", "p1"};
  job_mp_t job{/*self=*/0, names, t};
  const auto ac = coinbase::api::access_structure_t::And({
      coinbase::api::access_structure_t::leaf(names[0]),
      coinbase::api::access_structure_t::leaf(names[1]),
  });
  uint8_t garbage[] = {0xDE, 0xAD, 0xBE, 0xEF};
  buf_t huge_hash(65);
  std::memset(huge_hash.data(), 0x42, static_cast<size_t>(huge_hash.size()));
  buf_t sig;
  EXPECT_NE(
      coinbase::api::ecdsa_mp::sign_ac(job, mem_t(garbage, sizeof(garbage)), ac, huge_hash, /*sig_receiver=*/0, sig),
      SUCCESS);
}

TEST(ApiEcdsaMpAc, NegSignAcNegativeSigReceiver) {
  failing_transport_t t;
  std::vector<std::string_view> names = {"p0", "p1"};
  job_mp_t job{/*self=*/0, names, t};
  const auto ac = coinbase::api::access_structure_t::And({
      coinbase::api::access_structure_t::leaf(names[0]),
      coinbase::api::access_structure_t::leaf(names[1]),
  });
  uint8_t garbage[] = {0xDE, 0xAD, 0xBE, 0xEF};
  buf_t msg_hash = make_msg_hash32();
  buf_t sig;
  EXPECT_NE(
      coinbase::api::ecdsa_mp::sign_ac(job, mem_t(garbage, sizeof(garbage)), ac, msg_hash, /*sig_receiver=*/-1, sig),
      SUCCESS);
}

TEST(ApiEcdsaMpAc, NegSignAcSigReceiverTooLarge) {
  failing_transport_t t;
  std::vector<std::string_view> names = {"p0", "p1"};
  job_mp_t job{/*self=*/0, names, t};
  const auto ac = coinbase::api::access_structure_t::And({
      coinbase::api::access_structure_t::leaf(names[0]),
      coinbase::api::access_structure_t::leaf(names[1]),
  });
  uint8_t garbage[] = {0xDE, 0xAD, 0xBE, 0xEF};
  buf_t msg_hash = make_msg_hash32();
  buf_t sig;
  EXPECT_NE(coinbase::api::ecdsa_mp::sign_ac(job, mem_t(garbage, sizeof(garbage)), ac, msg_hash,
                                             /*sig_receiver=*/static_cast<party_idx_t>(names.size()), sig),
            SUCCESS);
}

TEST(ApiEcdsaMpAc, NegSignAcEmptyAndAccessStructure) {
  failing_transport_t t;
  std::vector<std::string_view> names = {"p0", "p1"};
  job_mp_t job{/*self=*/0, names, t};
  const auto ac = coinbase::api::access_structure_t::And({});
  uint8_t garbage[] = {0xDE, 0xAD, 0xBE, 0xEF};
  buf_t msg_hash = make_msg_hash32();
  buf_t sig;
  EXPECT_NE(
      coinbase::api::ecdsa_mp::sign_ac(job, mem_t(garbage, sizeof(garbage)), ac, msg_hash, /*sig_receiver=*/0, sig),
      SUCCESS);
}

TEST(ApiEcdsaMpAc, NegSignAcEmptyOrAccessStructure) {
  failing_transport_t t;
  std::vector<std::string_view> names = {"p0", "p1"};
  job_mp_t job{/*self=*/0, names, t};
  const auto ac = coinbase::api::access_structure_t::Or({});
  uint8_t garbage[] = {0xDE, 0xAD, 0xBE, 0xEF};
  buf_t msg_hash = make_msg_hash32();
  buf_t sig;
  EXPECT_NE(
      coinbase::api::ecdsa_mp::sign_ac(job, mem_t(garbage, sizeof(garbage)), ac, msg_hash, /*sig_receiver=*/0, sig),
      SUCCESS);
}

TEST(ApiEcdsaMpAc, NegRefreshAcEmptyKeyBlob) {
  failing_transport_t t;
  std::vector<std::string_view> names = {"p0", "p1"};
  job_mp_t job{/*self=*/0, names, t};
  const auto ac = coinbase::api::access_structure_t::And({
      coinbase::api::access_structure_t::leaf(names[0]),
      coinbase::api::access_structure_t::leaf(names[1]),
  });
  const std::vector<std::string_view> quorum = {names[0], names[1]};
  buf_t sid, new_key_blob;
  EXPECT_NE(coinbase::api::ecdsa_mp::refresh_ac(job, sid, mem_t(), ac, quorum, new_key_blob), SUCCESS);
}

TEST(ApiEcdsaMpAc, NegRefreshAcGarbageKeyBlob) {
  failing_transport_t t;
  std::vector<std::string_view> names = {"p0", "p1"};
  job_mp_t job{/*self=*/0, names, t};
  const auto ac = coinbase::api::access_structure_t::And({
      coinbase::api::access_structure_t::leaf(names[0]),
      coinbase::api::access_structure_t::leaf(names[1]),
  });
  uint8_t garbage[] = {0xDE, 0xAD, 0xBE, 0xEF};
  const std::vector<std::string_view> quorum = {names[0], names[1]};
  buf_t sid, new_key_blob;
  EXPECT_NE(coinbase::api::ecdsa_mp::refresh_ac(job, sid, mem_t(garbage, sizeof(garbage)), ac, quorum, new_key_blob),
            SUCCESS);
}

TEST(ApiEcdsaMpAc, NegRefreshAcAllZeroKeyBlob) {
  failing_transport_t t;
  std::vector<std::string_view> names = {"p0", "p1"};
  job_mp_t job{/*self=*/0, names, t};
  const auto ac = coinbase::api::access_structure_t::And({
      coinbase::api::access_structure_t::leaf(names[0]),
      coinbase::api::access_structure_t::leaf(names[1]),
  });
  uint8_t zeros[64] = {};
  const std::vector<std::string_view> quorum = {names[0], names[1]};
  buf_t sid, new_key_blob;
  EXPECT_NE(coinbase::api::ecdsa_mp::refresh_ac(job, sid, mem_t(zeros, sizeof(zeros)), ac, quorum, new_key_blob),
            SUCCESS);
}

TEST(ApiEcdsaMpAc, NegRefreshAcOversizedKeyBlob) {
  failing_transport_t t;
  std::vector<std::string_view> names = {"p0", "p1"};
  job_mp_t job{/*self=*/0, names, t};
  const auto ac = coinbase::api::access_structure_t::And({
      coinbase::api::access_structure_t::leaf(names[0]),
      coinbase::api::access_structure_t::leaf(names[1]),
  });
  buf_t big(1024 * 1024 + 1);
  std::memset(big.data(), 0xAB, static_cast<size_t>(big.size()));
  const std::vector<std::string_view> quorum = {names[0], names[1]};
  buf_t sid, new_key_blob;
  EXPECT_NE(coinbase::api::ecdsa_mp::refresh_ac(job, sid, big, ac, quorum, new_key_blob), SUCCESS);
}

TEST(ApiEcdsaMpAc, NegRefreshAcEmptyQuorum) {
  failing_transport_t t;
  std::vector<std::string_view> names = {"p0", "p1"};
  job_mp_t job{/*self=*/0, names, t};
  const auto ac = coinbase::api::access_structure_t::And({
      coinbase::api::access_structure_t::leaf(names[0]),
      coinbase::api::access_structure_t::leaf(names[1]),
  });
  uint8_t garbage[] = {0xDE, 0xAD, 0xBE, 0xEF};
  const std::vector<std::string_view> empty_quorum;
  buf_t sid, new_key_blob;
  EXPECT_NE(
      coinbase::api::ecdsa_mp::refresh_ac(job, sid, mem_t(garbage, sizeof(garbage)), ac, empty_quorum, new_key_blob),
      SUCCESS);
}

TEST_F(ApiEcdsaMpAcNegWithBlobs, NegSignAcEmptyMsgHashValidBlob) {
  std::vector<std::string> names = {"p0", "p1"};
  std::vector<std::string_view> name_views(names.begin(), names.end());
  failing_transport_t t;
  job_mp_t job{/*self=*/0, name_views, t};
  const auto ac = coinbase::api::access_structure_t::Threshold(2, {
                                                                      coinbase::api::access_structure_t::leaf("p0"),
                                                                      coinbase::api::access_structure_t::leaf("p1"),
                                                                      coinbase::api::access_structure_t::leaf("p2"),
                                                                      coinbase::api::access_structure_t::leaf("p3"),
                                                                  });
  buf_t sig;
  EXPECT_NE(coinbase::api::ecdsa_mp::sign_ac(job, blobs_[0], ac, mem_t(), /*sig_receiver=*/0, sig), SUCCESS);
}

TEST_F(ApiEcdsaMpAcNegWithBlobs, NegSignAcOversizedMsgHashValidBlob) {
  std::vector<std::string> names = {"p0", "p1"};
  std::vector<std::string_view> name_views(names.begin(), names.end());
  failing_transport_t t;
  job_mp_t job{/*self=*/0, name_views, t};
  const auto ac = coinbase::api::access_structure_t::Threshold(2, {
                                                                      coinbase::api::access_structure_t::leaf("p0"),
                                                                      coinbase::api::access_structure_t::leaf("p1"),
                                                                      coinbase::api::access_structure_t::leaf("p2"),
                                                                      coinbase::api::access_structure_t::leaf("p3"),
                                                                  });
  buf_t huge_hash(65);
  std::memset(huge_hash.data(), 0x42, static_cast<size_t>(huge_hash.size()));
  buf_t sig;
  EXPECT_NE(coinbase::api::ecdsa_mp::sign_ac(job, blobs_[0], ac, huge_hash, /*sig_receiver=*/0, sig), SUCCESS);
}

TEST_F(ApiEcdsaMpAcNegWithBlobs, NegSignAcInvalidAccessStructureClearsOutput) {
  std::vector<std::string_view> names = {"p0", "p1"};
  failing_transport_t t;
  job_mp_t job{/*self=*/0, names, t};
  const auto invalid_ac = coinbase::api::access_structure_t::And({});
  const uint8_t stale_signature[] = {0x53, 0x49, 0x47};
  buf_t sig(stale_signature, sizeof(stale_signature));

  EXPECT_NE(coinbase::api::ecdsa_mp::sign_ac(job, blobs_[0], invalid_ac, make_msg_hash32(), /*sig_receiver=*/0, sig),
            SUCCESS);
  EXPECT_TRUE(sig.empty());
}

TEST_F(ApiEcdsaMpAcNegWithBlobs, NegRefreshAcInvalidAccessStructure) {
  std::vector<std::string> names = {"p0", "p1", "p2", "p3"};
  std::vector<std::string_view> name_views(names.begin(), names.end());
  failing_transport_t t;
  job_mp_t job{/*self=*/0, name_views, t};
  const auto bad_ac = coinbase::api::access_structure_t::leaf("p0");
  const std::vector<std::string_view> quorum = {"p0", "p1"};
  buf_t sid, new_key_blob;
  EXPECT_NE(coinbase::api::ecdsa_mp::refresh_ac(job, sid, blobs_[0], bad_ac, quorum, new_key_blob), SUCCESS);
}

TEST_F(ApiEcdsaMpAcNegWithBlobs, NegAttachWrongScalarSize) {
  buf_t pub_blob, x;
  ASSERT_EQ(coinbase::api::ecdsa_mp::detach_private_scalar(blobs_[0], pub_blob, x), SUCCESS);

  buf_t Qi;
  ASSERT_EQ(coinbase::api::ecdsa_mp::get_public_share_compressed(blobs_[0], Qi), SUCCESS);

  buf_t wrong_size(16);
  std::memset(wrong_size.data(), 0x01, static_cast<size_t>(wrong_size.size()));
  buf_t out;
  EXPECT_NE(coinbase::api::ecdsa_mp::attach_private_scalar(pub_blob, wrong_size, Qi, out), SUCCESS);
}

TEST_F(ApiEcdsaMpAcNegWithBlobs, NegAttachGarbageScalar) {
  buf_t pub_blob, x;
  ASSERT_EQ(coinbase::api::ecdsa_mp::detach_private_scalar(blobs_[0], pub_blob, x), SUCCESS);

  buf_t Qi;
  ASSERT_EQ(coinbase::api::ecdsa_mp::get_public_share_compressed(blobs_[0], Qi), SUCCESS);

  buf_t garbage_scalar(x.size());
  std::memset(garbage_scalar.data(), 0xDE, static_cast<size_t>(garbage_scalar.size()));
  buf_t out;
  EXPECT_NE(coinbase::api::ecdsa_mp::attach_private_scalar(pub_blob, garbage_scalar, Qi, out), SUCCESS);
}

TEST_F(ApiEcdsaMpAcNegWithBlobs, NegAttachZeroScalar) {
  buf_t pub_blob, x;
  ASSERT_EQ(coinbase::api::ecdsa_mp::detach_private_scalar(blobs_[0], pub_blob, x), SUCCESS);

  buf_t Qi;
  ASSERT_EQ(coinbase::api::ecdsa_mp::get_public_share_compressed(blobs_[0], Qi), SUCCESS);

  buf_t zero_scalar(x.size());
  std::memset(zero_scalar.data(), 0x00, static_cast<size_t>(zero_scalar.size()));
  buf_t out;
  EXPECT_NE(coinbase::api::ecdsa_mp::attach_private_scalar(pub_blob, zero_scalar, Qi, out), SUCCESS);
}

TEST_F(ApiEcdsaMpAcNegWithBlobs, NegAttachEmptyPublicShare) {
  buf_t pub_blob, x;
  ASSERT_EQ(coinbase::api::ecdsa_mp::detach_private_scalar(blobs_[0], pub_blob, x), SUCCESS);

  buf_t out;
  EXPECT_NE(coinbase::api::ecdsa_mp::attach_private_scalar(pub_blob, x, mem_t(), out), SUCCESS);
}

TEST_F(ApiEcdsaMpAcNegWithBlobs, NegAttachAllZeroPublicShare) {
  buf_t pub_blob, x;
  ASSERT_EQ(coinbase::api::ecdsa_mp::detach_private_scalar(blobs_[0], pub_blob, x), SUCCESS);

  uint8_t zero_point[33] = {};
  buf_t out;
  EXPECT_NE(coinbase::api::ecdsa_mp::attach_private_scalar(pub_blob, x, mem_t(zero_point, 33), out), SUCCESS);
}

// ==========================================================================
// Refresh outputs on failure: cleared, unless they alias the input blob (in-place).
// ==========================================================================

class ApiEcdsaMpRefreshOutput : public ::testing::Test {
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
           return coinbase::api::ecdsa_mp::dkg_additive(job, curve_id::secp256k1, additive_[i], sids[i]);
         }))
      ASSERT_EQ(rv, SUCCESS);
    const auto access = ac();
    for (auto rv : run_parties([&](const job_mp_t& job, size_t i) {
           return coinbase::api::ecdsa_mp::dkg_ac(job, curve_id::secp256k1, sids[i], access, names(), ac_[i]);
         }))
      ASSERT_EQ(rv, SUCCESS);
  }

  static std::vector<buf_t> additive_;
  static std::vector<buf_t> ac_;
};
std::vector<buf_t> ApiEcdsaMpRefreshOutput::additive_;
std::vector<buf_t> ApiEcdsaMpRefreshOutput::ac_;

TEST_F(ApiEcdsaMpRefreshOutput, RefreshAdditiveFailureOutputs) {
  failing_transport_t t;
  job_mp_t job{/*self=*/0, names(), t};
  {
    // Protocol failure on an in-place call keeps the old share.
    buf_t sid, blob = additive_[0];
    EXPECT_NE(coinbase::api::ecdsa_mp::refresh_additive(job, sid, blob, blob), SUCCESS);
    EXPECT_EQ(blob, additive_[0]);
  }
  {
    // Protocol failure with a separate output clears it.
    buf_t sid, out(coinbase::mem_t::from_string("stale key blob"));
    EXPECT_NE(coinbase::api::ecdsa_mp::refresh_additive(job, sid, additive_[0], out), SUCCESS);
    EXPECT_TRUE(out.empty());
  }
  {
    // Validation failure with a separate output clears it.
    const uint8_t garbage[] = {0xde, 0xad, 0xbe, 0xef};
    buf_t sid, out(coinbase::mem_t::from_string("stale key blob"));
    EXPECT_NE(coinbase::api::ecdsa_mp::refresh_additive(job, sid, coinbase::mem_t(garbage, sizeof(garbage)), out),
              SUCCESS);
    EXPECT_TRUE(out.empty());
  }
}

TEST_F(ApiEcdsaMpRefreshOutput, RefreshAcFailureOutputs) {
  failing_transport_t t;
  job_mp_t job{/*self=*/0, names(), t};
  const auto access = ac();
  {
    buf_t sid, blob = ac_[0];
    EXPECT_NE(coinbase::api::ecdsa_mp::refresh_ac(job, sid, blob, access, names(), blob), SUCCESS);
    EXPECT_EQ(blob, ac_[0]);
  }
  {
    buf_t sid, out(coinbase::mem_t::from_string("stale key blob"));
    EXPECT_NE(coinbase::api::ecdsa_mp::refresh_ac(job, sid, ac_[0], access, names(), out), SUCCESS);
    EXPECT_TRUE(out.empty());
  }
  {
    const uint8_t garbage[] = {0xde, 0xad, 0xbe, 0xef};
    buf_t sid, out(coinbase::mem_t::from_string("stale key blob"));
    EXPECT_NE(
        coinbase::api::ecdsa_mp::refresh_ac(job, sid, coinbase::mem_t(garbage, sizeof(garbage)), access, names(), out),
        SUCCESS);
    EXPECT_TRUE(out.empty());
  }
}

TEST_F(ApiEcdsaMpRefreshOutput, RefreshInPlaceSucceeds) {
  buf_t pub_old;
  ASSERT_EQ(coinbase::api::ecdsa_mp::get_public_key_compressed(additive_[0], pub_old), SUCCESS);

  std::vector<buf_t> blobs = additive_;
  std::vector<buf_t> sids(2);
  for (auto rv : run_parties([&](const job_mp_t& job, size_t i) {
         return coinbase::api::ecdsa_mp::refresh_additive(job, sids[i], blobs[i], blobs[i]);
       }))
    ASSERT_EQ(rv, SUCCESS);

  std::vector<buf_t> ac_blobs = ac_;
  std::vector<buf_t> ac_sids(2);
  const auto access = ac();
  for (auto rv : run_parties([&](const job_mp_t& job, size_t i) {
         return coinbase::api::ecdsa_mp::refresh_ac(job, ac_sids[i], ac_blobs[i], access, names(), ac_blobs[i]);
       }))
    ASSERT_EQ(rv, SUCCESS);

  buf_t pub_ac_old;
  ASSERT_EQ(coinbase::api::ecdsa_mp::get_public_key_compressed(ac_[0], pub_ac_old), SUCCESS);
  for (size_t i = 0; i < 2; i++) {
    EXPECT_NE(blobs[i], additive_[i]);
    EXPECT_NE(ac_blobs[i], ac_[i]);
    buf_t pub, pub_ac;
    ASSERT_EQ(coinbase::api::ecdsa_mp::get_public_key_compressed(blobs[i], pub), SUCCESS);
    ASSERT_EQ(coinbase::api::ecdsa_mp::get_public_key_compressed(ac_blobs[i], pub_ac), SUCCESS);
    EXPECT_EQ(pub, pub_old);
    EXPECT_EQ(pub_ac, pub_ac_old);
  }
}
