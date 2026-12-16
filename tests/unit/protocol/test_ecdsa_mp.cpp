#include <algorithm>
#include <gtest/gtest.h>
#include <limits>
#include <type_traits>

#include <cbmpc/internal/core/log.h>
#include <cbmpc/internal/crypto/commitment.h>
#include <cbmpc/internal/crypto/lagrange.h>
#include <cbmpc/internal/crypto/secret_sharing.h>
#include <cbmpc/internal/protocol/ecdsa_mp.h>
#include <cbmpc/internal/protocol/ecdsa_mp_cb_dkls.h>
#include <cbmpc/internal/protocol/ecdsa_mp_hlnr.h>
#include <cbmpc/internal/protocol/random_vole.h>
#include <cbmpc/internal/zk/zk_ec.h>
#include <cbmpc/internal/zk/zk_elgamal_com.h>

#include "utils/local_network/mpc_tester.h"
#include "utils/test_macros.h"

namespace {

using namespace coinbase;
using namespace coinbase::mpc;
using namespace coinbase::mpc::ecdsampc;
using namespace coinbase::testutils;

static_assert(!std::is_copy_constructible_v<batch_precomp_ot_info_t>);
static_assert(!std::is_copy_assignable_v<batch_precomp_ot_info_t>);
static_assert(std::is_move_constructible_v<batch_precomp_ot_info_t>);
static_assert(std::is_move_assignable_v<batch_precomp_ot_info_t>);

class ECDSA4PC : public Network4PC {
 protected:
  static void check_keys(const std::vector<ecdsampc::key_t>& keys) {
    crypto::vartime_scope_t vartime_scope;
    auto Q = keys[0].Q;
    auto curve = keys[0].curve;
    for (int i = 1; i < keys.size(); i++) {
      EXPECT_EQ(Q, keys[i].Q);
      EXPECT_EQ(curve, keys[i].curve);
    }
    const auto& G = curve.generator();
    auto Q_from_x_shares = keys[0].x_share * G;
    for (int i = 1; i < keys.size(); i++) {
      Q_from_x_shares += keys[i].x_share * G;
    }
    EXPECT_EQ(Q, Q_from_x_shares);
  }
};

error_t broadcast_foreign_curve_dkg_share(job_mp_t& job, ecurve_t session_curve, ecurve_t proof_curve) {
  error_t rv = UNINITIALIZED_ERROR;
  const int n = job.get_n_parties();
  const int i = job.get_party_idx();

  auto h_consistency = job.uniform_msg<buf256_t>();
  h_consistency.msg = crypto::sha256_t::hash(std::string(session_curve.get_name()));

  auto sid_i = job.uniform_msg<buf_t>(crypto::gen_random_bitlen(SEC_P_COM));
  const bn_t x = bn_t::rand(proof_curve.order());
  auto Qi = job.uniform_msg<ecc_point_t>(x * proof_curve.generator());

  crypto::commitment_t com(sid_i, job.get_pid(i));
  com.gen(Qi.msg);
  auto c = job.uniform_msg<buf_t>(com.msg);
  if (rv = job.plain_broadcast(sid_i, c, h_consistency)) return rv;

  for (int j = 0; j < n; j++) {
    if (j == i) continue;
    if (h_consistency.received(j) != h_consistency) return coinbase::error(E_CRYPTO);
  }

  const buf_t sid = crypto::sha256_t::hash(sid_i.all_received());
  auto h = job.uniform_msg<buf256_t>(crypto::sha256_t::hash(c.all_received()));
  auto pi = job.uniform_msg<zk::uc_dl_t>();
  pi.prove(Qi, x, sid, i);

  auto rho = job.uniform_msg<buf256_t>(com.rand);
  auto sid_msg = job.uniform_msg<buf_t>(sid);
  return job.plain_broadcast(sid_msg, h, Qi, rho, pi);
}

std::vector<std::vector<int>> test_ot_role(int n) {
  std::vector<std::vector<int>> ot_role_map(n, std::vector<int>(n));
  for (int i = 0; i < n; i++) {
    ot_role_map[i][i] = ot_no_role;
  }

  for (int i = 0; i <= n - 1; i++) {
    for (int j = i + 1; j < n; j++) {
      ot_role_map[i][j] = ot_sender;
      ot_role_map[j][i] = ot_receiver;
    }
  }
  return ot_role_map;
}

class mutate_ecdsa_verification_key_job_t final : public job_mp_t {
 public:
  mutate_ecdsa_verification_key_job_t(party_idx_t index, const std::vector<crypto::pname_t>& pnames,
                                      ecdsampc::key_t& key)
      : job_mp_t(index, pnames), key_(key) {}

  void arm() { armed_ = true; }
  bool mutated() const { return mutated_; }

  error_t receive_many_impl(std::vector<party_idx_t> from_set, std::vector<buf_t>& outs) override {
    error_t rv = job_mp_t::receive_many_impl(from_set, outs);
    if (rv || !armed_ || mutated_ || outs.empty()) return rv;

    for (const auto& out : outs) {
      bn_t rho_k;
      zk::elgamal_com_pub_share_equ_t pi_rho_k;
      bn_t beta;
      zk::elgamal_com_pub_share_equ_t pi_beta;
      dylog_disable_scope_t no_log_err;
      if (coinbase::deser(out, rho_k, pi_rho_k, beta, pi_beta)) return SUCCESS;
    }

    // The final signing shares and proofs have been received. Changing Q now
    // affects only the final signature verification.
    key_.Q += key_.curve.generator();
    mutated_ = true;
    return SUCCESS;
  }

 private:
  ecdsampc::key_t& key_;
  bool armed_ = false;
  bool mutated_ = false;
};

enum class cb_dkls_scalar_field_t { ri, psi, ui, wi };

class mutate_cb_dkls_scalar_job_t final : public job_mp_t {
 public:
  mutate_cb_dkls_scalar_job_t(party_idx_t index, const std::vector<crypto::pname_t>& pnames)
      : job_mp_t(index, pnames) {}

  void arm(cb_dkls_scalar_field_t field, const bn_t& invalid_value) {
    field_ = field;
    invalid_value_ = invalid_value;
    receive_round_ = 0;
    mutated_ = false;
    armed_ = true;
  }

  bool mutated() const { return mutated_; }

  error_t receive_many_impl(std::vector<party_idx_t> from_set, std::vector<buf_t>& outs) override {
    error_t rv = job_mp_t::receive_many_impl(from_set, outs);
    if (rv || !armed_) return rv;

    receive_round_++;
    if (field_ == cb_dkls_scalar_field_t::ri && receive_round_ == 2) {
      for (buf_t& out : outs) {
        buf_t hi;
        buf_t com_hash;
        bn_t ri;
        ot_rvole_2p_t::msg1_t vole_msg1;
        if (rv = coinbase::deser(out, hi, com_hash, ri, vole_msg1)) return rv;
        ri = invalid_value_;
        out = coinbase::ser(hi, com_hash, ri, vole_msg1);
      }
      mutated_ = true;
      armed_ = false;
    } else if (field_ == cb_dkls_scalar_field_t::psi && receive_round_ == 3) {
      for (buf_t& out : outs) {
        ecc_point_t Ri;
        buf256_t h_com;
        buf256_t com_rho;
        ot_rvole_2p_t::msg2_t vole_msg2;
        ecc_point_t Cu;
        ecc_point_t Cv;
        bn_t psi;
        ecc_point_t Q_cap;
        if (rv = coinbase::deser(out, Ri, h_com, com_rho, vole_msg2, Cu, Cv, psi, Q_cap)) return rv;
        psi = invalid_value_;
        out = coinbase::ser(Ri, h_com, com_rho, vole_msg2, Cu, Cv, psi, Q_cap);
      }
      mutated_ = true;
      armed_ = false;
    } else if ((field_ == cb_dkls_scalar_field_t::ui || field_ == cb_dkls_scalar_field_t::wi) && receive_round_ == 4) {
      for (buf_t& out : outs) {
        bn_t ui;
        bn_t wi;
        if (rv = coinbase::deser(out, ui, wi)) return rv;
        if (field_ == cb_dkls_scalar_field_t::ui)
          ui = invalid_value_;
        else
          wi = invalid_value_;
        out = coinbase::ser(ui, wi);
      }
      mutated_ = true;
      armed_ = false;
    }

    return SUCCESS;
  }

 private:
  cb_dkls_scalar_field_t field_ = cb_dkls_scalar_field_t::ri;
  bn_t invalid_value_;
  int receive_round_ = 0;
  bool mutated_ = false;
  bool armed_ = false;
};

class ECDSAMPC : public NetworkMPC {};

TEST_F(ECDSA4PC, RejectsForeignCurveDkgShareGracefully) {
  constexpr int malicious_index = 1;
  std::vector<ecdsampc::key_t> keys(4);
  std::vector<error_t> results(4, UNINITIALIZED_ERROR);

  mpc_runner->run_mpc([&](job_mp_t& job) {
    const int party_index = job.get_party_idx();
    if (party_index == malicious_index) {
      results[party_index] = broadcast_foreign_curve_dkg_share(job, crypto::curve_secp256k1, crypto::curve_p521);
      return;
    }

    buf_t sid;
    results[party_index] = ecdsampc::dkg(job, crypto::curve_secp256k1, keys[party_index], sid);
  });

  EXPECT_OK(results[malicious_index]);
  for (int i = 0; i < int(results.size()); i++) {
    if (i == malicious_index) continue;
    EXPECT_ER(results[i]);
  }
}

TEST_F(ECDSA4PC, RejectsInvalidOtRoleMapDimensions) {
  buf_t data = crypto::gen_random(32);
  std::vector<ecdsampc::key_t> keys(4);

  mpc_runner->run_mpc([&](job_mp_t& job) {
    error_t rv = UNINITIALIZED_ERROR;
    auto party_index = job.get_party_idx();
    ecdsampc::key_t& key = keys[party_index];
    ecurve_t curve = crypto::curve_secp256k1;
    buf_t sid;
    rv = ecdsampc::dkg(job, curve, key, sid);
    ASSERT_EQ(rv, 0);

    // Wrong outer dimension (should be 4).
    std::vector<std::vector<int>> bad_map(1, std::vector<int>(1, ot_no_role));
    buf_t sig;
    rv = sign_hlnr(job, key, data, party_idx_t(0), bad_map, sig);
    EXPECT_EQ(rv, E_BADARG);
  });
}

TEST_F(ECDSA4PC, RejectsInvalidOtRoleMapValues) {
  buf_t data = crypto::gen_random(32);
  std::vector<ecdsampc::key_t> keys(4);

  mpc_runner->run_mpc([&](job_mp_t& job) {
    error_t rv = UNINITIALIZED_ERROR;
    auto party_index = job.get_party_idx();
    ecdsampc::key_t& key = keys[party_index];
    ecurve_t curve = crypto::curve_secp256k1;
    buf_t sid;
    rv = ecdsampc::dkg(job, curve, key, sid);
    ASSERT_EQ(rv, 0);

    auto bad_map = test_ot_role(4);
    // Break invariants: invalid diagonal and invalid role value.
    bad_map[0][0] = ot_sender;
    bad_map[0][1] = 12345;

    buf_t sig;
    rv = sign_hlnr(job, key, data, party_idx_t(0), bad_map, sig);
    EXPECT_EQ(rv, E_BADARG);
  });
}

TEST_P(ECDSAMPC, KeygenSignRefreshSign) {
  const int m = GetParam();

  buf_t data = crypto::gen_random(32);
  std::vector<ecdsampc::key_t> keys(m);
  std::vector<ecdsampc::key_t> new_keys(m);

  mpc_runner->run_mpc([&keys, &new_keys, &data, &m](job_mp_t& job) {
    std::vector<std::vector<int>> ot_role_map = test_ot_role(m);
    error_t rv = UNINITIALIZED_ERROR;
    auto party_index = job.get_party_idx();
    ecdsampc::key_t& key = keys[party_index];
    ecurve_t curve = crypto::curve_secp256k1;
    buf_t sid;
    rv = ecdsampc::dkg(job, curve, key, sid);
    ASSERT_EQ(rv, 0);

    buf_t sig;
    rv = sign_hlnr(job, key, data, party_idx_t(0), ot_role_map, sig);
    ASSERT_EQ(rv, 0);
    if (party_index == 0) {
      crypto::ecc_pub_key_t ecc_verify_key(key.Q);
      EXPECT_OK(ecc_verify_key.verify(data, sig));
    }

    ecdsampc::key_t& new_key = new_keys[party_index];
    rv = ecdsampc::refresh(job, sid, key, new_key);
    ASSERT_EQ(rv, 0);
    EXPECT_EQ(new_key.Q, key.Q);
    EXPECT_NE(new_key.x_share, key.x_share);

    buf_t new_sig;
    rv = sign_hlnr(job, new_key, data, party_idx_t(0), ot_role_map, new_sig);
    ASSERT_EQ(rv, 0);
    if (party_index == 0) {
      crypto::ecc_pub_key_t ecc_verify_key(key.Q);
      EXPECT_OK(ecc_verify_key.verify(data, sig));
    }
  });
}
INSTANTIATE_TEST_SUITE_P(, ECDSAMPC, testing::Values(2, 5, 10));

TEST_F(ECDSA4PC, KeygenSignRefreshSign) {
  buf_t data = crypto::gen_random(32);

  std::vector<ecdsampc::key_t> keys(4);
  std::vector<ecdsampc::key_t> new_keys(4);

  mpc_runner->run_mpc([&keys, &new_keys, &data](job_mp_t& job) {
    std::vector<std::vector<int>> ot_role_map = test_ot_role(4);
    error_t rv = UNINITIALIZED_ERROR;
    auto party_index = job.get_party_idx();
    ecdsampc::key_t& key = keys[party_index];
    ecurve_t curve = crypto::curve_secp256k1;
    buf_t sid;
    rv = ecdsampc::dkg(job, curve, key, sid);
    ASSERT_EQ(rv, 0);

    buf_t sig;
    rv = sign_hlnr(job, key, data, party_idx_t(0), ot_role_map, sig);
    ASSERT_EQ(rv, 0);
    if (party_index == 0) {
      crypto::ecc_pub_key_t ecc_verify_key(key.Q);
      EXPECT_OK(ecc_verify_key.verify(data, sig));
    }

    ecdsampc::key_t& new_key = new_keys[party_index];
    rv = ecdsampc::refresh(job, sid, key, new_key);
    ASSERT_EQ(rv, 0);
    EXPECT_EQ(new_key.Q, key.Q);
    EXPECT_NE(new_key.x_share, key.x_share);

    buf_t new_sig;
    rv = sign_hlnr(job, new_key, data, party_idx_t(0), ot_role_map, new_sig);
    ASSERT_EQ(rv, 0);
    if (party_index == 0) {
      crypto::ecc_pub_key_t ecc_verify_key(key.Q);
      EXPECT_OK(ecc_verify_key.verify(data, sig));
    }
  });

  check_keys(keys);
  check_keys(new_keys);
}

TEST(ECDSAMPCOutput, VerificationFailureClearsSignatureOutput) {
  constexpr int n = 2;
  const std::vector<crypto::pname_t> pnames(mpc_runner_t::test_pnames.begin(), mpc_runner_t::test_pnames.begin() + n);
  std::vector<ecdsampc::key_t> keys(n);
  std::vector<std::shared_ptr<mutate_ecdsa_verification_key_job_t>> mutating_jobs;
  std::vector<std::shared_ptr<job_mp_t>> jobs;
  mutating_jobs.reserve(n);
  jobs.reserve(n);
  for (int i = 0; i < n; i++) {
    auto job = std::make_shared<mutate_ecdsa_verification_key_job_t>(party_idx_t(i), pnames, keys[i]);
    mutating_jobs.push_back(job);
    jobs.push_back(job);
  }
  mpc_runner_t runner(jobs);

  std::vector<error_t> results(n, UNINITIALIZED_ERROR);
  runner.run_mpc([&](job_mp_t& job) {
    const int party_index = job.get_party_idx();
    buf_t sid;
    results[party_index] = ecdsampc::dkg(job, crypto::curve_secp256k1, keys[party_index], sid);
  });
  ASSERT_EQ(results[0], SUCCESS);
  ASSERT_EQ(results[1], SUCCESS);

  constexpr party_idx_t sig_receiver = 0;
  mutating_jobs[sig_receiver]->arm();
  const buf_t data = crypto::gen_random(32);
  std::vector<buf_t> sigs(n, buf_t(1));
  runner.run_mpc([&](job_mp_t& job) {
    const int party_index = job.get_party_idx();
    dylog_disable_scope_t no_log_err;
    results[party_index] = sign_hlnr(job, keys[party_index], data, sig_receiver, sigs[party_index]);
  });

  EXPECT_TRUE(mutating_jobs[sig_receiver]->mutated());
  EXPECT_NE(results[sig_receiver], SUCCESS);
  EXPECT_EQ(results[1], SUCCESS);
  EXPECT_TRUE(sigs[0].empty());
  EXPECT_TRUE(sigs[1].empty());
}

TEST(ECDSAMPCOutput, CbDklsRejectsOutOfRangePeerScalarsWithoutThrowing) {
  constexpr int n = 2;
  constexpr party_idx_t sig_receiver = 0;
  const std::vector<crypto::pname_t> pnames(mpc_runner_t::test_pnames.begin(), mpc_runner_t::test_pnames.begin() + n);
  std::vector<ecdsampc::key_t> keys(n);
  std::vector<std::shared_ptr<mutate_cb_dkls_scalar_job_t>> mutating_jobs;
  std::vector<std::shared_ptr<job_mp_t>> jobs;
  mutating_jobs.reserve(n);
  jobs.reserve(n);
  for (int i = 0; i < n; i++) {
    auto job = std::make_shared<mutate_cb_dkls_scalar_job_t>(party_idx_t(i), pnames);
    mutating_jobs.push_back(job);
    jobs.push_back(job);
  }
  mpc_runner_t runner(jobs);

  std::vector<error_t> results(n, UNINITIALIZED_ERROR);
  runner.run_mpc([&](job_mp_t& job) {
    const int party_index = job.get_party_idx();
    buf_t sid;
    results[party_index] = ecdsampc::dkg(job, crypto::curve_secp256k1, keys[party_index], sid);
  });
  ASSERT_EQ(results[0], SUCCESS);
  ASSERT_EQ(results[1], SUCCESS);

  struct mutation_case_t {
    cb_dkls_scalar_field_t field;
    bn_t invalid_value;
  };
  const mod_t& q = crypto::curve_secp256k1.order();
  // Each received scalar is tampered with a negative value, exactly q, and a value wider than 256 bits.
  std::vector<mutation_case_t> mutation_cases;
  for (cb_dkls_scalar_field_t field : {cb_dkls_scalar_field_t::ri, cb_dkls_scalar_field_t::psi,
                                       cb_dkls_scalar_field_t::ui, cb_dkls_scalar_field_t::wi}) {
    for (const bn_t& invalid_value : {bn_t(-1), q.value(), bn_t(1) << 264}) {
      mutation_cases.push_back({field, invalid_value});
    }
  }

  const buf_t data = crypto::gen_random(32);
  for (const mutation_case_t& mutation_case : mutation_cases) {
    SCOPED_TRACE(static_cast<int>(mutation_case.field));
    for (const auto& job : mutating_jobs) job->arm(mutation_case.field, mutation_case.invalid_value);

    std::fill(results.begin(), results.end(), UNINITIALIZED_ERROR);
    std::vector<int> threw(n, false);
    std::vector<buf_t> sigs(n, buf_t(1));
    const buf_t shared_sign_sid = crypto::gen_random(32);
    runner.run_mpc([&](job_mp_t& job) {
      const int party_index = job.get_party_idx();
      buf_t sign_sid = shared_sign_sid;
      try {
        results[party_index] = sign_cb_dkls(job, keys[party_index], sign_sid, data, sig_receiver, sigs[party_index]);
      } catch (...) {
        threw[party_index] = true;
        // Unblock the other parties so a regression fails this test instead of hanging it.
        runner.abort();
      }
    });

    const bool final_share =
        mutation_case.field == cb_dkls_scalar_field_t::ui || mutation_case.field == cb_dkls_scalar_field_t::wi;
    for (int i = 0; i < n; i++) {
      EXPECT_FALSE(threw[i]);
      EXPECT_EQ(mutating_jobs[i]->mutated(), !final_share || i == sig_receiver);
      const error_t expected =
          final_share && i != sig_receiver ? static_cast<error_t>(SUCCESS) : static_cast<error_t>(E_CRYPTO);
      EXPECT_EQ(results[i], expected);
      EXPECT_TRUE(sigs[i].empty());
    }
  }
}

TEST_F(ECDSA4PC, KeygenSignCbDkls) {
  buf_t data = crypto::gen_random(32);

  std::vector<ecdsampc::key_t> keys(4);

  mpc_runner->run_mpc([&keys, &data](job_mp_t& job) {
    error_t rv = UNINITIALIZED_ERROR;
    auto party_index = job.get_party_idx();
    ecdsampc::key_t& key = keys[party_index];
    ecurve_t curve = crypto::curve_secp256k1;
    buf_t sid;
    rv = ecdsampc::dkg(job, curve, key, sid);
    ASSERT_EQ(rv, 0);

    buf_t sign_sid = mem_t::from_string("cb-DKLs explicit signing sid");
    buf_t sig;
    rv = sign_cb_dkls(job, key, sign_sid, data, party_idx_t(0), sig);
    ASSERT_EQ(rv, 0);
    if (party_index == 0) {
      crypto::ecc_pub_key_t ecc_verify_key(key.Q);
      EXPECT_OK(ecc_verify_key.verify(data, sig));
    }

    // Same key also works with HLNR.
    std::vector<std::vector<int>> ot_role_map = test_ot_role(4);
    buf_t hlnr_sig;
    rv = sign_hlnr(job, key, data, party_idx_t(0), ot_role_map, hlnr_sig);
    ASSERT_EQ(rv, 0);
    if (party_index == 0) {
      crypto::ecc_pub_key_t ecc_verify_key(key.Q);
      EXPECT_OK(ecc_verify_key.verify(data, hlnr_sig));
    }
  });

  check_keys(keys);
}

TEST_F(ECDSA4PC, KeygenSignCbDklsP256) {
  buf_t data = crypto::gen_random(32);
  std::vector<ecdsampc::key_t> keys(4);

  mpc_runner->run_mpc([&keys, &data](job_mp_t& job) {
    error_t rv = UNINITIALIZED_ERROR;
    auto party_index = job.get_party_idx();
    ecdsampc::key_t& key = keys[party_index];
    buf_t sid;
    rv = ecdsampc::dkg(job, crypto::curve_p256, key, sid);
    ASSERT_EQ(rv, 0);

    buf_t sign_sid;
    buf_t sig;
    rv = sign_cb_dkls(job, key, sign_sid, data, party_idx_t(0), sig);
    ASSERT_EQ(rv, 0);
    if (party_index == 0) {
      crypto::ecc_pub_key_t ecc_verify_key(key.Q);
      EXPECT_OK(ecc_verify_key.verify(data, sig));
    }
  });

  check_keys(keys);
}

TEST_F(ECDSA4PC, CbDklsPrecomputedOtIsSingleUse) {
  buf_t data = crypto::gen_random(32);
  std::vector<ecdsampc::key_t> keys(4);

  mpc_runner->run_mpc([&keys, &data](job_mp_t& job) {
    error_t rv = UNINITIALIZED_ERROR;
    auto party_index = job.get_party_idx();
    ecdsampc::key_t& key = keys[party_index];
    buf_t sid;
    rv = ecdsampc::dkg(job, crypto::curve_secp256k1, key, sid);
    ASSERT_EQ(rv, 0);

    std::vector<batch_precomp_ot_info_t> precomp_batch;
    buf_t precomp_sid = mem_t::from_string("cb-DKLs single-use precomp sid");
    rv = batch_precomp_ot_info_t::generate(job, precomp_sid, 1, precomp_batch);
    ASSERT_EQ(rv, 0);
    ASSERT_TRUE(precomp_batch[0].exists());

    buf_t sign_sid;
    buf_t sig;
    rv = sign_cb_dkls_precomputed(job, key, sign_sid, data, std::move(precomp_batch[0]), party_idx_t(0), sig);
    ASSERT_EQ(rv, 0);

    // The entry was moved into the signing call, which consumes it. The single-use
    // invariant relies on the moved-from entry no longer being usable, so assert it
    // here rather than trusting the defaulted move to leave the source empty.
    EXPECT_FALSE(precomp_batch[0].exists());
    if (party_index == 0) {
      crypto::ecc_pub_key_t ecc_verify_key(key.Q);
      EXPECT_OK(ecc_verify_key.verify(data, sig));
    }
  });

  check_keys(keys);
}

TEST_F(ECDSA4PC, CbDklsBatchPrecompSignsMultipleMessages) {
  // Every entry of a multi-entry batch must yield a valid signature, not just entry 0. This
  // exercises the split of the l_ot * count offline OTs into per-signing slices.
  static constexpr int batch_size = 3;
  std::vector<buf_t> messages(batch_size);
  for (auto& m : messages) m = crypto::gen_random(32);
  std::vector<ecdsampc::key_t> keys(4);

  mpc_runner->run_mpc([&keys, &messages](job_mp_t& job) {
    error_t rv = UNINITIALIZED_ERROR;
    const int party_index = job.get_party_idx();
    ecdsampc::key_t& key = keys[party_index];
    buf_t sid;
    rv = ecdsampc::dkg(job, crypto::curve_secp256k1, key, sid);
    ASSERT_EQ(rv, 0);

    std::vector<batch_precomp_ot_info_t> precomp_batch;
    buf_t precomp_sid = mem_t::from_string("cb-DKLs multi-entry precomp sid");
    rv = batch_precomp_ot_info_t::generate(job, precomp_sid, batch_size, precomp_batch);
    ASSERT_EQ(rv, 0);
    ASSERT_EQ(int(precomp_batch.size()), batch_size);

    const crypto::ecc_pub_key_t verify_key(key.Q);
    for (int t = 0; t < batch_size; t++) {
      SCOPED_TRACE(t);
      // Rotate the receiver so each party checks at least one batch entry.
      const party_idx_t receiver = party_idx_t(t % job.get_n_parties());
      buf_t sign_sid;
      buf_t sig;
      rv = sign_cb_dkls_precomputed(job, key, sign_sid, messages[t], std::move(precomp_batch[t]), receiver, sig);
      ASSERT_EQ(rv, 0);
      if (party_index == receiver) {
        EXPECT_OK(verify_key.verify(messages[t], sig));
      } else {
        EXPECT_TRUE(sig.empty());
      }
    }
  });

  check_keys(keys);
}

TEST_F(ECDSA4PC, CbDklsBatchPrecompRejectsInvalidCount) {
  mpc_runner->run_mpc([](job_mp_t& job) {
    // Rejected before any message is exchanged, so every party returns without waiting on its peers.
    for (int count : {0, -1, batch_precomp_ot_info_t::max_count + 1, std::numeric_limits<int>::max()}) {
      SCOPED_TRACE(count);
      buf_t batch_ot_sid;
      std::vector<batch_precomp_ot_info_t> infos;
      EXPECT_EQ(batch_precomp_ot_info_t::generate(job, batch_ot_sid, count, infos), E_BADARG);
      EXPECT_TRUE(infos.empty());
      EXPECT_TRUE(batch_ot_sid.empty());
    }
  });
}

TEST_F(ECDSA4PC, CbDklsBatchPrecompReplacesExistingEntries) {
  buf_t data = crypto::gen_random(32);
  std::vector<ecdsampc::key_t> keys(4);

  mpc_runner->run_mpc([&keys, &data](job_mp_t& job) {
    error_t rv = UNINITIALIZED_ERROR;
    const int party_index = job.get_party_idx();
    ecdsampc::key_t& key = keys[party_index];
    buf_t sid;
    rv = ecdsampc::dkg(job, crypto::curve_secp256k1, key, sid);
    ASSERT_EQ(rv, 0);

    // Reusing a vector must replace the earlier entries rather than append labels to them.
    std::vector<batch_precomp_ot_info_t> precomp_batch;
    buf_t first_sid = mem_t::from_string("cb-DKLs reused-vector precomp sid 1");
    rv = batch_precomp_ot_info_t::generate(job, first_sid, 3, precomp_batch);
    ASSERT_EQ(rv, 0);
    buf_t second_sid = mem_t::from_string("cb-DKLs reused-vector precomp sid 2");
    rv = batch_precomp_ot_info_t::generate(job, second_sid, 2, precomp_batch);
    ASSERT_EQ(rv, 0);
    ASSERT_EQ(int(precomp_batch.size()), 2);

    for (auto& precomp : precomp_batch) {
      buf_t sign_sid;
      buf_t sig;
      rv = sign_cb_dkls_precomputed(job, key, sign_sid, data, std::move(precomp), party_idx_t(0), sig);
      ASSERT_EQ(rv, 0);
      if (party_index == 0) EXPECT_OK(crypto::ecc_pub_key_t(key.Q).verify(data, sig));
    }
  });

  check_keys(keys);
}

TEST_F(ECDSA4PC, CbDklsBatchPrecompClearsEntriesOnFailure) {
  mpc_runner->run_mpc([](job_mp_t& job) {
    // Each party uses a different batch OT sid, so every message is exchanged but the OT consistency check fails
    // after the entries have been allocated and partially filled.
    buf_t batch_ot_sid = crypto::sha256_t::hash(std::string("cb-DKLs mismatched precomp sid"), job.get_party_idx());
    std::vector<batch_precomp_ot_info_t> infos;
    EXPECT_NE(batch_precomp_ot_info_t::generate(job, batch_ot_sid, 2, infos), SUCCESS);
    EXPECT_TRUE(infos.empty());
  });
}

TEST_F(ECDSA4PC, CbDklsRejectsMalformedPrecomputedOtLabels) {
  buf_t data = crypto::gen_random(32);
  std::vector<ecdsampc::key_t> keys(4);

  mpc_runner->run_mpc([&keys, &data](job_mp_t& job) {
    error_t rv = UNINITIALIZED_ERROR;
    const int party_index = job.get_party_idx();
    ecdsampc::key_t& key = keys[party_index];
    buf_t sid;
    rv = ecdsampc::dkg(job, crypto::curve_secp256k1, key, sid);
    ASSERT_EQ(rv, 0);

    std::vector<batch_precomp_ot_info_t> precomp_batch;
    buf_t precomp_sid = mem_t::from_string("cb-DKLs malformed-label precomp sid");
    rv = batch_precomp_ot_info_t::generate(job, precomp_sid, 3, precomp_batch);
    ASSERT_EQ(rv, 0);

    const int peer_index = (party_index + 1) % job.get_n_parties();
    precomp_batch[0].y[peer_index][0].resize(15);
    precomp_batch[1].y0[peer_index][0].resize(15);
    precomp_batch[2].y1[peer_index][0].resize(15);

    for (auto& precomp : precomp_batch) {
      buf_t sign_sid;
      buf_t sig = mem_t::from_string("stale signature");
      rv = sign_cb_dkls_precomputed(job, key, sign_sid, data, std::move(precomp), party_idx_t(0), sig);
      EXPECT_EQ(rv, E_BADARG);
      EXPECT_TRUE(sig.empty());
    }
  });

  check_keys(keys);
}

TEST(ECDSAMPCThreshold, DKG) {
  int n = 5;
  std::vector<crypto::pname_t> pnames = {"party-0", "party-1", "party-2", "party-3", "party-4"};
  std::map<crypto::pname_t, int> quorum_party_map;
  quorum_party_map[pnames[0]] = 0;
  quorum_party_map[pnames[1]] = 1;
  quorum_party_map[pnames[2]] = 2;
  quorum_party_map[pnames[3]] = 3;
  quorum_party_map[pnames[4]] = 4;

  // Hardwired for the test. If changed, many other things here should be changed
  // Also for simplicity of testing, we assume the first t parties are active
  int t = 3;

  ecurve_t curve = crypto::curve_secp256k1;
  const auto& G = curve.generator();
  mod_t q = curve.order();
  std::vector<eckey::key_share_mp_t> keyshares(n);
  std::vector<eckey::key_share_mp_t> new_keyshares(n);
  std::set<crypto::pname_t> quorum1;
  party_set_t quorum_party_set;

  quorum_party_set.add(1);
  quorum1.insert(pnames[1]);
  quorum_party_set.add(2);
  quorum1.insert(pnames[2]);
  quorum_party_set.add(4);
  quorum1.insert(pnames[4]);

  std::vector<buf_t> dkg_sids(n);
  std::vector<buf_t> refresh_sids(n);

  crypto::ss::node_t* root_node = new crypto::ss::node_t(
      crypto::ss::node_e::AND, "", 0,
      {new crypto::ss::node_t(crypto::ss::node_e::THRESHOLD, "threshold-node", 2,
                              {
                                  new crypto::ss::node_t(crypto::ss::node_e::LEAF, pnames[0]),  // active
                                  new crypto::ss::node_t(crypto::ss::node_e::LEAF, pnames[1]),  // active
                                  new crypto::ss::node_t(crypto::ss::node_e::LEAF, pnames[2]),
                              }),
       new crypto::ss::node_t(crypto::ss::node_e::OR, "or-node", 0,
                              {
                                  new crypto::ss::node_t(crypto::ss::node_e::LEAF, pnames[3]),  // active
                                  new crypto::ss::node_t(crypto::ss::node_e::LEAF, pnames[4]),
                              })});
  crypto::ss::ac_t ac;
  ac.curve = curve;
  ac.root = root_node;

  // DKG is an n-party protocol
  mpc_runner_t all_parties_runner(pnames);
  all_parties_runner.run_mpc([&](mpc::job_mp_t& job) {
    const int i = job.get_party_idx();
    EXPECT_OK(eckey::key_share_mp_t::dkg_threshold(job, ac, quorum_party_set, keyshares[i], dkg_sids[i]));
  });

  for (int i = 0; i < n; i++) {
    ASSERT_EQ(keyshares[i].x_share * G, keyshares[0].Qis[pnames[i]]);
  }

  ASSERT_FALSE(dkg_sids[0].empty());
  for (int i = 1; i < n; i++) ASSERT_EQ(dkg_sids[0], dkg_sids[i]);

  // Signing is a t-party protocol
  mpc_runner_t quorum_runner({"party-1", "party-2", "party-4"});

  buf_t data = crypto::gen_random(32);
  std::vector<std::vector<int>> ot_role_map = test_ot_role(t);
  quorum_runner.run_mpc([&](mpc::job_mp_t& job) {
    eckey::key_share_mp_t additive_share;
    EXPECT_OK(keyshares[quorum_party_map[job.get_name()]].to_additive_share(ac, quorum1, additive_share));
    buf_t sig;
    error_t rv = sign_hlnr(job, additive_share, data, party_idx_t(0), ot_role_map, sig);
    ASSERT_EQ(rv, 0);

    if (job.get_party_idx() == 0) {
      crypto::ecc_pub_key_t ecc_verify_key(additive_share.Q);
      EXPECT_OK(ecc_verify_key.verify(data, sig));
    }
  });

  // Refresh is an n-party protocol
  all_parties_runner.run_mpc([&](mpc::job_mp_t& job) {
    const int i = job.get_party_idx();
    ASSERT_OK(eckey::key_share_mp_t::refresh_threshold(job, ac, quorum_party_set, keyshares[i], new_keyshares[i],
                                                       refresh_sids[i]));
  });
  ASSERT_FALSE(refresh_sids[0].empty());
  for (int i = 1; i < n; i++) ASSERT_EQ(refresh_sids[0], refresh_sids[i]);
  ASSERT_NE(refresh_sids[0], dkg_sids[0]);

  for (int i = 0; i < n; i++) {
    EXPECT_EQ(new_keyshares[i].Q, keyshares[i].Q);
    EXPECT_NE(new_keyshares[i].x_share, keyshares[i].x_share);
  }

  mpc_runner_t quorum2_runner({"party-0", "party-1", "party-3"});
  std::set<crypto::pname_t> quorum2;
  quorum2.insert(pnames[0]);
  quorum2.insert(pnames[1]);
  quorum2.insert(pnames[3]);

  data = crypto::gen_random(32);
  quorum2_runner.run_mpc([&](mpc::job_mp_t& job) {
    eckey::key_share_mp_t additive_share;
    EXPECT_OK(new_keyshares[quorum_party_map[job.get_name()]].to_additive_share(ac, quorum2, additive_share));
    buf_t sig;
    error_t rv = sign_hlnr(job, additive_share, data, party_idx_t(0), ot_role_map, sig);
    ASSERT_EQ(rv, 0);

    if (job.get_party_idx() == 0) {
      crypto::ecc_pub_key_t ecc_verify_key(additive_share.Q);
      EXPECT_OK(ecc_verify_key.verify(data, sig));
    }
  });

  for (int i = 0; i < n; i++) {
    ASSERT_EQ(keyshares[i].x_share * G, keyshares[i].Qis[pnames[i]]);
    ASSERT_EQ(new_keyshares[i].x_share * G, new_keyshares[i].Qis[pnames[i]]);
  }

  for (int i = 1; i < n; i++) {
    for (int j = 0; j < n; j++) {
      EXPECT_EQ(keyshares[i].Qis[pnames[j]], keyshares[0].Qis[pnames[j]]);
    }
  }

  std::vector<eckey::key_share_mp_t> new_additive_shares(n);
  for (int i = 0; i < n; i++) {
    EXPECT_OK(new_keyshares[i].to_additive_share(ac, quorum2, new_additive_shares[i]));
  }
  EXPECT_EQ(
      ((new_additive_shares[0].x_share + new_additive_shares[1].x_share + new_additive_shares[3].x_share) % q) * G,
      new_keyshares[0].Q);
}

}  // namespace
