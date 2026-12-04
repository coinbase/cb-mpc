#pragma once

#include <stdint.h>

#include <cbmpc/internal/crypto/base.h>
#include <cbmpc/internal/protocol/ec_dkg.h>
#include <cbmpc/internal/protocol/mpc_job.h>

namespace coinbase::mpc::ecdsampc {

typedef eckey::key_share_mp_t key_t;

/**
 * Shared additive-key validation used by both HLNR and cb-DKLs signing.
 *
 * Checks:
 * - `key.Qis.size() == n`
 * - curve checks on `Q` and all `Qi`
 * - `x_share * G == Qi_self`
 * - `SUM(Qis) == Q`
 */
error_t validate_additive_key(const job_mp_t& job, const key_t& key);

/**
 * @specs:
 * - ecdsa-mpc-spec | ECDSA-MPC-KeyGen-MP
 */
error_t dkg(job_mp_t& job, ecurve_t curve, key_t& key, buf_t& sid);

/**
 * @specs:
 * - ecdsa-mpc-spec | ECDSA-MPC-Refresh-MP
 */
error_t refresh(job_mp_t& job, buf_t& sid, key_t& key, key_t& new_key);

/**
 * @specs:
 * - ec-dkg-spec | EC-DKG-Threshold-MP
 */
error_t dkg_ac(job_mp_t& job, ecurve_t curve, buf_t& sid, const crypto::ss::ac_t ac,
               const party_set_t& quorum_party_set, key_t& key);

/**
 * @specs:
 * - ec-dkg-spec | EC-DKG-Threshold-Refresh-MP
 */
error_t refresh_ac(job_mp_t& job, ecurve_t curve, buf_t& sid, const crypto::ss::ac_t ac,
                   const party_set_t& quorum_party_set, key_t& key, key_t& new_key);

}  // namespace coinbase::mpc::ecdsampc
