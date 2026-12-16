#include <map>

#include <benchmark/benchmark.h>

#include <cbmpc/internal/crypto/base.h>
#include <cbmpc/internal/crypto/ro.h>

#include "util.h"

using namespace coinbase;
using namespace coinbase::crypto;

// Cache primes per bit-length so repeated benchmark repetitions don't regenerate them.
static const bn_t& cached_prime(int bits) {
  static std::map<int, bn_t> cache;
  auto it = cache.find(bits);
  if (it == cache.end()) it = cache.emplace(bits, bn_t::generate_prime(bits, false)).first;
  return it->second;
}

static void DRBG_String(benchmark::State& state)
{
  int u = state.range(0);
  // DRBG requires at least SEC_P_COM bits (128 bits) of entropy in the seed.
  // Use a fixed-size random seed generated once per benchmark run.
  buf_t seed = gen_random(SEC_P_COM / 8);  // 16 bytes
  buf_t res;
  for (auto _ : state)
  {
    res = ro::drbg_sample_string(seed, u);
  }
}
BENCHMARK(DRBG_String)->Name("Crypto/DRBG/String")->RangeMultiplier(2)->Range(1 << 10, 1 << 18);

static void DRBG_Number(benchmark::State& state)
{
  int u = state.range(0);
  buf_t seed = gen_random(SEC_P_COM / 8);  // 16-byte DRBG seed
  mod_t m(cached_prime(u));
  bn_t res;
  for (auto _ : state)
  {
    res = ro::drbg_sample_number(seed, m);
  }
}
BENCHMARK(DRBG_Number)->Name("Crypto/DRBG/Number")->RangeMultiplier(2)->Range(1 << 8, 1 << 12);

static void DRBG_Curve(benchmark::State& state)
{
  ecurve_t curve = get_curve(state.range(0));
  buf_t seed = gen_random(SEC_P_COM / 8);  // 16-byte DRBG seed
  ecc_point_t res;
  for (auto _ : state)
  {
    res = ro::drbg_sample_curve(seed, curve);
  }
}
BENCHMARK(DRBG_Curve)->Name("Crypto/DRBG/Curve")->Arg(3)->Arg(4);
