#include <cbmpc/internal/crypto/ro.h>
#include <cbmpc/internal/protocol/agree_random.h>
#include <cbmpc/internal/protocol/ec_dkg.h>
#include <cbmpc/internal/protocol/sid.h>
#include <cbmpc/internal/protocol/util.h>
#include <cbmpc/internal/zk/zk_elgamal_com.h>
#include <cbmpc/internal/zk/zk_pedersen.h>

using namespace coinbase::crypto::ss;

#define _ij msgs[j]
#define _i msg
#define _j received(j)
#define _ji received(j)
#define _js all_received()

namespace coinbase::mpc::eckey {

namespace {

buf256_t access_structure_digest(const ac_t& ac) {
  return crypto::sha256_t::hash(std::string("EC-DKG-access-structure"), ac);
}

}  // namespace

void dkg_2p_t::step1_p1_to_p2(const bn_t& x1) {
  this->x1 = x1;
  const auto& G = curve.generator();
  sid1 = crypto::gen_random_bitlen(SEC_P_COM);
  Q1 = x1 * G;

  com.id(sid1, p1_pid).gen(Q1);
}

void dkg_2p_t::step2_p2_to_p1(const bn_t& x2) {
  this->x2 = x2;
  const auto& G = curve.generator();
  sid2 = crypto::gen_random_bitlen(SEC_P_COM);
  sid = crypto::sha256_t::hash(sid1, sid2);

  Q2 = x2 * G;
  pi_2.prove(Q2, x2, sid, 2);
}

error_t dkg_2p_t::step3_p1_to_p2(ecc_point_t& Q) {
  error_t rv = UNINITIALIZED_ERROR;
  if (rv = curve.check(Q2)) return coinbase::error(E_CRYPTO, "dkg_2p_t::p1_verify: check Q2 failed");
  sid = crypto::sha256_t::hash(sid1, sid2);
  if (rv = pi_2.verify(Q2, sid, 2)) return rv;
  pi_1.prove(Q1, x1, sid, 1);
  Q = Q1 + Q2;
  return SUCCESS;
}

error_t dkg_2p_t::step4_output_p2(ecc_point_t& Q) {
  error_t rv = UNINITIALIZED_ERROR;
  if (rv = curve.check(Q1)) return coinbase::error(E_CRYPTO, "dkg_2p_t::p2_verify: check Q1 failed");
  if (rv = com.id(sid1, p1_pid).open(Q1)) return rv;
  if (rv = pi_1.verify(Q1, sid, 1)) return rv;
  Q = Q1 + Q2;
  return SUCCESS;
}

error_t key_share_2p_t::dkg(job_2p_t& job, ecurve_t curve, key_share_2p_t& key, buf_t& sid) {
  error_t rv = UNINITIALIZED_ERROR;
  key.curve = curve;
  const mod_t& q = curve.order();
  eckey::dkg_2p_t ec_dkg(curve, job.get_pid(party_t::p1));
  key.x_share = bn_t::rand(q);
  key.role = job.get_party();

  if (job.is_p1()) {
    ec_dkg.step1_p1_to_p2(key.x_share);
  }

  if (rv = job.p1_to_p2(ec_dkg.msg1)) return rv;

  if (job.is_p2()) {
    ec_dkg.step2_p2_to_p1(key.x_share);
  }

  if (rv = job.p2_to_p1(ec_dkg.msg2)) return rv;

  if (job.is_p1()) {
    if (rv = ec_dkg.step3_p1_to_p2(key.Q)) return rv;
  }

  if (rv = job.p1_to_p2(ec_dkg.msg3)) return rv;

  if (job.is_p2()) {
    if (rv = ec_dkg.step4_output_p2(key.Q)) return rv;
  }

  sid = std::move(ec_dkg.sid);
  return SUCCESS;
}

error_t key_share_2p_t::refresh(job_2p_t& job, const key_share_2p_t& key, key_share_2p_t& new_key) {
  error_t rv = UNINITIALIZED_ERROR;
  new_key.role = key.role;
  new_key.curve = key.curve;
  new_key.Q = key.Q;

  const mod_t& q = key.curve.order();
  buf_t rand_bits;
  if (rv = agree_random(job, q.get_bits_count() + SEC_P_STAT, rand_bits)) return rv;
  bn_t r = bn_t::from_bin(rand_bits) % q;

  if (job.is_p1()) {
    MODULO(q) { new_key.x_share = key.x_share + r; }
  }

  if (job.is_p2()) {
    MODULO(q) { new_key.x_share = key.x_share - r; }
  }

  return SUCCESS;
}

error_t key_share_mp_t::dkg(job_mp_t& job, ecurve_t curve, key_share_mp_t& key, buf_t& sid) {
  error_t rv = UNINITIALIZED_ERROR;
  int n = job.get_n_parties();
  int i = job.get_party_idx();
  const auto& G = curve.generator();
  const mod_t& q = curve.order();

  key.party_name = job.get_name(i);
  key.curve = curve;
  auto h_consistency = job.uniform_msg<buf256_t>();
  h_consistency._i = crypto::sha256_t::hash(std::string(curve.get_name()));

  auto sid_i = job.uniform_msg<buf_t>(crypto::gen_random_bitlen(SEC_P_COM));
  key.x_share = bn_t::rand(q);
  auto Qi = job.uniform_msg<ecc_point_t>(key.x_share * G);

  coinbase::crypto::commitment_t com(sid_i, job.get_pid(i));

  com.gen(Qi.msg);
  auto c = job.uniform_msg<buf_t>(com.msg);
  if (rv = job.plain_broadcast(sid_i, c, h_consistency)) return rv;

  for (int j = 0; j < n; j++) {
    if (j == i) continue;
    if (h_consistency._j != h_consistency) return coinbase::error(E_CRYPTO);
  }

  sid = crypto::sha256_t::hash(sid_i._js);
  auto h = job.uniform_msg<buf256_t>(crypto::sha256_t::hash(c._js));
  auto pi = job.uniform_msg<zk::uc_dl_t>();
  pi.prove(Qi, key.x_share, sid, i);

  auto rho = job.uniform_msg<buf256_t>(com.rand);
  auto sid_msg = job.uniform_msg<buf_t>(sid);
  if (rv = job.plain_broadcast(sid_msg, h, Qi, rho, pi)) return rv;

  for (int j = 0; j < n; j++) {
    if (j == i) continue;

    if (sid_msg._j != sid) return coinbase::error(E_CRYPTO);
    if (h._j != h.msg) return coinbase::error(E_CRYPTO);

    if (rv = crypto::commitment_t(sid_i._j, job.get_pid(j)).set(rho._j, c._j).open(Qi._j)) return rv;

    if (rv = curve.check(Qi._j)) return coinbase::error(rv, "ec_dkg: Qi is not on the session curve");
    if (rv = pi._j.verify(Qi._j, sid, j)) return rv;
  }

  for (int j = 0; j < n; j++) {
    key.Qis[job.get_name(j)] = Qi._j;
  }
  key.Q = SUM(key.Qis);
  return SUCCESS;
}

error_t key_share_mp_t::refresh(job_mp_t& job, buf_t& sid, const key_share_mp_t& current_key, key_share_mp_t& new_key) {
  error_t rv = UNINITIALIZED_ERROR;

  if (sid.empty()) {
    if (rv = generate_sid_fixed_mp(job, sid)) return rv;
  }

  int n = job.get_n_parties();
  int i = job.get_party_idx();
  const crypto::mpc_pid_t& pid = job.get_pid();

  ecurve_t curve = current_key.curve;
  const mod_t& q = curve.order();
  const auto& G = curve.generator();

  if (current_key.party_name != job.get_name(i)) return coinbase::error(E_BADARG, "Wrong role");
  if (current_key.Qis.size() != n) return coinbase::error(E_BADARG, "Wrong number of peers");
  if (current_key.x_share * G != current_key.Qis.at(job.get_name(i)))
    return coinbase::error(E_BADARG, "x_share does not match Qi");
  if (SUM(current_key.Qis) != current_key.Q) return coinbase::error(E_BADARG, "Q does not match the sum of Qis");
  auto h_consistency = job.uniform_msg<buf256_t>();
  h_consistency._i = crypto::sha256_t::hash(sid, current_key.Q, current_key.Qis);

  new_key = current_key;

  auto r = job.nonuniform_msg<bn_t>();
  auto R = job.uniform_msg<std::vector<ecc_point_t>>(std::vector<ecc_point_t>(n));
  auto pi_r = job.uniform_msg<std::vector<zk::uc_dl_t>>(std::vector<zk::uc_dl_t>(n));
  for (int j = 0; j < n; j++) {
    r._ij = bn_t::rand(q);
    R._i[j] = r._ij * G;
    pi_r._i[j].prove(R._i[j], r._ij, sid, i * n + j);
  }

  crypto::commitment_t com_R(sid, pid);
  auto c = job.uniform_msg<buf256_t>();
  auto rho = job.uniform_msg<buf256_t>();
  com_R.gen(R.msg, pi_r.msg);
  c._i = com_R.msg;     // c_i
  rho._i = com_R.rand;  // rho_i
  if (rv = job.plain_broadcast(c, h_consistency)) return rv;

  for (int j = 0; j < n; j++) {
    if (j == i) continue;
    if (h_consistency._j != h_consistency) return coinbase::error(E_CRYPTO);
  }
  auto h = job.uniform_msg<buf256_t>();
  h._i = crypto::sha256_t::hash(c.all_received());

  if (rv = job.plain_broadcast(r, h, R, pi_r, rho)) return rv;

  for (int j = 0; j < n; j++) {
    if (j == i) continue;

    if (h._j != h) return coinbase::error(E_CRYPTO);
    if (R._j.size() != size_t(n)) return coinbase::error(E_CRYPTO, "ec_dkg: inconsistent batch size (R)");
    if (pi_r._j.size() != size_t(n)) return coinbase::error(E_CRYPTO, "ec_dkg: inconsistent batch size (pi_r)");

    if (rv = com_R.id(sid, job.get_pid(j)).set(rho._j, c._j).open(R._j, pi_r._j)) return rv;
    for (int l = 0; l < n; l++) {
      if (rv = curve.check(R._j[l])) return coinbase::error(rv, "ec_dkg: R is not on the session curve");
      if (l == j) continue;
      if (rv = pi_r._j[l].verify(R._j[l], sid, j * n + l)) return rv;
    }
    // The EC check below only binds r_ji modulo q; require the canonical representative before it reaches
    // mod_t arithmetic, whose Release fast paths assume operands in [0, q).
    if (!r._ji.is_in_range_of(q)) return coinbase::error(E_CRYPTO, "ec_dkg: r_ji out of range");
    if (r._ji * G != R._j[i]) return coinbase::error(E_CRYPTO);
  }

  for (int j = 0; j < n; j++) {
    if (j == i) continue;

    bn_t delta_x;
    MODULO(q) delta_x = r._ij + r._ji;
    if (j < i)
      MODULO(q) new_key.x_share += delta_x;
    else
      MODULO(q) new_key.x_share -= delta_x;
  }

  for (int j = 0; j < n; j++) {
    for (int l = 0; l < n; l++) {
      if (l == j) continue;
      ecc_point_t R_delta = R.received(j)[l] + R.received(l)[j];
      if (l < j)
        new_key.Qis[job.get_name(j)] += R_delta;
      else
        new_key.Qis[job.get_name(j)] -= R_delta;
    }
  }

  if (new_key.Qis[job.get_name(i)] != new_key.x_share * G) return coinbase::error(E_CRYPTO);

  if (SUM(new_key.Qis) != current_key.Q) return coinbase::error(E_CRYPTO);
  new_key.Q = current_key.Q;
  return SUCCESS;
}

static error_t derive_lambdas_recursive(const mod_t& q, const node_t* node,
                                        const std::set<crypto::pname_t>& quorum_names, const bn_t& coefficient,
                                        crypto::ss::party_map_t<bn_t>& lambdas) {
  error_t rv = UNINITIALIZED_ERROR;
  const int n = node->get_n();
  switch (node->type) {
    case node_e::LEAF:
      lambdas[node->name] = coefficient;
      return SUCCESS;
    case node_e::OR:
      for (int i = 0; i < n; i++) {
        if (!node->children[i]->enough_for_quorum(quorum_names)) continue;
        return derive_lambdas_recursive(q, node->children[i], quorum_names, coefficient, lambdas);
      }
      return coinbase::error(E_INSUFFICIENT, "unauthorized OR node " + node->name);
    case node_e::AND:
      for (int i = 0; i < n; i++) {
        if (rv = derive_lambdas_recursive(q, node->children[i], quorum_names, coefficient, lambdas)) return rv;
      }
      return SUCCESS;
    case node_e::THRESHOLD: {
      const int t = node->threshold;
      std::vector<const node_t*> selected;
      std::vector<bn_t> selected_pids;
      for (int i = 0; i < n && int(selected.size()) < t; i++) {
        if (!node->children[i]->enough_for_quorum(quorum_names)) continue;
        selected.push_back(node->children[i]);
        selected_pids.push_back(node->children[i]->get_pid());
      }
      if (int(selected.size()) < t) return coinbase::error(E_INSUFFICIENT, "unauthorized threshold node " + node->name);
      for (int k = 0; k < t; k++) {
        bn_t child_coefficient = crypto::lagrange_basis(0, selected_pids, selected_pids[k], q);
        MODULO(q) child_coefficient *= coefficient;
        if (rv = derive_lambdas_recursive(q, selected[k], quorum_names, child_coefficient, lambdas)) return rv;
      }
      return SUCCESS;
    }
    case node_e::NONE:
      return coinbase::error(E_CRYPTO, "none node");
  }
  return coinbase::error(E_CRYPTO);
}

error_t key_share_mp_t::dkg_threshold(job_mp_t& job, const crypto::ss::ac_t& ac, const party_set_t& T,
                                      key_share_mp_t& key) {
  buf_t sid;
  return dkg_threshold(job, ac, T, key, sid);
}

error_t key_share_mp_t::dkg_threshold(job_mp_t& job, const crypto::ss::ac_t& ac, const party_set_t& T,
                                      key_share_mp_t& key, buf_t& sid) {
  key_share_mp_t unused_old_key;
  return dkg_threshold_helper(job, ac, ac, T, unused_old_key, key, true, &sid);
}

error_t key_share_mp_t::refresh_threshold(job_mp_t& job, const crypto::ss::ac_t& ac, const party_set_t& T,
                                          const key_share_mp_t& old_key, key_share_mp_t& new_key) {
  buf_t sid;
  return refresh_threshold(job, ac, T, old_key, new_key, sid);
}

error_t key_share_mp_t::refresh_threshold(job_mp_t& job, const crypto::ss::ac_t& ac, const party_set_t& T,
                                          const key_share_mp_t& old_key, key_share_mp_t& new_key, buf_t& sid) {
  return dkg_threshold_helper(job, ac, ac, T, old_key, new_key, false, &sid);
}

error_t key_share_mp_t::change_ac_threshold(job_mp_t& job, const crypto::ss::ac_t& old_ac,
                                            const crypto::ss::ac_t& new_ac, const party_set_t& T,
                                            const key_share_mp_t& old_key, key_share_mp_t& new_key) {
  buf_t sid;
  return change_ac_threshold(job, old_ac, new_ac, T, old_key, new_key, sid);
}

error_t key_share_mp_t::change_ac_threshold(job_mp_t& job, const crypto::ss::ac_t& old_ac,
                                            const crypto::ss::ac_t& new_ac, const party_set_t& T,
                                            const key_share_mp_t& old_key, key_share_mp_t& new_key, buf_t& sid) {
  if (old_ac.get_curve() != new_ac.get_curve()) return coinbase::error(E_BADARG, "curve mismatch");
  return dkg_threshold_helper(job, old_ac, new_ac, T, old_key, new_key, false, &sid);
}

error_t key_share_mp_t::dkg_threshold_helper(job_mp_t& job, const crypto::ss::ac_t& old_ac,
                                             const crypto::ss::ac_t& new_ac, const party_set_t& T,
                                             const key_share_mp_t& old_key, key_share_mp_t& new_key, bool is_dkg,
                                             buf_t* sid_out) {
  error_t rv = UNINITIALIZED_ERROR;
  if (sid_out) sid_out->free();

  if (&old_key == &new_key) return coinbase::error(E_BADARG, "old_key and new_key must not alias");

  const auto& pid_i = job.get_pid();
  const auto& x_i_old = old_key.x_share;
  int i = job.get_party_idx();
  int n = job.get_n_parties();

  const crypto::ss::ac_t& ac = is_dkg ? new_ac : old_ac;

  // SECURITY PRECONDITION: the coordinator must provide every caller with the same ordered job roster, curve,
  // access structures, protocol mode, and active set T. This protocol does not establish that precondition:
  // T selects Message 1 peers before the input-consistency hashes are compared, and that comparison only involves
  // the locally supplied T. If callers use inconsistent common inputs, this function provides no agreement or
  // termination guarantee.

  // 1. Input verification and initialization run by all parties

  // 1.a
  if (rv = ac.validate_tree()) {
    return coinbase::error(rv, "Invalid access structure");
  }
  if (!is_dkg) {
    // 1.c.i
    if (rv = new_ac.validate_tree()) {
      return coinbase::error(rv, "Invalid new access structure");
    }
  }

  // DKG callers are exactly the output leaves. Refresh/change callers are exactly T union the output leaves.
  party_set_t all_callers;
  std::set<crypto::pname_t> caller_names;
  for (int j = 0; j < n; j++) {
    all_callers.add(j);
    if (!caller_names.insert(job.get_name(j)).second) return coinbase::error(E_BADARG, "duplicate caller name");
  }
  if (!T.is_subset_of(all_callers)) return coinbase::error(E_BADARG, "active set contains an unknown caller");

  const auto active_names = job.get_subset_names(T);
  const auto old_leaves = ac.list_leaf_names();
  for (const auto& name : active_names) {
    if (!old_leaves.count(name))
      return coinbase::error(E_BADARG, "active party is not a leaf of the old access structure");
  }

  const auto new_leaves = new_ac.list_leaf_names();
  auto expected_callers = new_leaves;
  if (!is_dkg) expected_callers.insert(active_names.begin(), active_names.end());
  if (caller_names != expected_callers)
    return coinbase::error(E_BADARG, "caller set does not match the protocol roles");

  party_set_t Recipients;
  for (int j = 0; j < n; j++) {
    if (new_leaves.count(job.get_name(j))) Recipients.add(j);
  }

  // Send fixed-size digests rather than peer-controlled access-structure encodings. Every caller already has the
  // coordinator-provided trees and compares these digests against its local canonical encodings.
  auto ac_digest = job.uniform_msg<buf256_t>();
  ac_digest.msg = access_structure_digest(ac);
  auto new_ac_digest = job.uniform_msg<buf256_t>();
  if (!is_dkg) {
    new_ac_digest.msg = access_structure_digest(new_ac);
  }

  ecurve_t curve = ac.get_curve();
  const mod_t& q = curve.order();
  const crypto::ecc_generator_point_t& G = curve.generator();

  // 1.b
  if (!ac.enough_for_quorum(active_names)) return coinbase::error(E_CRYPTO);

  // 1.c
  if (!is_dkg) {
    // 1.c.ii
    if (ac.find_leaf(job.get_name())) {
      // 1.c.ii.A
      if (rv = curve.check(old_key.Q)) return rv;

      // 1.c.ii.B
      for (auto name : old_leaves) {
        const auto& [found, Qi] = lookup(old_key.Qis, name);
        if (!found) return coinbase::error(E_NOT_FOUND);
        if (rv = curve.check(*Qi)) return rv;
      }

      // 1.c.ii.C
      if (rv = ac.verify(old_key.Q, old_key.Qis)) return rv;
    }

    // 1.c.iii
    if (T.has(i)) {
      // 1.c.iii.A, 1.c.iii.B
      if (x_i_old <= 0) return coinbase::error(E_CRYPTO);
      if (x_i_old >= q) return coinbase::error(E_CRYPTO);

      // 1.c.iii.C
      const auto& [found, Qi] = lookup(old_key.Qis, job.get_name());
      if (!found) return coinbase::error(E_NOT_FOUND);
      if (x_i_old * G != *Qi) return coinbase::error(E_CRYPTO);
    }
  }

  // 2. Message 1
  auto x_i_j = job.nonuniform_msg<bn_t>();
  auto h_input_consistency = job.uniform_msg<buf256_t>();
  auto sid_i = job.uniform_msg<buf_t>();
  auto ci = job.uniform_msg<buf_t>();
  auto ρi = job.uniform_msg<buf256_t>();
  auto compact_pub_shares = job.uniform_msg<ac_compact_pub_t>();
  ac_compact_priv_t compact_priv_shares;
  std::vector<bn_t> prv_shares_vector;
  std::vector<ecc_point_t> pub_shares_vector;

  if (T.has(i)) {  // i ∈ T

    // 2.a
    if (is_dkg)
      h_input_consistency.msg = crypto::sha256_t::hash(ac_digest.msg, T.peers, is_dkg);
    else
      h_input_consistency.msg =
          crypto::sha256_t::hash(ac_digest.msg, T.peers, old_key.Q, old_key.Qis, new_ac_digest.msg, is_dkg);

    // 2.b
    sid_i.msg = crypto::gen_random_bitlen(SEC_P_COM);

    // 2.c
    bn_t si;

    if (is_dkg) {
      // 2.c.i
      si = bn_t::rand(q);
    } else {
      // 2.c.ii
      si = x_i_old;
    }

    // 2.d
    ac_share_state_t state;
    new_ac.share_compact(si, compact_priv_shares, compact_pub_shares.msg, state);

    // 2.e
    for (const auto& [_, xi] : compact_priv_shares.nodes) {
      if (xi == 0) return coinbase::error(E_CRYPTO);
    }
    for (const auto& [_, coeffs] : compact_priv_shares.coeffs) {
      for (const auto& xi : coeffs)
        if (xi == 0) return coinbase::error(E_CRYPTO);
    }

    // 2.f
    for (int j = 0; j < n; j++) {
      if (Recipients.has(j)) {
        auto name = job.get_name(j);
        const auto& [found, share] = lookup(state, name);
        if (!found) return coinbase::error(E_NOT_FOUND);
        x_i_j[j] = *share;
      }
    }

    // 2.g
    coinbase::crypto::commitment_t com(pid_i);
    com.gen(compact_pub_shares.msg, i);
    ci.msg = com.msg;
    ρi.msg = com.rand;

    // 2.h
    // T intentionally defines this message topology. Safety relies on the documented precondition that the
    // coordinator supplied the same T and other common inputs to every caller before the protocol started.
    if (rv = job.group_message(T, T, h_input_consistency, sid_i, ci)) return rv;
  }

  auto sid = job.uniform_msg<buf_t>();
  auto h = job.uniform_msg<buf_t>();
  auto π = job.uniform_msg<zk::uc_batch_dl_t>();
  auto Qis_value = job.uniform_msg<crypto::ss::party_map_t<crypto::ecc_point_t>>();

  // 3. Message 2
  if (T.has(i)) {  // i ∈ T
    // 3.a
    for (int j = 0; j < n; j++) {
      if (T.has(j))
        if (h_input_consistency.received(j) != h_input_consistency.msg) return coinbase::error(E_CRYPTO);
    }

    // 3.b
    crypto::sha256_t h_sid;
    h_sid.update(std::string("EC-DKG-sid"));
    for (int j = 0; j < n; j++) {
      if (T.has(j)) h_sid.update(sid_i.received(j));
    }
    sid.msg = h_sid.final();

    // 3.c
    crypto::sha256_t h_hi;
    for (int j = 0; j < n; j++) {
      if (T.has(j)) h_hi.update(ci.received(j), j);
    }
    h_hi.update(sid.msg);
    h.msg = h_hi.final();

    // 3.d
    for (const auto& [_, Qi] : compact_pub_shares.msg.nodes) pub_shares_vector.push_back(Qi);
    for (const auto& [_, Bi] : compact_pub_shares.msg.coeffs)
      pub_shares_vector.insert(pub_shares_vector.end(), Bi.begin(), Bi.end());
    for (const auto& [_, xi] : compact_priv_shares.nodes) prv_shares_vector.push_back(xi);
    for (const auto& [_, bi] : compact_priv_shares.coeffs)
      prv_shares_vector.insert(prv_shares_vector.end(), bi.begin(), bi.end());
    π.msg.prove(pub_shares_vector, prv_shares_vector, sid, i);
  }

  // 3.e, 3.f
  auto Q_value = job.uniform_msg<ecc_point_t>();
  auto T_value = job.uniform_msg(T);

  party_set_t send_to = T.has(i) ? Recipients : party_set_t::empty();    // don't send it you are not in T
  party_set_t recv_from = Recipients.has(i) ? T : party_set_t::empty();  // don't receive if you are not in Recipients

  if (is_dkg) {
    if (rv = job.group_message(send_to, recv_from, sid, h, ac_digest, T_value, compact_pub_shares, π, ci, ρi, x_i_j))
      return rv;
  } else {
    if (T.has(i)) {
      Qis_value.msg = old_key.Qis;
      Q_value.msg = old_key.Q;
    }

    if (rv = job.group_message(send_to, recv_from, sid, h, ac_digest, T_value, new_ac_digest, Q_value, Qis_value,
                               compact_pub_shares, π, ci, ρi, x_i_j))
      return rv;
  }

  // 4. Output
  buf_t output_sid;
  bool has_output_sid = false;
  if (Recipients.has(i)) {  // i ∈ Recipients

    // 4.a.i
    buf_t sid_value;
    bool any_sid = false;
    for (int j = 0; j < n; j++) {
      if (T.has(j)) {
        if (!any_sid) {
          sid_value = sid.received(j);
          any_sid = true;
        } else {
          if (sid.received(j) != sid_value) return coinbase::error(E_CRYPTO);
        }
      }
    }
    output_sid = sid_value;
    has_output_sid = true;

    // 4.a.ii
    auto new_compact_domain = new_ac.get_compact_domain();
    for (int j = 0; j < n; j++) {
      if (T.has(j)) {
        if (!new_compact_domain.match_compact_pub(compact_pub_shares.received(j))) return coinbase::error(E_CRYPTO);
      }
    }

    // 4.a.iii
    for (int j = 0; j < n; j++) {
      if (T.has(j)) {
        coinbase::crypto::commitment_t com(job.get_pid(j));
        if (rv = com.set(ρi.received(j), ci.received(j)).open(compact_pub_shares.received(j), j)) return rv;
      }
    }

    // 4.a.iv
    crypto::sha256_t h_hi;
    for (int j = 0; j < n; j++) {
      if (T.has(j)) h_hi.update(ci.received(j), j);
    }
    h_hi.update(sid_value);
    buf_t hi = h_hi.final();

    // 4.a.v
    for (int j = 0; j < n; j++) {
      if (T.has(j)) {
        if (hi != h.received(j)) return coinbase::error(E_CRYPTO);
      }
    }

    // 4.a.vi
    for (int j = 0; j < n; j++) {
      if (T.has(j)) {
        if (rv = validate_compact_pub_points(curve, compact_pub_shares.received(j))) return rv;
      }
    }

    // 4.a.vii
    for (int j = 0; j < n; j++) {
      if (T.has(j)) {
        pub_shares_vector.clear();
        for (const auto& [_, Qi] : compact_pub_shares.received(j).nodes) pub_shares_vector.push_back(Qi);
        for (const auto& [_, Bi] : compact_pub_shares.received(j).coeffs)
          pub_shares_vector.insert(pub_shares_vector.end(), Bi.begin(), Bi.end());

        if (rv = π.received(j).verify(pub_shares_vector, sid_value, j)) return rv;
      }
    }

    // 4.a.viii
    for (int j = 0; j < n; j++) {
      if (T.has(j)) {
        ecc_point_t A;
        if (rv = new_ac.get_public_leaf_share(job.get_name(), compact_pub_shares.received(j), A)) return rv;
        // The EC check below only binds the share modulo q; require the canonical representative before it
        // reaches mod_t arithmetic, whose Release fast paths assume operands in [0, q).
        if (!x_i_j.received(j).is_in_range_of(q)) return coinbase::error(E_CRYPTO, "ec_dkg: share out of range");
        if (x_i_j.received(j) * G != A) return coinbase::error(E_CRYPTO);
      }
    }

    // 4.a.ix
    for (int j = 0; j < n; j++) {
      if (T.has(j)) {
        ac_pub_shares_t pub_shares;
        for (const auto& name : new_leaves) {
          if (rv = new_ac.get_public_leaf_share(name, compact_pub_shares.received(j), pub_shares[name])) return rv;
        }
        ecc_point_t root_share;
        if (rv = compact_pub_shares.received(j).get_root_value(root_share)) return rv;
        if (rv = new_ac.verify(root_share, pub_shares)) return rv;
      }
    }

    crypto::ss::party_map_t<crypto::ecc_point_t> Q_old;
    crypto::ecc_point_t Q;

    if (is_dkg)  // 4.a.x
    {
      for (int j = 0; j < n; j++) {
        if (T.has(j)) {
          if (T.peers != T_value.received(j).peers) return coinbase::error(E_CRYPTO);
          if (ac_digest.msg != ac_digest.received(j)) return coinbase::error(E_CRYPTO);
        }
      }
    } else {  // 4.a.xi
      // 4.a.xi.A, 4.a.xi.B
      bool any_old_key = false;
      for (int j = 0; j < n; j++) {
        if (T.has(j)) {
          if (T.peers != T_value.received(j).peers) return coinbase::error(E_CRYPTO);
          if (ac_digest.msg != ac_digest.received(j)) return coinbase::error(E_CRYPTO);
          if (new_ac_digest.msg != new_ac_digest.received(j)) return coinbase::error(E_CRYPTO);
          if (!any_old_key) {
            Q = Q_value.received(j);
            Q_old = Qis_value.received(j);
            any_old_key = true;
          } else {
            if (Q != Q_value.received(j) || Q_old != Qis_value.received(j)) return coinbase::error(E_CRYPTO);
          }
        }
      }

      // 4.a.xi.C
      if (ac.find_leaf(job.get_name())) {
        if (old_key.Qis != Q_old) return coinbase::error(E_CRYPTO);
        if (old_key.Q != Q) return coinbase::error(E_CRYPTO);
      }

      // 4.a.xi.D
      if (rv = curve.check(Q)) return rv;

      // 4.a.xi.E
      for (const auto& [_, Qi] : Q_old) {
        if (rv = curve.check(Qi)) return rv;
      }

      // 4.a.xi.F
      if (rv = ac.verify(Q, Q_old)) return rv;

      // 4.a.xi.G
      for (int j = 0; j < n; j++) {
        if (T.has(j)) {
          const auto& [found, Qj_old] = lookup(Q_old, job.get_name(j));
          if (!found) return coinbase::error(E_NOT_FOUND);
          ecc_point_t root_share;
          if (rv = compact_pub_shares.received(j).get_root_value(root_share)) return rv;
          if (root_share != *Qj_old) return coinbase::error(E_CRYPTO);
        }
      }
    }

    new_key.curve = curve;
    new_key.party_name = job.get_name();
    new_key.x_share = 0;
    new_key.Qis.clear();

    const auto domain = new_ac.get_compact_domain();
    ac_compact_pub_t combined_pub;

    auto sum_pub_shares = [&](crypto::ss::party_map_t<bn_t>* lambdas) -> error_t {
      crypto::vartime_scope_t vartime_scope;

      // node keys
      for (const auto& node_name : domain.nodes) {
        ecc_point_t node_sum = curve.infinity();
        for (int j = 0; j < n; j++) {
          if (!T.has(j)) continue;
          const auto& [node_found, A] = lookup(compact_pub_shares.received(j).nodes, node_name);
          if (!node_found) return coinbase::error(E_NOT_FOUND);

          ecc_point_t P = *A;
          if (lambdas) {
            const auto& [found, lambda] = lookup(*lambdas, job.get_name(j));
            if (!found) continue;
            P = *lambda * P;
          }
          node_sum += P;
        }
        combined_pub.nodes[node_name] = node_sum;
      }

      // threshold coeffs
      for (const auto& [thresh_name, max_u] : domain.coeff_max) {
        std::vector<ecc_point_t> coeff_sums(max_u, curve.infinity());
        for (int j = 0; j < n; j++) {
          if (!T.has(j)) continue;
          const auto& [coeff_found, Bj] = lookup(compact_pub_shares.received(j).coeffs, thresh_name);
          if (!coeff_found || int(Bj->size()) != max_u) return coinbase::error(E_NOT_FOUND);

          auto B = *Bj;
          if (lambdas) {
            const auto& [found, lambda] = lookup(*lambdas, job.get_name(j));
            if (!found) continue;
            for (int u = 0; u < max_u; u++) B[u] = *lambda * B[u];
          }
          for (int u = 0; u < max_u; u++) {
            coeff_sums[u] += B[u];
          }
        }
        combined_pub.coeffs[thresh_name] = std::move(coeff_sums);
      }

      return SUCCESS;
    };

    if (is_dkg) {  // 4.b.i
      // 4.b.i.A
      for (int j = 0; j < n; j++) {
        if (T.has(j)) {
          MODULO(q) new_key.x_share += x_i_j.received(j);
        }
      }

      // 4.b.i.B
      if (rv = sum_pub_shares(nullptr)) return rv;

    } else {  // 4.b.ii

      // 4.b.ii.A
      crypto::ss::party_map_t<bn_t> lambdas;
      if (rv = derive_lambdas_recursive(q, ac.get_root(), active_names, 1, lambdas)) return rv;

      // 4.b.ii.B
      for (int j = 0; j < n; j++) {
        if (!T.has(j)) continue;
        const auto& [found, lambda] = lookup(lambdas, job.get_name(j));
        if (!found) continue;  // lambda_j = 0
        MODULO(q) new_key.x_share += *lambda * x_i_j.received(j);
      }

      // 4.b.ii.C
      if (rv = sum_pub_shares(&lambdas)) return rv;
    }

    // 4.c
    if (rv = combined_pub.get_root_value(Q)) return rv;
    new_key.Q = Q;

    // 4.d
    if (rv = curve.check(Q)) return rv;

    // 4.e
    ecc_point_t Qi;
    if (rv = new_ac.get_public_leaf_share(job.get_name(), combined_pub, Qi)) return rv;

    // 4.f
    if (new_key.x_share * G != Qi) return coinbase::error(E_CRYPTO);

    // 4.g
    for (const auto& name : new_ac.list_leaf_names()) {
      if (rv = new_ac.get_public_leaf_share(name, combined_pub, new_key.Qis[name])) return rv;
    }

    // 4.h
    for (const auto& [_, Ql] : new_key.Qis) {
      if (rv = curve.check(Ql)) return rv;
    }

    // 4.i
    if (rv = new_ac.verify(Q, new_key.Qis)) return rv;
  }

  if (!has_output_sid && T.has(i)) {
    output_sid = sid.msg;
    has_output_sid = true;
  }
  if (!has_output_sid) return coinbase::error(E_CRYPTO, "caller has neither active nor recipient role");
  if (sid_out) *sid_out = std::move(output_sid);
  if (!Recipients.has(i)) new_key = key_share_mp_t{};

  return SUCCESS;
}

error_t key_share_mp_t::reconstruct_additive_share(const mod_t& q, const node_t* node,
                                                   const std::set<crypto::pname_t>& quorum_names, bn_t& additive_share,
                                                   bool& is_satisfied) const {
  error_t rv = UNINITIALIZED_ERROR;
  int n = node->get_n();

  switch (node->type) {
    case node_e::LEAF: {
      additive_share = 0;
      if (node->name == party_name) {
        additive_share = x_share;
      }
      is_satisfied = quorum_names.find(node->name) != quorum_names.end();
    } break;

    case node_e::OR:
      additive_share = 0;
      is_satisfied = false;
      for (int i = 0; i < n; i++) {
        bn_t additive_share_from_child;
        bool child_is_satisfied = false;
        rv = reconstruct_additive_share(q, node->children[i], quorum_names, additive_share_from_child,
                                        child_is_satisfied);
        is_satisfied = is_satisfied || child_is_satisfied;
        if (rv == E_INSUFFICIENT) {
          rv = SUCCESS;
          continue;
        }
        if (rv) return rv;
        if (!child_is_satisfied) {
          continue;
        }
        additive_share = additive_share_from_child;
        break;
      }
      break;
    case node_e::AND:
      additive_share = 0;
      is_satisfied = true;
      for (int i = 0; i < n; i++) {
        bn_t additive_share_from_child;
        bool child_is_satisfied = false;
        rv = reconstruct_additive_share(q, node->children[i], quorum_names, additive_share_from_child,
                                        child_is_satisfied);
        is_satisfied = is_satisfied && child_is_satisfied;
        if (rv) {
          return rv;
        }
        if (additive_share_from_child != 0) {
          additive_share = additive_share_from_child;
        }
      }
      break;

    case node_e::THRESHOLD: {
      std::vector<bn_t> interp_pids;
      interp_pids.reserve(node->threshold);
      bn_t share = 0;
      bn_t share_pid = 0;
      int satisfied_count = 0;

      for (int i = 0; i < n; i++) {
        bn_t share_from_child;
        bool child_is_satisfied = false;
        rv = reconstruct_additive_share(q, node->children[i], quorum_names, share_from_child, child_is_satisfied);
        if (rv == E_INSUFFICIENT) {
          continue;
        }
        if (rv) return rv;

        if (!child_is_satisfied) continue;

        satisfied_count++;
        const bn_t child_pid = node->children[i]->get_pid();
        const bool child_is_selected = int(interp_pids.size()) < node->threshold;
        if (!child_is_selected) continue;

        interp_pids.push_back(child_pid);
        if (share_from_child != 0) {
          share_pid = child_pid;
          share = share_from_child;
        }
      }

      if (satisfied_count < node->threshold) {
        dylog_disable_scope_t dylog_disable_scope;
        return coinbase::error(E_INSUFFICIENT);
      }
      is_satisfied = true;

      // Target party is outside the selected quorum subtree for this threshold node.
      if (share_pid == 0) {
        additive_share = 0;
        break;
      }

      cb_assert(int(interp_pids.size()) == node->threshold);

      additive_share = crypto::lagrange_partial_interpolate(0, {share}, {share_pid}, interp_pids, q);
    } break;
    case node_e::NONE: {
      return coinbase::error(E_CRYPTO, "key_share_mp_t::reconstruct_additive_share: none node");
    } break;
  }

  return SUCCESS;
}

error_t key_share_mp_t::reconstruct_pub_additive_shares(const crypto::ss::node_t* node,
                                                        const std::set<crypto::pname_t>& quorum_names,
                                                        const crypto::pname_t target, ecc_point_t& pub_additive_shares,
                                                        bool& is_satisfied) const {
  error_t rv = UNINITIALIZED_ERROR;
  int n = node->get_n();

  switch (node->type) {
    case node_e::LEAF: {
      pub_additive_shares = curve.infinity();
      if (node->name == target) {
        pub_additive_shares = Qis.at(node->name);
      }
      is_satisfied = quorum_names.find(node->name) != quorum_names.end();
    } break;

    case node_e::OR:
      pub_additive_shares = curve.infinity();
      is_satisfied = false;
      for (int i = 0; i < n; i++) {
        ecc_point_t additive_share_from_child = curve.infinity();
        bool child_is_satisfied = false;
        rv = reconstruct_pub_additive_shares(node->children[i], quorum_names, target, additive_share_from_child,
                                             child_is_satisfied);
        is_satisfied = is_satisfied || child_is_satisfied;
        if (rv == E_INSUFFICIENT) {
          rv = SUCCESS;
          continue;
        }
        if (rv) return rv;
        if (!child_is_satisfied) {
          continue;
        }
        pub_additive_shares = additive_share_from_child;
        break;
      }
      break;
    case node_e::AND:
      pub_additive_shares = curve.infinity();
      is_satisfied = true;
      for (int i = 0; i < n; i++) {
        ecc_point_t additive_share_from_child = curve.infinity();
        bool child_is_satisfied = false;
        rv = reconstruct_pub_additive_shares(node->children[i], quorum_names, target, additive_share_from_child,
                                             child_is_satisfied);
        is_satisfied = is_satisfied && child_is_satisfied;
        if (rv) {
          return rv;
        }

        if (!additive_share_from_child.is_infinity()) {
          pub_additive_shares = additive_share_from_child;
        }
      }
      break;

    case node_e::THRESHOLD: {
      std::vector<bn_t> interp_pids;
      interp_pids.reserve(node->threshold);
      ecc_point_t share = curve.infinity();
      bn_t share_pid = 0;
      int satisfied_count = 0;

      for (int i = 0; i < n; i++) {
        ecc_point_t share_from_child = curve.infinity();
        bool child_is_satisfied = false;
        rv = reconstruct_pub_additive_shares(node->children[i], quorum_names, target, share_from_child,
                                             child_is_satisfied);
        if (rv == E_INSUFFICIENT) {
          continue;
        }
        if (rv) return rv;

        if (!child_is_satisfied) continue;

        satisfied_count++;
        const bn_t child_pid = node->children[i]->get_pid();
        const bool child_is_selected = int(interp_pids.size()) < node->threshold;
        if (!child_is_selected) continue;

        interp_pids.push_back(child_pid);
        if (!share_from_child.is_infinity()) {
          share_pid = child_pid;
          share = share_from_child;
        }
      }

      if (satisfied_count < node->threshold) {
        dylog_disable_scope_t dylog_disable_scope;
        return coinbase::error(E_INSUFFICIENT);
      }
      is_satisfied = true;

      // Target party is outside the selected quorum subtree for this threshold node.
      if (share_pid == 0) {
        pub_additive_shares = curve.infinity();
        break;
      }

      cb_assert(int(interp_pids.size()) == node->threshold);

      pub_additive_shares = crypto::lagrange_partial_interpolate_exponent(0, {share}, {share_pid}, interp_pids);
    } break;
    case node_e::NONE: {
      return coinbase::error(E_CRYPTO, "key_share_mp_t::reconstruct_pub_additive_shares: none node");
    } break;
  }

  return SUCCESS;
}

error_t key_share_mp_t::to_additive_share(const crypto::ss::ac_t ac, const std::set<crypto::pname_t>& quorum_names,
                                          key_share_mp_t& additive_share) {
  if (!ac.enough_for_quorum(quorum_names)) {
    return coinbase::error(E_INSUFFICIENT);
  }
  error_t rv = UNINITIALIZED_ERROR;
  const mod_t& q = curve.order();
  bn_t new_x_share;
  bool _ignore_is_satisfied = false;
  if (rv = reconstruct_additive_share(q, ac.root, quorum_names, new_x_share, _ignore_is_satisfied)) return rv;

  party_map_t<ecc_point_t> new_Qis;
  std::vector<crypto::pname_t> quorum_names_vec(quorum_names.begin(), quorum_names.end());

  for (size_t j = 0; j < quorum_names_vec.size(); j++) {
    crypto::vartime_scope_t vartime_scope;
    bool _ignore_is_satisfied = false;
    ecc_point_t new_Qi;
    if (rv = reconstruct_pub_additive_shares(ac.root, quorum_names, quorum_names_vec[j], new_Qi, _ignore_is_satisfied))
      return rv;
    new_Qis[quorum_names_vec[j]] = new_Qi;
  }

  additive_share.x_share = new_x_share;
  additive_share.Q = Q;
  additive_share.Qis = new_Qis;
  additive_share.curve = curve;
  additive_share.party_name = party_name;

  return SUCCESS;
}

}  // namespace coinbase::mpc::eckey
