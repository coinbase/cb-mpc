#include <array>
#include <cstdint>
#include <gtest/gtest.h>
#include <stdexcept>

#include <cbmpc/internal/crypto/base.h>
#include <cbmpc/internal/crypto/safegcd.h>

using namespace coinbase;
using namespace coinbase::crypto;

namespace {

TEST(Safegcd, ScratchGuardCleansOnScopeExitAndException) {
  std::array<uint64_t, 4> words = {1, 2, 3, UINT64_MAX};
  {
    safegcd::detail::scoped_limb_cleanse_t cleanup(words.data(), int(words.size()));
    EXPECT_EQ(words[3], UINT64_MAX);
  }
  for (uint64_t word : words) EXPECT_EQ(word, 0);

  words.fill(UINT64_MAX);
  EXPECT_THROW(
      {
        safegcd::detail::scoped_limb_cleanse_t cleanup(words.data(), int(words.size()));
        throw std::runtime_error("exercise cleanup during unwinding");
      },
      std::runtime_error);
  for (uint64_t word : words) EXPECT_EQ(word, 0);
}

TEST(Safegcd, ConditionalSubtractionUsesZeroCarryPredicate) {
  // Cover both borrow outcomes and non-Boolean high carries, preserving the exact
  // low-word behavior rather than replacing logical-not with bitwise complement.
  const uint64_t modulus = 7;
  for (uint64_t carry : {uint64_t(0), uint64_t(1), uint64_t(2), UINT64_MAX}) {
    for (uint64_t input : {uint64_t(3), uint64_t(9)}) {
      uint64_t output = input;
      safegcd::detail::try_sub_with_carry_n(&output, 1, carry, &modulus);
      const uint64_t expected = (input < modulus && carry == 0) ? input : input - modulus;
      EXPECT_EQ(output, expected);
    }
  }
}

TEST(Safegcd, InversionPreservesInputsOnSuccessAndFailure) {
  for (int n : {1, 4, 9, 32, 128}) {
    std::array<uint64_t, 128> input{}, modulus{}, output{};
    input[0] = 5;
    modulus[0] = 37;
    const auto saved_input = input;
    const auto saved_modulus = modulus;
    ASSERT_TRUE(safegcd::invert_odd_mod_n<false>(output.data(), input.data(), modulus.data(), n));
    EXPECT_EQ(output[0], 15);
    for (int i = 1; i < n; ++i) EXPECT_EQ(output[i], 0);
    EXPECT_EQ(input, saved_input);
    EXPECT_EQ(modulus, saved_modulus);

    input[0] = 3;
    modulus[0] = 15;
    EXPECT_FALSE(safegcd::invert_odd_mod_n<false>(output.data(), input.data(), modulus.data(), n));
    EXPECT_EQ(input[0], 3);
    EXPECT_EQ(modulus[0], 15);
  }
}

}  // namespace
