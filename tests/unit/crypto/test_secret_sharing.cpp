#include <gtest/gtest.h>
#include <string>

#include <cbmpc/internal/core/convert.h>
#include <cbmpc/internal/crypto/base.h>
#include <cbmpc/internal/crypto/lagrange.h>
#include <cbmpc/internal/crypto/secret_sharing.h>

#include "utils/data/ac.h"
#include "utils/test_macros.h"

static coinbase::crypto::ss::node_t* generate_test_ac_node(int level) {
  auto gen_random_int = [](int x_min, int x_max) -> int {
    cb_assert(x_min >= 0);
    cb_assert(x_min <= x_max);
    if (x_min == x_max) return x_min;
    return x_min + coinbase::crypto::gen_random_int<unsigned>() % (x_max - x_min + 1);
  };

  coinbase::crypto::pname_t name;
  int n = 0, t = 0;
  if (level > 0) {
    name = strext::to_hex(coinbase::crypto::gen_random(16));
  }

  coinbase::crypto::ss::node_e type = coinbase::crypto::ss::node_e::LEAF;
  if (level == 0)
    type = coinbase::crypto::ss::node_e(
        gen_random_int(int(coinbase::crypto::ss::node_e::AND), int(coinbase::crypto::ss::node_e::THRESHOLD)));
  else if (level <= 3)
    type = coinbase::crypto::ss::node_e(
        gen_random_int(int(coinbase::crypto::ss::node_e::LEAF), int(coinbase::crypto::ss::node_e::THRESHOLD)));

  if (type != coinbase::crypto::ss::node_e::LEAF) {
    n = gen_random_int(2, 3);
  }
  if (type == coinbase::crypto::ss::node_e::THRESHOLD) {
    t = gen_random_int(1, n - 1);
  }
  auto node = new coinbase::crypto::ss::node_t(type, name, t);
  for (int i = 0; i < n; i++) {
    auto child = generate_test_ac_node(level + 1);
    child->parent = node;
    node->children.push_back(child);
  }
  return node;
}

void generate_test_ac(ecurve_t curve, coinbase::crypto::ss::ac_owned_t& ac) {
  ac.curve = curve;
  for (;;) {
    delete ac.root;
    ac.root = generate_test_ac_node(0);
    int n = ac.leaves_count();
    if (n > 2 && n <= 31) break;  // 2 goes to 2-party
  }
  cb_assert(0 == ac.validate_tree());
}

std::set<coinbase::crypto::pname_t> generate_test_quorum(const coinbase::crypto::ss::ac_t& ac) {
  std::set<coinbase::crypto::pname_t> all = ac.list_leaf_names();
  int n = int(all.size());

  std::set<coinbase::crypto::pname_t> result;
  for (;;) {
    result.clear();
    coinbase::bits_t b = coinbase::crypto::gen_random_bits(n);

    int index = 0;
    for (auto name : all) {
      if (b[index++]) result.insert(name);
      if (ac.enough_for_quorum(result)) break;
    }
    if (ac.enough_for_quorum(result)) break;
  }
  return result;
}

namespace {

using namespace coinbase::crypto;
using namespace coinbase::crypto::ss;
using coinbase::buf_t;

class SSNode : public coinbase::testutils::TestNodes {};

TEST_F(SSNode, ValidateTestNodes) {
  EXPECT_OK(simple_and_node->validate_tree());
  EXPECT_EQ(simple_and_node->get_n(), 3);

  EXPECT_EQ(simple_and_node->get_path(), "");
  EXPECT_EQ(simple_and_node->get_sorted_children()[0]->get_path(), "/leaf1");
  EXPECT_EQ(simple_and_node->get_sorted_children()[1]->get_path(), "/leaf2");
  EXPECT_EQ(simple_and_node->get_sorted_children()[2]->get_path(), "/leaf3");

  EXPECT_OK(simple_or_node->validate_tree());
  EXPECT_OK(simple_threshold_node->validate_tree());
  EXPECT_OK(test_root->validate_tree());

  EXPECT_EQ(simple_or_node->get_n(), 3);
  EXPECT_EQ(simple_threshold_node->get_n(), 3);
  EXPECT_EQ(test_root->get_n(), 3);
}

TEST_F(SSNode, InvalidNode) {
  node_t root(node_e::AND, "root", 0);
  node_t* child1 = new node_t(node_e::LEAF, "child1", 0);
  node_t* child2 = new node_t(node_e::LEAF, "child2", 0);

  root.add_child_node(child1);
  root.add_child_node(child2);

  EXPECT_ER(root.validate_tree());  // root shouldn't have name
  root.name = "";
  EXPECT_OK(root.validate_tree());

  node_t* child3 = new node_t(node_e::THRESHOLD, "child3", 2);
  root.add_child_node(child3);
  EXPECT_ER(root.validate_tree());  // threshold node with no child
  node_t* child31 = new node_t(node_e::LEAF, "child31", 0);
  child3->add_child_node(child31);
  EXPECT_ER(root.validate_tree());  // threshold node with not enough child
  node_t* child32 = new node_t(node_e::LEAF, "child32", 0);
  child3->add_child_node(child32);
  EXPECT_OK(root.validate_tree());  // threshold node with not enough child

  EXPECT_OK(test_root->validate_tree());
}

TEST_F(SSNode, InvalidNodeKindsAreRejected) {
  {
    node_t root(node_e::AND, "", 0, {new node_t(node_e::LEAF, "")});
    EXPECT_ER(root.validate_tree());
  }
  {
    node_t root(node_e::AND, "", 0, {new node_t(node_e::LEAF, "dup"), new node_t(node_e::LEAF, "dup")});
    EXPECT_ER(root.validate_tree());
  }
  {
    node_t root(node_e::LEAF, "", 1);
    EXPECT_ER(root.validate_tree());
  }
  {
    node_t root(node_e::LEAF, "", 0, {new node_t(node_e::LEAF, "child")});
    EXPECT_ER(root.validate_tree());
  }
  {
    node_t root(node_e::AND, "", 1, {new node_t(node_e::LEAF, "child")});
    EXPECT_ER(root.validate_tree());
  }
  {
    node_t root(node_e::AND, "", 0);
    EXPECT_ER(root.validate_tree());
  }
  {
    node_t root(node_e::OR, "", 1, {new node_t(node_e::LEAF, "child")});
    EXPECT_ER(root.validate_tree());
  }
  {
    node_t root(node_e::OR, "", 0);
    EXPECT_ER(root.validate_tree());
  }
  {
    node_t root(node_e::THRESHOLD, "", 0, {new node_t(node_e::LEAF, "child")});
    EXPECT_ER(root.validate_tree());
  }
  {
    node_t root(node_e::NONE, "");
    EXPECT_ER(root.validate_tree());
    EXPECT_FALSE(root.enough_for_quorum({"leaf"}));
  }
}

TEST_F(SSNode, NodePathsFindAndRemoval) {
  node_t root(node_e::AND, "", 0,
              {
                  new node_t(node_e::LEAF, "leaf1"),
                  new node_t(node_e::OR, "branch", 0,
                             {
                                 new node_t(node_e::LEAF, "leaf2"),
                                 new node_t(node_e::LEAF, "leaf3"),
                             }),
              });

  EXPECT_EQ(root.get_path(), "");
  EXPECT_EQ(root.find("branch")->get_path(), "/branch");
  EXPECT_EQ(root.find("leaf2")->get_path(), "/branch/leaf2");
  EXPECT_EQ(root.find("missing"), nullptr);

  const std::vector<std::string> paths = root.list_leaf_paths();
  EXPECT_EQ(paths, (std::vector<std::string>{"/leaf1", "/branch/leaf2", "/branch/leaf3"}));
  EXPECT_EQ(node_t::pid_from_path("/branch/leaf2"), node_t(node_e::LEAF, "leaf2").get_pid());

  node_t* removed = new node_t(node_e::LEAF, "removed");
  root.add_child_node(removed);
  ASSERT_EQ(root.get_n(), 3);
  removed->remove_and_delete();
  EXPECT_EQ(root.get_n(), 2);
  EXPECT_EQ(root.find("removed"), nullptr);
}

TEST_F(SSNode, NodeClone) {
  for (const auto& root : all_roots) {
    node_t* clone = root->clone();
    EXPECT_EQ(clone->children.size(), root->children.size());
    delete clone;
  }
}

class SecretSharing : public coinbase::testutils::TestAC {
 protected:
  mod_t q;
  bn_t x;
  int n;
  void SetUp() override {
    coinbase::testutils::TestAC::SetUp();
    ecurve_t curve = curve_secp256k1;
    // Initialize q, x, n, and drbg as needed for your tests
    q = curve.order();
    x = bn_t::rand(q);
    n = 5;
  }

  bool correctly_reconstructable(const ac_t& ac_ref, const ac_shares_t& shares, const ss::node_t* root) {
    bn_t reconstructed_x;

    if (ac_ref.enough_for_quorum(shares)) {
      if (auto rv = ac_ref.reconstruct(q, shares, reconstructed_x); rv) {
        return false;
      }
      return reconstructed_x == x;
    }
    return false;
  }
};

TEST_F(SecretSharing, ListLeaves) {
  ac_t ac(test_root);
  auto leaves = ac.list_leaf_names();
  EXPECT_EQ(leaves.size(), 24);
  for (const auto& leaf : leaves) {
    EXPECT_TRUE(test_root->find(leaf));
  }
  std::set<std::string> leaves_set(leaves.begin(), leaves.end());
  EXPECT_EQ(leaves_set.count("leaf1"), 1);
  EXPECT_EQ(leaves_set.count("leaf211"), 1);
  EXPECT_EQ(leaves_set.count("leaf212"), 1);
  EXPECT_EQ(leaves_set.count("leaf213"), 1);
  EXPECT_EQ(leaves_set.count("leaf214"), 1);
  EXPECT_EQ(leaves_set.count("leaf215"), 1);
  EXPECT_EQ(leaves_set.count("leaf22"), 1);
  EXPECT_EQ(leaves_set.count("leaf231"), 1);
  EXPECT_EQ(leaves_set.count("leaf232"), 1);
  EXPECT_EQ(leaves_set.count("leaf233"), 1);
  EXPECT_EQ(leaves_set.count("leaf234"), 1);
  EXPECT_EQ(leaves_set.count("leaf235"), 1);
  EXPECT_EQ(leaves_set.count("leaf236"), 1);
  EXPECT_EQ(leaves_set.count("leaf237"), 1);
  EXPECT_EQ(leaves_set.count("leaf238"), 1);
  EXPECT_EQ(leaves_set.count("leaf239"), 1);
  EXPECT_EQ(leaves_set.count("leaf311"), 1);
  EXPECT_EQ(leaves_set.count("leaf312"), 1);
  EXPECT_EQ(leaves_set.count("leaf32"), 1);
  EXPECT_EQ(leaves_set.count("leaf331"), 1);
  EXPECT_EQ(leaves_set.count("leaf332"), 1);
  EXPECT_EQ(leaves_set.count("leaf341"), 1);
  EXPECT_EQ(leaves_set.count("leaf342"), 1);
  EXPECT_EQ(leaves_set.count("leaf343"), 1);
}

TEST_F(SecretSharing, ListPubDataNodes) {
  ac_t ac(test_root);
  auto nodes = ac.list_pub_data_nodes();
  EXPECT_EQ(nodes.size(), 6);

  std::set<pname_t> node_names;
  for (auto node : nodes) node_names.insert(node->name);

  EXPECT_EQ(node_names.count(""), 1);
  EXPECT_EQ(node_names.count("and21"), 1);
  EXPECT_EQ(node_names.count("th23"), 1);
  EXPECT_EQ(node_names.count("th3"), 1);
  EXPECT_EQ(node_names.count("and31"), 1);
  EXPECT_EQ(node_names.count("th34"), 1);
}

TEST_F(SecretSharing, ShareAnd) {
  std::vector<bn_t> shares = share_and(q, x, n, nullptr);
  EXPECT_EQ(shares.size(), n);

  bn_t sum = 0;
  for (const auto& share : shares) {
    MODULO(q) sum += share;
  }
  EXPECT_EQ(sum, x);
}

TEST_F(SecretSharing, ShareThreshold) {
  int threshold = 3;                          // Example value
  std::vector<bn_t> pids = {1, 3, 8, 10, 5};  // Example values
  ASSERT_EQ(pids.size(), n);

  auto [shares, b] = share_threshold(q, x, threshold, n, pids, nullptr);
  EXPECT_EQ(shares.size(), n);
  EXPECT_EQ(b.size(), threshold);
  EXPECT_EQ(x, b[0]);
  for (int i = 0; i < n; i++) EXPECT_EQ(shares[i], horner_poly(q, b, pids[i]));
}

TEST_F(SecretSharing, ShareHelpersUseDrbgDeterministically) {
  const buf_t seed = bn_t(0x123456).to_bin(32);
  drbg_aes_ctr_t drbg1(seed);
  drbg_aes_ctr_t drbg2(seed);

  const std::vector<bn_t> shares1 = share_and(q, x, n, &drbg1);
  const std::vector<bn_t> shares2 = share_and(q, x, n, &drbg2);
  EXPECT_EQ(shares1, shares2);

  bn_t sum = 0;
  for (const auto& share : shares1) {
    MODULO(q) sum += share;
  }
  EXPECT_EQ(sum, x);

  drbg_aes_ctr_t threshold_drbg1(seed);
  drbg_aes_ctr_t threshold_drbg2(seed);
  const std::vector<bn_t> pids = {1, 3, 8, 10, 5};
  const auto [threshold_shares1, coeffs1] = share_threshold(q, x, 3, n, pids, &threshold_drbg1);
  const auto [threshold_shares2, coeffs2] = share_threshold(q, x, 3, n, pids, &threshold_drbg2);

  EXPECT_EQ(threshold_shares1, threshold_shares2);
  EXPECT_EQ(coeffs1, coeffs2);
  EXPECT_EQ(x, coeffs1[0]);
}

TEST_F(SecretSharing, AccessStructureAccessorsAndValidation) {
  ac_t empty;
  EXPECT_FALSE(empty.has_root());
  EXPECT_FALSE(empty.has_curve());
  EXPECT_EQ(empty.get_root(), nullptr);
  EXPECT_EQ(empty.find("leaf1"), nullptr);
  EXPECT_EQ(empty.find_leaf("leaf1"), nullptr);
  EXPECT_FALSE(empty.enough_for_quorum(std::set<pname_t>{"leaf1"}));
  EXPECT_FALSE(empty.enough_for_quorum(ac_shares_t{{"leaf1", bn_t(1)}}));
  EXPECT_ER(empty.validate_tree());

  ac_t curve_only(curve_secp256k1);
  EXPECT_FALSE(curve_only.has_root());
  EXPECT_TRUE(curve_only.has_curve());
  EXPECT_EQ(curve_only.get_curve(), curve_secp256k1);
  EXPECT_FALSE(curve_only.enough_for_quorum(std::set<pname_t>{"leaf1"}));
  EXPECT_ER(curve_only.validate_tree());

  ac_t missing_curve(simple_and_node);
  EXPECT_TRUE(missing_curve.has_root());
  EXPECT_FALSE(missing_curve.has_curve());
  EXPECT_ER(missing_curve.validate_tree());

  ac_t ac(simple_threshold_node, curve_secp256k1);
  EXPECT_EQ(ac.get_root(), simple_threshold_node);
  EXPECT_TRUE(ac.has_curve());
  EXPECT_EQ(ac.get_curve(), curve_secp256k1);
  EXPECT_OK(ac.validate_tree());
  EXPECT_TRUE(ac.enough_for_quorum(std::set<pname_t>{"leaf1", "leaf2"}));
  EXPECT_FALSE(ac.enough_for_quorum(std::set<pname_t>{"leaf1"}));

  EXPECT_EQ(ac.get_pub_data_size(simple_and_node), simple_and_node->get_n());
  EXPECT_EQ(ac.get_pub_data_size(simple_threshold_node), simple_threshold_node->threshold);
  EXPECT_EQ(ac.get_pub_data_size(simple_threshold_node->find("leaf1")), 0);
}

TEST_F(SecretSharing, ACVerifyRejectsNonpositiveThreshold) {
  const ecurve_t curve = curve_secp256k1;
  const ecc_point_t Q = x * curve.generator();
  const ac_pub_shares_t shares{{"leaf", Q}};

  for (int threshold : {0, -1}) {
    node_t root(node_e::THRESHOLD, "", threshold, {new node_t(node_e::LEAF, "leaf")});
    ac_t malformed_ac(&root, curve);
    EXPECT_ER(malformed_ac.verify(Q, shares));
  }
}

TEST_F(SecretSharing, ACShare) {
  ac_t ac(test_root);
  ac_shares_t shares = ac.share(q, x, nullptr);

  EXPECT_EQ(shares.size(), 24);  // Only leaf nodes have private shares
  EXPECT_TRUE(shares.find("leaf1") != shares.end());
  EXPECT_TRUE(shares.find("leaf211") != shares.end());
  EXPECT_TRUE(shares.find("leaf212") != shares.end());
  EXPECT_TRUE(shares.find("leaf213") != shares.end());
  EXPECT_TRUE(shares.find("leaf214") != shares.end());
  EXPECT_TRUE(shares.find("leaf215") != shares.end());
  EXPECT_TRUE(shares.find("leaf22") != shares.end());
  EXPECT_TRUE(shares.find("leaf231") != shares.end());
  EXPECT_TRUE(shares.find("leaf232") != shares.end());
  EXPECT_TRUE(shares.find("leaf233") != shares.end());
  EXPECT_TRUE(shares.find("leaf234") != shares.end());
  EXPECT_TRUE(shares.find("leaf235") != shares.end());
  EXPECT_TRUE(shares.find("leaf236") != shares.end());
  EXPECT_TRUE(shares.find("leaf237") != shares.end());
  EXPECT_TRUE(shares.find("leaf238") != shares.end());
  EXPECT_TRUE(shares.find("leaf239") != shares.end());
  EXPECT_TRUE(shares.find("leaf311") != shares.end());
  EXPECT_TRUE(shares.find("leaf312") != shares.end());
  EXPECT_TRUE(shares.find("leaf32") != shares.end());
  EXPECT_TRUE(shares.find("leaf331") != shares.end());
  EXPECT_TRUE(shares.find("leaf332") != shares.end());
  EXPECT_TRUE(shares.find("leaf341") != shares.end());
  EXPECT_TRUE(shares.find("leaf342") != shares.end());
  EXPECT_TRUE(shares.find("leaf343") != shares.end());

  bn_t reconstructed_x;
  EXPECT_OK(ac.reconstruct(q, shares, reconstructed_x));
  EXPECT_EQ(reconstructed_x, x);
}

TEST_F(SecretSharing, ACEnoughQuorumAndReconstruct) {
  ac_t ac(test_root);
  ac_shares_t shares = ac.share(q, x, nullptr);

  EXPECT_TRUE(correctly_reconstructable(ac, shares, test_root));

  shares.erase("leaf211");
  shares.erase("leaf212");
  shares.erase("leaf213");
  shares.erase("leaf214");
  shares.erase("leaf215");
  shares.erase("leaf22");
  shares.erase("leaf231");
  shares.erase("leaf233");
  shares.erase("leaf235");
  shares.erase("leaf237");
  shares.erase("leaf239");
  EXPECT_TRUE(ac.enough_for_quorum(shares));
  EXPECT_TRUE(correctly_reconstructable(ac, shares, test_root));

  auto shares_backup = shares;
  shares.erase("leaf232");
  EXPECT_FALSE(ac.enough_for_quorum(shares));
  EXPECT_FALSE(correctly_reconstructable(ac, shares, test_root));

  shares = shares_backup;
  shares.erase("leaf1");
  EXPECT_FALSE(ac.enough_for_quorum(shares));
  EXPECT_FALSE(correctly_reconstructable(ac, shares, test_root));

  shares = shares_backup;
  shares.erase("leaf32");
  shares.erase("leaf311");
  EXPECT_TRUE(ac.enough_for_quorum(shares));
  EXPECT_TRUE(correctly_reconstructable(ac, shares, test_root));

  shares.erase("leaf341");
  EXPECT_TRUE(ac.enough_for_quorum(shares));
  EXPECT_TRUE(correctly_reconstructable(ac, shares, test_root));
  shares.erase("leaf343");
  EXPECT_FALSE(ac.enough_for_quorum(shares));
  EXPECT_FALSE(correctly_reconstructable(ac, shares, test_root));

  shares = ac.share(q, x, nullptr);

  ac_shares_t minimal_shares;
  for (const auto& name : valid_quorum) {
    minimal_shares[name] = shares[name];
  }
  EXPECT_TRUE(ac.enough_for_quorum(minimal_shares));
  EXPECT_TRUE(correctly_reconstructable(ac, minimal_shares, test_root));

  ac_shares_t malicious_shares;
  for (const auto& name : valid_quorum) {
    malicious_shares[name] = bn_t::rand(q);
  }
  EXPECT_TRUE(ac.enough_for_quorum(malicious_shares));
  EXPECT_FALSE(correctly_reconstructable(ac, malicious_shares, test_root));
}

TEST_F(SecretSharing, ACReconstructExponentEd25519) {
  vartime_scope_t vartime_scope;
  ecurve_t curve = curve_ed25519;
  const mod_t q = curve.order();
  const bn_t x = bn_t::rand(q);

  ac_t ac(test_root);
  ac.curve = curve;

  const ac_shares_t shares = ac.share(q, x, nullptr);
  ac_pub_shares_t pub_shares;
  for (const auto& [name, si] : shares) {
    pub_shares[name] = si * curve.generator();
  }

  ecc_point_t P;
  EXPECT_OK(ac.reconstruct_exponent(pub_shares, P));
  EXPECT_EQ(P, x * curve.generator());
}

TEST_F(SecretSharing, ReconstructExponentRejectsInsufficientThresholdShares) {
  vartime_scope_t vartime_scope;
  ecurve_t curve = curve_secp256k1;
  ac_t ac(simple_threshold_node, curve);

  const ac_shares_t shares = ac.share(curve.order(), x, nullptr);
  ac_pub_shares_t pub_shares;
  pub_shares["leaf1"] = shares.at("leaf1") * curve.generator();

  EXPECT_FALSE(ac.enough_for_quorum(pub_shares));

  ecc_point_t P;
  EXPECT_EQ(ac.reconstruct_exponent(pub_shares, P), E_INSUFFICIENT);
}

TEST_F(SecretSharing, ReconstructExpRejectsNonSubgroup) {
  vartime_scope_t vartime_scope;
  ecurve_t curve = curve_ed25519;
  const mod_t q = curve.order();
  const bn_t x = bn_t::rand(q);

  ac_t ac(test_root);
  ac.curve = curve;

  const ac_shares_t shares = ac.share(q, x, nullptr);
  ac_pub_shares_t pub_shares;
  for (const auto& [name, si] : shares) {
    pub_shares[name] = si * curve.generator();
  }

  // Ed25519 order-2 torsion point (x=0, y=-1): on-curve but not in the prime-order subgroup.
  uint8_t order2[32];
  order2[0] = 0xec;
  for (int i = 1; i < 31; i++) order2[i] = 0xff;
  order2[31] = 0x7f;

  ecc_point_t T(curve);
  ASSERT_EQ(T.from_bin(curve, coinbase::mem_t(order2, 32)), SUCCESS);
  ASSERT_TRUE(T.is_on_curve());
  ASSERT_FALSE(T.is_infinity());
  ASSERT_FALSE(T.is_in_subgroup());

  pub_shares["leaf1"] = T;

  ecc_point_t P;
  EXPECT_ER(ac.reconstruct_exponent(pub_shares, P));
}

TEST_F(SecretSharing, VerifyShareAcceptsValidShare) {
  ecurve_t curve = curve_secp256k1;
  ac_t ac(simple_and_node, curve);

  ac_shares_t shares;
  ac_internal_shares_t internal_shares;
  ac_internal_pub_shares_t pub_data;
  ASSERT_OK(ac.share_with_internals(q, x, shares, internal_shares, pub_data));

  vartime_scope_t vartime_scope;
  const ecc_point_t Q = x * curve.generator();
  EXPECT_OK(ac.verify_share_against_ancestors_pub_data(Q, shares.at("leaf1"), pub_data, "leaf1"));
}

TEST_F(SecretSharing, VerifyShareCoversThresholdPubData) {
  ecurve_t curve = curve_secp256k1;
  ac_t ac(simple_threshold_node, curve);

  ac_shares_t shares;
  ac_internal_shares_t internal_shares;
  ac_internal_pub_shares_t pub_data;
  ASSERT_OK(ac.share_with_internals(q, x, shares, internal_shares, pub_data));

  vartime_scope_t vartime_scope;
  const ecc_point_t Q = x * curve.generator();
  EXPECT_OK(ac.verify_share_against_ancestors_pub_data(Q, shares.at("leaf3"), pub_data, "leaf3"));

  ac_internal_pub_shares_t missing_quorum_pub_data = pub_data;
  missing_quorum_pub_data.erase("leaf1");
  EXPECT_ER(ac.verify_share_against_ancestors_pub_data(Q, shares.at("leaf3"), missing_quorum_pub_data, "leaf3"));

  ac_internal_pub_shares_t tampered_root_pub_data = pub_data;
  tampered_root_pub_data[""] = tampered_root_pub_data[""] + curve.generator();
  EXPECT_ER(ac.verify_share_against_ancestors_pub_data(Q, shares.at("leaf3"), tampered_root_pub_data, "leaf3"));
}

TEST_F(SecretSharing, ShareWithInternalsRejectsInvalidInputs) {
  ac_shares_t shares;
  ac_internal_shares_t internal_shares;
  ac_internal_pub_shares_t pub_data;

  ac_t missing_root(nullptr, curve_secp256k1);
  EXPECT_ER(missing_root.share_with_internals(q, x, shares, internal_shares, pub_data));

  ac_t missing_curve(simple_and_node);
  EXPECT_ER(missing_curve.share_with_internals(q, x, shares, internal_shares, pub_data));

  ac_t wrong_modulus(simple_and_node, curve_p256);
  EXPECT_ER(wrong_modulus.share_with_internals(q, x, shares, internal_shares, pub_data));

  ac_t ac(simple_and_node, curve_secp256k1);
  vartime_scope_t vartime_scope;
  EXPECT_ER(ac.verify_share_against_ancestors_pub_data(x * curve_p256.generator(), x, pub_data, "leaf1"));
  EXPECT_ER(ac.verify_share_against_ancestors_pub_data(x * curve_secp256k1.generator(), x, pub_data, "missing"));
}

TEST_F(SecretSharing, AcOwnedCopyMovePreservesTreeState) {
  ac_owned_t root_only(simple_and_node);
  EXPECT_TRUE(root_only.has_root());
  EXPECT_FALSE(root_only.has_curve());
  EXPECT_NE(root_only.get_root(), simple_and_node);
  EXPECT_EQ(root_only.list_leaf_names(), simple_and_node->list_leaf_names());
  EXPECT_ER(root_only.validate_tree());

  ac_owned_t owned(simple_and_node, curve_secp256k1);
  EXPECT_OK(owned.validate_tree());

  ac_owned_t copied = owned;
  EXPECT_OK(copied.validate_tree());
  EXPECT_EQ(copied.list_leaf_names(), owned.list_leaf_names());
  EXPECT_EQ(copied.get_curve(), curve_secp256k1);

  ac_owned_t moved = std::move(owned);
  EXPECT_OK(moved.validate_tree());
  EXPECT_EQ(moved.get_curve(), curve_secp256k1);
}

TEST_F(SecretSharing, AcOwnedAssignmentAndSerializationPreserveTreeState) {
  ac_owned_t empty;
  const buf_t empty_bin = coinbase::convert(empty);
  ac_owned_t empty_roundtrip;
  ASSERT_OK(coinbase::convert(empty_roundtrip, empty_bin));
  EXPECT_FALSE(empty_roundtrip.has_root());
  EXPECT_FALSE(empty_roundtrip.has_curve());

  ac_t threshold_ref(simple_threshold_node, curve_secp256k1);
  ac_owned_t owned(threshold_ref);
  EXPECT_OK(owned.validate_tree());

  ac_owned_t assigned;
  assigned = owned;
  EXPECT_OK(assigned.validate_tree());
  EXPECT_EQ(assigned.list_leaf_names(), owned.list_leaf_names());
  EXPECT_EQ(assigned.get_curve(), curve_secp256k1);

  assigned = assigned;
  EXPECT_OK(assigned.validate_tree());
  EXPECT_EQ(assigned.list_leaf_names(), owned.list_leaf_names());

  const buf_t encoded = coinbase::convert(assigned);
  const ac_t& assigned_view = assigned;
  EXPECT_EQ(coinbase::convert(assigned_view), encoded);
  ac_t non_owning;
  EXPECT_ER(coinbase::convert(non_owning, encoded));

  ac_owned_t decoded;
  ASSERT_OK(coinbase::convert(decoded, encoded));
  EXPECT_OK(decoded.validate_tree());
  EXPECT_EQ(decoded.list_leaf_names(), owned.list_leaf_names());
  EXPECT_EQ(decoded.get_curve(), curve_secp256k1);

  ac_owned_t moved_target(simple_and_node, curve_p256);
  moved_target = std::move(decoded);
  EXPECT_OK(moved_target.validate_tree());
  EXPECT_EQ(moved_target.list_leaf_names(), owned.list_leaf_names());
  EXPECT_EQ(moved_target.get_curve(), curve_secp256k1);

  moved_target = std::move(moved_target);
  EXPECT_OK(moved_target.validate_tree());
  EXPECT_EQ(moved_target.list_leaf_names(), owned.list_leaf_names());
}

TEST_F(SecretSharing, AcSerializationUsesPreorderForNestedTree) {
  // Preorder visits z_leaf and zz_leaf before b_leaf; global lexical order would visit b_leaf first.
  node_t root(
      node_e::AND, "", 0,
      {new node_t(node_e::OR, "a_branch", 0, {new node_t(node_e::LEAF, "z_leaf"), new node_t(node_e::LEAF, "zz_leaf")}),
       new node_t(node_e::LEAF, "b_leaf")});
  ac_t ac(&root, curve_secp256k1);
  ASSERT_OK(ac.validate_tree());

  const buf_t encoded = coinbase::convert(ac);
  coinbase::converter_t reader(encoded);
  bool exists = false;
  ecurve_t curve;
  reader.convert(exists, curve);
  ASSERT_EQ(reader.get_rv(), SUCCESS);
  EXPECT_TRUE(exists);
  EXPECT_EQ(curve, curve_secp256k1);

  struct expected_node_t {
    node_e type;
    const char* name;
    int threshold;
    uint32_t child_count;
  };
  const std::vector<expected_node_t> preorder = {
      {node_e::AND, "", 0, 2},         {node_e::OR, "a_branch", 0, 2}, {node_e::LEAF, "z_leaf", 0, 0},
      {node_e::LEAF, "zz_leaf", 0, 0}, {node_e::LEAF, "b_leaf", 0, 0},
  };

  for (const auto& expected : preorder) {
    int type = 0;
    std::string name;
    int threshold = 0;
    uint32_t child_count = 0;
    reader.convert(type, name, threshold);
    reader.convert_len(child_count);
    ASSERT_EQ(reader.get_rv(), SUCCESS);
    EXPECT_EQ(type, int(expected.type));
    EXPECT_EQ(name, expected.name);
    EXPECT_EQ(threshold, expected.threshold);
    EXPECT_EQ(child_count, expected.child_count);
  }
  EXPECT_EQ(reader.get_offset(), encoded.size());
}

TEST_F(SecretSharing, AcOwnedSerializationAcceptsPublicMaximumDepth) {
  node_t* root = new node_t(node_e::AND, "", 0);
  node_t* parent = root;
  for (int level = 2; level < node_t::MAX_AC_TREE_LEVEL; level++) {
    node_t* child = new node_t(node_e::AND, "node" + std::to_string(level), 0);
    parent->add_child_node(child);
    parent = child;
  }
  parent->add_child_node(new node_t(node_e::LEAF, "leaf"));

  ac_owned_t owned(root, curve_secp256k1);
  delete root;

  coinbase::converter_t size_counter(true);
  owned.convert(size_counter);
  ASSERT_EQ(size_counter.get_rv(), SUCCESS);

  buf_t encoded(size_counter.get_offset());
  coinbase::converter_t writer(encoded.data());
  owned.convert(writer);
  ASSERT_EQ(writer.get_rv(), SUCCESS);

  ac_owned_t decoded;
  coinbase::converter_t reader(encoded);
  decoded.convert(reader);
  EXPECT_EQ(reader.get_rv(), SUCCESS);
  EXPECT_EQ(reader.get_offset(), encoded.size());
}

TEST_F(SecretSharing, AcOwnedSerializationRejectsAbovePublicMaximumDepth) {
  node_t* root = new node_t(node_e::AND, "", 0);
  node_t* parent = root;
  for (int level = 2; level <= node_t::MAX_AC_TREE_LEVEL + 1; level++) {
    node_t* child = new node_t(node_e::AND, "node" + std::to_string(level), 0);
    parent->add_child_node(child);
    parent = child;
  }

  ac_owned_t owned(root, curve_secp256k1);
  delete root;

  coinbase::converter_t size_counter(true);
  owned.convert(size_counter);
  EXPECT_NE(size_counter.get_rv(), SUCCESS);
}

TEST_F(SecretSharing, VerifyShareMissingPubDataKeyCrashes) {
  ecurve_t curve = curve_secp256k1;
  ac_t ac(simple_and_node, curve);

  ac_shares_t shares;
  ac_internal_shares_t internal_shares;
  ac_internal_pub_shares_t pub_data;
  ASSERT_OK(ac.share_with_internals(q, x, shares, internal_shares, pub_data));

  pub_data.erase("leaf2");

  vartime_scope_t vartime_scope;
  ecc_point_t Q = x * curve.generator();

  EXPECT_NO_THROW({
    auto rv = ac.verify_share_against_ancestors_pub_data(Q, shares.at("leaf1"), pub_data, "leaf1");
    EXPECT_ER(rv);
  });
}

TEST_F(SecretSharing, ShareThresholdRejectsNegativeN) {
  // share_threshold() should validate that n > 0
  // Negative n values would convert to SIZE_MAX when constructing std::vector<bn_t>(n)
  // causing std::bad_alloc or std::length_error

  int threshold = 3;
  std::vector<bn_t> pids = {1, 3, 8};  // Dummy PIDs

  // Should throw assertion_failed_t for negative n
  EXPECT_THROW({ share_threshold(q, x, threshold, -1, pids, nullptr); }, coinbase::assertion_failed_t);

  EXPECT_THROW({ share_threshold(q, x, threshold, -100, pids, nullptr); }, coinbase::assertion_failed_t);

  // Valid n should work
  {
    auto result = share_threshold(q, x, threshold, 3, pids, nullptr);
    EXPECT_EQ(result.first.size(), 3);
    EXPECT_EQ(result.second.size(), threshold);
  }
}

TEST_F(SecretSharing, CompactSharingMatchesEstablishedLeafShares) {
  const ecurve_t curve = curve_secp256k1;
  const auto& G = curve.generator();
  const buf_t seed = bn_t(0x123456).to_bin(32);

  for (size_t index = 0; index < all_acs.size(); index++) {
    SCOPED_TRACE(index);
    ac_t ac(all_acs[index].get_root(), curve);
    drbg_aes_ctr_t established_drbg(seed);
    drbg_aes_ctr_t compact_drbg(seed);

    const ac_shares_t established_shares = ac.share(q, x, &established_drbg);
    ac_compact_priv_t compact_priv;
    ac_compact_pub_t compact_pub;
    ac_share_state_t state;
    ac.share_compact(x, compact_priv, compact_pub, state, &compact_drbg);

    const compact_domain_t domain = ac.get_compact_domain();
    EXPECT_TRUE(domain.match_compact_pub(compact_pub));
    ac_compact_pub_t missing_root = compact_pub;
    missing_root.nodes.erase("");
    EXPECT_FALSE(domain.match_compact_pub(missing_root));

    ASSERT_EQ(compact_priv.nodes.size(), compact_pub.nodes.size());
    for (const auto& [name, private_share] : compact_priv.nodes) {
      const auto [found, public_share] = coinbase::lookup(compact_pub.nodes, name);
      ASSERT_TRUE(found);
      EXPECT_EQ(private_share * G, *public_share);
    }

    ASSERT_EQ(compact_priv.coeffs.size(), compact_pub.coeffs.size());
    for (const auto& [name, private_coeffs] : compact_priv.coeffs) {
      const auto [found, public_coeffs] = coinbase::lookup(compact_pub.coeffs, name);
      ASSERT_TRUE(found);
      ASSERT_EQ(private_coeffs.size(), public_coeffs->size());
      for (size_t u = 0; u < private_coeffs.size(); u++) {
        EXPECT_EQ(private_coeffs[u] * G, (*public_coeffs)[u]);
      }
    }

    ASSERT_EQ(established_shares.size(), ac.list_leaf_names().size());
    for (const auto& [name, established_share] : established_shares) {
      const auto [found, node_state] = coinbase::lookup(state, name);
      ASSERT_TRUE(found);
      EXPECT_EQ(established_share, *node_state);

      ecc_point_t derived_share;
      ASSERT_OK(ac.get_public_leaf_share(name, compact_pub, derived_share));
      EXPECT_EQ(established_share * G, derived_share);
    }
  }
}

TEST_F(SecretSharing, CompactRootValueReturnsNotFoundWhenMissing) {
  const ecurve_t curve = curve_secp256k1;
  ac_compact_pub_t compact_pub;
  ecc_point_t root;

  EXPECT_EQ(E_NOT_FOUND, compact_pub.get_root_value(root));

  compact_pub.nodes[""] = curve.generator();
  EXPECT_OK(compact_pub.get_root_value(root));
  EXPECT_EQ(curve.generator(), root);
}

TEST_F(SecretSharing, ValidateCompactPubPointsChecksNodesAndCoefficients) {
  const ecurve_t curve = curve_secp256k1;
  ac_compact_pub_t compact_pub;
  compact_pub.nodes[""] = curve.generator();
  compact_pub.coeffs["threshold"] = {curve.generator()};

  EXPECT_OK(validate_compact_pub_points(curve, compact_pub));

  compact_pub.coeffs.at("threshold")[0] = curve.infinity();
  EXPECT_ER(validate_compact_pub_points(curve, compact_pub));

  compact_pub.coeffs.at("threshold")[0] = curve_p256.generator();
  EXPECT_ER(validate_compact_pub_points(curve, compact_pub));

  compact_pub.coeffs.at("threshold")[0] = curve.generator();
  compact_pub.nodes.at("") = curve.infinity();
  EXPECT_ER(validate_compact_pub_points(curve, compact_pub));
}

TEST_F(SecretSharing, Verify) {
  const ecurve_t curve = curve_secp256k1;
  const ecc_point_t Q = x * curve.generator();

  ac_t missing_root(nullptr, curve);
  EXPECT_ER(missing_root.verify(Q, {}));

  ac_t missing_curve(simple_and_node);
  EXPECT_ER(missing_curve.verify(Q, {}));

  ac_t valid_ac(simple_and_node, curve);
  EXPECT_ER(valid_ac.verify(x * curve_p256.generator(), {}));

  for (const node_t* root : all_roots) {
    ac_t ac(root, curve);
    ac_shares_t shares;
    ac_internal_shares_t internal_shares;
    ac_internal_pub_shares_t pub_data;
    ASSERT_OK(ac.share_with_internals(q, x, shares, internal_shares, pub_data));
    EXPECT_OK(ac.verify(Q, pub_data));

    const auto leaf_names = ac.list_leaf_names();
    ASSERT_FALSE(leaf_names.empty());
    const auto& leaf_name = *leaf_names.begin();

    ac_pub_shares_t tampered_pub_data = pub_data;
    tampered_pub_data.at(leaf_name) = tampered_pub_data.at(leaf_name) + curve.generator();
    EXPECT_ER(ac.verify(Q, tampered_pub_data));

    ac_pub_shares_t missing_pub_data = pub_data;
    missing_pub_data.erase(leaf_name);
    EXPECT_ER(ac.verify(Q, missing_pub_data));
  }
}

TEST_F(SecretSharing, VerifyRejectsInconsistentThresholdSharingAfterReconstruction) {
  const ecurve_t curve = curve_secp256k1;
  ac_t ac(simple_threshold_node, curve);

  const ac_shares_t shares = ac.share(q, x);
  ac_pub_shares_t pub_shares;
  for (const auto& [name, share] : shares) pub_shares[name] = share * curve.generator();

  pub_shares.at("leaf3") = pub_shares.at("leaf3") + curve.generator();

  ecc_point_t reconstructed_Q;
  ASSERT_OK(ac.reconstruct_exponent(pub_shares, reconstructed_Q));
  EXPECT_EQ(reconstructed_Q, x * curve.generator());
  EXPECT_ER(ac.verify(reconstructed_Q, pub_shares));
}

}  // namespace
