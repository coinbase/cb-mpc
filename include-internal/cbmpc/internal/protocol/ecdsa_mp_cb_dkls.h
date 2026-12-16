#pragma once

#include "ecdsa_mp.h"

namespace coinbase::mpc::ecdsampc {

/**
 * One-time random-OT state for one future cb-DKLs signing execution.
 *
 * Each generated entry must be consumed by exactly one signing attempt. It must
 * be discarded after that attempt even if signing fails or is cancelled. Copy
 * construction and copy assignment are disabled to enforce this invariant.
 */
struct batch_precomp_ot_info_t {
  batch_precomp_ot_info_t() = default;
  batch_precomp_ot_info_t(const batch_precomp_ot_info_t&) = delete;
  batch_precomp_ot_info_t& operator=(const batch_precomp_ot_info_t&) = delete;
  batch_precomp_ot_info_t(batch_precomp_ot_info_t&&) noexcept = default;
  batch_precomp_ot_info_t& operator=(batch_precomp_ot_info_t&&) noexcept = default;

  // Largest batch accepted by `generate()`. Each entry keeps about 72 KiB of OT labels per peer,
  // so a full batch is roughly 55 MiB per party with 4 parties. For more signatures, call
  // `generate()` again with a fresh `batch_ot_sid`.
  static constexpr int max_count = 256;

  std::vector<coinbase::bits_t> R_bits;
  std::vector<std::vector<buf_t>> y, y0, y1;
  std::vector<buf_t> msg0_hash, msg1_hash;
  std::vector<buf_t> msg0_hash_received, msg1_hash_received;

  bool exists() const { return !y.empty(); }
  void clear();

  /**
   * Generates `count` distinct one-time entries. Use a different entry for each
   * signing execution. `count` must be the same on every party and in [1, max_count];
   * a count outside that range returns `E_BADARG` before any message is exchanged.
   * `infos` is cleared on entry and replaced by the new entries; on any failure it is left empty.
   */
  static error_t generate(job_mp_t& job, buf_t& batch_ot_sid, int count, std::vector<batch_precomp_ot_info_t>& infos);
};

/**
 * @specs:
 * - cb-DKLs-spec | cb-DKLs-Sign-MP
 *
 * @notes:
 * - Simple single-sign entry point. OT-RVOLE runs inline when no precomputation is available.
 * - If `sid` is empty, a fresh session identifier is generated jointly and written back. A caller-supplied `sid`
 *   must be identical on all parties and unique per signing attempt.
 */
error_t sign_cb_dkls(job_mp_t& job, const key_t& key, buf_t& sid, mem_t input, party_idx_t sig_receiver, buf_t& sig);

/**
 * @specs:
 * - cb-DKLs-spec | cb-DKLs-Sign-MP
 *
 * @notes:
 * - Phase II of cb-DKLs-spec Section 3.6 (Alternative Batch Execution: Precomputation of OTs): signs with one
 *   entry produced by `batch_precomp_ot_info_t::generate()` instead of running the OT steps inline.
 * - Takes ownership of `ot_info` and consumes it on both success and failure.
 * - An empty or previously consumed entry is rejected. Use `sign_cb_dkls()` to run OT-RVOLE inline.
 * - All entries of one batch share the batch OT transcript hashes, so executions are separated only by `sid`.
 *   If `sid` is empty, a fresh session identifier is generated jointly and written back. A caller-supplied `sid`
 *   must be identical on all parties and must never be reused for another signing attempt or entry.
 */
error_t sign_cb_dkls_precomputed(job_mp_t& job, const key_t& key, buf_t& sid, mem_t input,
                                 batch_precomp_ot_info_t ot_info, party_idx_t sig_receiver, buf_t& sig);

}  // namespace coinbase::mpc::ecdsampc
