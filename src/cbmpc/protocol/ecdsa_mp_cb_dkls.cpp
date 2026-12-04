#include <cbmpc/internal/protocol/ecdsa_mp_cb_dkls.h>
#include <cbmpc/internal/protocol/ot.h>
#include <cbmpc/internal/protocol/random_vole.h>
#include <cbmpc/internal/protocol/sid.h>
#include <cbmpc/internal/protocol/util.h>

using namespace coinbase::mpc;

namespace coinbase::mpc::ecdsampc {

/**
 * @specs:
 * - oblivious-transfer-spec | Sender-Random-OT-2P
 * @notes:
 * - Implements Phase I of cb-DKLs-spec Section 3.6 (Alternative Batch Execution: Precomputation of OTs), which
 *   defines no separate API name: precompute OT choice bits, selected receiver strings, sender strings, and
 *   transcript hashes for `count` future `sign_cb_dkls_precomputed()` executions.
 * - As in Section 3.6, all entries of one batch share the batch OT transcript hashes. Executions are separated by
 *   their cb-DKLs `sid`, which must therefore be unique per signing attempt.
 * - `batch_ot_sid` is local to this offline OT batch. Each online signing execution still has its own cb-DKLs `sid`.
 * - Every `infos[t]` is one-time state for exactly one signing attempt and must be discarded afterward, including when
 *   signing fails or is cancelled.
 */
static error_t generate_batch_precomp_ot_infos(job_mp_t& job, buf_t& batch_ot_sid, int count,
                                               std::vector<batch_precomp_ot_info_t>& infos) {
  const int l_ot = ot_rvole_2p_t::l_ot;
  const int kappa_c = mpc::ot_rvole_2p_t::kappa_c;

  error_t rv = 0;
  if (count < 1 || count > batch_precomp_ot_info_t::max_count)
    return coinbase::error(E_BADARG, "invalid batch OT precomputation count");

  int n = job.get_n_parties();
  int i = job.get_party_idx();
  infos.resize(count);
  for (int t = 0; t < count; t++) {
    infos[t].y.resize(n);
    infos[t].y0.resize(n);
    infos[t].y1.resize(n);
    infos[t].R_bits.resize(n);
    infos[t].msg0_hash.resize(n);
    infos[t].msg1_hash.resize(n);
    infos[t].msg0_hash_received.resize(n);
    infos[t].msg1_hash_received.resize(n);
  }

  if (batch_ot_sid.empty()) {
    if (rv = generate_sid_fixed_mp(job, batch_ot_sid)) return rv;
  }

  std::vector<ot_protocol_random_sender_ctx_t> ot_ij(n);
  std::vector<ot_protocol_random_sender_ctx_t> ot_ji(n);

  auto ot_msg1 = job.nonuniform_msg<ot_protocol_random_sender_ctx_t::msg1_t>();
  auto ot_msg2 = job.nonuniform_msg<ot_protocol_random_sender_ctx_t::msg2_t>();

  buf_t EOT = mem_t::from_string("EOT");

  // For executions labeled (A:j, B:i), this party is Bob/P2 and precomputes msgS->R plus sender state.
  for (int j = 0; j < n; j++) {
    if (i == j) continue;
    buf_t sid_ij = crypto::sha256_t::hash(batch_ot_sid, i, j);
    if (rv = ot_ij[j].step1_S2R(l_ot * count, kappa_c, sid_ij + EOT, ot_msg1[j])) return rv;
    for (int t = 0; t < count; t++) infos[t].msg0_hash[j] = ot_msg1[j].hash();
  }

  if (rv = job.plain_broadcast(ot_msg1)) return rv;

  // For executions labeled (A:i, B:j), this party is Alice/P1 and precomputes alpha, y, and msgR->S.
  for (int j = 0; j < n; j++) {
    if (i == j) continue;
    buf_t sid_ji = crypto::sha256_t::hash(batch_ot_sid, j, i);
    bits_t alpha = crypto::gen_random_bits(l_ot * count);
    std::vector<buf_t> y;
    for (int t = 0; t < count; t++) infos[t].msg0_hash_received[j] = ot_msg1.received(j).hash();
    if (rv = ot_ji[j].step2_R2S(ot_msg1.received(j), alpha, kappa_c, sid_ji + EOT, y, ot_msg2[j])) return rv;
    for (int t = 0; t < count; t++) infos[t].msg1_hash[j] = ot_msg2[j].hash();

    int bit_index = 0;
    const auto* y_ptr = y.data();
    for (int t = 0; t < count; t++, y_ptr += l_ot) {
      infos[t].y[j].insert(infos[t].y[j].end(), y_ptr, y_ptr + l_ot);

      infos[t].R_bits[j].resize(l_ot);
      for (int l = 0; l < l_ot; l++) infos[t].R_bits[j][l] = alpha[bit_index++];
    }
  }

  if (rv = job.plain_broadcast(ot_msg2)) return rv;

  // Finish the Bob/P2 side of the offline OT and split the l_ot * count labels into per-signing entries.
  for (int j = 0; j < n; j++) {
    if (i == j) continue;
    for (int t = 0; t < count; t++) infos[t].msg1_hash_received[j] = ot_msg2.received(j).hash();
    std::vector<buf_t> y0, y1;
    if (rv = ot_ij[j].output_S(ot_msg2.received(j), y0, y1)) return rv;

    const auto* y0_ptr = y0.data();
    const auto* y1_ptr = y1.data();
    for (int t = 0; t < count; t++, y0_ptr += l_ot, y1_ptr += l_ot) {
      infos[t].y0[j].insert(infos[t].y0[j].end(), y0_ptr, y0_ptr + l_ot);
      infos[t].y1[j].insert(infos[t].y1[j].end(), y1_ptr, y1_ptr + l_ot);
    }
  }

  return 0;
}

error_t batch_precomp_ot_info_t::generate(job_mp_t& job, buf_t& batch_ot_sid, int count,
                                          std::vector<batch_precomp_ot_info_t>& infos) {
  // Never append to, or leave behind, one-time OT secrets: start from an empty vector and discard every
  // partially generated entry if any step fails.
  infos.clear();
  error_t rv = generate_batch_precomp_ot_infos(job, batch_ot_sid, count, infos);
  if (rv) infos.clear();
  return rv;
}

void batch_precomp_ot_info_t::clear() {
  R_bits.clear();
  y.clear();
  y0.clear();
  y1.clear();
  msg0_hash.clear();
  msg1_hash.clear();
  msg0_hash_received.clear();
  msg1_hash_received.clear();
}

static error_t validate_batch_precomp_ot_info(const batch_precomp_ot_info_t& ot_info, int n, int self_index) {
  if (int(ot_info.y.size()) != n || int(ot_info.y0.size()) != n || int(ot_info.y1.size()) != n ||
      int(ot_info.R_bits.size()) != n || int(ot_info.msg0_hash.size()) != n || int(ot_info.msg1_hash.size()) != n ||
      int(ot_info.msg0_hash_received.size()) != n || int(ot_info.msg1_hash_received.size()) != n) {
    return coinbase::error(E_BADARG, "wrong batch OT precomp outer size");
  }

  constexpr int sha256_size = 32;
  const int label_size = bits_to_bytes(ot_rvole_2p_t::kappa_c);
  for (int j = 0; j < n; j++) {
    if (j == self_index) continue;
    if (int(ot_info.y[j].size()) != ot_rvole_2p_t::l_ot || int(ot_info.y0[j].size()) != ot_rvole_2p_t::l_ot ||
        int(ot_info.y1[j].size()) != ot_rvole_2p_t::l_ot || ot_info.R_bits[j].count() != ot_rvole_2p_t::l_ot) {
      return coinbase::error(E_BADARG, "wrong batch OT precomp label size");
    }
    for (int l = 0; l < ot_rvole_2p_t::l_ot; l++) {
      if (ot_info.y[j][l].size() != label_size || ot_info.y0[j][l].size() != label_size ||
          ot_info.y1[j][l].size() != label_size) {
        return coinbase::error(E_BADARG, "wrong batch OT precomp label byte size");
      }
    }
    if (ot_info.msg0_hash[j].size() != sha256_size || ot_info.msg1_hash[j].size() != sha256_size ||
        ot_info.msg0_hash_received[j].size() != sha256_size || ot_info.msg1_hash_received[j].size() != sha256_size) {
      return coinbase::error(E_BADARG, "wrong batch OT precomp hash size");
    }
  }

  return SUCCESS;
}

/**
 * @specs:
 * - cb-DKLs-spec | cb-DKLs-Sign-MP
 * @notes:
 * - With a precomputed `ot_info`, this is Phase II of cb-DKLs-spec Section 3.6: the OT steps of OT-RVOLE are
 *   skipped and the stored OT outputs and transcript hashes are used instead.
 */
static error_t sign_cb_dkls_impl(job_mp_t& job, const key_t& key, buf_t& sid, mem_t in,
                                 const batch_precomp_ot_info_t& ot_info, party_idx_t sig_receiver, buf_t& sig) {
  error_t rv = 0;
  sig.free();
  int n = job.get_n_parties();
  int i = job.get_party_idx();
  bool has_ot_info = ot_info.exists();
  if (has_ot_info) {
    if (rv = validate_batch_precomp_ot_info(ot_info, n, i)) return rv;
  }

  if (rv = validate_additive_key(job, key)) return rv;

  ecurve_t curve = key.curve;
  const ecc_point_t& Q = key.Q;
  const mod_t& q = curve.order();
  const auto& G = curve.generator();

  if (sid.empty()) {
    if (rv = generate_sid_fixed_mp(job, sid)) return rv;
  }

  std::vector<mpc::ot_rvole_2p_t> vole_ij(n);
  std::vector<mpc::ot_rvole_2p_t> vole_ji(n);
  auto vole_msg0 = job.nonuniform_msg<mpc::ot_rvole_2p_t::msg0_t>();
  auto vole_msg1 = job.nonuniform_msg<mpc::ot_rvole_2p_t::msg1_t>();
  auto vole_msg2 = job.nonuniform_msg<mpc::ot_rvole_2p_t::msg2_t>();

  // cb-DKLs-Sign-0-1P (Section 2.1). With Section 3.6 precomputed OT, inject Bob/P2 state instead.

  for (int j = 0; j < n; j++) {
    if (i == j) continue;
    buf_t sid_ij = crypto::sha256_t::hash(sid, i, j);
    if (has_ot_info) {
      // Section 3.6, Phase II preliminary round: skip OT-RVOLE-0 and load y0/y1 plus transcript hash.
      vole_ij[j].sid = sid_ij;
      vole_ij[j].y0 = ot_info.y0[j];
      vole_ij[j].y1 = ot_info.y1[j];
      vole_ij[j].msg0_hash = ot_info.msg0_hash[j];
    } else {
      // Section 2.1, Step 1(a): run OT-RVOLE-0 as Bob/P2 for label (A:j, B:i).
      if (rv = vole_ij[j].step0_P2_to_P1(sid_ij, vole_msg0[j])) return rv;
    }
  }

  if (!has_ot_info) {
    // Section 2.1, Step 1(b): send msg0_i->j.
    if (rv = job.plain_broadcast(vole_msg0)) return rv;
  }

  // cb-DKLs-Sign-1-1P (Section 2.2).

  bn_t m_hash = curve_msg_to_bn(in, curve);
  // Step 4: input consistency hash h_i.
  auto hi = job.uniform_msg<buf_t>(crypto::sha256_t::hash(sid, m_hash, Q, key.Qis));

  // Steps 5-7.
  bn_t ki = bn_t::rand(q);
  bn_t phi_i = bn_t::rand(q);
  auto Ri = job.uniform_msg<ecc_point_t>(ki * G);

  auto ri = job.nonuniform_msg<bn_t>();
  std::vector<bn_t> chi(n);

  // Step 8: Com-1P(R_i || sid || pid_i). The commitment context carries sid and pid_i, so the opened message is R_i.
  buf_t sid_com = crypto::sha256_t::hash(std::string("Commitment"), sid);
  crypto::commitment_t com(sid_com, job.get_pid(i));
  com.gen(Ri.msg);
  auto com_hash = job.uniform_msg(com.msg);
  auto com_ρ = job.uniform_msg(com.rand);

  bn_t zeta_i = 0;
  for (int j = 0; j < n; j++) {
    if (i == j) continue;
    // Step 9(a).
    if (j > i)
      ri[j] = bn_t::rand(q);
    else
      ri[j] = 0;

    buf_t sid_ji = crypto::sha256_t::hash(sid, j, i);
    if (has_ot_info) {
      // Section 3.6, Phase II first round: skip the OT extension and load alpha/y.
      vole_ji[j].y = ot_info.y[j];
      vole_ji[j].alpha = ot_info.R_bits[j];
    }

    mpc::ot_rvole_2p_t::msg0_t vole_msg0_received;
    if (!has_ot_info) vole_msg0_received = vole_msg0.received(j);

    // Step 9(c). Run OT-RVOLE-1 as Alice/P1 for label (A:i, B:j).
    if (rv = vole_ji[j].step1_P1_to_P2(vole_msg0_received, sid_ji, q, chi[j], vole_msg1[j])) return rv;
    if (has_ot_info) {
      // The precomputed transcript hash is msgR->S; msg1 still carries the freshly sampled g vector.
      vole_ji[j].msg0_hash = ot_info.msg0_hash_received[j];
      vole_ji[j].msg1_hash = ot_info.msg1_hash[j];
    }
  }

  // Step 9(d).
  if (rv = job.plain_broadcast(hi, com_hash, ri, vole_msg1)) return rv;

  // cb-DKLs-Sign-2-1P (Section 2.3).

  for (int j = 0; j < n; j++) {
    // Step 2(c): input-consistency check.
    if (hi.msg != hi.received(j)) return rv = coinbase::error(E_CRYPTO);
    // Step 2(b): r_{j,i} must be in [0, q).
    if (i != j && !q.is_in_range(ri.received(j))) return rv = coinbase::error(E_CRYPTO, "cb-DKLs: r_i is out of range");
  }

  // Step 3: commitment-vector consistency hash.
  auto h_com = job.uniform_msg(crypto::sha256_t::hash(sid, com_hash.all_received()));

  // Steps 4-6.
  for (int j = i + 1; j < n; j++) MODULO(q) zeta_i += ri[j];
  for (int j = 0; j < i; j++) MODULO(q) zeta_i -= ri.received(j);

  bn_t xi_cap;
  MODULO(q) xi_cap = key.x_share + zeta_i;

  auto Q_cap = job.uniform_msg(xi_cap * G);

  std::vector<bn_t> cu(n);
  std::vector<bn_t> cv(n);
  auto Cu = job.nonuniform_msg<ecc_point_t>();
  auto Cv = job.nonuniform_msg<ecc_point_t>();
  auto psi = job.nonuniform_msg<bn_t>();

  for (int j = 0; j < n; j++) {
    if (i == j) continue;

    std::vector<bn_t> b_out;
    if (has_ot_info) {
      // Section 3.6, Phase II second round: skip OT sender output evaluation and use stored y0/y1.
      vole_ij[j].msg0_hash = ot_info.msg0_hash[j];
      vole_ij[j].msg1_hash = ot_info.msg1_hash_received[j];
    }
    // Step 7(a). Run OT-RVOLE-2 as Bob/P2 for label (A:j, B:i).
    if (rv = vole_ij[j].step2_P2_to_P1(vole_msg1.received(j), q, {ki, xi_cap}, b_out, vole_msg2[j])) return rv;

    // Steps 7(b)-7(d).
    cu[j] = b_out[0];
    Cu[j] = cu[j] * G;
    cv[j] = b_out[1];
    Cv[j] = cv[j] * G;
    MODULO(q) psi[j] = phi_i - chi[j];
  }

  // Step 7(e).
  if (rv = job.plain_broadcast(Ri, h_com, com_ρ, vole_msg2, Cu, Cv, psi, Q_cap)) return rv;

  // cb-DKLs-Sign-3-1P (Section 2.4).

  ecc_point_t neg_G = G;
  neg_G.invert();
  std::vector<bn_t> du(n);
  std::vector<bn_t> dv(n);
  for (int j = 0; j < n; j++) {
    if (i == j) continue;
    // Step 2(c): commitment-vector consistency check.
    if (h_com.msg != h_com.received(j)) return rv = coinbase::error(E_CRYPTO);
    // Step 2(b): psi_{j,i} must be in [0, q).
    if (!q.is_in_range(psi.received(j))) return rv = coinbase::error(E_CRYPTO, "cb-DKLs: psi_i is out of range");

    // Step 2(f)(i).
    if (rv = curve.check(Ri.received(j))) return rv;
    if (rv = curve.check(Cu.received(j))) return rv;
    if (rv = curve.check(Cv.received(j))) return rv;
    if (rv = curve.check(Q_cap.received(j))) return rv;

    // Step 2(d).
    crypto::commitment_t peer_com(sid_com, job.get_pid(j));
    if (rv = peer_com.set(com_ρ.received(j), com_hash.received(j)).open(Ri.received(j))) return rv;

    // Step 2(e). Finalize OT-RVOLE as Alice/P1 for label (A:i, B:j).
    std::vector<bn_t> a_out;
    if (rv = vole_ji[j].output_P1(vole_msg2.received(j), 2, a_out)) return rv;
    du[j] = a_out[0];
    dv[j] = a_out[1];

    // Steps 2(f)(ii)-2(f)(iii): RVOLE output checks.
    // Rearrange chi*P - C = d*G as chi*P - d*G = C so weighted_sum()
    // can protect the addition of secret-derived points.
    if (ecc_point_t::weighted_sum(chi[j], Ri.received(j), du[j], neg_G) != Cu.received(j))
      return rv = coinbase::error(E_CRYPTO);
    if (ecc_point_t::weighted_sum(chi[j], Q_cap.received(j), dv[j], neg_G) != Cv.received(j))
      return rv = coinbase::error(E_CRYPTO);
  }

  // Steps 3-7 (step 5 rejects R = O before its x-coordinate is taken).
  if (SUM(Q_cap.all_received()) != Q) return rv = coinbase::error(E_CRYPTO);
  ecc_point_t R = SUM(Ri.all_received());
  if (R.is_infinity()) return rv = coinbase::error(E_CRYPTO, "cb-DKLs: aggregate R is infinity");
  bn_t r = R.get_x() % q;

  // Steps 8-9.
  bn_t temp = phi_i;
  for (int j = 0; j < n; j++) {
    if (i == j) continue;
    MODULO(q) temp += psi.received(j);
  }
  bn_t vi;
  auto ui = job.uniform_msg<bn_t>();
  MODULO(q) {
    ui.msg = ki * temp;
    vi = xi_cap * temp;
  }
  for (int j = 0; j < n; j++) {
    if (i == j) continue;
    MODULO(q) {
      ui.msg += cu[j] + du[j];
      vi += cv[j] + dv[j];
    }
  }

  // Step 10.
  auto wi = job.uniform_msg<bn_t>();
  MODULO(q) wi.msg = m_hash * phi_i + r * vi;

  // Step 11: only the designated receiver needs the signature shares.
  if (rv = job.send_message_all_to_one(sig_receiver, ui, wi)) return rv;

  // cb-DKLs-Sign-Output-1P (Section 2.5).

  if (job.is_party_idx(sig_receiver)) {
    // Step 2(b): every u_j and w_j must be in [0, q).
    for (int j = 0; j < n; j++) {
      if (!q.is_in_range(ui.received(j))) return rv = coinbase::error(E_CRYPTO, "cb-DKLs: u_i is out of range");
      if (!q.is_in_range(wi.received(j))) return rv = coinbase::error(E_CRYPTO, "cb-DKLs: w_i is out of range");
    }

    // Steps 3-5: reject a zero denominator, compute s, and enforce the low-S rule.
    temp = 0;
    for (int j = 0; j < n; j++) MODULO(q) temp += ui.received(j);
    if (temp == 0) return rv = coinbase::error(E_CRYPTO, "cb-DKLs: aggregate u is zero");

    bn_t s = 0;
    for (int j = 0; j < n; j++) MODULO(q) s += wi.received(j);
    MODULO(q) s /= temp;

    bn_t s_reduced = q - s;
    if (s_reduced < s) s = s_reduced;

    // Steps 6-7.
    buf_t candidate_sig = crypto::ecdsa_signature_t(curve, r, s).to_der();
    crypto::ecc_pub_key_t pub(Q);
    if (rv = pub.verify(in, candidate_sig)) return rv;
    sig = std::move(candidate_sig);
  }

  return 0;
}

error_t sign_cb_dkls(job_mp_t& job, const key_t& key, buf_t& sid, mem_t input, party_idx_t sig_receiver, buf_t& sig) {
  return sign_cb_dkls_impl(job, key, sid, input, batch_precomp_ot_info_t{}, sig_receiver, sig);
}

error_t sign_cb_dkls_precomputed(job_mp_t& job, const key_t& key, buf_t& sid, mem_t input,
                                 batch_precomp_ot_info_t ot_info, party_idx_t sig_receiver, buf_t& sig) {
  sig.free();
  if (!ot_info.exists()) return coinbase::error(E_BADARG, "missing or consumed batch OT precomputation");
  error_t rv = sign_cb_dkls_impl(job, key, sid, input, ot_info, sig_receiver, sig);
  // OT precomputation is one-time state even when the signing attempt fails.
  ot_info.clear();
  return rv;
}

}  // namespace coinbase::mpc::ecdsampc
