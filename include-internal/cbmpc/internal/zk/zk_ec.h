#pragma once

#include <cbmpc/internal/crypto/base.h>
#include <cbmpc/internal/zk/fischlin.h>

namespace coinbase::zk {

struct uc_dl_t {
  uc_dl_t() : params{32, 4, 9} {}

  fischlin_params_t params;
  std::vector<ecc_point_t> A;
  std::vector<int> e;
  std::vector<bn_t> z;
  void convert(coinbase::converter_t& c) { c.convert(params, A, e, z); }

  /**
   * @specs:
   * - zk-proofs-spec | Prove-UC-ZK-DL-1P
   */
  void prove(const ecc_point_t& Q, const bn_t& w, mem_t session_id, uint64_t aux);

  /**
   * @specs:
   * - zk-proofs-spec | Verify-UC-ZK-DL-1P
   */
  error_t verify(const ecc_point_t& Q, mem_t session_id, uint64_t aux) const;
};

struct uc_batch_dl_finite_difference_impl_t {
  fischlin_params_t params;
  std::vector<ecc_point_t> R;
  std::vector<int> e;
  std::vector<bn_t> z;

  void convert(coinbase::converter_t& c) { c.convert(params, R, e, z); }

  /**
   * @specs:
   * - zk-proofs-spec | Prove-UC-ZK-Batch-DL-1P
   *
   * @notes: with dedicated optimization and the optimization for Step 3 of the prover
   */
  void prove(const std::vector<ecc_point_t>& Q, const std::vector<bn_t>& w, mem_t session_id, uint64_t aux);

  /**
   * @specs:
   * - zk-proofs-spec | Verify-UC-ZK-Batch-DL-1P
   *
   * @notes: with dedicated optimization and the optimization for Step 3 of the prover
   */
  error_t verify(const std::vector<ecc_point_t>& Q, mem_t session_id, uint64_t aux) const;

  template <typename BN>
  struct matrix_sum_impl_t {
   public:
    matrix_sum_impl_t(int n) : offset((n + 1) / 2), data(n + 3, std::vector<BN>(n + 1)) {}
    const std::vector<BN>& operator[](int i) const { return data[i + offset]; }
    std::vector<BN>& operator[](int i) { return data[i + offset]; }

   private:
    int offset;
    std::vector<std::vector<BN>> data;
  };
  using matrix_sum_t = matrix_sum_impl_t<bn_t>;

  template <typename BN>
  struct vector_sum_impl_t {
   public:
    vector_sum_impl_t(int n, int t) : offset((n + 1) / 2) { data.reserve(size_t(1) << t); }
    const BN& operator[](int i) const { return data[size_t(i + offset)]; }
    BN& operator[](int i) {
      size_t idx = size_t(i + offset);
      if (idx >= data.size()) data.resize(idx + 1);
      return data[idx];
    }

   private:
    int offset;
    std::vector<BN> data;
  };
  using vector_sum_t = vector_sum_impl_t<bn_t>;
};
using uc_batch_dl_t = uc_batch_dl_finite_difference_impl_t;

struct dh_t {
  bn_t e, z;
  void convert(coinbase::converter_t& converter) { converter.convert(e, z); }

  /**
   * @specs:
   * - zk-proofs-spec | Prove-ZK-DH-1P
   */
  void prove(const ecc_point_t& Q, const ecc_point_t& A, const ecc_point_t& B, const bn_t& w, mem_t session_id,
             uint64_t aux);

  /**
   * @specs:
   * - zk-proofs-spec | Verify-ZK-DH-1P
   */
  error_t verify(const ecc_point_t& Q, const ecc_point_t& A, const ecc_point_t& B, mem_t session_id,
                 uint64_t aux) const;
};

}  // namespace coinbase::zk
