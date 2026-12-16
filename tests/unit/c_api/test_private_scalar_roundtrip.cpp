// Detach / attach private-scalar round trips through the C API.
//
// Detaching the private scalar from a key blob (e.g. to store it in an HSM or a separate backup) and
// re-attaching it later must give back a fully working key, and attaching a scalar or public share that
// does not belong to the blob must be rejected without leaving partial output behind.

#include <cstring>
#include <gtest/gtest.h>
#include <memory>
#include <vector>

#include <cbmpc/c_api/ecdsa_2p.h>
#include <cbmpc/c_api/ecdsa_mp.h>
#include <cbmpc/c_api/eddsa_2p.h>
#include <cbmpc/c_api/eddsa_mp.h>
#include <cbmpc/c_api/job.h>
#include <cbmpc/c_api/schnorr_2p.h>
#include <cbmpc/c_api/schnorr_mp.h>
#include <cbmpc/core/error.h>
#include <cbmpc/internal/core/log.h>
#include <cbmpc/internal/crypto/base_ecc.h>
#include <cbmpc/internal/crypto/base_ecc_secp256k1.h>

#include "test_transport_harness.h"

namespace {

using coinbase::buf_t;
using coinbase::mem_t;
using coinbase::testutils::mpc_net_context_t;
using coinbase::testutils::capi_harness::make_transport;
using coinbase::testutils::capi_harness::run_2pc;
using coinbase::testutils::capi_harness::run_mp;
using coinbase::testutils::capi_harness::transport_ctx_t;

// Owns a library-allocated buffer and frees it on scope exit.
struct owned_cmem_t {
  cmem_t v{nullptr, 0};
  owned_cmem_t() = default;
  owned_cmem_t(const owned_cmem_t&) = delete;
  owned_cmem_t& operator=(const owned_cmem_t&) = delete;
  ~owned_cmem_t() { cbmpc_cmem_free(v); }
};

bool same_bytes(cmem_t a, cmem_t b) {
  return a.size == b.size && (a.size == 0 || std::memcmp(a.data, b.data, static_cast<size_t>(a.size)) == 0);
}

using get_point_fn_t = cbmpc_error_t (*)(cmem_t, cmem_t*);
using detach_fn_t = cbmpc_error_t (*)(cmem_t, cmem_t*, cmem_t*);
using attach_fn_t = cbmpc_error_t (*)(cmem_t, cmem_t, cmem_t, cmem_t*);

struct scalar_api_t {
  get_point_fn_t get_public_key;
  get_point_fn_t get_public_share;
  detach_fn_t detach;
  attach_fn_t attach;
  // Multiparty public blobs can still be read with the public getters. Two-party public blobs are documented
  // as input to `attach` only; the caller keeps the public share as trusted metadata (see SECURE_USAGE.md).
  bool public_blob_readable;
  // Fixed byte length of the exported scalar, or 0 when the encoding is variable-length. ECDSA-2PC exports the
  // minimal big-endian encoding of a Paillier-compatible integer, which can be shorter than the order or grow
  // after refresh.
  int scalar_size;
};

constexpr scalar_api_t ecdsa_2p_api = {
    cbmpc_ecdsa_2p_get_public_key_compressed, cbmpc_ecdsa_2p_get_public_share_compressed,
    cbmpc_ecdsa_2p_detach_private_scalar,     cbmpc_ecdsa_2p_attach_private_scalar,
    /*public_blob_readable=*/false,           /*scalar_size=*/0};
constexpr scalar_api_t eddsa_2p_api = {
    cbmpc_eddsa_2p_get_public_key_compressed, cbmpc_eddsa_2p_get_public_share_compressed,
    cbmpc_eddsa_2p_detach_private_scalar,     cbmpc_eddsa_2p_attach_private_scalar,
    /*public_blob_readable=*/false,           /*scalar_size=*/32};
constexpr scalar_api_t schnorr_2p_api = {cbmpc_schnorr_2p_get_public_key_compressed,
                                         cbmpc_schnorr_2p_get_public_share_compressed,
                                         cbmpc_schnorr_2p_detach_private_scalar,
                                         cbmpc_schnorr_2p_attach_private_scalar,
                                         /*public_blob_readable=*/false,
                                         /*scalar_size=*/32};
constexpr scalar_api_t ecdsa_mp_api = {cbmpc_ecdsa_mp_get_public_key_compressed,
                                       cbmpc_ecdsa_mp_get_public_share_compressed,
                                       cbmpc_ecdsa_mp_detach_private_scalar,
                                       cbmpc_ecdsa_mp_attach_private_scalar,
                                       /*public_blob_readable=*/true,
                                       /*scalar_size=*/32};
constexpr scalar_api_t eddsa_mp_api = {cbmpc_eddsa_mp_get_public_key_compressed,
                                       cbmpc_eddsa_mp_get_public_share_compressed,
                                       cbmpc_eddsa_mp_detach_private_scalar,
                                       cbmpc_eddsa_mp_attach_private_scalar,
                                       /*public_blob_readable=*/true,
                                       /*scalar_size=*/32};
constexpr scalar_api_t schnorr_mp_api = {cbmpc_schnorr_mp_get_public_key_compressed,
                                         cbmpc_schnorr_mp_get_public_share_compressed,
                                         cbmpc_schnorr_mp_detach_private_scalar,
                                         cbmpc_schnorr_mp_attach_private_scalar,
                                         /*public_blob_readable=*/true,
                                         /*scalar_size=*/32};

// One party's key blob split into its public part and its private scalar.
struct detached_t {
  owned_cmem_t public_key;
  owned_cmem_t public_share;
  owned_cmem_t public_blob;
  owned_cmem_t scalar;
};

void detach(const scalar_api_t& api, cmem_t key_blob, detached_t& out) {
  ASSERT_EQ(api.get_public_key(key_blob, &out.public_key.v), CBMPC_SUCCESS);
  ASSERT_EQ(api.get_public_share(key_blob, &out.public_share.v), CBMPC_SUCCESS);
  ASSERT_EQ(api.detach(key_blob, &out.public_blob.v, &out.scalar.v), CBMPC_SUCCESS);
  if (api.scalar_size) {
    ASSERT_EQ(out.scalar.v.size, api.scalar_size);
  } else {
    ASSERT_GT(out.scalar.v.size, 0);
  }
  ASSERT_GT(out.public_blob.v.size, 0);
}

void expect_attach_rejected(const scalar_api_t& api, cmem_t public_blob, cmem_t scalar, cmem_t public_share) {
  dylog_disable_scope_t no_log;
  uint8_t sentinel = 0;
  cmem_t out{&sentinel, 1};
  EXPECT_NE(api.attach(public_blob, scalar, public_share, &out), CBMPC_SUCCESS);
  EXPECT_EQ(out.data, nullptr);
  EXPECT_EQ(out.size, 0);
}

// Checks every local (non-interactive) property of the split for `self`, using `peer` as the source of
// valid-but-foreign material, and writes the re-attached key blob to `restored`.
void check_local_roundtrip(const scalar_api_t& api, const detached_t& self, const detached_t& peer, cmem_t* restored) {
  // A multiparty public blob keeps the public key and the party's public share. A two-party public blob is
  // rejected by both getters, so callers must read these values before detaching.
  if (api.public_blob_readable) {
    owned_cmem_t pub_from_public_blob, share_from_public_blob;
    ASSERT_EQ(api.get_public_key(self.public_blob.v, &pub_from_public_blob.v), CBMPC_SUCCESS);
    ASSERT_EQ(api.get_public_share(self.public_blob.v, &share_from_public_blob.v), CBMPC_SUCCESS);
    EXPECT_TRUE(same_bytes(pub_from_public_blob.v, self.public_key.v));
    EXPECT_TRUE(same_bytes(share_from_public_blob.v, self.public_share.v));
  } else {
    dylog_disable_scope_t no_log;
    owned_cmem_t pub_from_public_blob, share_from_public_blob;
    EXPECT_NE(api.get_public_key(self.public_blob.v, &pub_from_public_blob.v), CBMPC_SUCCESS);
    EXPECT_NE(api.get_public_share(self.public_blob.v, &share_from_public_blob.v), CBMPC_SUCCESS);
    EXPECT_EQ(pub_from_public_blob.v.data, nullptr);
    EXPECT_EQ(share_from_public_blob.v.data, nullptr);
  }

  // A party's scalar is not exposed in the public share; different parties have different scalars.
  EXPECT_FALSE(same_bytes(self.scalar.v, peer.scalar.v));
  EXPECT_FALSE(same_bytes(self.public_share.v, peer.public_share.v));

  // Mismatched material is rejected.
  expect_attach_rejected(api, self.public_blob.v, self.scalar.v, peer.public_share.v);
  expect_attach_rejected(api, self.public_blob.v, peer.scalar.v, self.public_share.v);
  if (api.public_blob_readable) {
    // Multiparty blobs record each party's public share, so another party's matching (scalar, share) pair is
    // rejected. Two-party blobs rely on the caller supplying its own share; see `run_2pc_roundtrip`.
    expect_attach_rejected(api, self.public_blob.v, peer.scalar.v, peer.public_share.v);
  }
  {
    buf_t tweaked(self.scalar.v.data, self.scalar.v.size);
    tweaked[tweaked.size() - 1] ^= 1;
    expect_attach_rejected(api, self.public_blob.v, cmem_t{tweaked.data(), tweaked.size()}, self.public_share.v);
  }

  // The matching scalar restores an equivalent key blob.
  ASSERT_EQ(api.attach(self.public_blob.v, self.scalar.v, self.public_share.v, restored), CBMPC_SUCCESS);
  owned_cmem_t restored_pub, restored_share;
  ASSERT_EQ(api.get_public_key(*restored, &restored_pub.v), CBMPC_SUCCESS);
  ASSERT_EQ(api.get_public_share(*restored, &restored_share.v), CBMPC_SUCCESS);
  EXPECT_TRUE(same_bytes(restored_pub.v, self.public_key.v));
  EXPECT_TRUE(same_bytes(restored_share.v, self.public_share.v));
}

coinbase::crypto::ecc_point_t parse_point(coinbase::crypto::ecurve_t curve, cmem_t compressed) {
  coinbase::crypto::ecc_point_t Q;
  EXPECT_EQ(Q.from_bin(curve, mem_t(compressed.data, compressed.size)), SUCCESS);
  return Q;
}

struct two_party_net_t {
  std::shared_ptr<mpc_net_context_t> c1 = std::make_shared<mpc_net_context_t>(0);
  std::shared_ptr<mpc_net_context_t> c2 = std::make_shared<mpc_net_context_t>(1);
  transport_ctx_t ctx1{c1, nullptr};
  transport_ctx_t ctx2{c2, nullptr};
  cbmpc_transport_t t1 = make_transport(&ctx1);
  cbmpc_transport_t t2 = make_transport(&ctx2);
  cbmpc_2pc_job_t job1 = {CBMPC_2PC_P1, "p1", "p2", &t1};
  cbmpc_2pc_job_t job2 = {CBMPC_2PC_P2, "p1", "p2", &t2};

  two_party_net_t() {
    std::vector<std::shared_ptr<mpc_net_context_t>> peers = {c1, c2};
    c1->init_with_peers(peers);
    c2->init_with_peers(peers);
  }
};

struct multi_party_net_t {
  static constexpr int n = 3;
  const char* names[n] = {"p0", "p1", "p2"};
  std::vector<std::shared_ptr<mpc_net_context_t>> peers;
  std::vector<transport_ctx_t> ctxs;
  std::vector<cbmpc_transport_t> transports;

  multi_party_net_t() {
    for (int i = 0; i < n; i++) peers.push_back(std::make_shared<mpc_net_context_t>(i));
    for (const auto& p : peers) p->init_with_peers(peers);
    ctxs.resize(n);
    transports.resize(n);
    for (int i = 0; i < n; i++) {
      ctxs[static_cast<size_t>(i)] = transport_ctx_t{peers[static_cast<size_t>(i)], nullptr};
      transports[static_cast<size_t>(i)] = make_transport(&ctxs[static_cast<size_t>(i)]);
    }
  }

  cbmpc_mp_job_t job(int i) const { return cbmpc_mp_job_t{i, names, n, &transports[static_cast<size_t>(i)]}; }
};

uint8_t message_bytes[32] = {0x10, 0x32, 0x54, 0x76, 0x98, 0xba, 0xdc, 0xfe, 0x01, 0x23, 0x45,
                             0x67, 0x89, 0xab, 0xcd, 0xef, 0xf0, 0xe1, 0xd2, 0xc3, 0xb4, 0xa5,
                             0x96, 0x87, 0x78, 0x69, 0x5a, 0x4b, 0x3c, 0x2d, 0x1e, 0x0f};
const cmem_t message = {message_bytes, 32};

// ---------------------------------------------------------------------------------------------------
// Two-party schemes
// ---------------------------------------------------------------------------------------------------

template <typename DKG, typename SIGN, typename VERIFY>
void run_2pc_roundtrip(const scalar_api_t& api, DKG dkg, SIGN sign, VERIFY verify) {
  two_party_net_t net;
  owned_cmem_t key1, key2;
  cbmpc_error_t rv1 = UNINITIALIZED_ERROR, rv2 = UNINITIALIZED_ERROR;
  run_2pc(net.c1, net.c2, [&] { return dkg(&net.job1, &key1.v); }, [&] { return dkg(&net.job2, &key2.v); }, rv1, rv2);
  ASSERT_EQ(rv1, CBMPC_SUCCESS);
  ASSERT_EQ(rv2, CBMPC_SUCCESS);

  detached_t d1, d2;
  ASSERT_NO_FATAL_FAILURE(detach(api, key1.v, d1));
  ASSERT_NO_FATAL_FAILURE(detach(api, key2.v, d2));
  EXPECT_TRUE(same_bytes(d1.public_key.v, d2.public_key.v));

  owned_cmem_t restored1, restored2;
  ASSERT_NO_FATAL_FAILURE(check_local_roundtrip(api, d1, d2, &restored1.v));
  ASSERT_NO_FATAL_FAILURE(check_local_roundtrip(api, d2, d1, &restored2.v));

  // The restored blobs sign.
  owned_cmem_t sig1, sig2;
  run_2pc(
      net.c1, net.c2, [&] { return sign(&net.job1, restored1.v, &sig1.v); },
      [&] { return sign(&net.job2, restored2.v, &sig2.v); }, rv1, rv2);
  ASSERT_EQ(rv1, CBMPC_SUCCESS);
  ASSERT_EQ(rv2, CBMPC_SUCCESS);
  ASSERT_GT(sig1.v.size, 0);
  EXPECT_EQ(sig2.v.size, 0);
  verify(d1.public_key.v, sig1.v);

  // Two-party blobs do not record the party's own public share: supplying the right share is the caller's
  // responsibility, and `attach` only checks the scalar against it. If the caller attaches the peer's
  // (scalar, share) pair by mistake, the resulting blob must fail to sign rather than release a signature.
  for (int swapped_party = 1; swapped_party <= 2; swapped_party++) {
    SCOPED_TRACE(swapped_party);
    dylog_disable_scope_t no_log;
    const detached_t& self = swapped_party == 1 ? d1 : d2;
    const detached_t& peer = swapped_party == 1 ? d2 : d1;
    owned_cmem_t swapped;
    if (api.attach(self.public_blob.v, peer.scalar.v, peer.public_share.v, &swapped.v) != CBMPC_SUCCESS) continue;

    const cmem_t key1 = swapped_party == 1 ? swapped.v : restored1.v;
    const cmem_t key2 = swapped_party == 2 ? swapped.v : restored2.v;
    owned_cmem_t bad_sig1, bad_sig2;
    run_2pc(
        net.c1, net.c2, [&] { return sign(&net.job1, key1, &bad_sig1.v); },
        [&] { return sign(&net.job2, key2, &bad_sig2.v); }, rv1, rv2);
    EXPECT_TRUE(rv1 != CBMPC_SUCCESS || rv2 != CBMPC_SUCCESS);
    EXPECT_EQ(bad_sig1.v.size, 0);
    EXPECT_EQ(bad_sig2.v.size, 0);
  }

  // A blob without its private scalar cannot sign. The failing party aborts the session for both sides.
  {
    dylog_disable_scope_t no_log;
    owned_cmem_t bad_sig1, bad_sig2;
    run_2pc(
        net.c1, net.c2, [&] { return sign(&net.job1, restored1.v, &bad_sig1.v); },
        [&] { return sign(&net.job2, d2.public_blob.v, &bad_sig2.v); }, rv1, rv2);
    EXPECT_NE(rv2, CBMPC_SUCCESS);
    EXPECT_EQ(bad_sig1.v.size, 0);
    EXPECT_EQ(bad_sig2.v.size, 0);
  }
}

TEST(CApiPrivateScalarRoundTrip, Ecdsa2pc) {
  run_2pc_roundtrip(
      ecdsa_2p_api,
      [](const cbmpc_2pc_job_t* job, cmem_t* out) { return cbmpc_ecdsa_2p_dkg(job, CBMPC_CURVE_SECP256K1, out); },
      [](const cbmpc_2pc_job_t* job, cmem_t key, cmem_t* sig) {
        return cbmpc_ecdsa_2p_sign(job, key, message, cmem_t{nullptr, 0}, nullptr, sig);
      },
      [](cmem_t pub, cmem_t sig) {
        const coinbase::crypto::ecc_pub_key_t key(parse_point(coinbase::crypto::curve_secp256k1, pub));
        EXPECT_EQ(key.verify(mem_t(message.data, message.size), mem_t(sig.data, sig.size)), SUCCESS);
      });
}

TEST(CApiPrivateScalarRoundTrip, Eddsa2pc) {
  run_2pc_roundtrip(
      eddsa_2p_api,
      [](const cbmpc_2pc_job_t* job, cmem_t* out) { return cbmpc_eddsa_2p_dkg(job, CBMPC_CURVE_ED25519, out); },
      [](const cbmpc_2pc_job_t* job, cmem_t key, cmem_t* sig) { return cbmpc_eddsa_2p_sign(job, key, message, sig); },
      [](cmem_t pub, cmem_t sig) {
        ASSERT_EQ(sig.size, 64);
        const coinbase::crypto::ecc_pub_key_t key(parse_point(coinbase::crypto::curve_ed25519, pub));
        EXPECT_EQ(key.verify(mem_t(message.data, message.size), mem_t(sig.data, sig.size)), SUCCESS);
      });
}

TEST(CApiPrivateScalarRoundTrip, Schnorr2pc) {
  run_2pc_roundtrip(
      schnorr_2p_api,
      [](const cbmpc_2pc_job_t* job, cmem_t* out) { return cbmpc_schnorr_2p_dkg(job, CBMPC_CURVE_SECP256K1, out); },
      [](const cbmpc_2pc_job_t* job, cmem_t key, cmem_t* sig) { return cbmpc_schnorr_2p_sign(job, key, message, sig); },
      [](cmem_t pub, cmem_t sig) {
        ASSERT_EQ(sig.size, 64);
        const auto Q = parse_point(coinbase::crypto::curve_secp256k1, pub);
        EXPECT_EQ(coinbase::crypto::bip340::verify(Q, mem_t(message.data, message.size), mem_t(sig.data, sig.size)),
                  SUCCESS);
      });
}

// ---------------------------------------------------------------------------------------------------
// Multiparty schemes (additive keys)
// ---------------------------------------------------------------------------------------------------

template <typename DKG, typename SIGN, typename VERIFY>
void run_mp_roundtrip(const scalar_api_t& api, DKG dkg, SIGN sign, VERIFY verify) {
  constexpr int n = multi_party_net_t::n;
  multi_party_net_t net;
  std::vector<owned_cmem_t> keys(n), sids(n);
  std::vector<cbmpc_error_t> rvs;
  run_mp(
      net.peers,
      [&](int i) {
        const cbmpc_mp_job_t job = net.job(i);
        return dkg(&job, &keys[static_cast<size_t>(i)].v, &sids[static_cast<size_t>(i)].v);
      },
      rvs);
  for (auto rv : rvs) ASSERT_EQ(rv, CBMPC_SUCCESS);

  std::vector<detached_t> parts(n);
  for (int i = 0; i < n; i++) ASSERT_NO_FATAL_FAILURE(detach(api, keys[static_cast<size_t>(i)].v, parts[i]));
  for (int i = 1; i < n; i++) EXPECT_TRUE(same_bytes(parts[i].public_key.v, parts[0].public_key.v));

  std::vector<owned_cmem_t> restored(n);
  for (int i = 0; i < n; i++) {
    SCOPED_TRACE(i);
    ASSERT_NO_FATAL_FAILURE(
        check_local_roundtrip(api, parts[i], parts[(i + 1) % n], &restored[static_cast<size_t>(i)].v));
  }

  std::vector<owned_cmem_t> sigs(n);
  run_mp(
      net.peers,
      [&](int i) {
        const cbmpc_mp_job_t job = net.job(i);
        return sign(&job, restored[static_cast<size_t>(i)].v, /*sig_receiver=*/0, &sigs[static_cast<size_t>(i)].v);
      },
      rvs);
  for (auto rv : rvs) ASSERT_EQ(rv, CBMPC_SUCCESS);
  ASSERT_GT(sigs[0].v.size, 0);
  for (int i = 1; i < n; i++) EXPECT_EQ(sigs[static_cast<size_t>(i)].v.size, 0);
  verify(parts[0].public_key.v, sigs[0].v);

  {
    dylog_disable_scope_t no_log;
    std::vector<owned_cmem_t> bad_sigs(n);
    run_mp(
        net.peers,
        [&](int i) {
          const cbmpc_mp_job_t job = net.job(i);
          const cmem_t key = (i == n - 1) ? parts[i].public_blob.v : restored[static_cast<size_t>(i)].v;
          return sign(&job, key, /*sig_receiver=*/0, &bad_sigs[static_cast<size_t>(i)].v);
        },
        rvs);
    EXPECT_NE(rvs[n - 1], CBMPC_SUCCESS);
    for (int i = 0; i < n; i++) EXPECT_EQ(bad_sigs[static_cast<size_t>(i)].v.size, 0);
  }
}

TEST(CApiPrivateScalarRoundTrip, EcdsaMp) {
  run_mp_roundtrip(
      ecdsa_mp_api,
      [](const cbmpc_mp_job_t* job, cmem_t* key, cmem_t* sid) {
        return cbmpc_ecdsa_mp_dkg_additive(job, CBMPC_CURVE_SECP256K1, key, sid);
      },
      [](const cbmpc_mp_job_t* job, cmem_t key, int32_t receiver, cmem_t* sig) {
        return cbmpc_ecdsa_mp_sign_additive(job, key, message, receiver, sig);
      },
      [](cmem_t pub, cmem_t sig) {
        const coinbase::crypto::ecc_pub_key_t key(parse_point(coinbase::crypto::curve_secp256k1, pub));
        EXPECT_EQ(key.verify(mem_t(message.data, message.size), mem_t(sig.data, sig.size)), SUCCESS);
      });
}

TEST(CApiPrivateScalarRoundTrip, EddsaMp) {
  run_mp_roundtrip(
      eddsa_mp_api,
      [](const cbmpc_mp_job_t* job, cmem_t* key, cmem_t* sid) {
        return cbmpc_eddsa_mp_dkg_additive(job, CBMPC_CURVE_ED25519, key, sid);
      },
      [](const cbmpc_mp_job_t* job, cmem_t key, int32_t receiver, cmem_t* sig) {
        return cbmpc_eddsa_mp_sign_additive(job, key, message, receiver, sig);
      },
      [](cmem_t pub, cmem_t sig) {
        ASSERT_EQ(sig.size, 64);
        const coinbase::crypto::ecc_pub_key_t key(parse_point(coinbase::crypto::curve_ed25519, pub));
        EXPECT_EQ(key.verify(mem_t(message.data, message.size), mem_t(sig.data, sig.size)), SUCCESS);
      });
}

TEST(CApiPrivateScalarRoundTrip, SchnorrMp) {
  run_mp_roundtrip(
      schnorr_mp_api,
      [](const cbmpc_mp_job_t* job, cmem_t* key, cmem_t* sid) {
        return cbmpc_schnorr_mp_dkg_additive(job, CBMPC_CURVE_SECP256K1, key, sid);
      },
      [](const cbmpc_mp_job_t* job, cmem_t key, int32_t receiver, cmem_t* sig) {
        return cbmpc_schnorr_mp_sign_additive(job, key, message, receiver, sig);
      },
      [](cmem_t pub, cmem_t sig) {
        ASSERT_EQ(sig.size, 64);
        const auto Q = parse_point(coinbase::crypto::curve_secp256k1, pub);
        EXPECT_EQ(coinbase::crypto::bip340::verify(Q, mem_t(message.data, message.size), mem_t(sig.data, sig.size)),
                  SUCCESS);
      });
}

}  // namespace
