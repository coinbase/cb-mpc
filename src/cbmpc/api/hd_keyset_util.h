#pragma once

#include <cstdint>
#include <vector>

#include <cbmpc/core/error.h>
#include <cbmpc/internal/protocol/hd_tree_bip32.h>

namespace coinbase::api::detail {

// Convert a public bip32 path type (must have `.indices`) to internal representation.
template <typename PublicPathT>
inline coinbase::mpc::bip32_path_t to_internal_bip32_path(const PublicPathT& in) {
  coinbase::mpc::bip32_path_t out;
  for (const uint32_t idx : in.indices) out.append(idx);
  return out;
}

// Validate that a list of public bip32 paths contains no duplicates.
// The public path type must have `.indices` (vector<uint32_t>).
template <typename PublicPathT>
inline error_t validate_no_duplicate_bip32_paths(const std::vector<PublicPathT>& paths) {
  // O(n^2) is fine here: typical derivation batches are small (caller-controlled).
  for (size_t i = 0; i < paths.size(); i++) {
    for (size_t j = i + 1; j < paths.size(); j++) {
      if (paths[i].indices == paths[j].indices) return coinbase::error(E_BADARG, "duplicate non_hardened_paths");
    }
  }
  return SUCCESS;
}

// Validate that a list of non-hardened public bip32 paths contains no hardened indices.
// The BIP32 hardened bit is the top bit (0x80000000); any index with it set is only valid in a
// hardened derivation and must never appear in `non_hardened_paths`. Fails closed with E_BADARG.
// The public path type must have `.indices` (vector<uint32_t>).
template <typename PublicPathT>
inline error_t validate_non_hardened_bip32_paths(const std::vector<PublicPathT>& paths) {
  for (const auto& path : paths)
    for (const uint32_t idx : path.indices)
      if (idx >= 0x80000000u) return coinbase::error(E_BADARG, "hardened index in non_hardened_paths");
  return SUCCESS;
}

}  // namespace coinbase::api::detail
