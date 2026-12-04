// Changing a key's access structure through the C API, for every multiparty signing scheme.
//
// A 2-of-3 key is moved to 3-of-3: the public key must stay the same, all three parties must be able
// to sign with the new key shares, and two new shares must not sign under either structure. The last check
// uses the old 2-of-3 structure so that it fails if `change_ac` returned the old shares unchanged.

#include <cstring>
#include <gtest/gtest.h>
#include <memory>
#include <vector>

#include <cbmpc/c_api/access_structure.h>
#include <cbmpc/c_api/ecdsa_mp.h>
#include <cbmpc/c_api/eddsa_mp.h>
#include <cbmpc/c_api/job.h>
#include <cbmpc/c_api/schnorr_mp.h>
#include <cbmpc/core/error.h>
#include <cbmpc/internal/core/log.h>
#include <cbmpc/internal/crypto/base_ecc.h>
#include <cbmpc/internal/crypto/base_ecc_secp256k1.h>

#include "test_transport_harness.h"

namespace {

using coinbase::mem_t;
using coinbase::testutils::mpc_net_context_t;
using coinbase::testutils::capi_harness::make_transport;
using coinbase::testutils::capi_harness::run_mp;
using coinbase::testutils::capi_harness::transport_ctx_t;

using dkg_ac_fn_t = cbmpc_error_t (*)(const cbmpc_mp_job_t*, cbmpc_curve_id_t, cmem_t, const cbmpc_access_structure_t*,
                                      const char* const*, int, cmem_t*, cmem_t*);
using change_ac_fn_t = cbmpc_error_t (*)(const cbmpc_mp_job_t*, cbmpc_curve_id_t, cmem_t,
                                         const cbmpc_access_structure_t*, const cbmpc_access_structure_t*,
                                         const char* const*, int, cmem_t*, cmem_t*);
using sign_ac_fn_t = cbmpc_error_t (*)(const cbmpc_mp_job_t*, cmem_t, const cbmpc_access_structure_t*, cmem_t, int32_t,
                                       cmem_t*);
using get_public_key_fn_t = cbmpc_error_t (*)(cmem_t, cmem_t*);
using verify_fn_t = void (*)(cmem_t public_key, mem_t message, cmem_t sig);

struct scheme_t {
  const char* name;
  cbmpc_curve_id_t curve;
  dkg_ac_fn_t dkg_ac;
  change_ac_fn_t change_ac;
  sign_ac_fn_t sign_ac;
  get_public_key_fn_t get_public_key;
  verify_fn_t verify;
};

coinbase::crypto::ecc_point_t parse_point(coinbase::crypto::ecurve_t curve, cmem_t compressed) {
  coinbase::crypto::ecc_point_t Q;
  EXPECT_EQ(Q.from_bin(curve, mem_t(compressed.data, compressed.size)), SUCCESS);
  return Q;
}

void verify_ecdsa(cmem_t pub, mem_t message, cmem_t sig) {
  const coinbase::crypto::ecc_pub_key_t key(parse_point(coinbase::crypto::curve_secp256k1, pub));
  EXPECT_EQ(key.verify(message, mem_t(sig.data, sig.size)), SUCCESS);
}

void verify_eddsa(cmem_t pub, mem_t message, cmem_t sig) {
  ASSERT_EQ(sig.size, 64);
  const coinbase::crypto::ecc_pub_key_t key(parse_point(coinbase::crypto::curve_ed25519, pub));
  EXPECT_EQ(key.verify(message, mem_t(sig.data, sig.size)), SUCCESS);
}

void verify_bip340(cmem_t pub, mem_t message, cmem_t sig) {
  ASSERT_EQ(sig.size, 64);
  const auto Q = parse_point(coinbase::crypto::curve_secp256k1, pub);
  EXPECT_EQ(coinbase::crypto::bip340::verify(Q, message, mem_t(sig.data, sig.size)), SUCCESS);
}

const scheme_t schemes[] = {
    {"ecdsa", CBMPC_CURVE_SECP256K1, cbmpc_ecdsa_mp_dkg_ac, cbmpc_ecdsa_mp_change_ac, cbmpc_ecdsa_mp_sign_ac,
     cbmpc_ecdsa_mp_get_public_key_compressed, verify_ecdsa},
    {"eddsa", CBMPC_CURVE_ED25519, cbmpc_eddsa_mp_dkg_ac, cbmpc_eddsa_mp_change_ac, cbmpc_eddsa_mp_sign_ac,
     cbmpc_eddsa_mp_get_public_key_compressed, verify_eddsa},
    {"schnorr", CBMPC_CURVE_SECP256K1, cbmpc_schnorr_mp_dkg_ac, cbmpc_schnorr_mp_change_ac, cbmpc_schnorr_mp_sign_ac,
     cbmpc_schnorr_mp_get_public_key_compressed, verify_bip340},
};

struct owned_cmems_t {
  std::vector<cmem_t> v;
  explicit owned_cmems_t(int n) : v(static_cast<size_t>(n), cmem_t{nullptr, 0}) {}
  owned_cmems_t(const owned_cmems_t&) = delete;
  owned_cmems_t& operator=(const owned_cmems_t&) = delete;
  ~owned_cmems_t() {
    for (auto m : v) cbmpc_cmem_free(m);
  }
  cmem_t& operator[](int i) { return v[static_cast<size_t>(i)]; }
};

struct network_t {
  std::vector<std::shared_ptr<mpc_net_context_t>> peers;
  std::vector<transport_ctx_t> ctxs;
  std::vector<cbmpc_transport_t> transports;
  std::vector<const char*> names;

  explicit network_t(std::vector<const char*> party_names) : names(std::move(party_names)) {
    const int n = static_cast<int>(names.size());
    for (int i = 0; i < n; i++) peers.push_back(std::make_shared<mpc_net_context_t>(i));
    for (const auto& p : peers) p->init_with_peers(peers);
    ctxs.resize(names.size());
    transports.resize(names.size());
    for (size_t i = 0; i < names.size(); i++) {
      ctxs[i] = transport_ctx_t{peers[i], nullptr};
      transports[i] = make_transport(&ctxs[i]);
    }
  }

  int size() const { return static_cast<int>(names.size()); }
  cbmpc_mp_job_t job(int i) const {
    return cbmpc_mp_job_t{i, names.data(), size(), &transports[static_cast<size_t>(i)]};
  }
};

// THRESHOLD[k](p0, p1, p2)
struct threshold_ac_t {
  const int32_t child_indices[3] = {1, 2, 3};
  cbmpc_access_structure_node_t nodes[4];
  cbmpc_access_structure_t ac;

  explicit threshold_ac_t(int32_t k)
      : nodes{{CBMPC_ACCESS_STRUCTURE_NODE_THRESHOLD, nullptr, k, 0, 3},
              {CBMPC_ACCESS_STRUCTURE_NODE_LEAF, "p0", 0, 0, 0},
              {CBMPC_ACCESS_STRUCTURE_NODE_LEAF, "p1", 0, 0, 0},
              {CBMPC_ACCESS_STRUCTURE_NODE_LEAF, "p2", 0, 0, 0}},
        ac{nodes, 4, child_indices, 3, 0} {}
};

uint8_t message_bytes[32] = {0x5c, 0x0b, 0x8d, 0x22, 0x97, 0x14, 0x6e, 0x3f, 0xa1, 0x58, 0xc4,
                             0x09, 0x7d, 0xe2, 0x31, 0x86, 0xfb, 0x40, 0x1a, 0x6c, 0xd3, 0x92,
                             0x27, 0xbe, 0x05, 0x73, 0xe9, 0x4f, 0xa8, 0x16, 0xcd, 0x60};
const cmem_t message = {message_bytes, 32};

// Signs with the parties of `net`, using `keys[i]` for party `i`. Returns the per-party results.
std::vector<cbmpc_error_t> sign(const scheme_t& s, const network_t& net, const std::vector<cmem_t>& keys,
                                const cbmpc_access_structure_t& ac, owned_cmems_t& sigs) {
  std::vector<cbmpc_error_t> rvs;
  run_mp(
      net.peers,
      [&](int i) {
        const cbmpc_mp_job_t job = net.job(i);
        return s.sign_ac(&job, keys[static_cast<size_t>(i)], &ac, message, /*sig_receiver=*/0, &sigs[i]);
      },
      rvs);
  return rvs;
}

class CApiChangeAcThreshold : public ::testing::TestWithParam<scheme_t> {};

TEST_P(CApiChangeAcThreshold, TwoOfThreeToThreeOfThree) {
  const scheme_t& s = GetParam();
  const threshold_ac_t two_of_three(2);
  const threshold_ac_t three_of_three(3);
  const network_t all({"p0", "p1", "p2"});
  const char* const all_names[] = {"p0", "p1", "p2"};

  owned_cmems_t keys(3), sids(3);
  std::vector<cbmpc_error_t> rvs;
  run_mp(
      all.peers,
      [&](int i) {
        const cbmpc_mp_job_t job = all.job(i);
        return s.dkg_ac(&job, s.curve, cmem_t{nullptr, 0}, &two_of_three.ac, all_names, 3, &keys[i], &sids[i]);
      },
      rvs);
  for (auto rv : rvs) ASSERT_EQ(rv, CBMPC_SUCCESS);

  cmem_t pub{nullptr, 0};
  ASSERT_EQ(s.get_public_key(keys[0], &pub), CBMPC_SUCCESS);

  // Baseline: two parties sign under 2-of-3.
  const network_t pair({"p0", "p1"});
  {
    owned_cmems_t sigs(2);
    for (auto rv : sign(s, pair, {keys[0], keys[1]}, two_of_three.ac, sigs)) ASSERT_EQ(rv, CBMPC_SUCCESS);
    s.verify(pub, mem_t(message.data, message.size), sigs[0]);
  }

  owned_cmems_t new_keys(3), change_sids(3);
  run_mp(
      all.peers,
      [&](int i) {
        const cbmpc_mp_job_t job = all.job(i);
        return s.change_ac(&job, s.curve, keys[i], &two_of_three.ac, &three_of_three.ac, all_names, 3, &new_keys[i],
                           &change_sids[i]);
      },
      rvs);
  for (auto rv : rvs) ASSERT_EQ(rv, CBMPC_SUCCESS);
  for (int i = 0; i < 3; i++) {
    SCOPED_TRACE(i);
    ASSERT_GT(new_keys[i].size, 0);
    ASSERT_GT(change_sids[i].size, 0);
    EXPECT_EQ(change_sids[i].size, change_sids[0].size);
    EXPECT_EQ(std::memcmp(change_sids[i].data, change_sids[0].data, static_cast<size_t>(change_sids[0].size)), 0);

    cmem_t pub_i{nullptr, 0};
    ASSERT_EQ(s.get_public_key(new_keys[i], &pub_i), CBMPC_SUCCESS);
    EXPECT_EQ(pub_i.size, pub.size);
    EXPECT_EQ(std::memcmp(pub_i.data, pub.data, static_cast<size_t>(pub.size)), 0) << "public key must not change";
    cbmpc_cmem_free(pub_i);
  }

  // All three parties sign under 3-of-3.
  {
    owned_cmems_t sigs(3);
    for (auto rv : sign(s, all, {new_keys[0], new_keys[1], new_keys[2]}, three_of_three.ac, sigs)) {
      ASSERT_EQ(rv, CBMPC_SUCCESS);
    }
    s.verify(pub, mem_t(message.data, message.size), sigs[0]);
    EXPECT_EQ(sigs[1].size, 0);
    EXPECT_EQ(sigs[2].size, 0);
  }

  // The former 2-party quorum is not authorized under the new structure.
  {
    dylog_disable_scope_t no_log;
    owned_cmems_t sigs(2);
    for (auto rv : sign(s, pair, {new_keys[0], new_keys[1]}, three_of_three.ac, sigs)) EXPECT_NE(rv, CBMPC_SUCCESS);
    EXPECT_EQ(sigs[0].size, 0);
    EXPECT_EQ(sigs[1].size, 0);
  }

  // Two new shares cannot sign under the old 2-of-3 structure either: they belong to a 3-of-3 sharing, so two
  // of them do not reconstruct the key.
  {
    dylog_disable_scope_t no_log;
    owned_cmems_t sigs(2);
    for (auto rv : sign(s, pair, {new_keys[0], new_keys[1]}, two_of_three.ac, sigs)) EXPECT_NE(rv, CBMPC_SUCCESS);
    EXPECT_EQ(sigs[0].size, 0);
    EXPECT_EQ(sigs[1].size, 0);
  }

  cbmpc_cmem_free(pub);
}

INSTANTIATE_TEST_SUITE_P(AllSchemes, CApiChangeAcThreshold, ::testing::ValuesIn(schemes),
                         [](const ::testing::TestParamInfo<scheme_t>& info) { return std::string(info.param.name); });

}  // namespace
