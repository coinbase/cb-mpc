#pragma once

#include <stdint.h>

#include <cbmpc/c_api/access_structure.h>
#include <cbmpc/c_api/common.h>
#include <cbmpc/c_api/job.h>

// All the functions have two versions: additive and ac. Additive means that the
// sharing is additive, while ac means that the sharing is according to a given access structure.
//
// Security note: key blobs contain private key-share material. See
// SECURE_USAGE.md for blob confidentiality, integrity, and trust-boundary
// requirements.
#ifdef __cplusplus
extern "C" {
#endif

// Multi-party key generation for EdDSA-MP (Ed25519).
//
// Ownership:
// - On success, `out_key_blob->data` and `out_sid->data` are allocated by the
//   library and must be freed with `cbmpc_cmem_free(...)`.
// - On failure, `*out_key_blob` and `*out_sid` are set to `{NULL, 0}`.
//
// Supported curves: `CBMPC_CURVE_ED25519`.
cbmpc_error_t cbmpc_eddsa_mp_dkg_additive(const cbmpc_mp_job_t* job, cbmpc_curve_id_t curve, cmem_t* out_key_blob,
                                          cmem_t* out_sid);

// Multi-party key generation for EdDSA-MP (Ed25519) with a general access
// structure.
//
// Notes:
// - This is an n-party protocol: **all** parties in `job->party_names` must be
//   online and participate.
// - Only the provided `quorum_party_names` actively contribute to the generated
//   key shares.
// - The output key blob represents an access-structure key share and
//   is not directly usable with `cbmpc_eddsa_mp_sign_additive`. Use `cbmpc_eddsa_mp_sign_ac`
//   to sign with an online quorum (it derives additive shares internally).
// - The session id is derived by the protocol and returned in `out_sid`.
//   `sid_in` is retained for ABI compatibility and must be `{NULL, 0}`.
//
// Ownership:
// - On success, `out_ac_key_blob->data` and `out_sid->data` are allocated by
//   the library and must be freed with `cbmpc_cmem_free(...)`.
// - On failure, `*out_ac_key_blob` and `*out_sid` are set to `{NULL, 0}`.
//
// Supported curves: `CBMPC_CURVE_ED25519`.
cbmpc_error_t cbmpc_eddsa_mp_dkg_ac(const cbmpc_mp_job_t* job, cbmpc_curve_id_t curve, cmem_t sid_in,
                                    const cbmpc_access_structure_t* access_structure,
                                    const char* const* quorum_party_names, int quorum_party_names_count,
                                    cmem_t* out_ac_key_blob, cmem_t* out_sid);

// Multi-party key refresh (same public key).
//
// `sid_in` is the in/out session id used by the refresh protocol; callers may
// pass `{NULL, 0}` and let the protocol derive one. If `sid_out` is non-NULL, it
// will receive the session id used.
//
// Ownership:
// - On success, `out_new_key_blob->data` is allocated by the library and must be
//   freed with `cbmpc_cmem_free(*out_new_key_blob)`.
// - If `sid_out` is non-NULL, then on success `sid_out->data` is allocated by
//   the library and must be freed with `cbmpc_cmem_free(*sid_out)`.
// - On failure, `*out_new_key_blob` (and `*sid_out` when provided) are set to
//   `{NULL, 0}`.
cbmpc_error_t cbmpc_eddsa_mp_refresh_additive(const cbmpc_mp_job_t* job, cmem_t sid_in, cmem_t key_blob,
                                              cmem_t* sid_out, cmem_t* out_new_key_blob);

// Multi-party access-structure key refresh (same public key).
//
// Notes:
// - See `cbmpc_eddsa_mp_dkg_ac` for protocol participation semantics.
// - The output key blob represents an access-structure key share and
//   is not directly usable with `cbmpc_eddsa_mp_sign_additive`. Use `cbmpc_eddsa_mp_sign_ac`
//   to sign with an online quorum (it derives additive shares internally).
// - The session id is derived by the protocol. `sid_in` is retained for ABI
//   compatibility and must be `{NULL, 0}`. If `sid_out` is non-NULL, it receives
//   the derived session id.
//
// Ownership: same as `cbmpc_eddsa_mp_refresh_additive`.
cbmpc_error_t cbmpc_eddsa_mp_refresh_ac(const cbmpc_mp_job_t* job, cmem_t sid_in, cmem_t ac_key_blob,
                                        const cbmpc_access_structure_t* access_structure,
                                        const char* const* quorum_party_names, int quorum_party_names_count,
                                        cmem_t* sid_out, cmem_t* out_new_ac_key_blob);

// Change the access structure protecting a threshold DKG key without changing
// its public key.
//
// `job->party_names` must be exactly the union of `quorum_party_names` and the
// leaves of `new_access_structure`. Old-structure parties provide their
// `old_ac_key_blob`; new-only parties pass `{NULL, 0}`. New-structure parties
// receive a key blob, while active old-only parties receive `{NULL, 0}`.
// `out_new_ac_key_blob` and `out_sid` must point to initialized, distinct
// `cmem_t` objects; initializing them to `{NULL, 0}` is recommended.
// Any buffers they describe on entry must not overlap `old_ac_key_blob`.
// On either kind of overlap, the function returns `E_BADARG` without modifying the outputs.
//
// On success, both outputs are library-owned allocations and must be freed with
// `cbmpc_cmem_free(...)`. For distinct, non-null output pointers, other failures
// set both outputs to `{NULL, 0}`.
//
// Supported curves: `CBMPC_CURVE_ED25519`.
cbmpc_error_t cbmpc_eddsa_mp_change_ac(const cbmpc_mp_job_t* job, cbmpc_curve_id_t curve, cmem_t old_ac_key_blob,
                                       const cbmpc_access_structure_t* old_access_structure,
                                       const cbmpc_access_structure_t* new_access_structure,
                                       const char* const* quorum_party_names, int quorum_party_names_count,
                                       cmem_t* out_new_ac_key_blob, cmem_t* out_sid);

// Sign a message with EdDSA-MP (Ed25519). Outputs a 64-byte signature (R || s) on `sig_receiver`.
//
// Ownership:
// - On success, `sig_out->data` is allocated by the library and must be freed
//   with `cbmpc_cmem_free(*sig_out)`.
// - On failure, `*sig_out` is set to `{NULL, 0}`.
//
// Note: the underlying protocol returns the signature only on `sig_receiver`. On
// other parties, `*sig_out` may be `{NULL, 0}` on success.
cbmpc_error_t cbmpc_eddsa_mp_sign_additive(const cbmpc_mp_job_t* job, cmem_t key_blob, cmem_t msg, int32_t sig_receiver,
                                           cmem_t* sig_out);

// Sign a message with EdDSA-MP (Ed25519) using an access-structure key share (from
// `cbmpc_eddsa_mp_dkg_ac` / `cbmpc_eddsa_mp_refresh_ac` /
// `cbmpc_eddsa_mp_change_ac`).
//
// This API first derives an additive-share signing key for the **online** signing
// parties in `job->party_names` and then runs the normal `cbmpc_eddsa_mp_sign_additive`
// protocol among those parties.
//
// Notes:
// - Unlike `cbmpc_eddsa_mp_dkg_ac` / `cbmpc_eddsa_mp_refresh_ac`, `cbmpc_eddsa_mp_sign_ac`
//   only requires the parties in `job->party_names` to be online and participate.
// - Output semantics match `cbmpc_eddsa_mp_sign_additive`: the signature is returned only
//   on `sig_receiver`. On other parties, `*sig_out` may be `{NULL, 0}` on success.
//
// Ownership: same as `cbmpc_eddsa_mp_sign_additive`.
cbmpc_error_t cbmpc_eddsa_mp_sign_ac(const cbmpc_mp_job_t* job, cmem_t ac_key_blob,
                                     const cbmpc_access_structure_t* access_structure, cmem_t msg, int32_t sig_receiver,
                                     cmem_t* sig_out);

// Get the Ed25519 public key from a key blob.
//
// Ownership:
// - On success, `out_pub_key->data` is allocated by the library and must be
//   freed with `cbmpc_cmem_free(*out_pub_key)`.
// - On failure, `*out_pub_key` is set to `{NULL, 0}`.
//
// Output is the standard Ed25519 32-byte compressed public key encoding.
//
// Note: Ed25519 public keys are always encoded in this compressed format; the
// `_compressed` suffix is provided for naming consistency with ECDSA APIs.
cbmpc_error_t cbmpc_eddsa_mp_get_public_key_compressed(cmem_t key_blob, cmem_t* out_pub_key);

// ---------------------------------------------------------------------------
// Key blob manipulation (private scalar backup / restore)
// ---------------------------------------------------------------------------

// Get this party's share public point (Qi) from a key blob.
//
// Output is the standard Ed25519 32-byte compressed point encoding.
//
// Ownership: same as `cbmpc_eddsa_mp_get_public_key_compressed`.
cbmpc_error_t cbmpc_eddsa_mp_get_public_share_compressed(cmem_t key_blob, cmem_t* out_public_share);

// Detach a key blob into a public blob + fixed-length private scalar.
//
// Ownership:
// - On success, `out_public_key_blob->data` and `out_private_scalar_fixed->data` are
//   allocated by the library and must be freed with `cbmpc_cmem_free(...)`.
// - On failure, outputs are set to `{NULL, 0}`.
cbmpc_error_t cbmpc_eddsa_mp_detach_private_scalar(cmem_t key_blob, cmem_t* out_public_key_blob,
                                                   cmem_t* out_private_scalar_fixed);

// Attach a fixed-length private scalar into a public key blob, validating it
// against the expected public share point.
//
// Ownership:
// - On success, `out_key_blob->data` is allocated by the library and must be
//   freed with `cbmpc_cmem_free(*out_key_blob)`.
// - On failure, `*out_key_blob` is set to `{NULL, 0}`.
cbmpc_error_t cbmpc_eddsa_mp_attach_private_scalar(cmem_t public_key_blob, cmem_t private_scalar_fixed,
                                                   cmem_t public_share_compressed, cmem_t* out_key_blob);

#ifdef __cplusplus
}
#endif
