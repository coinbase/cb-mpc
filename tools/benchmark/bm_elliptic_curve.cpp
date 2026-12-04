#include <benchmark/benchmark.h>

#include <cbmpc/internal/crypto/base.h>
#include <cbmpc/internal/crypto/ro.h>

using namespace coinbase::crypto;

static void BM_ECAdd(benchmark::State& state, const ecurve_t& curve) {
  ecc_point_t P1 = ro::hash_curve(gen_random(8)).curve(curve);
  ecc_point_t P2 = ro::hash_curve(gen_random(8)).curve(curve);

  for (auto _ : state) {
    benchmark::DoNotOptimize(ecc_point_t::add(P1, P2));
  }
}

static void BM_ECSelfAdd(benchmark::State& state, const ecurve_t& curve) {
  ecc_point_t P = ro::hash_curve(gen_random(8)).curve(curve);

  for (auto _ : state) {
    benchmark::DoNotOptimize(ecc_point_t::add(P, P));
  }
}

static void BM_ECAdd_CT(benchmark::State& state, const ecurve_t& curve) {
  ecc_point_t P1 = ro::hash_curve(gen_random(8)).curve(curve);
  ecc_point_t P2 = ro::hash_curve(gen_random(8)).curve(curve);

  for (auto _ : state) {
    benchmark::DoNotOptimize(ecc_point_t::add_consttime(P1, P2));
  }
}

static void BM_ECMul(benchmark::State& state, const ecurve_t& curve) {
  bn_t x = bn_t::rand(curve.order());
  ecc_point_t P = ro::hash_curve(gen_random(8)).curve(curve);

  for (auto _ : state) {
    benchmark::DoNotOptimize(ecc_point_t::mul(P, x));
  }
}

static void BM_ECMul_VT(benchmark::State& state, const ecurve_t& curve) {
  vartime_scope_t vartime_scope;
  bn_t x = bn_t::rand(curve.order());
  ecc_point_t P = ro::hash_curve(gen_random(8)).curve(curve);

  for (auto _ : state) {
    benchmark::DoNotOptimize(ecc_point_t::mul(P, x));
  }
}

static void BM_ECMulG(benchmark::State& state, const ecurve_t& curve) {
  bn_t x = bn_t::rand(curve.order());

  for (auto _ : state) {
    benchmark::DoNotOptimize(curve.mul_to_generator(x));
  }
}

static void BM_ECMulG_VT(benchmark::State& state, const ecurve_t& curve) {
  vartime_scope_t vartime_scope;
  bn_t x = bn_t::rand(curve.order());

  for (auto _ : state) {
    benchmark::DoNotOptimize(curve.mul_to_generator(x));
  }
}

static void BM_ECMulAdd(benchmark::State& state, const ecurve_t& curve) {
  bn_t x = bn_t::rand(curve.order());
  bn_t m = bn_t::rand(curve.order());
  bn_t r = bn_t::rand(curve.order());
  const auto& G = curve.generator();
  ecc_point_t P = r * G;

  for (auto _ : state) {
    benchmark::DoNotOptimize(curve.mul_add(x, P, m));
  }
}

static void BM_ECCheck(benchmark::State& state, const ecurve_t& curve) {
  ecc_point_t P = ro::hash_curve(gen_random(8)).curve(curve);

  for (auto _ : state) {
    benchmark::DoNotOptimize(curve.check(P));
  }
}

#define BM_CURVE(name, f, ...) BENCHMARK_SP(f, #name, __VA_ARGS__);
#define BENCHMARK_SP(func, test_case_name, ...)                                                       \
  BENCHMARK_PRIVATE_DECLARE(func) =                                                                   \
      (::benchmark::internal::RegisterBenchmarkInternal(new ::benchmark::internal::FunctionBenchmark( \
          test_case_name, [](::benchmark::State& st) { func(st, __VA_ARGS__); })))

// clang-format off
BM_CURVE(Core/EC/Add/secp256k1, BM_ECAdd, curve_secp256k1);
BM_CURVE(Core/EC/Add/Ed25519, BM_ECAdd, curve_ed25519);
BM_CURVE(Core/EC/Add/P-256, BM_ECAdd, curve_p256);
BM_CURVE(Core/EC/SelfAdd/secp256k1, BM_ECSelfAdd, curve_secp256k1);
BM_CURVE(Core/EC/SelfAdd/Ed25519, BM_ECSelfAdd, curve_ed25519);
BM_CURVE(Core/EC/SelfAdd/P-256, BM_ECSelfAdd, curve_p256);
BM_CURVE(Core/EC/Add_CT/secp256k1, BM_ECAdd_CT, curve_secp256k1);
BM_CURVE(Core/EC/Add_CT/Ed25519, BM_ECAdd_CT, curve_ed25519);
// No Add_CT for P-256: OpenSSL curves have no constant-time addition (asserts).

BM_CURVE(Core/EC/Multiply/secp256k1, BM_ECMul, curve_secp256k1);
BM_CURVE(Core/EC/Multiply/Ed25519, BM_ECMul, curve_ed25519);
BM_CURVE(Core/EC/Multiply/P-256, BM_ECMul, curve_p256);
BM_CURVE(Core/EC/Multiply_VT/secp256k1, BM_ECMul_VT, curve_secp256k1);
BM_CURVE(Core/EC/Multiply_VT/Ed25519, BM_ECMul_VT, curve_ed25519);
BM_CURVE(Core/EC/Multiply_VT/P-256, BM_ECMul_VT, curve_p256);

BM_CURVE(Core/EC/Multiply_G/secp256k1, BM_ECMulG, curve_secp256k1);
BM_CURVE(Core/EC/Multiply_G/Ed25519, BM_ECMulG, curve_ed25519);
BM_CURVE(Core/EC/Multiply_G/P-256, BM_ECMulG, curve_p256);
BM_CURVE(Core/EC/Multiply_G_VT/secp256k1, BM_ECMulG_VT, curve_secp256k1);
BM_CURVE(Core/EC/Multiply_G_VT/Ed25519, BM_ECMulG_VT, curve_ed25519);
BM_CURVE(Core/EC/Multiply_G_VT/P-256, BM_ECMulG_VT, curve_p256);

BM_CURVE(Core/EC/MulAdd/secp256k1, BM_ECMulAdd, curve_secp256k1);
BM_CURVE(Core/EC/MulAdd/Ed25519, BM_ECMulAdd, curve_ed25519);
BM_CURVE(Core/EC/MulAdd/P-256, BM_ECMulAdd, curve_p256);
BM_CURVE(Core/EC/Check/secp256k1, BM_ECCheck, curve_secp256k1);
BM_CURVE(Core/EC/Check/Ed25519, BM_ECCheck, curve_ed25519);
BM_CURVE(Core/EC/Check/P-256, BM_ECCheck, curve_p256);
