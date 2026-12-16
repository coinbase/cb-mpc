
#include <cbmpc/internal/protocol/random_vole.h>

namespace coinbase::mpc {

// OT-RVOLE-0-P2toP1-1P (vole-spec Section 1.1).
error_t ot_rvole_2p_t::step0_P2_to_P1(mem_t sid, msg0_t& msg0) {
  error_t rv = 0;
  this->sid = sid;

  // Step 1. Keep only msgS->R hash in state.
  buf_t EOT = mem_t::from_string("EOT");
  if (rv = ot.step1_S2R(l_ot, kappa_c, sid + EOT, msg0)) return rv;
  this->msg0_hash = msg0.hash();
  return 0;
}

// OT-RVOLE-1-P1toP2-1P (vole-spec Section 1.2).
error_t ot_rvole_2p_t::step1_P1_to_P2(const msg0_t& msg0, mem_t sid, const mod_t& q, bn_t& a_in, msg1_t& msg1) {
  error_t rv = 0;
  this->q = q;
  this->sid = sid;
  bool is_batch_mode = batch_mode();

  a_in = 0;  // Step 2
  if (!is_batch_mode) {
    alpha = crypto::gen_random_bits(l_ot);  // Step 3(a)
  }
  g.resize(l_ot);  // Step 5

  for (int j = 0; j < l_ot; j++) {
    g[j] = bn_t::rand(q);  // Step 3(b)
    bn_t selected_g;
    selected_g.cnd_assign_256bit(alpha[j], g[j]);
    MODULO(q) a_in += selected_g;  // Step 3(c)
  }
  msg1.g = g;

  if (!is_batch_mode) {
    // Step 6.
    buf_t EOT = mem_t::from_string("EOT");
    if (rv = ot.step2_R2S(msg0, alpha, kappa_c, sid + EOT, y, msg1.ot_msg2)) return rv;
    msg0_hash = msg0.hash();
    msg1_hash = msg1.ot_msg_hash();
  }
  return 0;
}

// OT-RVOLE-ExpandLabels-1P, Step 1: SHA256("Fixed-key AES for OT-RVOLE-ExpandLabels-1P")
// truncated to the 128-bit AES key length.
static const uint8_t fixed_ot_vole_aes_key[16] = {0x17, 0xb6, 0x58, 0x78, 0x4f, 0x16, 0xaf, 0xbc,
                                                  0x74, 0x94, 0x19, 0x4e, 0xfc, 0x9a, 0xa4, 0xa7};

// Owns the fixed-key AES context for the lifetime of the thread. Deriving from
// crypto::evp_cipher_ctx_t gives the context an owner, so it is released at thread
// exit instead of leaking one context per thread that performs label expansion.
struct ot_vole_aes_ctx_t : public crypto::evp_cipher_ctx_t {
  ot_vole_aes_ctx_t() {
    cb_assert(0 < EVP_EncryptInit(ctx, EVP_aes_128_ecb(), fixed_ot_vole_aes_key, NULL));
    cb_assert(0 < EVP_CIPHER_CTX_set_padding(ctx, 0));
  }
};

static thread_local ot_vole_aes_ctx_t ot_vole_aes_ctx;

static buf_t sid_with_label(mem_t sid, const char* label) { return sid + mem_t::from_string(label); }

// Step 2: l_B = ceil((log2(q) + kappa_c) / kappa_c). For supported 256-bit q and kappa_c=128, l_B=3.
static constexpr int ot_vole_l_b = 3;
static constexpr int ot_vole_aes_block_size = 16;
static constexpr int ot_vole_expand_bytes = ot_vole_l_b * ot_vole_aes_block_size;

// OT-RVOLE-ExpandLabels-1P (vole-spec Section 1.5).
static std::vector<bn_t> make_beta(mem_t y, int count, const mod_t& q) {
  cb_assert(y.size == 16);
  cb_assert(q.get_bits_count() <= 2 * SEC_P_COM);

  buf128_t y_value = buf128_t::load(y);
  std::vector<bn_t> r(count);

  buf128_t c[ot_vole_l_b];
  buf128_t temp[ot_vole_l_b];
  int ctr = 1;
  for (int i = 0; i < count; i++) {
    for (int block = 0; block < ot_vole_l_b; block++) {
      c[block] = y_value ^ buf128_t::make(ctr++);
      temp[block] = c[block];
    }

    int out_size = 0;
    cb_assert(0 < EVP_EncryptUpdate(ot_vole_aes_ctx.ctx, (uint8_t*)temp, &out_size, (const uint8_t*)temp,
                                    ot_vole_expand_bytes));
    cb_assert(out_size == ot_vole_expand_bytes);
    for (int block = 0; block < ot_vole_l_b; block++) temp[block] ^= c[block];

    // Step 4: the 384-bit string alpha_1 || alpha_2 || alpha_3, read as a big-endian integer, reduced mod q.
    // For a 256-bit q, mod_t reduces this with the fixed-width Barrett kernel.
    r[i] = q.mod(bn_t::from_bin(mem_t((const uint8_t*)temp, ot_vole_expand_bytes)));
  }

  // y_value, c and temp hold the secret OT label and values derived from it; wipe them.
  coinbase::secure_bzero(reinterpret_cast<byte_ptr>(&y_value), int(sizeof(y_value)));
  coinbase::secure_bzero(reinterpret_cast<byte_ptr>(c), int(sizeof(c)));
  coinbase::secure_bzero(reinterpret_cast<byte_ptr>(temp), int(sizeof(temp)));
  return r;
}

// OT-RVOLE-2-P2toP1-1P (vole-spec Section 1.3).
error_t ot_rvole_2p_t::step2_P2_to_P1(const msg1_t& msg1, const mod_t& q, const std::vector<bn_t>& b_in,
                                      std::vector<bn_t>& b_out, msg2_t& msg2) {
  error_t rv = 0;
  g = msg1.g;
  if (int(g.size()) != l_ot) return rv = coinbase::error(E_BADARG, "wrong g size");
  int n = int(b_in.size());
  // Not a spec step: g_j is peer-supplied and mod_t arithmetic requires reduced operands.
  for (const bn_t& g_j : g) {
    if (!q.is_in_range(g_j)) return rv = coinbase::error(E_CRYPTO, "g[j] is out of range");
  }
  for (const bn_t& b : b_in) {
    if (!q.is_in_range(b)) return rv = coinbase::error(E_BADARG, "b_in is out of range");
  }

  bool is_batch_mode = batch_mode();

  if (!is_batch_mode) {
    // Step 4.
    if (rv = ot.output_S(msg1.ot_msg2, y0, y1)) return rv;
  }

  // Step 5.
  std::vector<std::vector<bn_t>> beta0(l_ot), beta1(l_ot);
  for (int j = 0; j < l_ot; j++) {
    beta0[j] = make_beta(y0[j], n + rho, q);
    beta1[j] = make_beta(y1[j], n + rho, q);
  }

  // Steps 6-7.
  std::vector<bn_t> b_hat(rho);
  for (int k = 0; k < rho; k++) {
    b_hat[k] = bn_t::rand(q);
  }

  auto& b_tilde = msg2.b_tilde;
  b_tilde.resize(l_ot);

  // Steps 8-9.
  for (int j = 0; j < l_ot; j++) {
    b_tilde[j].resize(n + rho);

    for (int i = 0; i < n; i++) {
      MODULO(q) b_tilde[j][i] = beta0[j][i] - beta1[j][i] + b_in[i];
    }

    for (int k = 0; k < rho; k++) {
      MODULO(q) b_tilde[j][n + k] = beta0[j][n + k] - beta1[j][n + k] + b_hat[k];
    }
  }
  beta1.clear();

  if (!is_batch_mode) {
    msg1_hash = msg1.ot_msg_hash();
  }
  // Step 10: transcript-bound Fiat-Shamir challenge Theta.
  std::vector<bn_t> theta =
      crypto::ro::hash_numbers(b_tilde, msg0_hash, msg1_hash, sid_with_label(sid, "Theta")).count(n * rho).mod(q);

  auto& eta = msg2.eta;
  eta.resize(rho);

  // Steps 11-12.
  for (int k = 0; k < rho; k++) {
    bn_t e = b_hat[k];
    for (int i = 0; i < n; i++) {
      MODULO(q) e += theta[i * rho + k] * b_in[i];
    }
    eta[k] = e;
  }

  // Steps 13-15: compute each mu_{j,k} and feed it straight into ro-hash-string with the same OT transcript
  // binding. mu is secret-dependent, so every element is hashed as exactly 32 bytes (the mu block has a fixed
  // total length, so it needs no length prefix).
  crypto::ro::hash_string_t mu_hash_state;
  for (int j = 0; j < l_ot; j++) {
    for (int k = 0; k < rho; k++) {
      bn_t mu = beta0[j][n + k];
      for (int i = 0; i < n; i++) {
        MODULO(q) mu += theta[i * rho + k] * beta0[j][i];
      }
      mu.update_hash_256bit(mu_hash_state);
    }
  }
  mu_hash_state.encode_and_update(msg0_hash, msg1_hash, sid_with_label(sid, "mu"));
  msg2.mu_hash = mu_hash_state.bitlen(2 * kappa_c);

  b_out.resize(n);

  // Steps 16-17.
  for (int i = 0; i < n; i++) {
    bn_t b256_out = 0;
    for (int j = 0; j < l_ot; j++) {
      MODULO(q) b256_out -= g[j] * beta0[j][i];
    }
    b_out[i] = b256_out;
  }

  return 0;
}

// OT-RVOLE-3-P1Output-1P (vole-spec Section 1.4).
error_t ot_rvole_2p_t::output_P1(const msg2_t& msg2, int n, std::vector<bn_t>& a_out) const {
  error_t rv = 0;
  const auto& eta = msg2.eta;
  const auto& b_tilde = msg2.b_tilde;

  if (int(eta.size()) != rho) return rv = coinbase::error(E_BADARG, "wrong eta size");
  if (int(b_tilde.size()) != l_ot) return rv = coinbase::error(E_BADARG, "wrong b_tilde size");
  for (int j = 0; j < l_ot; j++) {
    if (int(b_tilde[j].size()) != n + rho) return rv = coinbase::error(E_BADARG, "wrong b_tilde[j] size");
    // Not a spec step: b_tilde is peer-supplied and mod_t arithmetic requires reduced operands.
    for (const bn_t& b : b_tilde[j]) {
      if (!q.is_in_range(b)) return rv = coinbase::error(E_CRYPTO, "b_tilde[j] is out of range");
    }
  }
  // Step 3.
  for (int k = 0; k < rho; k++) {
    if (!q.is_in_range(eta[k])) return rv = coinbase::error(E_CRYPTO, "eta[k] is out of range");
  }

  std::vector<std::vector<bn_t>> beta(l_ot);

  // Steps 4-5.
  for (int j = 0; j < l_ot; j++) {
    beta[j] = make_beta(y[j], n + rho, q);
  }

  // Step 6: recompute Theta from b_tilde and the same OT transcript binding.
  std::vector<bn_t> theta =
      crypto::ro::hash_numbers(b_tilde, msg0_hash, msg1_hash, sid_with_label(sid, "Theta")).count(n * rho).mod(q);

  std::vector<std::vector<bn_t>> d_bar(l_ot);
  std::vector<std::vector<bn_t>> d_hat(l_ot);

  // Step 7.
  for (int j = 0; j < l_ot; j++) {
    d_bar[j].resize(n);

    for (int i = 0; i < n; i++) {
      bn_t selected_b_tilde;
      selected_b_tilde.cnd_assign_256bit(alpha[j], b_tilde[j][i]);
      MODULO(q) d_bar[j][i] = beta[j][i] + selected_b_tilde;
    }

    d_hat[j].resize(rho);

    for (int k = 0; k < rho; k++) {
      bn_t selected_b_tilde;
      selected_b_tilde.cnd_assign_256bit(alpha[j], b_tilde[j][n + k]);
      MODULO(q) d_hat[j][k] = beta[j][n + k] + selected_b_tilde;
    }
  }

  // Steps 8-11. Reconstruct mu' for P2/Bob's consistency check, hashing each element as it is computed
  // (fixed 32 bytes, as on P2's side).
  crypto::ro::hash_string_t mu_hash_state;
  for (int j = 0; j < l_ot; j++) {
    for (int k = 0; k < rho; k++) {
      bn_t mu = d_hat[j][k];
      for (int i = 0; i < n; i++) {
        MODULO(q) mu += theta[i * rho + k] * d_bar[j][i];
      }
      bn_t selected_eta;
      selected_eta.cnd_assign_256bit(alpha[j], eta[k]);
      MODULO(q) mu -= selected_eta;
      mu.update_hash_256bit(mu_hash_state);
    }
  }
  mu_hash_state.encode_and_update(msg0_hash, msg1_hash, sid_with_label(sid, "mu"));
  const buf_t mu_hash = mu_hash_state.bitlen(2 * kappa_c);

  if (mu_hash != msg2.mu_hash) return rv = coinbase::error(E_CRYPTO);

  a_out.resize(n);

  // Steps 12-13.
  for (int i = 0; i < n; i++) {
    bn_t a256_out = 0;
    for (int j = 0; j < l_ot; j++) {
      MODULO(q) a256_out += g[j] * d_bar[j][i];
    }
    a_out[i] = a256_out;
  }

  return 0;
}

}  // namespace coinbase::mpc
