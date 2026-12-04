#pragma once
#include <cbmpc/internal/crypto/base.h>

#include "ot.h"

namespace coinbase::mpc {

// OT-RVOLE-2P from vole-spec, Section 1.
struct ot_rvole_2p_t {
  enum {
    kappa_c = SEC_P_COM,
    l_ot = 1536,  // >=1470 and divisible by 128
    rho = 2,
  };

  buf_t msg0_hash, msg1_hash;

  // OT sender state for OT-RVOLE-0/2 (P2/Bob side).
  ot_protocol_random_sender_ctx_t ot;

  // P1/Alice state: g, alpha, and selected OT labels y. P2/Bob stores y0/y1.
  std::vector<bn_t> g;
  coinbase::bits_t alpha;
  std::vector<buf_t> y, y0, y1;

  bool batch_mode() const { return !y.empty() || !y0.empty(); }

  mod_t q;
  buf_t sid;

  // OT-RVOLE-0 msg0 = msgS->R.
  using msg0_t = ot_protocol_random_sender_ctx_t::msg1_t;

  // OT-RVOLE-1 msg1 = (g, msgR->S).
  struct msg1_t {
    ot_protocol_random_sender_ctx_t::msg2_t ot_msg2;
    std::vector<bn_t> g;
    void convert(coinbase::converter_t& c) { c.convert(ot_msg2, g); }
    // The VOLE random-oracle transcript includes msgR->S, not the whole msg1 tuple.
    buf_t ot_msg_hash() const { return ot_msg2.hash(); }
  };

  // OT-RVOLE-2 msg2 = (b_tilde, eta, muHash).
  struct msg2_t {
    std::vector<std::vector<bn_t>> b_tilde;
    std::vector<bn_t> eta;
    buf_t mu_hash;
    void convert(coinbase::converter_t& c) { c.convert(b_tilde, eta, mu_hash); }
  };

  // vole-spec Section 1.1
  /**
   * @specs:
   * - vole-spec | OT-RVOLE-0-P2toP1-1P
   */
  error_t step0_P2_to_P1(mem_t sid, msg0_t& msg0);

  // vole-spec Section 1.2
  /**
   * @specs:
   * - vole-spec | OT-RVOLE-1-P1toP2-1P
   */
  error_t step1_P1_to_P2(const msg0_t& msg0, mem_t sid, const mod_t& q, bn_t& a_in, msg1_t& msg1);

  // vole-spec Section 1.3
  /**
   * @specs:
   * - vole-spec | OT-RVOLE-2-P2toP1-1P
   */
  error_t step2_P2_to_P1(const msg1_t& msg1, const mod_t& q, const std::vector<bn_t>& b_in, std::vector<bn_t>& b_out,
                         msg2_t& msg2);

  // vole-spec Section 1.4
  /**
   * @specs:
   * - vole-spec | OT-RVOLE-3-P1Output-1P
   */
  error_t output_P1(const msg2_t& msg2, int n, std::vector<bn_t>& a_out) const;
};

}  // namespace coinbase::mpc
