// Backward compatibility: key blobs, detached scalars, and ciphertexts produced by cb-mpc v0.2.2 must keep
// loading and working. The vectors in compat_v0_2_2.vectors were generated once with the v0.2.2 public API
// and must not be regenerated with a newer version.
#include <gtest/gtest.h>
#include <map>
#include <memory>
#include <string>
#include <vector>

#include <cbmpc/api/ecdsa_2p.h>
#include <cbmpc/api/ecdsa_mp.h>
#include <cbmpc/api/eddsa_2p.h>
#include <cbmpc/api/eddsa_mp.h>
#include <cbmpc/api/hd_keyset_ecdsa_2p.h>
#include <cbmpc/api/hd_keyset_eddsa_2p.h>
#include <cbmpc/api/pve_base_pke.h>
#include <cbmpc/api/pve_batch_ac.h>
#include <cbmpc/api/pve_batch_single_recipient.h>
#include <cbmpc/api/schnorr_2p.h>
#include <cbmpc/api/schnorr_mp.h>
#include <cbmpc/api/tdh2.h>
#include <cbmpc/internal/core/strext.h>
#include <cbmpc/internal/crypto/base_ecc.h>
#include <cbmpc/internal/crypto/base_ecc_secp256k1.h>

#include "test_transport_harness.h"

#if defined(__clang__)
#pragma clang diagnostic push
#pragma clang diagnostic ignored "-Wc23-extensions"
#endif
static const char kVectorsText[] = {
#embed "compat_v0_2_2.vectors"
    , '\0'};
#if defined(__clang__)
#pragma clang diagnostic pop
#endif

namespace {

using coinbase::buf_t;
using coinbase::error_t;
using coinbase::mem_t;
using coinbase::api::access_structure_t;
using coinbase::api::curve_id;
using coinbase::api::job_2p_t;
using coinbase::api::job_mp_t;
using coinbase::api::party_2p_t;
using coinbase::api::party_idx_t;
using coinbase::testutils::mpc_net_context_t;
using coinbase::testutils::api_harness::local_api_transport_t;
using coinbase::testutils::api_harness::run_2pc;
using coinbase::testutils::api_harness::run_mp;
namespace api = coinbase::api;
namespace crypto = coinbase::crypto;

// Parses "<name> <hex>" lines; '#' lines are comments.
const std::map<std::string, buf_t>& vectors() {
  static const std::map<std::string, buf_t> m = [] {
    std::map<std::string, buf_t> out;
    std::string text(kVectorsText);
    size_t pos = 0;
    while (pos < text.size()) {
      size_t end = text.find('\n', pos);
      if (end == std::string::npos) end = text.size();
      const std::string line = text.substr(pos, end - pos);
      pos = end + 1;
      if (line.empty() || line[0] == '#') continue;
      const size_t sp = line.find(' ');
      buf_t value;
      cb_assert(sp != std::string::npos && strext::from_hex(value, line.substr(sp + 1)));
      out.emplace(line.substr(0, sp), value);
    }
    return out;
  }();
  return m;
}

const buf_t& v(const std::string& name) {
  const auto it = vectors().find(name);
  cb_assert(it != vectors().end());
  return it->second;
}

std::vector<buf_t> vs(const std::string& prefix, int n) {
  std::vector<buf_t> out;
  for (int i = 0; i < n; i++) out.push_back(v(prefix + std::to_string(i)));
  return out;
}

struct net_t {
  std::vector<std::shared_ptr<mpc_net_context_t>> peers;
  std::vector<std::shared_ptr<local_api_transport_t>> tr;
  explicit net_t(int n) {
    for (int i = 0; i < n; i++) peers.push_back(std::make_shared<mpc_net_context_t>(i));
    for (const auto& p : peers) p->init_with_peers(peers);
    for (const auto& p : peers) tr.push_back(std::make_shared<local_api_transport_t>(p));
  }
};

const std::vector<std::string_view> kNames = {"p0", "p1", "p2"};
const std::vector<std::string_view> kQuorum = {"p0", "p1"};
access_structure_t threshold_2_of_3() {
  return access_structure_t::Threshold(
      2, {access_structure_t::leaf("p0"), access_structure_t::leaf("p1"), access_structure_t::leaf("p2")});
}

buf_t msg32() {
  buf_t m(32);
  for (int i = 0; i < 32; i++) m[i] = static_cast<uint8_t>(i);
  return m;
}

void verify_ecdsa(mem_t pub, mem_t msg, mem_t sig) {
  crypto::ecc_point_t Q;
  ASSERT_EQ(Q.from_bin(crypto::curve_secp256k1, pub), SUCCESS);
  EXPECT_EQ(crypto::ecc_pub_key_t(Q).verify(msg, sig), SUCCESS);
}
void verify_eddsa(mem_t pub, mem_t msg, mem_t sig) {
  crypto::ecc_point_t Q;
  ASSERT_EQ(Q.from_bin(crypto::curve_ed25519, pub), SUCCESS);
  EXPECT_EQ(crypto::ecc_pub_key_t(Q).verify(msg, sig), SUCCESS);
}
void verify_schnorr(mem_t pub, mem_t msg, mem_t sig) {
  crypto::ecc_point_t Q;
  ASSERT_EQ(Q.from_bin(crypto::curve_secp256k1, pub), SUCCESS);
  EXPECT_EQ(crypto::bip340::verify(Q, msg, sig), SUCCESS);
}

buf_t expected_Q(mem_t x) {
  const crypto::ecurve_t curve = crypto::curve_secp256k1;
  return ((crypto::bn_t::from_bin(x) % curve.order()) * curve.generator()).to_compressed_bin();
}

// Runs a 2-party protocol `f(job, party_index)` and asserts both parties succeed.
template <typename F>
void run_2p(net_t& net, F f) {
  const job_2p_t j1{party_2p_t::p1, "p1", "p2", *net.tr[0]};
  const job_2p_t j2{party_2p_t::p2, "p1", "p2", *net.tr[1]};
  error_t r1 = UNINITIALIZED_ERROR, r2 = UNINITIALIZED_ERROR;
  run_2pc(net.peers[0], net.peers[1], [&] { return f(j1, 0); }, [&] { return f(j2, 1); }, r1, r2);
  ASSERT_EQ(r1, SUCCESS);
  ASSERT_EQ(r2, SUCCESS);
}

// Runs an n-party protocol over the first names.size() parties of a fresh network.
template <typename F>
void run_n(const std::vector<std::string_view>& names, F f) {
  net_t net(static_cast<int>(names.size()));
  std::vector<error_t> rvs;
  run_mp(
      net.peers,
      [&](int i) {
        job_mp_t job{static_cast<party_idx_t>(i), names, *net.tr[i]};
        return f(job, i);
      },
      rvs);
  for (auto rv : rvs) ASSERT_EQ(rv, SUCCESS);
}

}  // namespace

TEST(ApiCompatV0_2_2, Ecdsa2pSignAndRefresh) {
  const buf_t& pub = v("ecdsa_2p.pub");
  std::vector<buf_t> blobs = {v("ecdsa_2p.blob.p1"), v("ecdsa_2p.blob.p2")};
  for (const auto& b : blobs) {
    buf_t q;
    ASSERT_EQ(api::ecdsa_2p::get_public_key_compressed(b, q), SUCCESS);
    EXPECT_EQ(q, pub);
  }

  net_t net(2);
  const buf_t msg = msg32();
  for (int round = 0; round < 2; round++) {
    buf_t sid[2], sig[2];
    run_2p(net, [&](const job_2p_t& job, int i) { return api::ecdsa_2p::sign(job, blobs[i], msg, sid[i], sig[i]); });
    verify_ecdsa(pub, msg, sig[0]);
    if (round == 1) break;

    std::vector<buf_t> refreshed(2);
    run_2p(net, [&](const job_2p_t& job, int i) { return api::ecdsa_2p::refresh(job, blobs[i], refreshed[i]); });
    blobs = refreshed;
    buf_t q;
    ASSERT_EQ(api::ecdsa_2p::get_public_key_compressed(blobs[0], q), SUCCESS);
    EXPECT_EQ(q, pub);
  }
}

TEST(ApiCompatV0_2_2, Ecdsa2pDetachedScalarReattaches) {
  buf_t attached;
  ASSERT_EQ(
      api::ecdsa_2p::attach_private_scalar(v("ecdsa_2p.detached.p1.public_blob"), v("ecdsa_2p.detached.p1.scalar"),
                                           v("ecdsa_2p.detached.p1.public_share"), attached),
      SUCCESS);
  const std::vector<buf_t> blobs = {attached, v("ecdsa_2p.blob.p2")};
  net_t net(2);
  const buf_t msg = msg32();
  buf_t sid[2], sig[2];
  run_2p(net, [&](const job_2p_t& job, int i) { return api::ecdsa_2p::sign(job, blobs[i], msg, sid[i], sig[i]); });
  verify_ecdsa(v("ecdsa_2p.pub"), msg, sig[0]);
}

TEST(ApiCompatV0_2_2, Schnorr2pAndEddsa2pSign) {
  const buf_t msg = msg32();
  {
    const std::vector<buf_t> blobs = {v("schnorr_2p.blob.p1"), v("schnorr_2p.blob.p2")};
    buf_t q;
    ASSERT_EQ(api::schnorr_2p::get_public_key_compressed(blobs[1], q), SUCCESS);
    EXPECT_EQ(q, v("schnorr_2p.pub"));
    net_t net(2);
    buf_t sig[2];
    run_2p(net, [&](const job_2p_t& job, int i) { return api::schnorr_2p::sign(job, blobs[i], msg, sig[i]); });
    verify_schnorr(v("schnorr_2p.pub"), msg, sig[0]);
  }
  {
    const std::vector<buf_t> blobs = {v("eddsa_2p.blob.p1"), v("eddsa_2p.blob.p2")};
    buf_t q;
    ASSERT_EQ(api::eddsa_2p::get_public_key_compressed(blobs[1], q), SUCCESS);
    EXPECT_EQ(q, v("eddsa_2p.pub"));
    net_t net(2);
    buf_t sig[2];
    run_2p(net, [&](const job_2p_t& job, int i) { return api::eddsa_2p::sign(job, blobs[i], msg, sig[i]); });
    verify_eddsa(v("eddsa_2p.pub"), msg, sig[0]);
  }
}

TEST(ApiCompatV0_2_2, EcdsaMpAdditiveSignBothProtocols) {
  const auto blobs = vs("ecdsa_mp.additive.blob.p", 3);
  const buf_t& pub = v("ecdsa_mp.additive.pub");
  const buf_t msg = msg32();
  for (auto protocol : {api::ecdsa_mp::signing_protocol::cb_dkls, api::ecdsa_mp::signing_protocol::hlnr}) {
    std::vector<buf_t> sigs(3);
    run_n(kNames, [&](const job_mp_t& job, int i) {
      return api::ecdsa_mp::sign_additive_using_protocol(job, blobs[i], msg, 0, protocol, sigs[i]);
    });
    verify_ecdsa(pub, msg, sigs[0]);
  }
}

TEST(ApiCompatV0_2_2, EcdsaMpAcSignBothProtocolsAndRefresh) {
  auto blobs = vs("ecdsa_mp.ac.blob.p", 3);
  const buf_t& pub = v("ecdsa_mp.ac.pub");
  const auto ac = threshold_2_of_3();
  const buf_t msg = msg32();
  for (auto protocol : {api::ecdsa_mp::signing_protocol::cb_dkls, api::ecdsa_mp::signing_protocol::hlnr}) {
    std::vector<buf_t> sigs(2);
    run_n(kQuorum, [&](const job_mp_t& job, int i) {
      return api::ecdsa_mp::sign_ac_using_protocol(job, blobs[i], ac, msg, 0, protocol, sigs[i]);
    });
    verify_ecdsa(pub, msg, sigs[0]);
  }

  std::vector<buf_t> refreshed(3), sids(3);
  run_n(kNames, [&](const job_mp_t& job, int i) {
    return api::ecdsa_mp::refresh_ac(job, sids[i], blobs[i], ac, kQuorum, refreshed[i]);
  });
  std::vector<buf_t> sigs(2);
  run_n(kQuorum,
        [&](const job_mp_t& job, int i) { return api::ecdsa_mp::sign_ac(job, refreshed[i], ac, msg, 0, sigs[i]); });
  verify_ecdsa(pub, msg, sigs[0]);
}

TEST(ApiCompatV0_2_2, EddsaMpAndSchnorrMpSign) {
  const auto ac = threshold_2_of_3();
  const buf_t msg = msg32();
  {
    const auto add = vs("eddsa_mp.additive.blob.p", 3);
    const auto acb = vs("eddsa_mp.ac.blob.p", 3);
    std::vector<buf_t> s1(3), s2(2);
    run_n(kNames, [&](const job_mp_t& job, int i) { return api::eddsa_mp::sign_additive(job, add[i], msg, 0, s1[i]); });
    run_n(kQuorum, [&](const job_mp_t& job, int i) { return api::eddsa_mp::sign_ac(job, acb[i], ac, msg, 0, s2[i]); });
    verify_eddsa(v("eddsa_mp.additive.pub"), msg, s1[0]);
    verify_eddsa(v("eddsa_mp.ac.pub"), msg, s2[0]);
  }
  {
    const auto add = vs("schnorr_mp.additive.blob.p", 3);
    const auto acb = vs("schnorr_mp.ac.blob.p", 3);
    std::vector<buf_t> s1(3), s2(2);
    run_n(kNames,
          [&](const job_mp_t& job, int i) { return api::schnorr_mp::sign_additive(job, add[i], msg, 0, s1[i]); });
    run_n(kQuorum,
          [&](const job_mp_t& job, int i) { return api::schnorr_mp::sign_ac(job, acb[i], ac, msg, 0, s2[i]); });
    verify_schnorr(v("schnorr_mp.additive.pub"), msg, s1[0]);
    verify_schnorr(v("schnorr_mp.ac.pub"), msg, s2[0]);
  }
}

TEST(ApiCompatV0_2_2, HdKeysetsDeriveSameKeys) {
  const api::bip32_path_t hard{{0x8000002c, 0x80000000, 0x80000000}};
  const std::vector<api::bip32_path_t> non_hard = {{{0, 0}}, {{0, 1}}};
  const buf_t msg = msg32();
  {
    const std::vector<buf_t> ks = {v("hd_ecdsa_2p.keyset.p1"), v("hd_ecdsa_2p.keyset.p2")};
    buf_t root;
    ASSERT_EQ(api::hd_keyset_ecdsa_2p::extract_root_public_key_compressed(ks[0], root), SUCCESS);
    EXPECT_EQ(root, v("hd_ecdsa_2p.root_pub"));
    net_t net(2);
    std::vector<buf_t> derived[2];
    buf_t sid[2], sig[2];
    run_2p(net, [&](const job_2p_t& job, int i) {
      return api::hd_keyset_ecdsa_2p::derive_ecdsa_2p_keys(job, ks[i], hard, non_hard, sid[i], derived[i]);
    });
    ASSERT_EQ(derived[0].size(), non_hard.size());
    for (size_t k = 0; k < non_hard.size(); k++) {
      buf_t q;
      ASSERT_EQ(api::ecdsa_2p::get_public_key_compressed(derived[0][k], q), SUCCESS);
      EXPECT_EQ(q, v("hd_ecdsa_2p.derived_pub." + std::to_string(k)));
    }
    run_2p(net,
           [&](const job_2p_t& job, int i) { return api::ecdsa_2p::sign(job, derived[i][0], msg, sid[i], sig[i]); });
    verify_ecdsa(v("hd_ecdsa_2p.derived_pub.0"), msg, sig[0]);
  }
  {
    const std::vector<buf_t> ks = {v("hd_eddsa_2p.keyset.p1"), v("hd_eddsa_2p.keyset.p2")};
    buf_t root;
    ASSERT_EQ(api::hd_keyset_eddsa_2p::extract_root_public_key_compressed(ks[0], root), SUCCESS);
    EXPECT_EQ(root, v("hd_eddsa_2p.root_pub"));
    net_t net(2);
    std::vector<buf_t> derived[2];
    buf_t sid[2], sig[2];
    run_2p(net, [&](const job_2p_t& job, int i) {
      return api::hd_keyset_eddsa_2p::derive_eddsa_2p_keys(job, ks[i], hard, non_hard, sid[i], derived[i]);
    });
    ASSERT_EQ(derived[0].size(), non_hard.size());
    for (size_t k = 0; k < non_hard.size(); k++) {
      buf_t q;
      ASSERT_EQ(api::eddsa_2p::get_public_key_compressed(derived[0][k], q), SUCCESS);
      EXPECT_EQ(q, v("hd_eddsa_2p.derived_pub." + std::to_string(k)));
    }
    run_2p(net, [&](const job_2p_t& job, int i) { return api::eddsa_2p::sign(job, derived[i][0], msg, sig[i]); });
    verify_eddsa(v("hd_eddsa_2p.derived_pub.0"), msg, sig[0]);
  }
}

TEST(ApiCompatV0_2_2, PveCiphertextsDecrypt) {
  const mem_t label("compat-pve");
  const auto curve = curve_id::secp256k1;
  const buf_t& x = v("pve.x");
  for (const std::string kind : {"ecies", "rsa"}) {
    const buf_t &ek = v("pve." + kind + ".ek"), &dk = v("pve." + kind + ".dk"), &ct = v("pve." + kind + ".ct");
    EXPECT_EQ(api::pve::verify(curve, ek, ct, expected_Q(x), label), SUCCESS) << kind;
    buf_t out;
    ASSERT_EQ(api::pve::decrypt(curve, dk, ek, ct, label, out), SUCCESS) << kind;
    EXPECT_EQ(out, x) << kind;
  }

  const auto xs = vs("pve.batch.x.", 3);
  std::vector<buf_t> Qs;
  for (const auto& xi : xs) Qs.push_back(expected_Q(xi));
  const auto Qs_mem = buf_t::to_mems(Qs);

  std::vector<buf_t> out;
  EXPECT_EQ(api::pve::verify_batch(curve, v("pve.ecies.ek"), v("pve.batch.ct"), Qs_mem, label), SUCCESS);
  ASSERT_EQ(api::pve::decrypt_batch(curve, v("pve.ecies.dk"), v("pve.ecies.ek"), v("pve.batch.ct"), label, out),
            SUCCESS);
  EXPECT_EQ(out, xs);

  const auto ac = threshold_2_of_3();
  const auto eks = vs("pve.ac.ek.p", 3);
  const auto dks = vs("pve.ac.dk.p", 3);
  const buf_t& ct = v("pve.ac.ct");
  api::pve::leaf_keys_t pks;
  for (int i = 0; i < 3; i++) pks.emplace(kNames[i], eks[i]);
  EXPECT_EQ(api::pve::verify_ac(curve, ac, pks, ct, Qs_mem, label), SUCCESS);
  std::vector<buf_t> shares(2);
  api::pve::leaf_shares_t quorum;
  for (int i = 0; i < 2; i++) {
    ASSERT_EQ(api::pve::partial_decrypt_ac_attempt(curve, ac, ct, 0, kNames[i], dks[i], label, shares[i]), SUCCESS);
    quorum.emplace(kNames[i], shares[i]);
  }
  out.clear();
  ASSERT_EQ(api::pve::combine_ac(curve, ac, ct, 0, label, quorum, out), SUCCESS);
  EXPECT_EQ(out, xs);
}

TEST(ApiCompatV0_2_2, Tdh2CiphertextsDecrypt) {
  const mem_t label("compat-tdh2");
  const buf_t& plaintext = v("tdh2.plaintext");
  const auto ac = threshold_2_of_3();
  for (const std::string mode : {"additive", "ac"}) {
    const std::string p = "tdh2." + mode;
    const buf_t& pk = v(p + ".public_key");
    const auto pub_shares = vs(p + ".public_share.p", 3);
    const auto priv = vs(p + ".private_share.p", 3);

    // Old ciphertext, and a new ciphertext under the old key.
    buf_t new_ct;
    ASSERT_EQ(api::tdh2::encrypt(pk, plaintext, label, new_ct), SUCCESS);
    for (const buf_t& ct : {v(p + ".ct"), new_ct}) {
      ASSERT_EQ(api::tdh2::verify(pk, ct, label), SUCCESS) << mode;
      const int n = mode == "additive" ? 3 : 2;
      std::vector<buf_t> partials(n);
      for (int i = 0; i < n; i++) ASSERT_EQ(api::tdh2::partial_decrypt(priv[i], ct, label, partials[i]), SUCCESS);
      buf_t out;
      if (mode == "additive") {
        ASSERT_EQ(api::tdh2::combine_additive(pk, buf_t::to_mems(pub_shares), label, buf_t::to_mems(partials), ct, out),
                  SUCCESS);
      } else {
        ASSERT_EQ(api::tdh2::combine_ac(ac, pk, kNames, buf_t::to_mems(pub_shares), label, kQuorum,
                                        buf_t::to_mems(partials), ct, out),
                  SUCCESS);
      }
      EXPECT_EQ(out, plaintext) << mode;
    }
  }
}
