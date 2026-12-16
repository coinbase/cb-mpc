#include <climits>

#include <cbmpc/internal/protocol/pve_ac.h>

using namespace coinbase::crypto;

namespace coinbase::mpc {

static const int pve_ac_seed_size = coinbase::bits_to_bytes(SEC_P_COM);
static const int pve_ac_seed_pair_size = 2 * pve_ac_seed_size;

// Also protect full/internal API callers, which may bypass the public batch checks.
static error_t batch_byte_size(ecurve_t curve, size_t count, int& bytes) {
  if (count == 0) return coinbase::error(E_BADARG, "batch_count must be positive");
  if (count > coinbase::converter_t::MAX_CONTAINER_ELEMENTS) return coinbase::error(E_RANGE, "batch too large");
  if (!curve.valid()) return coinbase::error(E_BADARG, "invalid curve");
  const int width = curve.size();
  if (width <= 0 || count > static_cast<size_t>(INT_MAX / width))
    return coinbase::error(E_RANGE, "batch byte size overflow");
  bytes = static_cast<int>(count) * width;
  return SUCCESS;
}

static error_t batch_to_bin(ecurve_t curve, const std::vector<bn_t>& x, buf_t& bin) {
  int bytes = 0;
  if (const error_t rv = batch_byte_size(curve, x.size(), bytes)) return rv;
  int batch_size = int(x.size());
  int curve_size = curve.size();
  bin.resize(bytes);
  for (int j = 0; j < batch_size; j++) x[j].to_bin(bin.range(j * curve_size, curve_size));
  return SUCCESS;
}

static error_t batch_from_bin(ecurve_t curve, int batch_size, mem_t bin, std::vector<bn_t>& x) {
  int bytes = 0;
  if (const error_t rv = batch_byte_size(curve, batch_size, bytes)) return rv;
  int curve_size = curve.size();
  if (bin.size != bytes) return coinbase::error(E_CRYPTO);
  x.resize(batch_size);
  for (int j = 0; j < batch_size; j++) x[j] = bn_t::from_bin(bin.range(j * curve_size, curve_size));
  return SUCCESS;
}

error_t ec_pve_ac_t::encrypt_row(const pve_base_pke_i& base_pke, const ss::ac_t& ac, const pks_t& ac_pks, mem_t L,
                                 ecurve_t curve, mem_t seed, mem_t plain, buf_t& c,
                                 std::vector<ciphertext_adapter_t>& quorum_c) const {
  error_t rv = UNINITIALIZED_ERROR;
  if (seed.size != pve_ac_seed_size) return coinbase::error(E_CRYPTO);
  const mod_t& q = curve.order();
  crypto::drbg_aes_ctr_t drbg(seed);
  bn_t K = drbg.gen_bn(q);

  std::map<std::string, bn_t> K_shares = ac.share(curve.order(), K, &drbg);
  for (const auto& [path, pub_key_ptr] : ac_pks) {
    ciphertext_adapter_t item;
    buf_t ct_ser;
    if (rv = base_pke.encrypt(pub_key_ptr, L, K_shares[path].to_bin(), drbg.gen(32), ct_ser)) return rv;
    item.ct_ser = ct_ser;
    quorum_c.push_back(std::move(item));
  }

  buf_t k_and_iv = crypto::ro::hash_string(K, L).bitlen(256 + iv_bitlen);
  mem_t k_aes = k_and_iv.take(32);
  mem_t iv = k_and_iv.skip(32);

  crypto::aes_gcm_t::encrypt(k_aes, iv, L, tag_size, plain, c);
  return SUCCESS;
}

error_t ec_pve_ac_t::encrypt_row0(const pve_base_pke_i& base_pke, const ss::ac_t& ac, const pks_t& ac_pks, mem_t L,
                                  ecurve_t curve, mem_t r0_1, mem_t r0_2, int batch_size, std::vector<bn_t>& x0,
                                  buf_t& c0, std::vector<ciphertext_adapter_t>& quorum_c0) const {
  if (r0_1.size != pve_ac_seed_size) return coinbase::error(E_CRYPTO);
  const mod_t& q = curve.order();
  x0.resize(batch_size);
  crypto::drbg_aes_ctr_t drbg(r0_1);
  for (int j = 0; j < batch_size; j++) x0[j] = drbg.gen_bn(q);
  return encrypt_row(base_pke, ac, ac_pks, L, curve,
                     r0_2,      // seed
                     r0_1,      // plain
                     c0,        // output
                     quorum_c0  // output
  );
}

error_t ec_pve_ac_t::encrypt_row1(const pve_base_pke_i& base_pke, const ss::ac_t& ac, const pks_t& ac_pks, mem_t L,
                                  ecurve_t curve, mem_t r1, mem_t x1_bin, buf_t& c1,
                                  std::vector<ciphertext_adapter_t>& quorum_c1) const {
  return encrypt_row(base_pke, ac, ac_pks, L, curve,
                     r1,        // seed
                     x1_bin,    // plain
                     c1,        // output
                     quorum_c1  // output
  );
}

error_t ec_pve_ac_t::encrypt(const pve_base_pke_i& base_pke, const ss::ac_t& ac, const pks_t& ac_pks, mem_t label,
                             ecurve_t curve, const std::vector<bn_t>& _x) {
  error_t rv = UNINITIALIZED_ERROR;
  int batch_bytes = 0;
  if (rv = batch_byte_size(curve, _x.size(), batch_bytes)) return rv;
  int batch_size = int(_x.size());
  const auto& G = curve.generator();
  const mod_t& q = curve.order();

  std::vector<bn_t> x(batch_size);
  Q.resize(batch_size);
  for (int i = 0; i < batch_size; i++) {
    x[i] = _x[i] % q;
    Q[i] = x[i] * G;
  }
  L = crypto::sha256_t::hash(label, Q);

  std::vector<std::vector<ecc_point_t>> X0(kappa);
  std::vector<std::vector<ecc_point_t>> X1(kappa);
  std::vector<buf_t> c0(kappa);
  std::vector<buf_t> c1(kappa);
  std::vector<std::vector<ciphertext_adapter_t>> quorum_c0(kappa);
  std::vector<std::vector<ciphertext_adapter_t>> quorum_c1(kappa);
  std::vector<buf_t> r0_1(kappa);
  std::vector<buf_t> r0_2(kappa);
  std::vector<buf_t> r1(kappa);

  for (int i = 0; i < kappa; i++) {
    X0[i].resize(batch_size);
    X1[i].resize(batch_size);

    r0_1[i] = crypto::gen_random_bitlen(SEC_P_COM);
    r0_2[i] = crypto::gen_random_bitlen(SEC_P_COM);
    r1[i] = crypto::gen_random_bitlen(SEC_P_COM);

    std::vector<bn_t> x0;
    if (rv = encrypt_row0(base_pke, ac, ac_pks, L, curve, r0_1[i], r0_2[i], batch_size, x0, c0[i], quorum_c0[i]))
      return rv;

    std::vector<bn_t> x1(batch_size);
    for (int j = 0; j < batch_size; j++) MODULO(q) x1[j] = x[j] - x0[j];

    row_t& row = rows[i];
    if (rv = batch_to_bin(curve, x1, row.x_bin)) return rv;
    if (rv = encrypt_row1(base_pke, ac, ac_pks, L, curve, r1[i], row.x_bin, c1[i], quorum_c1[i])) return rv;

    for (int j = 0; j < batch_size; j++) {
      X0[i][j] = x0[j] * G;
      X1[i][j] = Q[j] - X0[i][j];
    }
  }

  b = crypto::ro::hash_string(Q, label, c0, c1, quorum_c0, quorum_c1, X0, X1).bitlen(kappa);

  for (int i = 0; i < kappa; i++) {
    bool bit = b.get_bit(i);
    rows[i].r = bit ? r1[i] : (r0_1[i] + r0_2[i]);  // concat
    rows[i].c = bit ? c0[i] : c1[i];
    rows[i].quorum_c = bit ? quorum_c0[i] : quorum_c1[i];
    if (!bit) rows[i].x_bin.free();  // clear output
  }
  return SUCCESS;
}

error_t ec_pve_ac_t::verify(const pve_base_pke_i& base_pke, const ss::ac_t& ac, const pks_t& ac_pks,
                            const std::vector<ecc_point_t>& Q, mem_t label) const {
  error_t rv = UNINITIALIZED_ERROR;
  if (Q.empty()) return coinbase::error(E_BADARG);
  if (Q.size() > coinbase::converter_t::MAX_CONTAINER_ELEMENTS) return coinbase::error(E_RANGE, "batch too large");
  int batch_size = int(Q.size());

  ecurve_t curve = Q[0].get_curve();
  int batch_bytes = 0;
  if (rv = batch_byte_size(curve, Q.size(), batch_bytes)) return rv;
  const auto& G = curve.generator();
  if (Q.size() != this->Q.size()) return coinbase::error(E_CRYPTO);
  for (int i = 0; i < batch_size; i++) {
    if (rv = curve.check(Q[i])) return coinbase::error(rv, "ec_pve_ac_t::verify: check Q[i] failed");
  }
  if (Q != this->Q) return coinbase::error(E_CRYPTO);

  buf_t L = crypto::sha256_t::hash(label, Q);
  if (L != this->L) return coinbase::error(E_CRYPTO);

  std::vector<std::vector<ecc_point_t>> X0(kappa);
  std::vector<std::vector<ecc_point_t>> X1(kappa);
  std::vector<buf_t> c0(kappa);
  std::vector<buf_t> c1(kappa);
  std::vector<std::vector<ciphertext_adapter_t>> quorum_c0(kappa);
  std::vector<std::vector<ciphertext_adapter_t>> quorum_c1(kappa);

  for (int i = 0; i < kappa; i++) {
    X0[i].resize(batch_size);
    X1[i].resize(batch_size);
    bool bit = b.get_bit(i);
    const row_t& row = rows[i];

    std::vector<bn_t> xb;
    if (bit) {
      c0[i] = row.c;
      quorum_c0[i] = row.quorum_c;
      if (rv = batch_from_bin(curve, batch_size, row.x_bin, xb)) return rv;
      mem_t r1 = row.r;
      if (rv = encrypt_row1(base_pke, ac, ac_pks, L, curve, r1, row.x_bin, c1[i], quorum_c1[i])) return rv;
    } else {
      c1[i] = row.c;
      quorum_c1[i] = row.quorum_c;
      if (row.r.size() != pve_ac_seed_pair_size) return coinbase::error(E_CRYPTO);
      mem_t r0_1 = row.r.take(pve_ac_seed_size);
      mem_t r0_2 = row.r.skip(pve_ac_seed_size);
      if (rv = encrypt_row0(base_pke, ac, ac_pks, L, curve, r0_1, r0_2, batch_size, xb, c0[i], quorum_c0[i])) return rv;
    }

    for (int j = 0; j < batch_size; j++) {
      ecc_point_t Xb = xb[j] * G;
      X1[i][j] = bit ? Xb : Q[j] - Xb;
      X0[i][j] = bit ? Q[j] - Xb : Xb;
    }
  }

  buf128_t b_tag;
  b_tag = crypto::ro::hash_string(Q, label, c0, c1, quorum_c0, quorum_c1, X0, X1).bitlen(SEC_P_COM);
  if (b_tag != b) return coinbase::error(E_CRYPTO);
  return SUCCESS;
}

error_t ec_pve_ac_t::find_quorum_ciphertext(const std::vector<std::string>& sorted_leaves, const std::string& path,
                                            const row_t& row, const ciphertext_adapter_t*& c) {
  auto it = std::find(sorted_leaves.begin(), sorted_leaves.end(), path);
  if (it == sorted_leaves.end()) return coinbase::error(E_NOT_FOUND, "path not found");
  auto index = it - sorted_leaves.begin();

  const auto& quorum_c = row.quorum_c;
  if (index >= quorum_c.size()) return coinbase::error(E_NOT_FOUND, "path not found");
  c = &quorum_c[index];

  return SUCCESS;
}

error_t ec_pve_ac_t::party_decrypt_row(const pve_base_pke_i& base_pke, const ss::ac_t& ac, int row_index,
                                       const std::string& path, pve_keyref_t prv_key, mem_t label,
                                       bn_t& out_share) const {
  error_t rv = UNINITIALIZED_ERROR;
  if (row_index < 0 || row_index >= kappa) return coinbase::error(E_RANGE);
  if (Q.empty()) return coinbase::error(E_BADARG);

  const row_t& row = rows[row_index];

  buf_t L = crypto::sha256_t::hash(label, Q);

  std::set<std::string> leaves = ac.list_leaf_names();
  std::vector<std::string> sorted_leaves(leaves.begin(), leaves.end());

  const ciphertext_adapter_t* c;
  if (rv = find_quorum_ciphertext(sorted_leaves, path, row, c)) return rv;

  buf_t plain;
  if (rv = base_pke.decrypt(prv_key, L, c->ct_ser, plain)) return rv;
  if (plain.size() > Q[0].get_curve().order().get_bin_size()) return coinbase::error(E_CRYPTO);
  out_share = bn_t::from_bin(plain);
  return SUCCESS;
}

error_t ec_pve_ac_t::aggregate_to_restore_row(const pve_base_pke_i& base_pke, const ss::ac_t& ac, int row_index,
                                              mem_t label, const std::map<std::string, bn_t>& quorum_decrypted,
                                              std::vector<bn_t>& x, bool skip_verify, const pks_t& all_ac_pks) const {
  error_t rv = UNINITIALIZED_ERROR;
  if (row_index < 0 || row_index >= kappa) return coinbase::error(E_RANGE);
  if (Q.empty()) return coinbase::error(E_BADARG);
  int batch_bytes = 0;
  if (rv = batch_byte_size(Q[0].get_curve(), Q.size(), batch_bytes)) return rv;

  if (!skip_verify) {
    if (all_ac_pks.empty()) {
      return coinbase::error(E_BADARG, "all_ac_pks is required when skip_verify is false");
    }
    if (rv = verify(base_pke, ac, all_ac_pks, Q, label)) return rv;
  }

  const row_t& row = rows[row_index];

  int batch_size = int(Q.size());
  ecurve_t curve = Q[0].get_curve();
  int curve_size = curve.size();
  const auto& G = curve.generator();
  const mod_t& q = curve.order();

  buf_t L = crypto::sha256_t::hash(label, Q);

  bn_t K;
  if (rv = ac.reconstruct(q, quorum_decrypted, K)) return rv;

  buf_t k_and_iv = crypto::ro::hash_string(K, L).bitlen(256 + iv_bitlen);
  mem_t k_aes = k_and_iv.take(32);
  mem_t iv = k_and_iv.skip(32);

  buf_t decrypted_data;
  if (rv = crypto::aes_gcm_t::decrypt(k_aes, iv, L, tag_size, row.c, decrypted_data)) return rv;

  mem_t seed;
  mem_t x_bin;

  bool bit = b.get_bit(row_index);
  if (bit) {
    x_bin = row.x_bin;
    seed = decrypted_data;
  } else {
    x_bin = decrypted_data;
    if (row.r.size() != pve_ac_seed_pair_size) return coinbase::error(E_CRYPTO);
    seed = row.r.take(pve_ac_seed_size);
  }

  if (x_bin.size != batch_bytes) return coinbase::error(E_CRYPTO);
  if (seed.size != pve_ac_seed_size) return coinbase::error(E_CRYPTO);
  crypto::drbg_aes_ctr_t drbg(seed);
  x.resize(batch_size);
  for (int j = 0; j < batch_size; j++) {
    bn_t x0 = drbg.gen_bn(q);
    bn_t x1 = bn_t::from_bin(x_bin.range(j * curve_size, curve_size));
    MODULO(q) x[j] = x0 + x1;
    if (x[j] * G != Q[j]) return coinbase::error(E_CRYPTO);
  }

  return SUCCESS;
}

}  // namespace coinbase::mpc
