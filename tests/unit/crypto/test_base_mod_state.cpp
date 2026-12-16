#include <gtest/gtest.h>

#include <cbmpc/internal/core/log.h>
#include <cbmpc/internal/crypto/base.h>

#include "utils/test_macros.h"

using namespace coinbase;
using namespace coinbase::crypto;

namespace {

TEST(Mod, BarrettInitializationIsOneShot) {
  dylog_disable_scope_t no_log_err;
  mod_t barrett;
  barrett.init_barrett(100);
  EXPECT_TRUE(barrett.barrett_is_initialized());
  EXPECT_FALSE(barrett.is_valid());
  EXPECT_EQ(barrett.mod(bn_t(250)), 50);

  EXPECT_CB_ASSERT(barrett.init_barrett(101), "modulus already initialized");
  EXPECT_EQ(barrett.value(), 100);
  EXPECT_FALSE(barrett.is_valid());
  EXPECT_EQ(barrett.mod(bn_t(250)), 50);

  mod_t odd(37);
  EXPECT_CB_ASSERT(odd.init_barrett(101), "modulus already initialized");
  EXPECT_EQ(odd.value(), 37);
  EXPECT_TRUE(odd.is_valid());
  EXPECT_EQ(odd.pow(2, 6), 27);
}

TEST(Mod, CopyAssignmentPreservesMontgomeryState) {
  dylog_disable_scope_t no_log_err;
  const mod_t barrett(100);
  mod_t reused(37);
  reused = barrett;
  EXPECT_EQ(reused.value(), 100);
  EXPECT_FALSE(reused.is_valid());
  EXPECT_TRUE(reused.barrett_is_initialized());
  EXPECT_EQ(reused.mod(bn_t(250)), 50);
  EXPECT_CB_ASSERT(reused.pow(2, 6), "Montgomery context required");

  mod_t fresh;
  fresh = barrett;
  EXPECT_FALSE(fresh.is_valid());
  EXPECT_EQ(fresh.mod(bn_t(250)), 50);

  const mod_t odd(101);
  reused = odd;
  EXPECT_TRUE(reused.is_valid());
  EXPECT_EQ(reused.pow(2, 6), 64);

  const mod_t empty;
  reused = empty;
  EXPECT_FALSE(reused.is_valid());
  EXPECT_FALSE(reused.barrett_is_initialized());
  EXPECT_EQ(reused.value(), 0);
}

TEST(Mod, PublicModulusValidationRejectsNegativeWithoutVartime) {
  ASSERT_FALSE(is_vartime_scope());
  EXPECT_FALSE(mod_t::is_valid_modulus(-3));
  EXPECT_FALSE(mod_t::is_valid_modulus(-(bn_t(1) << 300)));
  EXPECT_FALSE(mod_t::is_valid_modulus(0));
  EXPECT_FALSE(mod_t::is_valid_modulus(1));
  EXPECT_FALSE(mod_t::is_valid_modulus(2));
  EXPECT_TRUE(mod_t::is_valid_modulus(37));
  EXPECT_FALSE(is_vartime_scope());
}

}  // namespace
