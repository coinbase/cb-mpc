
#include <benchmark/benchmark.h>

#include <map>

#include <cbmpc/internal/crypto/base.h>
#include <cbmpc/internal/crypto/base_bn256.h>

using namespace coinbase::crypto;

#define bit_len_lb 1 << 8
#define bit_len_ub 1 << 12

// Primes are expensive to generate; cache them per (bits, index) so repeated
// benchmark repetitions/instances reuse the same value instead of regenerating.
static const bn_t& cached_prime(int bits, int index = 0) {
  static std::map<std::pair<int, int>, bn_t> cache;
  auto key = std::make_pair(bits, index);
  auto it = cache.find(key);
  if (it == cache.end()) it = cache.emplace(key, bn_t::generate_prime(bits, false)).first;
  return it->second;
}

// ---- bn_t (SVO) modular ops at a 256-bit modulus ----
static mod_t make_256bit_mod() { return mod_t(cached_prime(256)); }

static void BM_Cmp_BN_Add(benchmark::State& state) {
  mod_t q = make_256bit_mod();
  bn_t a = bn_t::rand(q), b = bn_t::rand(q), r;
  for (auto _ : state) MODULO(q) {
      r = a + b;
      benchmark::DoNotOptimize(r);
    }
}
BENCHMARK(BM_Cmp_BN_Add)->Name("Core/Cmp256/BN/Add");

static void BM_Cmp_BN_AddDirect(benchmark::State& state) {
  mod_t q = make_256bit_mod();
  bn_t a = bn_t::rand(q), b = bn_t::rand(q), r;
  for (auto _ : state) {
    r = q.add(a, b);
    benchmark::DoNotOptimize(r);
  }
}
BENCHMARK(BM_Cmp_BN_AddDirect)->Name("Core/Cmp256/BN/AddDirect");

static void BM_Cmp_BN_Sub(benchmark::State& state) {
  mod_t q = make_256bit_mod();
  bn_t a = bn_t::rand(q), b = bn_t::rand(q), r;
  for (auto _ : state) MODULO(q) {
      r = a - b;
      benchmark::DoNotOptimize(r);
    }
}
BENCHMARK(BM_Cmp_BN_Sub)->Name("Core/Cmp256/BN/Sub");

static void BM_Cmp_BN_Neg(benchmark::State& state) {
  mod_t q = make_256bit_mod();
  bn_t a = bn_t::rand(q), r;
  for (auto _ : state) MODULO(q) {
      r = -a;
      benchmark::DoNotOptimize(r);
    }
}
BENCHMARK(BM_Cmp_BN_Neg)->Name("Core/Cmp256/BN/Neg");

static void BM_Cmp_BN_Mul(benchmark::State& state) {
  mod_t q = make_256bit_mod();
  bn_t a = bn_t::rand(q), b = bn_t::rand(q), r;
  for (auto _ : state) MODULO(q) {
      r = a * b;
      benchmark::DoNotOptimize(r);
    }
}
BENCHMARK(BM_Cmp_BN_Mul)->Name("Core/Cmp256/BN/Mul");

static void BM_ModAdd(benchmark::State& state) {
  mod_t q(cached_prime(state.range(0)));
  bn_t a = bn_t::rand(q);
  bn_t b = bn_t::rand(q);
  for (auto _ : state) MODULO(q) {
      a + b;
    }
}
BENCHMARK(BM_ModAdd)->Name("Core/BN/ModAdd")->RangeMultiplier(2)->Range(bit_len_lb, bit_len_ub);

static void BM_ModSub(benchmark::State& state) {
  mod_t q(cached_prime(state.range(0)));
  bn_t a = bn_t::rand(q);
  bn_t b = bn_t::rand(q);
  for (auto _ : state) MODULO(q) {
      a - b;
    }
}
// Register the function as a benchmark
BENCHMARK(BM_ModSub)->Name("Core/BN/ModSubtract")->RangeMultiplier(2)->Range(bit_len_lb, bit_len_ub);

static void BM_ModMul(benchmark::State& state) {
  mod_t q(cached_prime(state.range(0)));
  bn_t a = bn_t::rand(q);
  bn_t b = bn_t::rand(q);
  for (auto _ : state) MODULO(q) {
      a* b;
    }
}
// Register the function as a benchmark
BENCHMARK(BM_ModMul)->Name("Core/BN/ModMultiply")->RangeMultiplier(2)->Range(bit_len_lb, bit_len_ub);

static void BM_ModExp(benchmark::State& state) {
  mod_t q(cached_prime(state.range(0)));
  bn_t a = bn_t::rand(q);
  bn_t b = bn_t::rand(q);
  for (auto _ : state) MODULO(q) {
      a.pow(b);
    }
}
BENCHMARK(BM_ModExp)->Name("Core/BN/ModExponentiate")->RangeMultiplier(2)->Range(bit_len_lb, bit_len_ub);

static void BM_ModInv(benchmark::State& state) {
  mod_t q(cached_prime(state.range(0)));
  bn_t a = bn_t::rand(q);
  for (auto _ : state) MODULO(q) {
      a.inv();
    }
}
BENCHMARK(BM_ModInv)->Name("Core/BN/ModInvert")->RangeMultiplier(2)->Range(bit_len_lb, bit_len_ub);

static void BM_GCD(benchmark::State& state) {
  mod_t q(cached_prime(state.range(0)));
  bn_t a = bn_t::rand(q);
  bn_t b = bn_t::rand(q);
  for (auto _ : state) auto c = bn_t::gcd(a, b);
}
BENCHMARK(BM_GCD)->Name("Core/BN/GCD")->RangeMultiplier(2)->Range(256, 4096);

static void BM_GCDRSAMod(benchmark::State& state) {
  const bn_t& p = cached_prime(state.range(0) / 2, 0);
  const bn_t& q = cached_prime(state.range(0) / 2, 1);
  mod_t N(p * q);
  bn_t a = bn_t::rand(N);
  for (auto _ : state) auto c = bn_t::gcd(a, N);
}
BENCHMARK(BM_GCDRSAMod)->Name("Core/BN/GCD-RSA-Modulus")->RangeMultiplier(2)->Range(256, 4096);

static void BM_BatchGCDRSAMod(benchmark::State& state) {
  int n = 16;
  const bn_t& p = cached_prime(state.range(0) / 2, 0);
  const bn_t& q = cached_prime(state.range(0) / 2, 1);
  mod_t N(p * q);
  std::vector<bn_t> a(n);
  for (int i = 0; i < n; i++) {
    a[i] = bn_t::rand(N);
  }
  for (auto _ : state) {
    bn_t prod = a[0];
    for (int i = 1; i < n; i++) {
      MODULO(N) { prod = prod * a[i]; };
    }
    auto c = bn_t::gcd(prod, N);
  }
}
BENCHMARK(BM_BatchGCDRSAMod)
    ->Name("Core/BN/GCD-Batch(16)RSA-Modulus")
    ->ArgsProduct({benchmark::CreateRange(256, 4096, /*multi=*/2)});
