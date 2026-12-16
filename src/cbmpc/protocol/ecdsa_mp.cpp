#include <cbmpc/internal/protocol/ecdsa_mp.h>

namespace coinbase::mpc::ecdsampc {

error_t dkg(job_mp_t& job, ecurve_t curve, key_t& key, buf_t& sid) {
  return eckey::key_share_mp_t::dkg(job, curve, key, sid);
}

error_t refresh(job_mp_t& job, buf_t& sid, key_t& key, key_t& new_key) {
  return eckey::key_share_mp_t::refresh(job, sid, key, new_key);
}

error_t dkg_ac(job_mp_t& job, ecurve_t curve, buf_t& sid, const crypto::ss::ac_t ac,
               const party_set_t& quorum_party_set, key_t& key) {
  if (curve != ac.get_curve()) return coinbase::error(E_BADARG, "curve mismatch");
  return eckey::key_share_mp_t::dkg_threshold(job, ac, quorum_party_set, key, sid);
}

error_t refresh_ac(job_mp_t& job, ecurve_t curve, buf_t& sid, const crypto::ss::ac_t ac,
                   const party_set_t& quorum_party_set, key_t& key, key_t& new_key) {
  if (curve != ac.get_curve()) return coinbase::error(E_BADARG, "curve mismatch");
  return eckey::key_share_mp_t::refresh_threshold(job, ac, quorum_party_set, key, new_key, sid);
}

error_t validate_additive_key(const job_mp_t& job, const key_t& key) {
  error_t rv = UNINITIALIZED_ERROR;
  const int n = job.get_n_parties();
  const int i = job.get_party_idx();
  const ecurve_t curve = key.curve;
  const auto& G = curve.generator();

  if (int(key.Qis.size()) != n) return coinbase::error(E_BADARG, "Wrong number of peers");
  if (rv = curve.check(key.Q)) return rv;
  for (const auto& kv : key.Qis) {
    if (rv = curve.check(kv.second)) return rv;
  }
  if (key.x_share * G != key.Qis.at(job.get_name(i))) return coinbase::error(E_BADARG, "x_share does not match Qi");
  if (SUM(key.Qis) != key.Q) return coinbase::error(E_BADARG, "Q does not match the sum of Qis");
  return SUCCESS;
}

}  // namespace coinbase::mpc::ecdsampc
