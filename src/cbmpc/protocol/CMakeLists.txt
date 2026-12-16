add_library(cbmpc_protocol OBJECT "")

target_precompile_headers(cbmpc_protocol PUBLIC "${ROOT_DIR}/include-internal/cbmpc/internal/protocol/mpc_job.h")

target_sources(cbmpc_protocol  PRIVATE
  int_commitment.cpp

  mpc_job.cpp

  agree_random.cpp
  ot.cpp
  random_vole.cpp

  pve_base.cpp
  pve.cpp
  pve_batch.cpp
  pve_ac.cpp

  ec_dkg.cpp
  ecdsa_2p.cpp
  ecdsa_mp.cpp
  ecdsa_mp_hlnr.cpp
  ecdsa_mp_cb_dkls.cpp
  schnorr_2p.cpp
  schnorr_mp.cpp
  eddsa.cpp

  hd_tree_bip32.cpp
  hd_keyset_ecdsa_2p.cpp
  hd_keyset_eddsa_2p.cpp
)

target_link_libraries(cbmpc_protocol cbmpc_zk)
