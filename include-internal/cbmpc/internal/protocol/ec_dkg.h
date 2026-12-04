#pragma once

#include <stdint.h>

#include <cbmpc/internal/crypto/base.h>
#include <cbmpc/internal/crypto/lagrange.h>
#include <cbmpc/internal/crypto/secret_sharing.h>
#include <cbmpc/internal/protocol/mpc_job.h>
#include <cbmpc/internal/protocol/util.h>
#include <cbmpc/internal/zk/zk_ec.h>
#include <cbmpc/internal/zk/zk_paillier.h>

namespace coinbase::mpc::eckey {
struct dkg_2p_t {
  const crypto::mpc_pid_t& p1_pid;
  dkg_2p_t(ecurve_t _curve, const crypto::mpc_pid_t& pid1) : curve(_curve), p1_pid(pid1) {}

  ecurve_t curve;
  buf_t sid;
  buf_t sid1, sid2;
  bn_t x1, x2;
  zk::uc_dl_t pi_1, pi_2;
  ecc_point_t Q1, Q2;
  coinbase::crypto::commitment_t com;

  void step1_p1_to_p2(const bn_t& x1);
  void step2_p2_to_p1(const bn_t& x2);
  error_t step3_p1_to_p2(ecc_point_t& Q);
  error_t step4_output_p2(ecc_point_t& Q);

  AUTO(msg1, std::tie(sid1, com.msg));
  AUTO(msg2, std::tie(sid2, pi_2, Q2));
  AUTO(msg3, std::tie(com.rand, pi_1, Q1));
};

struct key_share_2p_t {
  party_t role;
  ecurve_t curve;
  ecc_point_t Q;
  bn_t x_share;

  /**
   * @specs:
   * - ec-dkg-spec | EC-DKG-2P
   */
  static error_t dkg(job_2p_t& job, ecurve_t curve, key_share_2p_t& key, buf_t& sid);

  /**
   * @specs:
   * - ec-dkg-spec | EC-Refresh-2P
   */
  static error_t refresh(job_2p_t& job, const key_share_2p_t& key, key_share_2p_t& new_key);
};

struct key_share_mp_t {
  bn_t x_share;
  ecc_point_t Q;
  crypto::ss::party_map_t<crypto::ecc_point_t> Qis;
  ecurve_t curve;
  crypto::pname_t party_name;

  /**
   * @specs:
   * - ec-dkg-spec | EC-DKG-MP
   */
  static error_t dkg(job_mp_t& job, ecurve_t curve, key_share_mp_t& key, buf_t& sid);

  /**
   * @specs:
   * - ec-dkg-spec | EC-Refresh-MP
   */
  static error_t refresh(job_mp_t& job, buf_t& sid, const key_share_mp_t& current_key, key_share_mp_t& new_key);

  error_t to_additive_share(const crypto::ss::ac_t ac, const std::set<crypto::pname_t>& quorum_names,
                            key_share_mp_t& additive_share);

 private:
  error_t reconstruct_additive_share(const mod_t& q, const crypto::ss::node_t* node,
                                     const std::set<crypto::pname_t>& quorum_names, bn_t& additive_share,
                                     bool& is_satisfied) const;
  error_t reconstruct_pub_additive_shares(const crypto::ss::node_t* node, const std::set<crypto::pname_t>& quorum_names,
                                          const crypto::pname_t target, ecc_point_t& pub_additive_shares,
                                          bool& is_satisfied) const;

 public:
  /**
   * @specs:
   * - ec-dkg-spec |  EC-DKG-Threshold-MP
   * @notes:
   * - The job party names must be exactly the leaves of `ac`.
   * - `T` must be an authorized subset of those leaves.
   * - A trusted coordinator must provide every caller with the same ordered job party names, curve, `ac`, and `T`.
   *   The input-consistency exchange does not establish agreement on `T`; inconsistent values can cause hangs or
   *   divergent outputs.
   */
  static error_t dkg_threshold(job_mp_t& job, const crypto::ss::ac_t& ac, const party_set_t& T, key_share_mp_t& key);
  static error_t dkg_threshold(job_mp_t& job, const crypto::ss::ac_t& ac, const party_set_t& T, key_share_mp_t& key,
                               buf_t& sid);

  /**
   * @specs:
   * - ec-dkg-spec |  EC-DKG-Threshold-Refresh-MP
   * @notes:
   * - The job party names must be exactly the leaves of `new_ac`.
   * - `T` must be an authorized subset of those leaves.
   * - `old_key` and `new_key` must refer to distinct objects.
   * - A trusted coordinator must provide every caller with the same ordered job party names, curve, `new_ac`, `T`, and
   *   old public key bundle. The input-consistency exchange does not establish agreement on `T`.
   */
  static error_t refresh_threshold(job_mp_t& job, const crypto::ss::ac_t& new_ac, const party_set_t& T,
                                   const key_share_mp_t& old_key, key_share_mp_t& new_key);
  static error_t refresh_threshold(job_mp_t& job, const crypto::ss::ac_t& new_ac, const party_set_t& T,
                                   const key_share_mp_t& old_key, key_share_mp_t& new_key, buf_t& sid);
  /**
   * @specs:
   * - ec-dkg-spec |  EC-DKG-Threshold-Change-Access-Structure-MP
   * @notes:
   * - The job party names must be exactly `T` union the leaves of `new_ac`.
   * - `T` must be an authorized subset of the leaves of `old_ac`.
   * - `old_key` and `new_key` must refer to distinct objects.
   * - A trusted coordinator must provide every caller with the same ordered job party names, curve, `old_ac`,
   *   `new_ac`, `T`, and role-appropriate old public key bundle. The input-consistency exchange does not establish
   *   agreement on `T`.
   */
  static error_t change_ac_threshold(job_mp_t& job, const crypto::ss::ac_t& old_ac, const crypto::ss::ac_t& new_ac,
                                     const party_set_t& T, const key_share_mp_t& old_key, key_share_mp_t& new_key);
  static error_t change_ac_threshold(job_mp_t& job, const crypto::ss::ac_t& old_ac, const crypto::ss::ac_t& new_ac,
                                     const party_set_t& T, const key_share_mp_t& old_key, key_share_mp_t& new_key,
                                     buf_t& sid);

 private:
  /**
   * @specs:
   * - ec-dkg-spec | EC-DKG-Threshold-Helper-MP
   */
  static error_t dkg_threshold_helper(job_mp_t& job, const crypto::ss::ac_t& ac, const crypto::ss::ac_t& ac_new,
                                      const party_set_t& T, const key_share_mp_t& key, key_share_mp_t& new_key,
                                      bool is_dkg, buf_t* sid);
};

}  // namespace coinbase::mpc::eckey
