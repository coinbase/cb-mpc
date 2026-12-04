#include <gtest/gtest.h>

#include <cbmpc/internal/core/strext.h>
#include <cbmpc/internal/crypto/secret_sharing.h>
#include <cbmpc/internal/protocol/ec_dkg.h>

#include "utils/local_network/mpc_tester.h"
#include "utils/test_macros.h"

using namespace coinbase;
using namespace coinbase::crypto;
using namespace coinbase::crypto::ss;
using namespace coinbase::mpc::eckey;

// Defined in tests/unit/crypto/test_secret_sharing.cpp
void generate_test_ac(ecurve_t curve, coinbase::crypto::ss::ac_owned_t& ac);
std::set<coinbase::crypto::pname_t> generate_test_quorum(const coinbase::crypto::ss::ac_t& ac);

namespace {

static void RunDkgAndAdditiveShareTest(crypto::ss::node_t* root_node, const std::vector<crypto::pname_t>& pnames,
                                       const std::set<int>& dkg_quorum_indices,
                                       const std::set<crypto::pname_t>& additive_quorum_names) {
  using namespace coinbase;
  using namespace coinbase::mpc::eckey;
  using namespace coinbase::crypto;
  using namespace coinbase::crypto::ss;
  using namespace coinbase::testutils;

  ecurve_t curve = crypto::curve_secp256k1;
  const auto& G = curve.generator();
  ss::ac_t ac;
  ac.curve = curve;
  ac.root = root_node;
  ASSERT_TRUE(ac.enough_for_quorum(additive_quorum_names));

  mpc::party_set_t quorum_party_set;
  for (int idx : dkg_quorum_indices) quorum_party_set.add(idx);

  std::vector<coinbase::mpc::eckey::key_share_mp_t> keyshares(pnames.size());
  std::vector<buf_t> dkg_sids(pnames.size());
  mpc_runner_t all_parties_runner(pnames);
  all_parties_runner.run_mpc([&](mpc::job_mp_t& job) {
    const int i = job.get_party_idx();
    ASSERT_OK(
        coinbase::mpc::eckey::key_share_mp_t::dkg_threshold(job, ac, quorum_party_set, keyshares[i], dkg_sids[i]));
  });
  ASSERT_FALSE(dkg_sids[0].empty());
  for (size_t i = 1; i < dkg_sids.size(); i++) EXPECT_EQ(dkg_sids[0], dkg_sids[i]);

  // Basic key consistency
  for (int i = 0; i < pnames.size(); i++) {
    EXPECT_EQ(keyshares[i].x_share * G, keyshares[i].Qis[pnames[i]]);
    EXPECT_EQ(keyshares[i].Q, keyshares[0].Q);
  }

  // Test to_additive_share for each member in the additive quorum
  std::map<crypto::pname_t, int> index_map;
  for (int i = 0; i < pnames.size(); i++) index_map[pnames[i]] = i;
  bn_t additive_x_sum = 0;
  bool has_reference_Qis = false;
  party_map_t<ecc_point_t> reference_Qis;
  for (const auto& name : additive_quorum_names) {
    coinbase::mpc::eckey::key_share_mp_t additive_share;
    ASSERT_OK(keyshares[index_map[name]].to_additive_share(ac, additive_quorum_names, additive_share));
    EXPECT_EQ(additive_share.Q, keyshares[0].Q);

    for (const auto& qn : additive_quorum_names) {
      ASSERT_TRUE(additive_share.Qis.count(qn));
      EXPECT_TRUE(additive_share.Qis[qn].valid());
    }

    if (!has_reference_Qis) {
      reference_Qis = additive_share.Qis;
      has_reference_Qis = true;
    } else {
      EXPECT_EQ(additive_share.Qis, reference_Qis);
    }

    MODULO(curve.order()) additive_x_sum += additive_share.x_share;
    EXPECT_EQ(additive_share.x_share * G, additive_share.Qis[name]);
  }

  ecc_point_t additive_Q_sum = curve.infinity();
  for (const auto& entry : reference_Qis) {
    additive_Q_sum += entry.second;
  }
  EXPECT_EQ(additive_Q_sum, keyshares[0].Q);
  EXPECT_EQ(additive_x_sum * G, keyshares[0].Q);
}

TEST(ECDKG, ReconstructPubAdditiveShares) {
  // Build access structure:
  // AND(
  //   AND(p0, p1),
  //   THRESHOLD[1](p2, p3)
  // )
  node_t* root_node = new node_t(
      node_e::AND, "", 0,
      {new node_t(node_e::AND, "group-1", 0, {new node_t(node_e::LEAF, "p0"), new node_t(node_e::LEAF, "p1")}),
       new node_t(node_e::THRESHOLD, "threshold-node", 1,
                  {new node_t(node_e::LEAF, "p2"), new node_t(node_e::LEAF, "p3")})});

  ecurve_t curve = crypto::curve_secp256k1;
  const auto& G = curve.generator();
  ss::ac_t ac;
  ac.curve = curve;
  ac.root = root_node;

  std::set<crypto::pname_t> quorum = {"p0", "p1", "p2"};

  // Construct key share for party p2, with Q and Qis taken from a real DKG run
  key_share_mp_t ks;
  ks.curve = curve;
  ks.party_name = "p2";
  ks.x_share = bn_t::from_hex("e4f333d0bae7b038d6520e3898a420b0ec45a3816c783b1f1b51ddd7e5ed4d5b");

  buf_t q;
  ASSERT_TRUE(strext::from_hex(q,
                               "043ba974482f15ea45d22ad2022c5168e36ff3e320ef49c36b65388090c2e7bf50fb79a1648f194fdd38733"
                               "a6503a13e5f6be7bf7979ebbf0f33a7849f69886311"));
  ASSERT_EQ(ks.Q.from_bin(curve, mem_t(q.data(), q.size())), 0);

  ASSERT_TRUE(strext::from_hex(q,
                               "046df7e34ba10dd371efb4b3c508918115d258a9e05c69869e6bd33804cf1450d1e5a64c161b97063a3d662"
                               "29169d79db391a9f8bfaba0661c9f8aab2f2882409d"));
  ASSERT_EQ(ks.Qis["p0"].from_bin(curve, mem_t(q.data(), q.size())), 0);
  ASSERT_TRUE(strext::from_hex(q,
                               "049a17a7674840e077daf26c7a0968eac8b1682b35d2d5dac09be5421b70da590ff9bb515f4bd6e30a5d77c"
                               "87dfeaf9fbf7bf81f7386b5650276afb082d685875a"));
  ASSERT_EQ(ks.Qis["p1"].from_bin(curve, mem_t(q.data(), q.size())), 0);
  ASSERT_TRUE(strext::from_hex(q,
                               "048ce1b47d641157ae2ce9636b72f3345e162ea904b8830e96c92a6ec3d5842b8f2955d0ff48d08ef46856e"
                               "f593a71b29be6092e4a5929e606c7eaf75a099394bf"));
  ASSERT_EQ(ks.Qis["p2"].from_bin(curve, mem_t(q.data(), q.size())), 0);
  ASSERT_TRUE(strext::from_hex(q,
                               "048ce1b47d641157ae2ce9636b72f3345e162ea904b8830e96c92a6ec3d5842b8f2955d0ff48d08ef46856e"
                               "f593a71b29be6092e4a5929e606c7eaf75a099394bf"));
  ASSERT_EQ(ks.Qis["p3"].from_bin(curve, mem_t(q.data(), q.size())), 0);

  key_share_mp_t additive_share;
  error_t rv = ks.to_additive_share(ac, quorum, additive_share);
  ASSERT_EQ(rv, 0);

  // Expect that p0, p1 remain as provided and p2 is reconstructed, not invalid
  EXPECT_TRUE(additive_share.Qis["p0"].valid());
  EXPECT_TRUE(additive_share.Qis["p1"].valid());
  EXPECT_TRUE(additive_share.Qis["p2"].valid());

  // Additionally check that p2 equals the expected hex point
  buf_t expected_bin;
  ASSERT_TRUE(strext::from_hex(expected_bin,
                               "048ce1b47d641157ae2ce9636b72f3345e162ea904b8830e96c92a6ec3d5842b8f2955d0ff48d08ef46856e"
                               "f593a71b29be6092e4a5929e606c7eaf75a099394bf"));
  ecc_point_t expected_p2;
  ASSERT_EQ(expected_p2.from_bin(curve, mem_t(expected_bin.data(), expected_bin.size())), 0);
  EXPECT_EQ(additive_share.Qis["p2"], expected_p2);
}

TEST(ECDKG, ReconstructPubShares_OR) {
  // OR(p0, AND(p1, THRESHOLD[1](p2, p3))) with additive quorum {p1, p2}
  ss::node_t* root_node = new ss::node_t(
      ss::node_e::OR, "", 0,
      {new ss::node_t(ss::node_e::LEAF, "p0"),
       new ss::node_t(
           ss::node_e::AND, "and-group", 0,
           {new ss::node_t(ss::node_e::LEAF, "p1"),
            new ss::node_t(ss::node_e::THRESHOLD, "inner-th", 1,
                           {new ss::node_t(ss::node_e::LEAF, "p2"), new ss::node_t(ss::node_e::LEAF, "p3")})})});

  std::vector<crypto::pname_t> pnames = {"p0", "p1", "p2", "p3"};
  std::set<int> dkg_quorum_indices = {1, 3};
  std::set<crypto::pname_t> additive_quorum = {"p1", "p2"};
  RunDkgAndAdditiveShareTest(root_node, pnames, dkg_quorum_indices, additive_quorum);
}

TEST(ECDKG, ReconstructAdditiveShares_ORSkipsUnsatisfiedAND) {
  // OR(AND(p0, p1), p2) with additive quorum {p0, p2}. The root quorum is
  // satisfied by p2, so reconstruction must not select the unsatisfied AND.
  ss::node_t* root_node =
      new ss::node_t(ss::node_e::OR, "", 0,
                     {new ss::node_t(ss::node_e::AND, "and-group", 0,
                                     {new ss::node_t(ss::node_e::LEAF, "p0"), new ss::node_t(ss::node_e::LEAF, "p1")}),
                      new ss::node_t(ss::node_e::LEAF, "p2")});

  std::vector<crypto::pname_t> pnames = {"p0", "p1", "p2"};
  std::set<int> dkg_quorum_indices = {0, 2};
  std::set<crypto::pname_t> additive_quorum = {"p0", "p2"};
  RunDkgAndAdditiveShareTest(root_node, pnames, dkg_quorum_indices, additive_quorum);
}

TEST(ECDKG, ReconstructAdditiveShares_ORWithRedundantSatisfiedLeaves) {
  // OR(p0, p1, p2) with all leaves supplied. The first satisfied leaf is enough,
  // and the redundant leaves should receive zero additive contribution.
  ss::node_t* root_node =
      new ss::node_t(ss::node_e::OR, "", 0,
                     {new ss::node_t(ss::node_e::LEAF, "p0"), new ss::node_t(ss::node_e::LEAF, "p1"),
                      new ss::node_t(ss::node_e::LEAF, "p2")});

  std::vector<crypto::pname_t> pnames = {"p0", "p1", "p2"};
  std::set<int> dkg_quorum_indices = {0, 1, 2};
  std::set<crypto::pname_t> additive_quorum = {"p0", "p1", "p2"};
  RunDkgAndAdditiveShareTest(root_node, pnames, dkg_quorum_indices, additive_quorum);
}

TEST(ECDKG, ReconstructAdditiveShares_ANDWithRedundantThresholdChild) {
  // AND(THRESHOLD[1](p0, p1, p2), p3) with all leaves supplied. The threshold
  // child has redundant leaves, but the AND node should still reconstruct.
  ss::node_t* root_node =
      new ss::node_t(ss::node_e::AND, "", 0,
                     {new ss::node_t(ss::node_e::THRESHOLD, "inner-th", 1,
                                     {new ss::node_t(ss::node_e::LEAF, "p0"), new ss::node_t(ss::node_e::LEAF, "p1"),
                                      new ss::node_t(ss::node_e::LEAF, "p2")}),
                      new ss::node_t(ss::node_e::LEAF, "p3")});

  std::vector<crypto::pname_t> pnames = {"p0", "p1", "p2", "p3"};
  std::set<int> dkg_quorum_indices = {0, 1, 2, 3};
  std::set<crypto::pname_t> additive_quorum = {"p0", "p1", "p2", "p3"};
  RunDkgAndAdditiveShareTest(root_node, pnames, dkg_quorum_indices, additive_quorum);
}

TEST(ECDKG, ReconstructAdditiveShares_ThresholdWithRedundantCompositeChildren) {
  // THRESHOLD[2](OR(p0, p1), AND(p2, p3), p4) with all leaves supplied. The
  // threshold node should select a consistent pair of satisfied children.
  ss::node_t* root_node =
      new ss::node_t(ss::node_e::THRESHOLD, "", 2,
                     {new ss::node_t(ss::node_e::OR, "or-group", 0,
                                     {new ss::node_t(ss::node_e::LEAF, "p0"), new ss::node_t(ss::node_e::LEAF, "p1")}),
                      new ss::node_t(ss::node_e::AND, "and-group", 0,
                                     {new ss::node_t(ss::node_e::LEAF, "p2"), new ss::node_t(ss::node_e::LEAF, "p3")}),
                      new ss::node_t(ss::node_e::LEAF, "p4")});

  std::vector<crypto::pname_t> pnames = {"p0", "p1", "p2", "p3", "p4"};
  std::set<int> dkg_quorum_indices = {0, 1, 2, 3, 4};
  std::set<crypto::pname_t> additive_quorum = {"p0", "p1", "p2", "p3", "p4"};
  RunDkgAndAdditiveShareTest(root_node, pnames, dkg_quorum_indices, additive_quorum);
}

TEST(ECDKG, ReconstructAdditiveShares_ThresholdSkipsUnsatisfiedRedundantChild) {
  // THRESHOLD[2](AND(p0, p1), OR(p2, p3), p4) with p1 absent. The unsatisfied
  // AND child is redundant because OR(p2, p3) and p4 satisfy the threshold.
  ss::node_t* root_node =
      new ss::node_t(ss::node_e::THRESHOLD, "", 2,
                     {new ss::node_t(ss::node_e::AND, "and-group", 0,
                                     {new ss::node_t(ss::node_e::LEAF, "p0"), new ss::node_t(ss::node_e::LEAF, "p1")}),
                      new ss::node_t(ss::node_e::OR, "or-group", 0,
                                     {new ss::node_t(ss::node_e::LEAF, "p2"), new ss::node_t(ss::node_e::LEAF, "p3")}),
                      new ss::node_t(ss::node_e::LEAF, "p4")});

  std::vector<crypto::pname_t> pnames = {"p0", "p1", "p2", "p3", "p4"};
  std::set<int> dkg_quorum_indices = {0, 1, 2, 3, 4};
  std::set<crypto::pname_t> additive_quorum = {"p0", "p2", "p3", "p4"};
  RunDkgAndAdditiveShareTest(root_node, pnames, dkg_quorum_indices, additive_quorum);
}

TEST(ECDKG, ReconstructPubShares_Thres2of3) {
  // THRESHOLD[2](p0, p1, p2) with additive quorum {p0, p2}
  ss::node_t* root_node =
      new ss::node_t(ss::node_e::THRESHOLD, "", 2,
                     {new ss::node_t(ss::node_e::LEAF, "p0"), new ss::node_t(ss::node_e::LEAF, "p1"),
                      new ss::node_t(ss::node_e::LEAF, "p2")});

  std::vector<crypto::pname_t> pnames = {"p0", "p1", "p2"};
  std::set<int> dkg_quorum_indices = {0, 2};
  std::set<crypto::pname_t> additive_quorum = {"p0", "p2"};
  RunDkgAndAdditiveShareTest(root_node, pnames, dkg_quorum_indices, additive_quorum);
}

TEST(ECDKG, ReconstructPub_2of3_AllQuorum) {
  // THRESHOLD[2](p0, p1, p2) with all leaves in additive quorum (|quorum| > threshold).
  ss::node_t* root_node =
      new ss::node_t(ss::node_e::THRESHOLD, "", 2,
                     {new ss::node_t(ss::node_e::LEAF, "p0"), new ss::node_t(ss::node_e::LEAF, "p1"),
                      new ss::node_t(ss::node_e::LEAF, "p2")});

  std::vector<crypto::pname_t> pnames = {"p0", "p1", "p2"};
  std::set<int> dkg_quorum_indices = {0, 1, 2};
  std::set<crypto::pname_t> additive_quorum = {"p0", "p1", "p2"};
  RunDkgAndAdditiveShareTest(root_node, pnames, dkg_quorum_indices, additive_quorum);
}

TEST(ECDKG, ReconstructPub_1of3_AllQuorum) {
  // THRESHOLD[1](p0, p1, p2) with all leaves in additive quorum.
  ss::node_t* root_node =
      new ss::node_t(ss::node_e::THRESHOLD, "", 1,
                     {new ss::node_t(ss::node_e::LEAF, "p0"), new ss::node_t(ss::node_e::LEAF, "p1"),
                      new ss::node_t(ss::node_e::LEAF, "p2")});

  std::vector<crypto::pname_t> pnames = {"p0", "p1", "p2"};
  std::set<int> dkg_quorum_indices = {0, 1, 2};
  std::set<crypto::pname_t> additive_quorum = {"p0", "p1", "p2"};
  RunDkgAndAdditiveShareTest(root_node, pnames, dkg_quorum_indices, additive_quorum);
}

TEST(ECDKG, ReconstructPub_NofN_AndEq) {
  // THRESHOLD[3](p0, p1, p2) with additive quorum {p0, p1, p2} (equivalent to AND)
  ss::node_t* root_node =
      new ss::node_t(ss::node_e::THRESHOLD, "", 3,
                     {new ss::node_t(ss::node_e::LEAF, "p0"), new ss::node_t(ss::node_e::LEAF, "p1"),
                      new ss::node_t(ss::node_e::LEAF, "p2")});

  std::vector<crypto::pname_t> pnames = {"p0", "p1", "p2"};
  std::set<int> dkg_quorum_indices = {0, 1, 2};
  std::set<crypto::pname_t> additive_quorum = {"p0", "p1", "p2"};
  RunDkgAndAdditiveShareTest(root_node, pnames, dkg_quorum_indices, additive_quorum);
}

TEST(ECDKG, ReconstructPub_3of4_LargeLeaves) {
  // THRESHOLD[3](p0, p1, p2, p3) with additive quorum {p1, p2, p3}
  ss::node_t* root_node =
      new ss::node_t(ss::node_e::THRESHOLD, "", 3,
                     {new ss::node_t(ss::node_e::LEAF, "p0"), new ss::node_t(ss::node_e::LEAF, "p1"),
                      new ss::node_t(ss::node_e::LEAF, "p2"), new ss::node_t(ss::node_e::LEAF, "p3")});

  std::vector<crypto::pname_t> pnames = {"p0", "p1", "p2", "p3"};
  std::set<int> dkg_quorum_indices = {0, 1, 2};
  std::set<crypto::pname_t> additive_quorum = {"p3", "p1", "p2"};
  RunDkgAndAdditiveShareTest(root_node, pnames, dkg_quorum_indices, additive_quorum);
}

static ss::ac_owned_t make_threshold_test_ac(ecurve_t curve, int threshold,
                                             const std::vector<crypto::pname_t>& leaf_names) {
  ss::ac_owned_t ac;
  ac.curve = curve;
  auto* root = new node_t(node_e::THRESHOLD, "", threshold);
  for (const auto& name : leaf_names) root->add_child_node(new node_t(node_e::LEAF, name));
  ac.root = root;
  return ac;
}

TEST(ECDKG, ThresholdDkgRejectsMissingRecipientCaller) {
  dylog_disable_scope_t dylog_disable_scope;
  ecurve_t curve = crypto::curve_secp256k1;
  auto ac = make_threshold_test_ac(curve, 1, {"p0", "p1", "p2"});
  mpc::job_mp_t job(/*index=*/0, {"p0", "p1"}, /*tptr=*/nullptr);
  mpc::party_set_t T = mpc::party_set_t::of(0);

  key_share_mp_t key;
  error_t rv = key_share_mp_t::dkg_threshold(job, ac, T, key);
  EXPECT_EQ(uint32_t(rv), uint32_t(E_BADARG));
}

TEST(ECDKG, ThresholdDkgRejectsExtraCaller) {
  dylog_disable_scope_t dylog_disable_scope;
  ecurve_t curve = crypto::curve_secp256k1;
  auto ac = make_threshold_test_ac(curve, 1, {"p0", "p1"});
  mpc::job_mp_t job(/*index=*/0, {"p0", "p1", "outsider"}, /*tptr=*/nullptr);
  mpc::party_set_t T = mpc::party_set_t::of(0);

  key_share_mp_t key;
  error_t rv = key_share_mp_t::dkg_threshold(job, ac, T, key);
  EXPECT_EQ(uint32_t(rv), uint32_t(E_BADARG));
}

TEST(ECDKG, ThresholdDkgRejectsDuplicateRecipientCaller) {
  dylog_disable_scope_t dylog_disable_scope;
  ecurve_t curve = crypto::curve_secp256k1;
  auto ac = make_threshold_test_ac(curve, 1, {"p0", "p1"});
  mpc::job_mp_t job(/*index=*/0, {"p0", "p1", "p1"}, /*tptr=*/nullptr);
  mpc::party_set_t T = mpc::party_set_t::of(0);

  key_share_mp_t key;
  error_t rv = key_share_mp_t::dkg_threshold(job, ac, T, key);
  EXPECT_EQ(uint32_t(rv), uint32_t(E_BADARG));
}

TEST(ECDKG, ThresholdChangeAcRejectsActivePartyOutsideOldAccessStructure) {
  dylog_disable_scope_t dylog_disable_scope;
  ecurve_t curve = crypto::curve_secp256k1;
  auto old_ac = make_threshold_test_ac(curve, 1, {"p0", "p1"});
  auto new_ac = make_threshold_test_ac(curve, 1, {"n0", "n1"});
  mpc::job_mp_t job(/*index=*/0, {"n0", "n1", "outsider"}, /*tptr=*/nullptr);
  mpc::party_set_t T = mpc::party_set_t::of(2);

  key_share_mp_t old_key, new_key;
  error_t rv = key_share_mp_t::change_ac_threshold(job, old_ac, new_ac, T, old_key, new_key);
  EXPECT_EQ(uint32_t(rv), uint32_t(E_BADARG));
}

TEST(ECDKG, ThresholdChangeAcRejectsInactiveOldCaller) {
  dylog_disable_scope_t dylog_disable_scope;
  ecurve_t curve = crypto::curve_secp256k1;
  auto old_ac = make_threshold_test_ac(curve, 1, {"p0", "p1"});
  auto new_ac = make_threshold_test_ac(curve, 1, {"n0", "n1"});
  mpc::job_mp_t job(/*index=*/0, {"p0", "p1", "n0", "n1"}, /*tptr=*/nullptr);
  mpc::party_set_t T = mpc::party_set_t::of(0);

  key_share_mp_t old_key, new_key;
  error_t rv = key_share_mp_t::change_ac_threshold(job, old_ac, new_ac, T, old_key, new_key);
  EXPECT_EQ(uint32_t(rv), uint32_t(E_BADARG));
}

TEST(ECDKG, ThresholdChangeAcRejectsCurveMismatch) {
  dylog_disable_scope_t dylog_disable_scope;
  auto old_ac = make_threshold_test_ac(crypto::curve_secp256k1, 1, {"p0", "p1"});
  auto new_ac = make_threshold_test_ac(crypto::curve_p256, 1, {"p0", "p1"});
  mpc::job_mp_t job(/*index=*/0, {"p0", "p1"}, /*tptr=*/nullptr);
  mpc::party_set_t T = mpc::party_set_t::of(0);

  key_share_mp_t old_key, new_key;
  error_t rv = key_share_mp_t::change_ac_threshold(job, old_ac, new_ac, T, old_key, new_key);
  EXPECT_EQ(uint32_t(rv), uint32_t(E_BADARG));
}

TEST(ECDKG, ThresholdDkgRejectsDupLeaves) {
  dylog_disable_scope_t dylog_disable_scope;

  ecurve_t curve = crypto::curve_secp256k1;

  // Malformed access structure: THRESHOLD[2](p1, p1, p2)
  // Duplicate leaf names can incorrectly satisfy enough_for_quorum() unless validated.
  node_t root(node_e::THRESHOLD, "", 2,
              {new node_t(node_e::LEAF, "p1"), new node_t(node_e::LEAF, "p1"), new node_t(node_e::LEAF, "p2")});

  ss::ac_t ac;
  ac.curve = curve;
  ac.root = &root;

  std::vector<crypto::pname_t> pnames = {"p0", "p1", "p2"};
  mpc::job_mp_t job(/*index=*/0, pnames, /*tptr=*/nullptr);

  mpc::party_set_t quorum_party_set;
  quorum_party_set.add(1);  // only p1 in quorum

  key_share_mp_t key;
  error_t rv = key_share_mp_t::dkg_threshold(job, ac, quorum_party_set, key);
  EXPECT_EQ(uint32_t(rv), uint32_t(E_BADARG));
}

TEST(ECDKG, ThresholdDkgRandomAC) {
  using namespace coinbase::testutils;
  ecurve_t curve = crypto::curve_secp256k1;
  const mod_t& q = curve.order();
  const auto& G = curve.generator();

  ss::ac_owned_t ac;
  for (int iteration = 0; iteration < 5; iteration++) {
    generate_test_ac(curve, ac);
    std::set<crypto::pname_t> leaf_names = ac.list_leaf_names();
    std::vector<crypto::pname_t> pnames(leaf_names.begin(), leaf_names.end());

    int n = int(pnames.size());
    std::vector<key_share_mp_t> keys(n);
    std::vector<buf_t> sids(n);
    const pname_t stale_name = "__stale_output_share__";
    for (auto& key : keys) key.Qis[stale_name] = G;

    std::set<crypto::pname_t> quorum_names = generate_test_quorum(ac);
    ASSERT_TRUE(ac.enough_for_quorum(quorum_names));

    mpc_runner_t runner(pnames);
    runner.run_mpc([&](mpc::job_mp_t& job) {
      int i = job.get_party_idx();
      mpc::party_set_t T = job.make_subset(quorum_names);
      ASSERT_OK(key_share_mp_t::dkg_threshold(job, ac, T, keys[i], sids[i]));
    });
    ASSERT_FALSE(sids[0].empty());
    for (int i = 1; i < n; i++) EXPECT_EQ(sids[0], sids[i]);
    ecc_point_t Q = keys[0].Q;
    const auto& Qis = keys[0].Qis;
    EXPECT_EQ(Qis.count(stale_name), 0);
    EXPECT_EQ(Qis.size(), leaf_names.size());

    ac_shares_t shares;
    for (int i = 0; i < n; i++) {
      const auto& name = pnames[i];
      key_share_mp_t& key = keys[i];
      EXPECT_EQ(key.curve, curve);
      EXPECT_EQ(key.party_name, name);
      EXPECT_EQ(key.x_share * G, key.Qis[name]);

      EXPECT_EQ(key.Q, Q);
      EXPECT_EQ(key.Qis, Qis);
      shares[name] = key.x_share;
    }
    ASSERT_OK(ac.verify(Q, Qis));

    bn_t x;
    ASSERT_OK(ac.reconstruct(q, shares, x));
    EXPECT_EQ(x * G, Q);
  }
}

static void generate_local_key_shares(const ss::ac_t& ac, std::vector<key_share_mp_t>& keys, bn_t& x) {
  ecurve_t curve = ac.get_curve();
  const mod_t& q = curve.order();
  const auto& G = curve.generator();

  x = bn_t::rand(q);
  ecc_point_t Q = x * G;

  auto leaf_names = ac.list_leaf_names();
  ac_shares_t shares = ac.share(q, x);
  ac_pub_shares_t Qis;
  for (const auto& [name, si] : shares) Qis[name] = si * G;
  ASSERT_OK(ac.verify(Q, Qis));

  keys.resize(leaf_names.size());
  int i = 0;
  for (const auto& name : leaf_names) {
    key_share_mp_t& key = keys[i++];
    key.curve = curve;
    key.party_name = name;
    key.x_share = shares[name];
    key.Q = Q;
    key.Qis = Qis;
  }
}

TEST(ECDKG, ThresholdRefreshRejectsAliasedKeyOutput) {
  dylog_disable_scope_t dylog_disable_scope;
  ecurve_t curve = crypto::curve_secp256k1;
  auto ac = make_threshold_test_ac(curve, 1, {"p0", "p1"});

  bn_t x;
  std::vector<key_share_mp_t> keys;
  generate_local_key_shares(ac, keys, x);

  mpc::job_mp_t job(/*index=*/0, {"p0", "p1"}, /*tptr=*/nullptr);
  mpc::party_set_t T = mpc::party_set_t::of(0);
  EXPECT_EQ(key_share_mp_t::refresh_threshold(job, ac, T, keys[0], keys[0]), E_BADARG);
}

TEST(ECDKG, ThresholdChangeAcClearsOldOnlyOutput) {
  using namespace coinbase::testutils;
  const ecurve_t curve = crypto::curve_secp256k1;
  const auto old_ac = make_threshold_test_ac(curve, 2, {"p0", "p1"});
  const auto new_ac = make_threshold_test_ac(curve, 1, {"n0", "n1"});

  bn_t x;
  std::vector<key_share_mp_t> old_keys;
  generate_local_key_shares(old_ac, old_keys, x);

  const std::vector<crypto::pname_t> caller_names = {"p0", "p1", "n0", "n1"};
  std::vector<key_share_mp_t> old_key_inputs(caller_names.size());
  old_key_inputs[0] = old_keys[0];
  old_key_inputs[1] = old_keys[1];
  std::vector<key_share_mp_t> new_keys(caller_names.size());
  new_keys[0].curve = curve;
  new_keys[0].party_name = "stale";
  new_keys[0].x_share = 1;
  new_keys[0].Q = curve.generator();
  new_keys[0].Qis["stale"] = curve.generator();

  mpc::party_set_t T = mpc::party_set_t::of(0);
  T.add(1);
  mpc_runner_t runner(caller_names);
  runner.run_mpc([&](mpc::job_mp_t& job) {
    const int i = job.get_party_idx();
    ASSERT_OK(key_share_mp_t::change_ac_threshold(job, old_ac, new_ac, T, old_key_inputs[i], new_keys[i]));
  });

  EXPECT_EQ(new_keys[0].x_share, 0);
  EXPECT_FALSE(new_keys[0].Q.valid());
  EXPECT_TRUE(new_keys[0].Qis.empty());
  EXPECT_FALSE(new_keys[0].curve.valid());
  EXPECT_TRUE(new_keys[0].party_name.empty());
}

TEST(ECDKG, ThresholdRefreshRandomAC) {
  using namespace coinbase::testutils;
  ecurve_t curve = crypto::curve_secp256k1;
  const mod_t& q = curve.order();
  const auto& G = curve.generator();

  ss::ac_owned_t ac;
  for (int iteration = 0; iteration < 5; iteration++) {
    generate_test_ac(curve, ac);

    bn_t x;
    std::vector<key_share_mp_t> old_keys;
    generate_local_key_shares(ac, old_keys, x);
    ecc_point_t Q = x * G;

    std::set<crypto::pname_t> leaf_names = ac.list_leaf_names();
    std::vector<crypto::pname_t> pnames(leaf_names.begin(), leaf_names.end());
    int n = int(pnames.size());

    std::set<crypto::pname_t> quorum_names = generate_test_quorum(ac);
    std::vector<key_share_mp_t> new_keys(n);
    std::vector<buf_t> sids(n);

    mpc_runner_t runner(pnames);
    runner.run_mpc([&](mpc::job_mp_t& job) {
      int i = job.get_party_idx();
      mpc::party_set_t T = job.make_subset(quorum_names);
      ASSERT_OK(key_share_mp_t::refresh_threshold(job, ac, T, old_keys[i], new_keys[i], sids[i]));
    });
    ASSERT_FALSE(sids[0].empty());
    for (int i = 1; i < n; i++) EXPECT_EQ(sids[0], sids[i]);

    const auto& Qis = new_keys[0].Qis;

    ac_shares_t new_shares;
    for (int i = 0; i < n; i++) {
      const auto& name = pnames[i];
      key_share_mp_t& key = new_keys[i];
      EXPECT_EQ(key.curve, curve);
      EXPECT_EQ(key.party_name, name);
      EXPECT_EQ(key.x_share * G, key.Qis[name]);
      EXPECT_EQ(key.Q, Q);
      EXPECT_EQ(key.Qis, Qis);
      new_shares[name] = key.x_share;
    }
    ASSERT_OK(ac.verify(Q, Qis));

    bn_t x_new;
    ASSERT_OK(ac.reconstruct(q, new_shares, x_new));
    EXPECT_EQ(x_new, x);
  }
}

TEST(ECDKG, ThresholdChangeAcRandomAC) {
  using namespace coinbase::testutils;
  ecurve_t curve = crypto::curve_secp256k1;
  const mod_t& q = curve.order();
  const auto& G = curve.generator();

  ss::ac_owned_t old_ac, new_ac;
  for (int iteration = 0; iteration < 5; iteration++) {
    generate_test_ac(curve, old_ac);
    const std::set<crypto::pname_t> old_leaf_names = old_ac.list_leaf_names();
    if (iteration == 0) {
      const auto& overlap_name = *old_leaf_names.begin();
      node_t overlapping_new_root(node_e::THRESHOLD, "", 2,
                                  {new node_t(node_e::LEAF, overlap_name), new node_t(node_e::LEAF, "new-party-0"),
                                   new node_t(node_e::LEAF, "new-party-1")});
      new_ac.assign(&overlapping_new_root, curve);
    } else {
      generate_test_ac(curve, new_ac);
    }

    bn_t x;
    std::vector<key_share_mp_t> old_keys;
    generate_local_key_shares(old_ac, old_keys, x);
    ecc_point_t Q = x * G;

    std::set<crypto::pname_t> new_leaf_names = new_ac.list_leaf_names();
    if (iteration == 0) ASSERT_EQ(new_leaf_names.count(*old_leaf_names.begin()), 1);
    int n_new = int(new_leaf_names.size());

    std::set<crypto::pname_t> quorum_names = generate_test_quorum(old_ac);
    std::set<crypto::pname_t> caller_names = new_leaf_names;
    caller_names.insert(quorum_names.begin(), quorum_names.end());
    std::vector<crypto::pname_t> pnames(caller_names.begin(), caller_names.end());
    ASSERT_LE(pnames.size(), 64);
    std::vector<buf_t> sids(pnames.size());

    std::map<crypto::pname_t, int> old_key_indices;
    int old_key_index = 0;
    for (const auto& name : old_leaf_names) old_key_indices[name] = old_key_index++;

    std::map<crypto::pname_t, int> new_key_indices;
    int new_key_index = 0;
    for (const auto& name : new_leaf_names) new_key_indices[name] = new_key_index++;

    std::vector<key_share_mp_t> new_keys(n_new);
    std::vector<key_share_mp_t> placeholder_keys(pnames.size());

    mpc_runner_t runner(pnames);
    runner.run_mpc([&](mpc::job_mp_t& job) {
      const int caller_index = job.get_party_idx();
      auto name = job.get_name();
      mpc::party_set_t T = job.make_subset(quorum_names);
      const auto old_it = old_key_indices.find(name);
      const key_share_mp_t& old_key =
          old_it == old_key_indices.end() ? placeholder_keys[caller_index] : old_keys[old_it->second];
      const auto new_it = new_key_indices.find(name);
      key_share_mp_t& new_key =
          new_it == new_key_indices.end() ? placeholder_keys[caller_index] : new_keys[new_it->second];
      ASSERT_OK(key_share_mp_t::change_ac_threshold(job, old_ac, new_ac, T, old_key, new_key, sids[caller_index]));
    });
    ASSERT_FALSE(sids[0].empty());
    for (size_t i = 1; i < sids.size(); i++) EXPECT_EQ(sids[0], sids[i]);

    const auto& Qis = new_keys[0].Qis;

    ac_shares_t new_shares;
    int i = 0;
    for (const auto& name : new_leaf_names) {
      key_share_mp_t& key = new_keys[i];
      EXPECT_EQ(key.curve, curve);
      EXPECT_EQ(key.party_name, name);
      EXPECT_EQ(key.x_share * G, key.Qis[name]);
      EXPECT_EQ(key.Q, Q);
      EXPECT_EQ(key.Qis, Qis);
      new_shares[name] = key.x_share;
      i++;
    }
    ASSERT_OK(new_ac.verify(Q, Qis));

    bn_t x_new;
    ASSERT_OK(new_ac.reconstruct(q, new_shares, x_new));
    EXPECT_EQ(x_new, x);
  }
}

}  // namespace
