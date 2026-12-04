#include <cbmpc/internal/protocol/mpc_job.h>

namespace coinbase::mpc {

error_t job_mp_t::send_to_parties(party_set_t set, const std::vector<buf_t>& in) {
  error_t rv = UNINITIALIZED_ERROR;
  set.remove(party_index);
  for (int i = 0; i < n_parties; i++) {
    if (!set.has(i)) continue;
    if (rv = send_impl(i, in[i])) return rv;
  }
  return SUCCESS;
}

// default implementation simply by receiving one by one
error_t job_mp_t::receive_many_impl(std::vector<party_idx_t> from_set, std::vector<buf_t>& outs) {
  if (!transport_raw) return E_NET_GENERAL;
  return transport_raw->receive_all(from_set, outs);
}

error_t job_mp_t::receive_from_parties(party_set_t set, std::vector<buf_t>& v) {
  error_t rv = UNINITIALIZED_ERROR;

  set.remove(party_index);
  if (set.is_empty()) return SUCCESS;
  std::vector<party_idx_t> peer_roles(0);

  int n = 0;
  for (int i = 0; i < n_parties; i++) {
    if (!set.has(i)) continue;
    peer_roles.push_back(i);
    n++;
  }
  std::vector<buf_t> outs(n);

  if (rv = receive_many_impl(peer_roles, outs)) return rv;

  v.resize(n_parties);
  n = 0;
  for (int i = 0; i < n_parties; i++) {
    if (!set.has(i)) continue;
    v[i] = outs[n];
    n++;
  }
  return SUCCESS;
}

party_set_t job_mp_t::make_subset(const std::set<crypto::pname_t>& subset_names) const {
  std::unordered_map<std::string, int> map;
  for (int i = 0; i < n_parties; i++) {
    map[names[i]] = i;
  }
  party_set_t subset;
  for (const auto& name : subset_names) {
    cb_assert(map.count(name));
    subset.add(map[name]);
  }
  return subset;
}

std::set<crypto::pname_t> job_mp_t::get_subset_names(party_set_t subset) const {
  std::set<crypto::pname_t> subset_names;
  for (int j = 0; j < n_parties; j++) {
    if (subset.has(j)) {
      subset_names.insert(names[j]);
    }
  }
  return subset_names;
}

std::vector<crypto::mpc_pid_t> job_mp_t::get_subset_pids(party_set_t subset) const {
  std::vector<crypto::mpc_pid_t> subset_pids;
  for (int j = 0; j < n_parties; j++) {
    if (subset.has(j)) {
      subset_pids.push_back(pids[j]);
    }
  }
  return subset_pids;
}

}  // namespace coinbase::mpc
