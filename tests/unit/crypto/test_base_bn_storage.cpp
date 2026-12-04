#include <gtest/gtest.h>
#include <utility>
#include <vector>

#include <cbmpc/internal/crypto/base.h>

using namespace coinbase;
using namespace coinbase::crypto;

namespace {

std::vector<bn_t> move_test_values() {
  return {0, 7, -7, (bn_t(1) << 255) + 17, bn_t(1) << 256, -((bn_t(1) << 511) + 29)};
}

TEST(BigNumber, MoveConstructorPreservesValue) {
  for (const bn_t& value : move_test_values()) {
    // Cover both inline limbs and transferred heap storage.
    bn_t source(value);
    bn_t destination(std::move(source));
    EXPECT_EQ(destination, value);
    // Reassign before inspecting the moved-from source; it need not be zero.
    source = 31;
    EXPECT_EQ(destination, value);
    EXPECT_EQ(source, 31);
  }
}

TEST(BigNumber, MoveAssignmentHandlesAllStorageTransitions) {
  const auto values = move_test_values();
  for (const bn_t& initial : values) {
    for (const bn_t& value : values) {
      bn_t destination(initial), source(value);
      destination = std::move(source);
      EXPECT_EQ(destination, value);
      // Reassign before inspecting the moved-from source; it need not be zero.
      source = bn_t(1) << 600;
      EXPECT_EQ(source, bn_t(1) << 600);
      EXPECT_EQ(destination, value);
    }
  }
}

TEST(BigNumber, MovedFromSourcesCanBeDestroyedWithoutReassignment) {
  for (const bn_t& value : move_test_values()) {
    bn_t constructed = [&value] {
      bn_t source(value);
      return bn_t(std::move(source));
    }();
    EXPECT_EQ(constructed, value);

    bn_t assigned;
    {
      bn_t source(value);
      assigned = std::move(source);
    }
    EXPECT_EQ(assigned, value);
  }
}

TEST(BigNumber, SelfMovePreservesValue) {
  for (const bn_t& value : move_test_values()) {
    bn_t target(value);
    bn_t& same = target;
    target = std::move(same);
    EXPECT_EQ(target, value);
  }
}

}  // namespace
