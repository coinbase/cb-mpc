#pragma once

#include <stdint.h>
#include <vector>

#include <cbmpc/api/curve.h>
#include <cbmpc/core/access_structure.h>
#include <cbmpc/core/buf.h>
#include <cbmpc/core/error.h>
#include <cbmpc/core/job.h>

// All the functions have two versions: additive and ac. Additive means that the
// sharing is additive, while ac means that the sharing is according to a given access structure.
//
// Security note: key blobs contain private key-share material. See
// SECURE_USAGE.md for blob confidentiality, integrity, and trust-boundary
// requirements.
//
// Signing protocol selection:
// - The default ECDSA-MP signer is cb-DKLs (`signing_protocol::cb_dkls`).
// - Existing `sign_additive()` / `sign_ac()` calls therefore use cb-DKLs after upgrade.
// - Mixed-version deployments must explicitly select `signing_protocol::hlnr` on upgraded
//   parties so they remain wire-compatible with peers still running the legacy HLNR signer.
// - Key blobs are protocol-neutral: the same additive/AC key material can be used with either
//   signing protocol. There is no key-migration step.
namespace coinbase::api::ecdsa_mp {

// Stable public protocol selector. Numeric values are part of the C ABI.
//
// Curve support:
// - `cb_dkls`: `curve_id::p256` and `curve_id::secp256k1`.
// - `hlnr`: `curve_id::secp256k1` only. HLNR needs constant-time elliptic-curve point
//   addition, which the P-256 backend does not provide. Selecting `hlnr` with a P-256 key
//   returns `E_BADARG` on every party before any protocol message is sent.
enum class signing_protocol : uint32_t {
  cb_dkls = 1,
  hlnr = 2,
};

// Run the multi-party key generation protocol.
//
// The output `key_blob` is a versioned, opaque byte string that can be persisted
// by the caller and used in other API calls.
//
// Supported curves: `curve_id::p256`, `curve_id::secp256k1`. P-256 keys can sign only
// with the cb-DKLs signer (see `signing_protocol`).
error_t dkg_additive(const job_mp_t& job, curve_id curve, buf_t& key_blob, buf_t& sid);

// Run the multi-party key generation protocol with a general access
// structure.
//
// Notes:
// - This is an n-party protocol: **all** parties in
//   `job.party_names` must be online and participate.
// - Only the provided `quorum_party_names` actively contribute to the generated
//   key shares.
// - The output key blob represents an access-structure key share and
//   is not directly usable with `sign_additive()`. Use `sign_ac()` to sign with an online
//   quorum (it derives additive shares internally).
// - `sid` receives the session id derived by the protocol. Any previous
//   contents are discarded.
//
// Supported curves: `curve_id::p256`, `curve_id::secp256k1`. P-256 keys can sign only
// with the cb-DKLs signer (see `signing_protocol`).
error_t dkg_ac(const job_mp_t& job, curve_id curve, buf_t& sid, const access_structure_t& access_structure,
               const std::vector<std::string_view>& quorum_party_names, buf_t& key_blob);

// Refresh an existing key share set, producing a new key share.
//
// `sid` is an in/out session id used by the refresh protocol. Callers may pass
// an empty buffer to let the protocol derive one.
//
// `new_key_blob` may be the same buffer as `key_blob` (in-place refresh). On error,
// `new_key_blob` is left empty, unless it overlaps `key_blob`; then it is left
// unchanged so the caller keeps the old share.
error_t refresh_additive(const job_mp_t& job, buf_t& sid, mem_t key_blob, buf_t& new_key_blob);

// Refresh an existing key share set using the access-structure refresh protocol.
//
// Notes:
// - See `dkg_ac` for protocol participation semantics.
// - The output key blob represents an access-structure key share and
//   is not directly usable with `sign_additive()`. Use `sign_ac()` to sign with an online
//   quorum (it derives additive shares internally).
// - `sid` receives the session id derived by the protocol. Any previous
//   contents are discarded.
// - The storage referenced by `key_blob` must not overlap `sid`. On overlap,
//   the function returns `E_BADARG` without modifying either output.
// - `new_key_blob` may be the same buffer as `key_blob` (in-place refresh). On any
//   other error, `new_key_blob` is left empty, unless it overlaps `key_blob`; then
//   it is left unchanged so the caller keeps the old share.
error_t refresh_ac(const job_mp_t& job, buf_t& sid, mem_t key_blob, const access_structure_t& access_structure,
                   const std::vector<std::string_view>& quorum_party_names, buf_t& new_key_blob);

// Change the access structure protecting a threshold DKG key without changing
// its public key.
//
// `job.party_names` must be exactly the union of `quorum_party_names` and the
// leaves of `new_access_structure`. The active parties must satisfy
// `old_access_structure` and contain only its leaves.
//
// Parties that are leaves of `old_access_structure` must provide their
// `old_key_blob`. New-only parties pass an empty blob. The function returns a
// new key blob on parties in `new_access_structure`; active old-only parties
// receive an empty `new_key_blob`. `sid` is output on every participating
// party.
// `sid`, `new_key_blob`, and the storage referenced by `old_key_blob` must not
// overlap. On overlap, the function returns `E_BADARG` without modifying either output.
//
// Supported curves: `curve_id::p256`, `curve_id::secp256k1`.
error_t change_ac(const job_mp_t& job, curve_id curve, buf_t& sid, mem_t old_key_blob,
                  const access_structure_t& old_access_structure, const access_structure_t& new_access_structure,
                  const std::vector<std::string_view>& quorum_party_names, buf_t& new_key_blob);

// Sign a message with ECDSA-MP (default: cb-DKLs) and output signature on `sig_receiver`.
//
// Output signature is DER encoded.
//
// Note: the underlying protocol returns the signature only on `sig_receiver`. On
// other parties, `sig_der` may be left empty on success.
// On any error, `sig_der` is cleared.
error_t sign_additive(const job_mp_t& job, mem_t key_blob, mem_t msg, party_idx_t sig_receiver, buf_t& sig_der);

// Sign a message with an explicitly selected ECDSA-MP signing protocol and output the
// DER-encoded signature on `sig_receiver`.
//
// Unknown protocol values are rejected with `E_BADARG`. All parties in a signing session
// must select the same protocol before the MPC call begins; there is no in-protocol
// negotiation or fallback. Key blobs are protocol-neutral, so the same blob works with
// either protocol.
//
// `signing_protocol::hlnr` supports only secp256k1 keys; with a P-256 key it returns
// `E_BADARG` without starting the MPC protocol.
//
// `sig_der` is cleared on entry and stays empty on any error. The signature is returned
// only on `sig_receiver`; on other parties, `sig_der` may be left empty on success.
error_t sign_additive_using_protocol(const job_mp_t& job, mem_t key_blob, mem_t msg, party_idx_t sig_receiver,
                                     signing_protocol protocol, buf_t& sig_der);

// Sign a message with ECDSA-MP using an access-structure key share (from
// `dkg_ac` / `refresh_ac` / `change_ac`). Default protocol: cb-DKLs.
//
// This API first derives an additive-share signing key for the **online** signing
// parties in `job.party_names` and then runs the selected signing protocol among
// those parties.
//
// Notes:
// - Unlike `dkg_ac` / `refresh_ac`, `sign_ac` only requires the parties in
//   `job.party_names` to be online and participate.
// - Output semantics match `sign_additive()`: the signature is returned only on
//   `sig_receiver`. On other parties, `sig_der` may be left empty on success.
// - On any error, `sig_der` is cleared.
error_t sign_ac(const job_mp_t& job, mem_t ac_key_blob, const access_structure_t& access_structure, mem_t msg,
                party_idx_t sig_receiver, buf_t& sig_der);

// Sign a message with an access-structure key share, using an explicitly selected ECDSA-MP
// signing protocol.
//
// Behaves like `sign_ac()`, except that the signing protocol is chosen by `protocol`
// instead of defaulting to cb-DKLs. Protocol selection rules and `sig_der` semantics are
// the same as for `sign_additive_using_protocol()`, including the
// secp256k1-only restriction for `signing_protocol::hlnr`.
error_t sign_ac_using_protocol(const job_mp_t& job, mem_t ac_key_blob, const access_structure_t& access_structure,
                               mem_t msg, party_idx_t sig_receiver, signing_protocol protocol, buf_t& sig_der);

// Get the compressed public key from a key blob (SEC1 compressed point).
//
// This is the same encoding as `ecdsa_2p::get_public_key_compressed`.
error_t get_public_key_compressed(mem_t key_blob, buf_t& pub_key);

// ---------------------------------------------------------------------------
// Key blob manipulation (private share backup / restore)
// ---------------------------------------------------------------------------

// Get this party's share public point (Qi) from a key blob, returning SEC1
// compressed point encoding.
//
// This is useful for verifiable backup schemes like PVE, where a scalar x can be
// verified against its corresponding curve point Q = x*G.
//
// Notes:
// - Works for both additive (v1) and access-structure (v2) ECDSA-MP key blobs.
// - This can be called on a blob produced by `detach_private_scalar` since Qi_self
//   remains present in the key blob even after redaction.
error_t get_public_share_compressed(mem_t key_blob, buf_t& out_public_share_compressed);

// Detach the private scalar share from a key blob, producing:
// - a "public" key blob with its private scalar wiped, and
// - the private scalar x encoded as a fixed-length big-endian buffer.
//
// The public blob is safe to persist as public-only material, but is not usable
// for signing/refresh until restored with `attach_private_scalar`.
//
// Output:
// - `out_private_scalar_fixed` length equals the curve order size in bytes
//   (e.g., 32 bytes for secp256k1/p256).
error_t detach_private_scalar(mem_t key_blob, buf_t& out_public_key_blob, buf_t& out_private_scalar_fixed);

// Restore a full key blob by attaching a fixed-length private scalar x into a
// public key blob (produced by `detach_private_scalar`).
//
// This validates that x matches the key blob by checking:
// - `public_share_compressed` matches the blob's Qi_self, and
// - x*G == Qi_self.
//
// Input:
// - `private_scalar_fixed` must be a fixed-length big-endian scalar encoding with
//   length equal to the curve order size in bytes.
// - `public_share_compressed` must be the SEC1 compressed point encoding of
//   this party's share public point (Qi_self), e.g. from `get_public_share_compressed`.
error_t attach_private_scalar(mem_t public_key_blob, mem_t private_scalar_fixed, mem_t public_share_compressed,
                              buf_t& out_key_blob);

}  // namespace coinbase::api::ecdsa_mp
