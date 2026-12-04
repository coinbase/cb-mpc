#include <atomic>
#include <functional>
#include <gtest/gtest.h>
#include <thread>
#include <vector>

#include <cbmpc/internal/core/log.h>
#include <cbmpc/internal/crypto/secret_sharing.h>
#include <cbmpc/internal/protocol/ec_dkg.h>

#include "utils/local_network/network_context.h"
#include "utils/test_macros.h"

// A malicious peer can send a scalar that passes the `x * G == X` check (which only binds x modulo q) but is not
// the canonical representative in [0, q). The receiver must reject it before it reaches mod_t arithmetic.

namespace {

using namespace coinbase;
using namespace coinbase::mpc;
using namespace coinbase::mpc::eckey;
using namespace coinbase::testutils;
using coinbase::crypto::ss::node_e;
using coinbase::crypto::ss::node_t;

using tamper_fn_t = std::function<bn_t(const bn_t&)>;
using rewrite_fn_t = std::function<bool(buf_t&, const tamper_fn_t&)>;

// Rewrites the bn_t at the start of a packed message (key_share_mp_t::refresh sends `r` first).
static bool rewrite_leading_bn(buf_t& msg, const tamper_fn_t& f) {
  converter_t converter{mem_t(msg)};
  bn_t value;
  converter.convert(value);
  if (converter.is_error()) return false;
  const int offset = converter.get_offset();
  buf_t tail(mem_t(msg).skip(offset));
  msg = coinbase::ser(f(value)) + tail;
  return true;
}

// Rewrites the bn_t (at most 32 bytes) at the end of a packed message (dkg_threshold sends the private share
// `x_i_j` last). Values below 2^256 use a one-byte length header: (size << 1) | neg.
static bool rewrite_trailing_bn256(buf_t& msg, const tamper_fn_t& f) {
  mem_t m(msg);
  for (int value_size = 32; value_size > 0; value_size--) {
    const int encoded_size = 1 + value_size;
    if (m.size < encoded_size) continue;
    if (m[m.size - encoded_size] != byte_t(value_size << 1)) continue;
    bn_t value;
    if (coinbase::deser(m.skip(m.size - encoded_size), value)) continue;
    buf_t head(m.take(m.size - encoded_size));
    msg = head + coinbase::ser(f(value));
    return true;
  }
  return false;
}

class tamper_transport_t final : public coinbase::api::data_transport_i {
 public:
  tamper_transport_t(std::shared_ptr<mpc_net_context_t> ctx, int tamper_send_index, rewrite_fn_t rewrite, tamper_fn_t f)
      : ctx_(std::move(ctx)), tamper_send_index_(tamper_send_index), rewrite_(std::move(rewrite)), f_(std::move(f)) {}

  error_t send(coinbase::api::party_idx_t receiver, mem_t msg) override {
    buf_t out(msg);
    if (++send_count_ == tamper_send_index_ && f_) {
      if (!rewrite_(out, f_)) return E_GENERAL;
      tampered_ = true;
    }
    ctx_->send(receiver, out);
    return SUCCESS;
  }

  error_t receive(coinbase::api::party_idx_t sender, buf_t& msg) override { return ctx_->receive(sender, msg); }

  error_t receive_all(const std::vector<coinbase::api::party_idx_t>& senders, std::vector<buf_t>& msgs) override {
    std::vector<party_idx_t> internal_senders(senders.begin(), senders.end());
    return ctx_->receive_all(internal_senders, msgs);
  }

  bool tampered() const { return tampered_; }

 private:
  std::shared_ptr<mpc_net_context_t> ctx_;
  int tamper_send_index_;
  rewrite_fn_t rewrite_;
  tamper_fn_t f_;
  int send_count_ = 0;
  bool tampered_ = false;
};

const std::vector<crypto::pname_t> kNames = {"p0", "p1"};
// The victim adds the received value (party i adds r_ji for j < i in refresh), so a congruent but non-canonical
// value would otherwise yield a non-canonical share that still passes the final `x_share * G == Qi` check.
constexpr int kVictim = 1;
constexpr int kMalicious = 0;

// Runs `f` for both parties; kMalicious sends through a tampering transport (identity when `f_tamper` is empty).
static std::vector<error_t> run_two_parties(int tamper_send_index, const rewrite_fn_t& rewrite,
                                            const tamper_fn_t& f_tamper, const std::function<error_t(job_mp_t&)>& f,
                                            bool& tampered) {
  std::vector<std::shared_ptr<mpc_net_context_t>> peers;
  for (int i = 0; i < 2; i++) peers.push_back(std::make_shared<mpc_net_context_t>(i));
  for (const auto& peer : peers) peer->init_with_peers(peers);

  std::vector<std::shared_ptr<tamper_transport_t>> transports;
  for (int i = 0; i < 2; i++) {
    const bool malicious = i == kMalicious;
    transports.push_back(std::make_shared<tamper_transport_t>(peers[i], malicious ? tamper_send_index : 0, rewrite,
                                                              malicious ? f_tamper : nullptr));
  }

  std::vector<error_t> rv(2, UNINITIALIZED_ERROR);
  std::atomic<bool> aborted{false};
  std::vector<std::thread> threads;
  for (int i = 0; i < 2; i++) {
    threads.emplace_back([&, i] {
      job_mp_t job(i, kNames, *transports[i]);
      rv[i] = f(job);
      if (rv[i] && !aborted.exchange(true)) {
        for (const auto& peer : peers) peer->abort();
      }
    });
  }
  for (auto& t : threads) t.join();
  tampered = transports[kMalicious]->tampered();
  return rv;
}

// Congruent to `v` modulo q but not canonical; still fits in 256 bits for ed25519 (q ~ 2^252).
static tamper_fn_t shift_by_q_multiple(const mod_t& q, int k) {
  const bn_t qv = q.value();
  return [qv, k](const bn_t& v) { return v + qv * k; };
}

// Negative representative -(q - v), congruent to v modulo q.
static tamper_fn_t negative_representative(const mod_t& q) {
  const bn_t qv = q.value();
  return [qv](const bn_t& v) {
    bn_t r = qv - v;
    return -r;
  };
}

static void generate_additive_keys(ecurve_t curve, std::vector<key_share_mp_t>& keys, std::vector<buf_t>& sids) {
  keys.assign(2, key_share_mp_t{});
  sids.assign(2, buf_t());
  bool tampered = false;
  auto rv = run_two_parties(
      0, rewrite_leading_bn, nullptr,
      [&](job_mp_t& job) {
        const int i = job.get_party_idx();
        return key_share_mp_t::dkg(job, curve, keys[i], sids[i]);
      },
      tampered);
  ASSERT_OK(rv[0]);
  ASSERT_OK(rv[1]);
}

static std::vector<error_t> run_refresh(ecurve_t curve, const tamper_fn_t& f_tamper, std::vector<key_share_mp_t>& out,
                                        bool& tampered) {
  std::vector<key_share_mp_t> keys;
  std::vector<buf_t> sids;
  generate_additive_keys(curve, keys, sids);
  out.assign(2, key_share_mp_t{});
  // Send #1: commitment round; send #2: (r, h, R, pi_r, rho) with r first.
  return run_two_parties(
      2, rewrite_leading_bn, f_tamper,
      [&](job_mp_t& job) {
        const int i = job.get_party_idx();
        return key_share_mp_t::refresh(job, sids[i], keys[i], out[i]);
      },
      tampered);
}

static coinbase::crypto::ss::ac_owned_t make_2of2_ac(ecurve_t curve) {
  coinbase::crypto::ss::ac_owned_t ac;
  ac.curve = curve;
  auto* root = new node_t(node_e::THRESHOLD, "", 2);
  for (const auto& name : kNames) root->add_child_node(new node_t(node_e::LEAF, name));
  ac.root = root;
  return ac;
}

static std::vector<error_t> run_threshold_dkg(ecurve_t curve, const tamper_fn_t& f_tamper,
                                              std::vector<key_share_mp_t>& out, bool& tampered) {
  coinbase::crypto::ss::ac_owned_t ac = make_2of2_ac(curve);
  out.assign(2, key_share_mp_t{});
  // Send #1: input-consistency round; send #2: the group message whose last field is the private share x_i_j.
  return run_two_parties(
      2, rewrite_trailing_bn256, f_tamper,
      [&](job_mp_t& job) {
        const int i = job.get_party_idx();
        party_set_t T;
        T.add(0);
        T.add(1);
        return key_share_mp_t::dkg_threshold(job, ac, T, out[i]);
      },
      tampered);
}

static void expect_valid_keys(ecurve_t curve, const std::vector<key_share_mp_t>& keys) {
  const mod_t& q = curve.order();
  for (int i = 0; i < 2; i++) {
    EXPECT_TRUE(q.is_in_range(keys[i].x_share));
    EXPECT_EQ(keys[i].x_share * curve.generator(), keys[i].Qis.at(kNames[i]));
  }
}

static void expect_victim_rejects(ecurve_t curve, const std::vector<error_t>& rv,
                                  const std::vector<key_share_mp_t>& keys, bool tampered) {
  ASSERT_TRUE(tampered);
  EXPECT_NE(rv[kVictim], SUCCESS);
  // Never hand back a non-canonical share, even if a future change stops rejecting.
  if (rv[kVictim] == SUCCESS) EXPECT_TRUE(curve.order().is_in_range(keys[kVictim].x_share));
}

TEST(ECDKGShareRange, RefreshAcceptsUnmodifiedMessages) {
  for (ecurve_t curve : {crypto::curve_ed25519, crypto::curve_p256, crypto::curve_secp256k1}) {
    std::vector<key_share_mp_t> keys;
    bool tampered = false;
    auto rv = run_refresh(curve, [](const bn_t& v) { return v; }, keys, tampered);
    ASSERT_TRUE(tampered);
    ASSERT_OK(rv[0]);
    ASSERT_OK(rv[1]);
    expect_valid_keys(curve, keys);
  }
}

TEST(ECDKGShareRange, RefreshRejectsNonCanonicalRji) {
  dylog_disable_scope_t no_log;
  {
    ecurve_t curve = crypto::curve_ed25519;
    std::vector<key_share_mp_t> keys;
    bool tampered = false;
    auto rv = run_refresh(curve, shift_by_q_multiple(curve.order(), 3), keys, tampered);
    expect_victim_rejects(curve, rv, keys, tampered);
  }
  {
    ecurve_t curve = crypto::curve_p256;
    std::vector<key_share_mp_t> keys;
    bool tampered = false;
    auto rv = run_refresh(curve, negative_representative(curve.order()), keys, tampered);
    expect_victim_rejects(curve, rv, keys, tampered);
  }
}

TEST(ECDKGShareRange, ThresholdDkgAcceptsUnmodifiedMessages) {
  for (ecurve_t curve : {crypto::curve_ed25519, crypto::curve_p256, crypto::curve_secp256k1}) {
    std::vector<key_share_mp_t> keys;
    bool tampered = false;
    auto rv = run_threshold_dkg(curve, [](const bn_t& v) { return v; }, keys, tampered);
    ASSERT_TRUE(tampered);
    ASSERT_OK(rv[0]);
    ASSERT_OK(rv[1]);
    expect_valid_keys(curve, keys);
  }
}

TEST(ECDKGShareRange, ThresholdDkgRejectsNonCanonicalShare) {
  dylog_disable_scope_t no_log;
  {
    ecurve_t curve = crypto::curve_ed25519;
    std::vector<key_share_mp_t> keys;
    bool tampered = false;
    auto rv = run_threshold_dkg(curve, shift_by_q_multiple(curve.order(), 3), keys, tampered);
    expect_victim_rejects(curve, rv, keys, tampered);
  }
  {
    ecurve_t curve = crypto::curve_p256;
    std::vector<key_share_mp_t> keys;
    bool tampered = false;
    auto rv = run_threshold_dkg(curve, negative_representative(curve.order()), keys, tampered);
    expect_victim_rejects(curve, rv, keys, tampered);
  }
}

}  // namespace
