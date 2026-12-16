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

// Stable ABI values for ECDSA-MP signing protocol selection.
// Must match coinbase::api::ecdsa_mp::signing_protocol.
typedef enum cbmpc_ecdsa_mp_signing_protocol {
  CBMPC_ECDSA_MP_SIGNING_PROTOCOL_CB_DKLS = 1,
  CBMPC_ECDSA_MP_SIGNING_PROTOCOL_HLNR = 2,
} cbmpc_ecdsa_mp_signing_protocol_t;
//
// Curve support:
// - `CBMPC_ECDSA_MP_SIGNING_PROTOCOL_CB_DKLS`: `CBMPC_CURVE_P256` and `CBMPC_CURVE_SECP256K1`.
// - `CBMPC_ECDSA_MP_SIGNING_PROTOCOL_HLNR`: `CBMPC_CURVE_SECP256K1` only. HLNR needs
//   constant-time elliptic-curve point addition, which the P-256 backend does not provide.
//   Selecting HLNR with a P-256 key returns `E_BADARG` on every party before any protocol
//   message is sent.

// Interactive multi-party key generation.
//
// Ownership:
// - On success, `out_key_blob->data` and `out_sid->data` are allocated by the
//   library and must be freed with `cbmpc_cmem_free(...)`.
// - On failure, `*out_key_blob` and `*out_sid` are set to `{NULL, 0}`.
//
// Supported curves: `CBMPC_CURVE_P256`, `CBMPC_CURVE_SECP256K1`. P-256 keys can sign
// only with the cb-DKLs signer (see `cbmpc_ecdsa_mp_signing_protocol_t`).
cbmpc_error_t cbmpc_ecdsa_mp_dkg_additive(const cbmpc_mp_job_t* job, cbmpc_curve_id_t curve, cmem_t* out_key_blob,
                                          cmem_t* out_sid);

// Interactive multi-party key generation with a general access structure.
//
// Notes:
// - This is an n-party protocol: **all** parties in `job->party_names` must be
//   online and participate.
// - Only the provided `quorum_party_names` actively contribute to the generated
//   key shares.
// - The output key blob represents an access-structure key share and
//   is not directly usable with `cbmpc_ecdsa_mp_sign_additive`. Use `cbmpc_ecdsa_mp_sign_ac`
//   to sign with an online quorum (it derives additive shares internally).
// - The session id is derived by the protocol and returned in `out_sid`.
//   `sid_in` is retained for ABI compatibility and must be `{NULL, 0}`.
//
// Ownership:
// - On success, `out_ac_key_blob->data` and `out_sid->data` are allocated by
//   the library and must be freed with `cbmpc_cmem_free(...)`.
// - On failure, `*out_ac_key_blob` and `*out_sid` are set to `{NULL, 0}`.
//
// Supported curves: `CBMPC_CURVE_P256`, `CBMPC_CURVE_SECP256K1`. P-256 keys can sign
// only with the cb-DKLs signer (see `cbmpc_ecdsa_mp_signing_protocol_t`).
cbmpc_error_t cbmpc_ecdsa_mp_dkg_ac(const cbmpc_mp_job_t* job, cbmpc_curve_id_t curve, cmem_t sid_in,
                                    const cbmpc_access_structure_t* access_structure,
                                    const char* const* quorum_party_names, int quorum_party_names_count,
                                    cmem_t* out_ac_key_blob, cmem_t* out_sid);

// Interactive multi-party key refresh (same public key).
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
cbmpc_error_t cbmpc_ecdsa_mp_refresh_additive(const cbmpc_mp_job_t* job, cmem_t sid_in, cmem_t key_blob,
                                              cmem_t* sid_out, cmem_t* out_new_key_blob);

// Interactive multi-party access-structure key refresh (same public key).
//
// Notes:
// - See `cbmpc_ecdsa_mp_dkg_ac` for protocol participation semantics.
// - The output key blob represents an access-structure key share and
//   is not directly usable with `cbmpc_ecdsa_mp_sign_additive`. Use `cbmpc_ecdsa_mp_sign_ac`
//   to sign with an online quorum (it derives additive shares internally).
// - The session id is derived by the protocol. `sid_in` is retained for ABI
//   compatibility and must be `{NULL, 0}`. If `sid_out` is non-NULL, it receives
//   the derived session id.
//
// Ownership:
// - On success, `out_new_ac_key_blob->data` is allocated by the library and
//   must be freed with `cbmpc_cmem_free(*out_new_ac_key_blob)`.
// - If `sid_out` is non-NULL, then on success `sid_out->data` is allocated by the
//   library and must be freed with `cbmpc_cmem_free(*sid_out)`.
// - On failure, `*out_new_ac_key_blob` (and `*sid_out` when provided) are
//   set to `{NULL, 0}`.
cbmpc_error_t cbmpc_ecdsa_mp_refresh_ac(const cbmpc_mp_job_t* job, cmem_t sid_in, cmem_t ac_key_blob,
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
// Supported curves: `CBMPC_CURVE_P256`, `CBMPC_CURVE_SECP256K1`.
cbmpc_error_t cbmpc_ecdsa_mp_change_ac(const cbmpc_mp_job_t* job, cbmpc_curve_id_t curve, cmem_t old_ac_key_blob,
                                       const cbmpc_access_structure_t* old_access_structure,
                                       const cbmpc_access_structure_t* new_access_structure,
                                       const char* const* quorum_party_names, int quorum_party_names_count,
                                       cmem_t* out_new_ac_key_blob, cmem_t* out_sid);

// Sign a message hash with ECDSA-MP. Outputs DER signature on `sig_receiver`.
//
// Default signing protocol: cb-DKLs.
//
// Ownership:
// - On success, `sig_der_out->data` is allocated by the library and must be
//   freed with `cbmpc_cmem_free(*sig_der_out)`.
// - On failure, `*sig_der_out` is set to `{NULL, 0}`.
//
// Note: the underlying protocol returns the DER signature only on
// `sig_receiver`. On other parties, `*sig_der_out` may be `{NULL, 0}` on
// success.
cbmpc_error_t cbmpc_ecdsa_mp_sign_additive(const cbmpc_mp_job_t* job, cmem_t key_blob, cmem_t msg_hash,
                                           int32_t sig_receiver, cmem_t* sig_der_out);

// Sign a message hash with an explicitly selected ECDSA-MP signing protocol.
// Outputs DER signature on `sig_receiver`.
//
// `protocol` must be a `cbmpc_ecdsa_mp_signing_protocol_t` value
// (`CBMPC_ECDSA_MP_SIGNING_PROTOCOL_CB_DKLS` or `CBMPC_ECDSA_MP_SIGNING_PROTOCOL_HLNR`);
// any other value is rejected with `E_BADARG`. All parties in a signing session must
// select the same protocol before the MPC call begins; there is no in-protocol
// negotiation or fallback. Key blobs are protocol-neutral, so the same blob works
// with either protocol.
//
// `CBMPC_ECDSA_MP_SIGNING_PROTOCOL_HLNR` supports only secp256k1 keys; with a P-256 key
// it returns `E_BADARG` without starting the MPC protocol.
//
// Ownership:
// - `sig_der_out` must be non-NULL; otherwise `E_BADARG` is returned.
// - `*sig_der_out` is set to `{NULL, 0}` on entry without being freed. Free any
//   previous library-owned value with `cbmpc_cmem_free` before reusing it.
// - On success, `sig_der_out->data` is allocated by the library and must be
//   freed with `cbmpc_cmem_free(*sig_der_out)`.
// - On failure, `*sig_der_out` is `{NULL, 0}`.
//
// Note: the underlying protocol returns the DER signature only on
// `sig_receiver`. On other parties, `*sig_der_out` may be `{NULL, 0}` on
// success.
cbmpc_error_t cbmpc_ecdsa_mp_sign_additive_using_protocol(const cbmpc_mp_job_t* job, cmem_t key_blob, cmem_t msg_hash,
                                                          int32_t sig_receiver, uint32_t protocol, cmem_t* sig_der_out);

// Sign a message hash with ECDSA-MP using an access-structure key share (from
// `cbmpc_ecdsa_mp_dkg_ac` / `cbmpc_ecdsa_mp_refresh_ac` /
// `cbmpc_ecdsa_mp_change_ac`). Default protocol: cb-DKLs.
//
// This API first derives an additive-share signing key for the **online** signing
// parties in `job->party_names` and then runs the selected signing protocol among
// those parties.
//
// Notes:
// - Unlike `cbmpc_ecdsa_mp_dkg_ac` / `cbmpc_ecdsa_mp_refresh_ac`, `cbmpc_ecdsa_mp_sign_ac`
//   only requires the parties in `job->party_names` to be online and participate.
// - Output semantics match `cbmpc_ecdsa_mp_sign_additive`: the signature is returned only
//   on `sig_receiver`. On other parties, `*sig_der_out` may be `{NULL, 0}` on
//   success.
//
// Ownership: same as `cbmpc_ecdsa_mp_sign_additive`.
cbmpc_error_t cbmpc_ecdsa_mp_sign_ac(const cbmpc_mp_job_t* job, cmem_t ac_key_blob,
                                     const cbmpc_access_structure_t* access_structure, cmem_t msg_hash,
                                     int32_t sig_receiver, cmem_t* sig_der_out);

// Sign a message hash with an access-structure key share, using an explicitly
// selected ECDSA-MP signing protocol. Outputs DER signature on `sig_receiver`.
//
// Behaves like `cbmpc_ecdsa_mp_sign_ac`, except that the signing protocol is
// chosen by `protocol` instead of defaulting to cb-DKLs. Protocol selection rules
// (valid values, all parties agreeing up front, no fallback), the secp256k1-only
// restriction for HLNR, and the ownership
// and failure contract for `sig_der_out` are the same as for
// `cbmpc_ecdsa_mp_sign_additive_using_protocol`.
cbmpc_error_t cbmpc_ecdsa_mp_sign_ac_using_protocol(const cbmpc_mp_job_t* job, cmem_t ac_key_blob,
                                                    const cbmpc_access_structure_t* access_structure, cmem_t msg_hash,
                                                    int32_t sig_receiver, uint32_t protocol, cmem_t* sig_der_out);

// Compute compressed public key for a key blob (SEC1 compressed point).
//
// Ownership:
// - On success, `out_pub_key->data` is allocated by the library and must be
//   freed with `cbmpc_cmem_free(*out_pub_key)`.
// - On failure, `*out_pub_key` is set to `{NULL, 0}`.
cbmpc_error_t cbmpc_ecdsa_mp_get_public_key_compressed(cmem_t key_blob, cmem_t* out_pub_key);

// ---------------------------------------------------------------------------
// Key blob manipulation (private share backup / restore)
// ---------------------------------------------------------------------------

// Get this party's share public point (Qi) from a key blob, returning SEC1
// compressed point encoding.
//
// Ownership:
// - On success, `out_public_share->data` is allocated by the library and must be
//   freed with `cbmpc_cmem_free(*out_public_share)`.
// - On failure, `*out_public_share` is set to `{NULL, 0}`.
cbmpc_error_t cbmpc_ecdsa_mp_get_public_share_compressed(cmem_t key_blob, cmem_t* out_public_share);

// Detach a key blob into a public blob + fixed-length private scalar.
//
// Ownership:
// - On success, `out_public_key_blob->data` and `out_private_scalar_fixed->data` are
//   allocated by the library and must be freed with `cbmpc_cmem_free(...)`.
// - On failure, outputs are set to `{NULL, 0}`.
cbmpc_error_t cbmpc_ecdsa_mp_detach_private_scalar(cmem_t key_blob, cmem_t* out_public_key_blob,
                                                   cmem_t* out_private_scalar_fixed);

// Attach a fixed-length private scalar into a public key blob, validating it
// against the expected public share point.
//
// Ownership:
// - On success, `out_key_blob->data` is allocated by the library and must be
//   freed with `cbmpc_cmem_free(*out_key_blob)`.
// - On failure, `*out_key_blob` is set to `{NULL, 0}`.
cbmpc_error_t cbmpc_ecdsa_mp_attach_private_scalar(cmem_t public_key_blob, cmem_t private_scalar_fixed,
                                                   cmem_t public_share_compressed, cmem_t* out_key_blob);

#ifdef __cplusplus
}
#endif
