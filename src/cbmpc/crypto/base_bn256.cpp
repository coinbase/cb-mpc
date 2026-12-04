#include <cbmpc/internal/core/convert.h>
#include <cbmpc/internal/core/utils.h>
#include <cbmpc/internal/crypto/base.h>
#include <cbmpc/internal/crypto/base_bn256.h>
#include <cbmpc/internal/crypto/base_mod.h>
#include <cbmpc/internal/crypto/safegcd.h>

namespace coinbase::crypto {

void mul256_noasm(uint64_t r[8], const uint64_t a[4], const uint64_t b[4]) {
  uint128_t t;
  uint64_t h;
  t = uint128_t(a[0]) * b[0];
  r[0] = uint64_t(t);
  h = t >> 64;
  t = uint128_t(a[1]) * b[0] + h;
  r[1] = uint64_t(t);
  h = t >> 64;
  t = uint128_t(a[2]) * b[0] + h;
  r[2] = uint64_t(t);
  h = t >> 64;
  t = uint128_t(a[3]) * b[0] + h;
  r[3] = uint64_t(t);
  r[4] = t >> 64;

  t = uint128_t(a[0]) * b[1] + r[1];
  r[1] = uint64_t(t);
  h = t >> 64;
  t = uint128_t(a[1]) * b[1] + r[2] + h;
  r[2] = uint64_t(t);
  h = t >> 64;
  t = uint128_t(a[2]) * b[1] + r[3] + h;
  r[3] = uint64_t(t);
  h = t >> 64;
  t = uint128_t(a[3]) * b[1] + r[4] + h;
  r[4] = uint64_t(t);
  r[5] = t >> 64;

  t = uint128_t(a[0]) * b[2] + r[2];
  r[2] = uint64_t(t);
  h = t >> 64;
  t = uint128_t(a[1]) * b[2] + r[3] + h;
  r[3] = uint64_t(t);
  h = t >> 64;
  t = uint128_t(a[2]) * b[2] + r[4] + h;
  r[4] = uint64_t(t);
  h = t >> 64;
  t = uint128_t(a[3]) * b[2] + r[5] + h;
  r[5] = uint64_t(t);
  r[6] = t >> 64;

  t = uint128_t(a[0]) * b[3] + r[3];
  r[3] = uint64_t(t);
  h = t >> 64;
  t = uint128_t(a[1]) * b[3] + r[4] + h;
  r[4] = uint64_t(t);
  h = t >> 64;
  t = uint128_t(a[2]) * b[3] + r[5] + h;
  r[5] = uint64_t(t);
  h = t >> 64;
  t = uint128_t(a[3]) * b[3] + r[6] + h;
  r[6] = uint64_t(t);
  r[7] = t >> 64;
}

void barrett_reduce256_noasm(uint64_t* res, uint64_t x[8], const uint64_t* m, const uint64_t* mu) {
  uint64_t* q1 = x + 3;

  uint64_t q2[10];  // = {0};

  uint128_t t;
  uint64_t h;
  // q2[5] = mul_add_regular_mu(q2+0, q1[0], mu);

  uint128_t b = uint128_t(q1[0]);
  t = b * mu[0];
  q2[0 + 0] = uint64_t(t);
  h = t >> 64;
  t = b * mu[1] + h;
  q2[0 + 1] = uint64_t(t);
  h = t >> 64;
  t = b * mu[2] + h;
  q2[0 + 2] = uint64_t(t);
  h = t >> 64;
  t = b * mu[3] + h;
  q2[0 + 3] = uint64_t(t);
  h = t >> 64;
  t = b * mu[4] + h;
  q2[0 + 4] = uint64_t(t);
  h = t >> 64;
  q2[5] = h;

  // q2[6] = mul_add_regular_mu(q2+1, q1[1], mu);
  b = uint128_t(q1[1]);
  t = b * mu[0] + q2[1 + 0];
  q2[1 + 0] = uint64_t(t);
  h = t >> 64;
  t = b * mu[1] + q2[1 + 1] + h;
  q2[1 + 1] = uint64_t(t);
  h = t >> 64;
  t = b * mu[2] + q2[1 + 2] + h;
  q2[1 + 2] = uint64_t(t);
  h = t >> 64;
  t = b * mu[3] + q2[1 + 3] + h;
  q2[1 + 3] = uint64_t(t);
  h = t >> 64;
  t = b * mu[4] + q2[1 + 4] + h;
  q2[1 + 4] = uint64_t(t);
  h = t >> 64;
  q2[6] = h;

  // q2[7] = mul_add_regular_mu(q2+2, q1[2], mu);
  b = uint128_t(q1[2]);
  t = b * mu[0] + q2[2 + 0];
  q2[2 + 0] = uint64_t(t);
  h = t >> 64;
  t = b * mu[1] + q2[2 + 1] + h;
  q2[2 + 1] = uint64_t(t);
  h = t >> 64;
  t = b * mu[2] + q2[2 + 2] + h;
  q2[2 + 2] = uint64_t(t);
  h = t >> 64;
  t = b * mu[3] + q2[2 + 3] + h;
  q2[2 + 3] = uint64_t(t);
  h = t >> 64;
  t = b * mu[4] + q2[2 + 4] + h;
  q2[2 + 4] = uint64_t(t);
  h = t >> 64;
  q2[7] = h;

  // q2[8] = mul_add_regular_mu(q2+3, q1[3], mu);
  b = uint128_t(q1[3]);
  t = b * mu[0] + q2[3 + 0];
  q2[3 + 0] = uint64_t(t);
  h = t >> 64;
  t = b * mu[1] + q2[3 + 1] + h;
  q2[3 + 1] = uint64_t(t);
  h = t >> 64;
  t = b * mu[2] + q2[3 + 2] + h;
  q2[3 + 2] = uint64_t(t);
  h = t >> 64;
  t = b * mu[3] + q2[3 + 3] + h;
  q2[3 + 3] = uint64_t(t);
  h = t >> 64;
  t = b * mu[4] + q2[3 + 4] + h;
  q2[3 + 4] = uint64_t(t);
  h = t >> 64;
  q2[8] = h;

  // q2[9] = mul_add_regular_mu(q2+4, q1[4], mu);
  b = uint128_t(q1[4]);
  t = b * mu[0] + q2[4 + 0];
  q2[4 + 0] = uint64_t(t);
  h = t >> 64;
  t = b * mu[1] + q2[4 + 1] + h;
  q2[4 + 1] = uint64_t(t);
  h = t >> 64;
  t = b * mu[2] + q2[4 + 2] + h;
  q2[4 + 2] = uint64_t(t);
  h = t >> 64;
  t = b * mu[3] + q2[4 + 3] + h;
  q2[4 + 3] = uint64_t(t);
  h = t >> 64;
  t = b * mu[4] + q2[4 + 4] + h;
  q2[4 + 4] = uint64_t(t);
  h = t >> 64;
  q2[9] = h;

  const uint64_t* q3 = q2 + 5;
  uint64_t r2[5];  // = {0};

  //  barrett_partial_mul_row<5>(r2+0, q3, m[0]);
  b = uint128_t(m[0]);
  t = b * q3[0];
  r2[0 + 0] = uint64_t(t);
  h = t >> 64;
  t = b * q3[1] + h;
  r2[0 + 1] = uint64_t(t);
  h = t >> 64;
  t = b * q3[2] + h;
  r2[0 + 2] = uint64_t(t);
  h = t >> 64;
  t = b * q3[3] + h;
  r2[0 + 3] = uint64_t(t);
  h = t >> 64;
  t = b * q3[4] + h;
  r2[0 + 4] = uint64_t(t);

  //  barrett_partial_mul_row<4>(r2+1, q3, m[1]);
  b = uint128_t(m[1]);
  t = b * q3[0] + r2[1 + 0];
  r2[1 + 0] = uint64_t(t);
  h = t >> 64;
  t = b * q3[1] + r2[1 + 1] + h;
  r2[1 + 1] = uint64_t(t);
  h = t >> 64;
  t = b * q3[2] + r2[1 + 2] + h;
  r2[1 + 2] = uint64_t(t);
  h = t >> 64;
  t = b * q3[3] + r2[1 + 3] + h;
  r2[1 + 3] = uint64_t(t);

  //  barrett_partial_mul_row<3>(r2+2, q3, m[2]);
  b = uint128_t(m[2]);
  t = b * q3[0] + r2[2 + 0];
  r2[2 + 0] = uint64_t(t);
  h = t >> 64;
  t = b * q3[1] + r2[2 + 1] + h;
  r2[2 + 1] = uint64_t(t);
  h = t >> 64;
  t = b * q3[2] + r2[2 + 2] + h;
  r2[2 + 2] = uint64_t(t);

  //  barrett_partial_mul_row<2>(r2+3, q3, m[3]);
  b = uint128_t(m[3]);
  t = b * q3[0] + r2[3 + 0];
  r2[3 + 0] = uint64_t(t);
  h = t >> 64;
  t = b * q3[1] + r2[3 + 1] + h;
  r2[3 + 1] = uint64_t(t);

  uint64_t borrow = 0;
  uint64_t w0 = subx(x[0], r2[0], borrow);
  uint64_t w1 = subx(x[1], r2[1], borrow);
  uint64_t w2 = subx(x[2], r2[2], borrow);
  uint64_t w3 = subx(x[3], r2[3], borrow);
  uint64_t r4 = subx(x[4], r2[4], borrow);

  borrow = 0;
  r2[0] = subx(w0, m[0], borrow);
  r2[1] = subx(w1, m[1], borrow);
  r2[2] = subx(w2, m[2], borrow);
  r2[3] = subx(w3, m[3], borrow);
  borrow &= (r4 == 0);

  uint64_t mask = ~(uint64_t(0) - borrow);
  w0 ^= (w0 ^ r2[0]) & mask;
  w1 ^= (w1 ^ r2[1]) & mask;
  w2 ^= (w2 ^ r2[2]) & mask;
  w3 ^= (w3 ^ r2[3]) & mask;

  borrow = 0;
  r2[0] = subx(w0, m[0], borrow);
  r2[1] = subx(w1, m[1], borrow);
  r2[2] = subx(w2, m[2], borrow);
  r2[3] = subx(w3, m[3], borrow);

  mask = ~(uint64_t(0) - borrow);
  w0 ^= (w0 ^ r2[0]) & mask;
  w1 ^= (w1 ^ r2[1]) & mask;
  w2 ^= (w2 ^ r2[2]) & mask;
  w3 ^= (w3 ^ r2[3]) & mask;

  res[0] = w0;
  res[1] = w1;
  res[2] = w2;
  res[3] = w3;
}

#ifdef __x86_64__
void __attribute__((naked)) mul256_intel_mulx(uint64_t r[8], const uint64_t a[4], const uint64_t b[4]) {
  __asm__ volatile(
      "\
  push %%rbp;\
  push %%r12;\
  push %%r13;\
  push %%r14;\
  movq %%rdx, %%rcx;\
  \
  movq 0*8(%%rsi), %%rdx;  xorq %%rbp, %%rbp; \
  mulx 0*8(%%rcx), %%r10, %%r9;  adcxq %%rbp, %%r10;  \
  mulx 1*8(%%rcx), %%r11, %%r8;  adcxq %%r9,  %%r11;  \
  mulx 2*8(%%rcx), %%r12, %%r9;  adcxq %%r8,  %%r12;  \
  mulx 3*8(%%rcx), %%r13, %%r14; adcxq %%r9,  %%r13;  \
  adcxq	%%rbp, %%r14; movq %%r10, 0*8(%%rdi); \
  \
  movq 1*8(%%rsi), %%rdx;  xorq %%rbp, %%rbp; \
  mulx 0*8(%%rcx),  %%rax, %%r9;  adcxq %%rbp, %%rax;  adoxq %%rax, %%r11; \
  mulx 1*8(%%rcx),  %%rax, %%r8;  adcxq %%r9,  %%rax;  adoxq %%rax, %%r12; \
  mulx 2*8(%%rcx),  %%rax, %%r9;  adcxq %%r8,  %%rax;  adoxq %%rax, %%r13; \
  mulx 3*8(%%rcx),  %%rax, %%r10; adcxq %%r9,  %%rax;  adoxq %%rax, %%r14; \
  adcxq	%%rbp, %%r10; adoxq	%%rbp, %%r10; movq %%r11, 1*8(%%rdi); \
  \
  movq 2*8(%%rsi), %%rdx;  xorq %%rbp, %%rbp; \
  mulx 0*8(%%rcx),  %%rax, %%r9;  adcxq %%rbp, %%rax;  adoxq %%rax, %%r12; \
  mulx 1*8(%%rcx),  %%rax, %%r8;  adcxq %%r9,  %%rax;  adoxq %%rax, %%r13; \
  mulx 2*8(%%rcx),  %%rax, %%r9;  adcxq %%r8,  %%rax;  adoxq %%rax, %%r14; \
  mulx 3*8(%%rcx),  %%rax, %%r11; adcxq %%r9,  %%rax;  adoxq %%rax, %%r10; \
  adcxq	%%rbp, %%r11; adoxq	%%rbp, %%r11; movq %%r12, 2*8(%%rdi); \
  \
  movq 3*8(%%rsi), %%rdx;  xorq %%rbp, %%rbp; \
  mulx 0*8(%%rcx),  %%rax, %%r9;  adcxq %%rbp, %%rax;  adoxq %%rax, %%r13; \
  mulx 1*8(%%rcx),  %%rax, %%r8;  adcxq %%r9,  %%rax;  adoxq %%rax, %%r14; \
  mulx 2*8(%%rcx),  %%rax, %%r9;  adcxq %%r8,  %%rax;  adoxq %%rax, %%r10; \
  mulx 3*8(%%rcx),  %%rax, %%r12; adcxq %%r9,  %%rax;  adoxq %%rax, %%r11; \
  adcxq	%%rbp, %%r12; adoxq	%%rbp, %%r12; movq %%r13, 3*8(%%rdi); \
  \
  movq %%r14, 4*8(%%rdi); \
  movq %%r10, 5*8(%%rdi); \
  movq %%r11, 6*8(%%rdi); \
  movq %%r12, 7*8(%%rdi); \
  \
  pop %%r14;\
  pop %%r13;\
  pop %%r12;\
  pop %%rbp;\
  ret;\
  "
      :
      :
      :);
}

void __attribute__((naked)) barrett_reduce256_intel_mulx(uint64_t res[4], uint64_t x[8], const uint64_t m[4],
                                                         const uint64_t mu[5]) {
  // r0=rbx, r1=rcx, r2=rdi, r3=r14, r4=rbp
  __asm__ volatile(
      "\
  push %%rbx;\
  push %%rbp;\
  push %%r12;\
  push %%r13;\
  push %%r14;\
  push %%r15;\
  \
  push %%rdi;\
  movdqu 0(%%rdx), %%xmm0;\
  movdqu 16(%%rdx), %%xmm1;\
  \
  movq 3*8(%%rsi), %%rdx;  xorq %%rbp, %%rbp; \
  mulx 0*8(%%rcx), %%r10, %%r9;  adcxq %%rbp, %%r10;  \
  mulx 1*8(%%rcx), %%r11, %%r8;  adcxq %%r9,  %%r11;  \
  mulx 2*8(%%rcx), %%r12, %%r9;  adcxq %%r8,  %%r12;  \
  mulx 3*8(%%rcx), %%r13, %%r8;  adcxq %%r9,  %%r13;  \
  mulx 4*8(%%rcx), %%r14, %%r15; adcxq %%r8,  %%r14;  \
  adcxq	%%rbp, %%r15; \
  \
  movq 4*8(%%rsi), %%rdx;  xorq %%rbp, %%rbp; \
  mulx 0*8(%%rcx),  %%rax, %%r9;  adcxq %%rbp, %%rax;  adoxq %%rax, %%r11; \
  mulx 1*8(%%rcx),  %%rax, %%r8;  adcxq %%r9,  %%rax;  adoxq %%rax, %%r12; \
  mulx 2*8(%%rcx),  %%rax, %%r9;  adcxq %%r8,  %%rax;  adoxq %%rax, %%r13; \
  mulx 3*8(%%rcx),  %%rax, %%r8;  adcxq %%r9,  %%rax;  adoxq %%rax, %%r14; \
  mulx 4*8(%%rcx),  %%rax, %%r10; adcxq %%r8,  %%rax;  adoxq %%rax, %%r15; \
  adcxq	%%rbp, %%r10; adoxq	%%rbp, %%r10; \
  \
  movq 5*8(%%rsi), %%rdx;  xorq %%rbp, %%rbp; \
  mulx 0*8(%%rcx),  %%rax, %%r9;  adcxq %%rbp, %%rax;  adoxq %%rax, %%r12; \
  mulx 1*8(%%rcx),  %%rax, %%r8;  adcxq %%r9,  %%rax;  adoxq %%rax, %%r13; \
  mulx 2*8(%%rcx),  %%rax, %%r9;  adcxq %%r8,  %%rax;  adoxq %%rax, %%r14; \
  mulx 3*8(%%rcx),  %%rax, %%r8;  adcxq %%r9,  %%rax;  adoxq %%rax, %%r15; \
  mulx 4*8(%%rcx),  %%rax, %%r11; adcxq %%r8,  %%rax;  adoxq %%rax, %%r10; \
  adcxq	%%rbp, %%r11; adoxq	%%rbp, %%r11; \
  \
  movq 6*8(%%rsi), %%rdx;  xorq %%rbp, %%rbp; \
  mulx 0*8(%%rcx),  %%rax, %%r9;  adcxq %%rbp, %%rax;  adoxq %%rax, %%r13; \
  mulx 1*8(%%rcx),  %%rax, %%r8;  adcxq %%r9,  %%rax;  adoxq %%rax, %%r14; \
  mulx 2*8(%%rcx),  %%rax, %%r9;  adcxq %%r8,  %%rax;  adoxq %%rax, %%r15; \
  mulx 3*8(%%rcx),  %%rax, %%r8;  adcxq %%r9,  %%rax;  adoxq %%rax, %%r10; \
  mulx 4*8(%%rcx),  %%rax, %%r12; adcxq %%r8,  %%rax;  adoxq %%rax, %%r11; \
  adcxq	%%rbp, %%r12; adoxq	%%rbp, %%r12; \
  \
  movq 7*8(%%rsi), %%rdx;  xorq %%rbp, %%rbp; \
  mulx 0*8(%%rcx),  %%rax, %%r9;  adcxq %%rbp, %%rax;  adoxq %%rax, %%r14; \
  mulx 1*8(%%rcx),  %%rax, %%r8;  adcxq %%r9,  %%rax;  adoxq %%rax, %%r15; \
  mulx 2*8(%%rcx),  %%rax, %%r9;  adcxq %%r8,  %%rax;  adoxq %%rax, %%r10; \
  mulx 3*8(%%rcx),  %%rax, %%r8;  adcxq %%r9,  %%rax;  adoxq %%rax, %%r11; \
  mulx 4*8(%%rcx),  %%rax, %%r13; adcxq %%r8,  %%rax;  adoxq %%rax, %%r12; \
  adcxq	%%rbp, %%r13; adoxq	%%rbp, %%r13; \
  \
  \
  movq %%xmm0, %%rdx; xorq %%r8, %%r8; \
  mulx %%r15,  %%rbx, %%r9;  adcxq %%r8, %%rbx; \
  mulx %%r10,  %%rcx, %%r8;  adcxq %%r9, %%rcx; \
  mulx %%r11,  %%rdi, %%r9;  adcxq %%r8, %%rdi; \
  mulx %%r12,  %%r14, %%r8;  adcxq %%r9, %%r14; \
  mulx %%r13,  %%rbp, %%r9;  adcxq %%r8, %%rbp; \
  \
  pextrq $1, %%xmm0, %%rdx;  xorq %%r8, %%r8; \
  mulx %%r15,  %%rax, %%r9;  adcxq %%r8, %%rax;  adoxq %%rax, %%rcx; \
  mulx %%r10,  %%rax, %%r8;  adcxq %%r9, %%rax;  adoxq %%rax, %%rdi; \
  mulx %%r11,  %%rax, %%r9;  adcxq %%r8, %%rax;  adoxq %%rax, %%r14; \
  mulx %%r12,  %%rax, %%r8;  adcxq %%r9, %%rax;  adoxq %%rax, %%rbp; \
  \
  movq %%xmm1, %%rdx;  xorq %%r8, %%r8; \
  mulx %%r15,  %%rax, %%r9;  adcxq %%r8, %%rax;  adoxq %%rax, %%rdi; \
  mulx %%r10,  %%rax, %%r8;  adcxq %%r9, %%rax;  adoxq %%rax, %%r14; \
  mulx %%r11,  %%rax, %%r9;  adcxq %%r8, %%rax;  adoxq %%rax, %%rbp; \
  \
  pextrq $1, %%xmm1, %%rdx;  xorq %%r8, %%r8; \
  mulx %%r15,  %%rax, %%r9;  adcxq %%r8, %%rax;  adoxq %%rax, %%r14; \
  mulx %%r10,  %%rax, %%r8;  adcxq %%r9, %%rax;  adoxq %%rax, %%rbp; \
  \
  movq 0*8(%%rsi), %%r10; subq %%rbx, %%r10; \
  movq 1*8(%%rsi), %%r11; sbbq %%rcx, %%r11; \
  movq 2*8(%%rsi), %%r12; sbbq %%rdi, %%r12; \
  movq 3*8(%%rsi), %%r13; sbbq %%r14, %%r13; \
  movq 4*8(%%rsi), %%r14; sbbq %%rbp, %%r14; \
  \
  setz %%al; \
  movq %%r10, %%rbx; movq       %%xmm0, %%r15;  subq %%r15, %%rbx; \
  movq %%r11, %%rcx; pextrq $1, %%xmm0, %%rdx;  sbbq %%rdx, %%rcx; \
  movq %%r12, %%rdi; movq       %%xmm1, %%r8;   sbbq %%r8,  %%rdi; \
  movq %%r13, %%r14; pextrq $1, %%xmm1, %%r9;   sbbq %%r9,  %%r14; \
  setc %%ah; test %%al, %%ah ;\
  cmovzq %%rbx, %%r10; cmovzq %%rcx, %%r11; cmovzq %%rdi, %%r12; cmovzq %%r14, %%r13; \
  movq %%r10, %%rbx; movq       %%xmm0, %%r15;  subq %%r15, %%rbx; \
  movq %%r11, %%rcx; pextrq $1, %%xmm0, %%rdx;  sbbq %%rdx, %%rcx; \
  movq %%r12, %%rdi; movq       %%xmm1, %%r8;   sbbq %%r8,  %%rdi; \
  movq %%r13, %%r14; pextrq $1, %%xmm1, %%r9;   sbbq %%r9,  %%r14; \
  cmovnbq %%rbx, %%r10; cmovnbq %%rcx, %%r11; cmovnbq %%rdi, %%r12; cmovnbq %%r14, %%r13; \
  \
  pop %%rdi;\
  movq %%r10, 0*8(%%rdi);\
  movq %%r11, 1*8(%%rdi);\
  movq %%r12, 2*8(%%rdi);\
  movq %%r13, 3*8(%%rdi);\
  \
  pop %%r15;\
  pop %%r14;\
  pop %%r13;\
  pop %%r12;\
  pop %%rbp;\
  pop %%rbx;\
  ret;\
  "
      :
      :
      :);
}

#endif

// -------------------------- uint256_t ----------------------------

void uint256_t::to_bin(byte_ptr bin) const {
  coinbase::be_set_8(&bin[24], w0);
  coinbase::be_set_8(&bin[16], w1);
  coinbase::be_set_8(&bin[8], w2);
  coinbase::be_set_8(&bin[0], w3);
}

buf_t uint256_t::to_bin() const {
  buf_t r(32);
  to_bin(r.data());
  return r;
}

void uint256_t::to_bin_le(byte_ptr bin) const {
  coinbase::le_set_8(&bin[0], w0);
  coinbase::le_set_8(&bin[8], w1);
  coinbase::le_set_8(&bin[16], w2);
  coinbase::le_set_8(&bin[24], w3);
}

buf_t uint256_t::to_bin_le() const {
  buf_t r(32);
  to_bin_le(r.data());
  return r;
}

uint256_t uint256_t::from_bin(mem_t bin) {
  cb_assert(bin.size == 32);
  uint256_t r;
  r.w0 = coinbase::be_get_8(bin.data + 24);
  r.w1 = coinbase::be_get_8(bin.data + 16);
  r.w2 = coinbase::be_get_8(bin.data + 8);
  r.w3 = coinbase::be_get_8(bin.data + 0);
  return r;
}

uint256_t uint256_t::from_bin_le(mem_t bin) {
  cb_assert(bin.size == 32);
  uint256_t r;
  r.w0 = coinbase::le_get_8(bin.data + 0);
  r.w1 = coinbase::le_get_8(bin.data + 8);
  r.w2 = coinbase::le_get_8(bin.data + 16);
  r.w3 = coinbase::le_get_8(bin.data + 24);
  return r;
}

bn_t uint256_t::to_bn() const {
  buf_t bin(32);
  to_bin(bin.data());
  return bn_t::from_bin(bin);
}

uint256_t uint256_t::from_bn(const bn_t& bn)  // static
{
  return from_bin(bn.to_bin(32));
}

uint256_t uint256_t::make(uint64_t w0, uint64_t w1, uint64_t w2, uint64_t w3) { return uint256_t{w0, w1, w2, w3}; }

bool uint256_t::is_zero() const { return (w0 | w1 | w2 | w3) == 0; }

bool uint256_t::is_odd() const { return bool(w0 & 1); }

bool uint256_t::operator==(const uint256_t& b) const {
  uint64_t x = w0 ^ b.w0;
  x |= w1 ^ b.w1;
  x |= w2 ^ b.w2;
  x |= w3 ^ b.w3;
  return x == 0;
}

bool uint256_t::operator!=(const uint256_t& b) const { return !(*this == b); }

void uint256_t::cnd_assign(bool flag, const uint256_t& a) {
  uint64_t mask = constant_time_mask_64(flag);
  w0 = ((a.w0 ^ w0) & mask) ^ w0;
  w1 = ((a.w1 ^ w1) & mask) ^ w1;
  w2 = ((a.w2 ^ w2) & mask) ^ w2;
  w3 = ((a.w3 ^ w3) & mask) ^ w3;
}

uint64_t uint256_t::mul_add_regular(const uint256_t& a, uint64_t b) {
  uint128_t t;
  uint64_t h;
  t = uint128_t(a.w0) * b + w0;
  w0 = uint64_t(t);
  h = t >> 64;
  t = uint128_t(a.w1) * b + w1 + h;
  w1 = uint64_t(t);
  h = t >> 64;
  t = uint128_t(a.w2) * b + w2 + h;
  w2 = uint64_t(t);
  h = t >> 64;
  t = uint128_t(a.w3) * b + w3 + h;
  w3 = uint64_t(t);
  h = t >> 64;
  return h;
}

#ifdef __x86_64__

bool support_x64_mulx() {
  // return false;
  uint32_t eax = 0, ebx, ecx, edx;
  __cpuid(0, eax, ebx, ecx, edx);
  if (eax >= 7) {
    ebx = 0;
    __cpuid_count(7, 0, eax, ebx, ecx, edx);
    return (ebx & (bit_BMI2 | bit_ADX)) == (bit_BMI2 | bit_ADX);
  }

  return false;
}

typedef void (*mul256_f)(uint64_t r[8], const uint64_t a[4], const uint64_t b[4]);
static mul256_f mul256 = support_x64_mulx() ? mul256_intel_mulx : mul256_noasm;

typedef void (*sqr256_f)(uint64_t r[8], const uint256_t& a);
static sqr256_f sqr256 = uint256_t::sqr_noasm;

#endif

void uint256_t::mul(uint64_t r[8], const uint256_t& a, const uint256_t& b) {
#ifdef __x86_64__
  mul256(r, (const uint64_t*)&a, (const uint64_t*)&b);
#else
  mul256_noasm(r, (const uint64_t*)&a, (const uint64_t*)&b);
#endif
}

void uint256_t::sqr_noasm(uint64_t r[8], const uint256_t& a) {
  uint128_t t, t01, t02, t03, t12, t13, t23;
  uint64_t h;
  t = uint128_t(a.w0) * a.w0;
  r[0] = uint64_t(t);
  h = t >> 64;
  t01 = uint128_t(a.w1) * a.w0;
  t = t01 + h;
  r[1] = uint64_t(t);
  h = t >> 64;
  t02 = uint128_t(a.w2) * a.w0;
  t = t02 + h;
  r[2] = uint64_t(t);
  h = t >> 64;
  t03 = uint128_t(a.w3) * a.w0;
  t = t03 + h;
  r[3] = uint64_t(t);
  r[4] = t >> 64;

  t = t01 + r[1];
  r[1] = uint64_t(t);
  h = t >> 64;
  t = uint128_t(a.w1) * a.w1 + r[2] + h;
  r[2] = uint64_t(t);
  h = t >> 64;
  t12 = uint128_t(a.w2) * a.w1;
  t = t12 + r[3] + h;
  r[3] = uint64_t(t);
  h = t >> 64;
  t13 = uint128_t(a.w3) * a.w1;
  t = t13 + r[4] + h;
  r[4] = uint64_t(t);
  r[5] = t >> 64;

  t = t02 + r[2];
  r[2] = uint64_t(t);
  h = t >> 64;
  t = t12 + r[3] + h;
  r[3] = uint64_t(t);
  h = t >> 64;
  t = uint128_t(a.w2) * a.w2 + r[4] + h;
  r[4] = uint64_t(t);
  h = t >> 64;
  t23 = uint128_t(a.w3) * a.w2;
  t = t23 + r[5] + h;
  r[5] = uint64_t(t);
  r[6] = t >> 64;

  t = t03 + r[3];
  r[3] = uint64_t(t);
  h = t >> 64;
  t = t13 + r[4] + h;
  r[4] = uint64_t(t);
  h = t >> 64;
  t = t23 + r[5] + h;
  r[5] = uint64_t(t);
  h = t >> 64;
  t = uint128_t(a.w3) * a.w3 + r[6] + h;
  r[6] = uint64_t(t);
  r[7] = t >> 64;
}

void uint256_t::sqr(uint64_t r[8], const uint256_t& a) {
#ifdef __x86_64__
  sqr256(r, a);
#else
  sqr_noasm(r, a);
#endif
}

uint64_t uint256_t::div_by_two() {
  uint64_t c, carry;
  c = w3 << 63;
  w3 = (w3 >> 1);
  carry = c;
  c = w2 << 63;
  w2 = (w2 >> 1) | carry;
  carry = c;
  c = w1 << 63;
  w1 = (w1 >> 1) | carry;
  carry = c;
  c = w0 << 63;
  w0 = (w0 >> 1) | carry;
  carry = c;
  return carry;
}

uint64_t uint256_t::add_raw(const uint256_t& a, const uint256_t& b) {
  uint64_t carry = 0;
  w0 = addx(a.w0, b.w0, carry);
  w1 = addx(a.w1, b.w1, carry);
  w2 = addx(a.w2, b.w2, carry);
  w3 = addx(a.w3, b.w3, carry);
  return carry;
}

uint64_t uint256_t::sub_raw(const uint256_t& a, const uint256_t& b) {
  uint64_t borrow = 0;
  w0 = subx(a.w0, b.w0, borrow);
  w1 = subx(a.w1, b.w1, borrow);
  w2 = subx(a.w2, b.w2, borrow);
  w3 = subx(a.w3, b.w3, borrow);
  return borrow;
}

uint64_t uint256_t::cnd_add_raw(bool flag, const uint256_t& a) {
  uint64_t mask = constant_time_mask_64(flag);
  uint64_t s0 = a.w0 & mask;
  uint64_t s1 = a.w1 & mask;
  uint64_t s2 = a.w2 & mask;
  uint64_t s3 = a.w3 & mask;

  uint64_t carry = 0;
  w0 = addx(w0, s0, carry);
  w1 = addx(w1, s1, carry);
  w2 = addx(w2, s2, carry);
  w3 = addx(w3, s3, carry);
  return carry;
}

uint64_t uint256_t::cnd_sub_raw(bool flag, const uint256_t& a) {
  uint64_t mask = constant_time_mask_64(flag);
  uint64_t s0 = a.w0 & mask;
  uint64_t s1 = a.w1 & mask;
  uint64_t s2 = a.w2 & mask;
  uint64_t s3 = a.w3 & mask;

  uint64_t borrow = 0;
  w0 = subx(w0, s0, borrow);
  w1 = subx(w1, s1, borrow);
  w2 = subx(w2, s2, borrow);
  w3 = subx(w3, s3, borrow);
  return borrow;
}

uint64_t uint256_t::cnd_neg_raw(bool flag) {
  uint64_t mask = constant_time_mask_64(flag);
  uint64_t s0 = w0 ^ mask;
  uint64_t s1 = w1 ^ mask;
  uint64_t s2 = w2 ^ mask;
  uint64_t s3 = w3 ^ mask;

  uint64_t carry = 0;
  w0 = addx(s0, uint64_t(flag), carry);
  w1 = addx(s1, 0, carry);
  w2 = addx(s2, 0, carry);
  w3 = addx(s3, 0, carry);
  return carry;
}

void uint256_t::cnd_swap(bool flag, uint256_t& a, uint256_t& b)  // static
{
  uint64_t mask = constant_time_mask_64(flag);
  uint64_t delta;
  delta = (a.w0 ^ b.w0) & mask;
  a.w0 ^= delta;
  b.w0 ^= delta;
  delta = (a.w1 ^ b.w1) & mask;
  a.w1 ^= delta;
  b.w1 ^= delta;
  delta = (a.w2 ^ b.w2) & mask;
  a.w2 ^= delta;
  b.w2 ^= delta;
  delta = (a.w3 ^ b.w3) & mask;
  a.w3 ^= delta;
  b.w3 ^= delta;
}

void uint256_t::inv_mod(const uint256_t& x, const uint256_t& m) {
  uint256_t u = {1};
  uint256_t& v = *this = uint256_t{0};

  uint256_t a = x;
  uint256_t b = m;

  uint256_t mp1o2;
  mp1o2.add_raw(m, u);
  mp1o2.div_by_two();

  for (int i = 0; i < 512; i++) {
    bool a_is_odd = a.is_odd();
    bool underflow = bool(a.cnd_sub_raw(a_is_odd, b));
    b.cnd_add_raw(underflow, a);
    a.cnd_neg_raw(underflow);
    cnd_swap(underflow, u, v);
    a.div_by_two();
    bool borrow = bool(u.cnd_sub_raw(a_is_odd, v));
    u.cnd_add_raw(borrow, m);
    bool u_is_odd = u.is_odd();
    u.div_by_two();
    u.cnd_add_raw(u_is_odd, mp1o2);
  }
}

// ------------------------------- raw -----------------------------------

int cmp_raw256(const uint64_t a[], const uint64_t b[]) {
  uint64_t borrow_a = 0, borrow_b = 0;

  subx(a[0], b[0], borrow_a);
  subx(a[1], b[1], borrow_a);
  subx(a[2], b[2], borrow_a);
  subx(a[3], b[3], borrow_a);

  subx(b[0], a[0], borrow_b);
  subx(b[1], a[1], borrow_b);
  subx(b[2], a[2], borrow_b);
  subx(b[3], a[3], borrow_b);

  return int(borrow_b - borrow_a);
}

static void mul_raw256_noasm(uint64_t r[8], const uint64_t a[4], const uint64_t b[4]) {
  uint128_t t;
  uint64_t h;
  t = uint128_t(a[0]) * b[0];
  r[0] = uint64_t(t);
  h = t >> 64;
  t = uint128_t(a[0]) * b[1] + h;
  r[1] = uint64_t(t);
  h = t >> 64;
  t = uint128_t(a[0]) * b[2] + h;
  r[2] = uint64_t(t);
  h = t >> 64;
  t = uint128_t(a[0]) * b[3] + h;
  r[3] = uint64_t(t);
  r[4] = t >> 64;

  t = uint128_t(a[1]) * b[0] + r[1];
  r[1] = uint64_t(t);
  h = t >> 64;
  t = uint128_t(a[1]) * b[1] + r[2] + h;
  r[2] = uint64_t(t);
  h = t >> 64;
  t = uint128_t(a[1]) * b[2] + r[3] + h;
  r[3] = uint64_t(t);
  h = t >> 64;
  t = uint128_t(a[1]) * b[3] + r[4] + h;
  r[4] = uint64_t(t);
  r[5] = t >> 64;

  t = uint128_t(a[2]) * b[0] + r[2];
  r[2] = uint64_t(t);
  h = t >> 64;
  t = uint128_t(a[2]) * b[1] + r[3] + h;
  r[3] = uint64_t(t);
  h = t >> 64;
  t = uint128_t(a[2]) * b[2] + r[4] + h;
  r[4] = uint64_t(t);
  h = t >> 64;
  t = uint128_t(a[2]) * b[3] + r[5] + h;
  r[5] = uint64_t(t);
  r[6] = t >> 64;

  t = uint128_t(a[3]) * b[0] + r[3];
  r[3] = uint64_t(t);
  h = t >> 64;
  t = uint128_t(a[3]) * b[1] + r[4] + h;
  r[4] = uint64_t(t);
  h = t >> 64;
  t = uint128_t(a[3]) * b[2] + r[5] + h;
  r[5] = uint64_t(t);
  h = t >> 64;
  t = uint128_t(a[3]) * b[3] + r[6] + h;
  r[6] = uint64_t(t);
  r[7] = t >> 64;
}

static void barrett_reduce_raw256_noasm(uint64_t* res, uint64_t x[8], const uint64_t* m, const uint64_t* mu) {
  uint64_t* q1 = x + 3;

  uint64_t q2[10];  // = {0};

  uint128_t t;
  uint64_t h;
  // q2[5] = mul_add_regular_mu(q2+0, q1[0], mu);

  uint128_t b = uint128_t(q1[0]);
  t = b * mu[0];
  q2[0 + 0] = uint64_t(t);
  h = t >> 64;
  t = b * mu[1] + h;
  q2[0 + 1] = uint64_t(t);
  h = t >> 64;
  t = b * mu[2] + h;
  q2[0 + 2] = uint64_t(t);
  h = t >> 64;
  t = b * mu[3] + h;
  q2[0 + 3] = uint64_t(t);
  h = t >> 64;
  t = b * mu[4] + h;
  q2[0 + 4] = uint64_t(t);
  h = t >> 64;
  q2[5] = h;

  // q2[6] = mul_add_regular_mu(q2+1, q1[1], mu);
  b = uint128_t(q1[1]);
  t = b * mu[0] + q2[1 + 0];
  q2[1 + 0] = uint64_t(t);
  h = t >> 64;
  t = b * mu[1] + q2[1 + 1] + h;
  q2[1 + 1] = uint64_t(t);
  h = t >> 64;
  t = b * mu[2] + q2[1 + 2] + h;
  q2[1 + 2] = uint64_t(t);
  h = t >> 64;
  t = b * mu[3] + q2[1 + 3] + h;
  q2[1 + 3] = uint64_t(t);
  h = t >> 64;
  t = b * mu[4] + q2[1 + 4] + h;
  q2[1 + 4] = uint64_t(t);
  h = t >> 64;
  q2[6] = h;

  // q2[7] = mul_add_regular_mu(q2+2, q1[2], mu);
  b = uint128_t(q1[2]);
  t = b * mu[0] + q2[2 + 0];
  q2[2 + 0] = uint64_t(t);
  h = t >> 64;
  t = b * mu[1] + q2[2 + 1] + h;
  q2[2 + 1] = uint64_t(t);
  h = t >> 64;
  t = b * mu[2] + q2[2 + 2] + h;
  q2[2 + 2] = uint64_t(t);
  h = t >> 64;
  t = b * mu[3] + q2[2 + 3] + h;
  q2[2 + 3] = uint64_t(t);
  h = t >> 64;
  t = b * mu[4] + q2[2 + 4] + h;
  q2[2 + 4] = uint64_t(t);
  h = t >> 64;
  q2[7] = h;

  // q2[8] = mul_add_regular_mu(q2+3, q1[3], mu);
  b = uint128_t(q1[3]);
  t = b * mu[0] + q2[3 + 0];
  q2[3 + 0] = uint64_t(t);
  h = t >> 64;
  t = b * mu[1] + q2[3 + 1] + h;
  q2[3 + 1] = uint64_t(t);
  h = t >> 64;
  t = b * mu[2] + q2[3 + 2] + h;
  q2[3 + 2] = uint64_t(t);
  h = t >> 64;
  t = b * mu[3] + q2[3 + 3] + h;
  q2[3 + 3] = uint64_t(t);
  h = t >> 64;
  t = b * mu[4] + q2[3 + 4] + h;
  q2[3 + 4] = uint64_t(t);
  h = t >> 64;
  q2[8] = h;

  // q2[9] = mul_add_regular_mu(q2+4, q1[4], mu);
  b = uint128_t(q1[4]);
  t = b * mu[0] + q2[4 + 0];
  q2[4 + 0] = uint64_t(t);
  h = t >> 64;
  t = b * mu[1] + q2[4 + 1] + h;
  q2[4 + 1] = uint64_t(t);
  h = t >> 64;
  t = b * mu[2] + q2[4 + 2] + h;
  q2[4 + 2] = uint64_t(t);
  h = t >> 64;
  t = b * mu[3] + q2[4 + 3] + h;
  q2[4 + 3] = uint64_t(t);
  h = t >> 64;
  t = b * mu[4] + q2[4 + 4] + h;
  q2[4 + 4] = uint64_t(t);
  h = t >> 64;
  q2[9] = h;

  const uint64_t* q3 = q2 + 5;
  uint64_t r2[5];  // = {0};

  //  barrett_partial_mul_row<5>(r2+0, q3, m[0]);
  b = uint128_t(m[0]);
  t = b * q3[0];
  r2[0 + 0] = uint64_t(t);
  h = t >> 64;
  t = b * q3[1] + h;
  r2[0 + 1] = uint64_t(t);
  h = t >> 64;
  t = b * q3[2] + h;
  r2[0 + 2] = uint64_t(t);
  h = t >> 64;
  t = b * q3[3] + h;
  r2[0 + 3] = uint64_t(t);
  h = t >> 64;
  t = b * q3[4] + h;
  r2[0 + 4] = uint64_t(t);

  //  barrett_partial_mul_row<4>(r2+1, q3, m[1]);
  b = uint128_t(m[1]);
  t = b * q3[0] + r2[1 + 0];
  r2[1 + 0] = uint64_t(t);
  h = t >> 64;
  t = b * q3[1] + r2[1 + 1] + h;
  r2[1 + 1] = uint64_t(t);
  h = t >> 64;
  t = b * q3[2] + r2[1 + 2] + h;
  r2[1 + 2] = uint64_t(t);
  h = t >> 64;
  t = b * q3[3] + r2[1 + 3] + h;
  r2[1 + 3] = uint64_t(t);

  //  barrett_partial_mul_row<3>(r2+2, q3, m[2]);
  b = uint128_t(m[2]);
  t = b * q3[0] + r2[2 + 0];
  r2[2 + 0] = uint64_t(t);
  h = t >> 64;
  t = b * q3[1] + r2[2 + 1] + h;
  r2[2 + 1] = uint64_t(t);
  h = t >> 64;
  t = b * q3[2] + r2[2 + 2] + h;
  r2[2 + 2] = uint64_t(t);

  //  barrett_partial_mul_row<2>(r2+3, q3, m[3]);
  b = uint128_t(m[3]);
  t = b * q3[0] + r2[3 + 0];
  r2[3 + 0] = uint64_t(t);
  h = t >> 64;
  t = b * q3[1] + r2[3 + 1] + h;
  r2[3 + 1] = uint64_t(t);

  uint64_t borrow = 0;
  uint64_t w0 = subx(x[0], r2[0], borrow);
  uint64_t w1 = subx(x[1], r2[1], borrow);
  uint64_t w2 = subx(x[2], r2[2], borrow);
  uint64_t w3 = subx(x[3], r2[3], borrow);
  uint64_t r4 = subx(x[4], r2[4], borrow);

  borrow = 0;
  r2[0] = subx(w0, m[0], borrow);
  r2[1] = subx(w1, m[1], borrow);
  r2[2] = subx(w2, m[2], borrow);
  r2[3] = subx(w3, m[3], borrow);
  borrow &= (r4 == 0);

  uint64_t mask = ~(uint64_t(0) - borrow);
  w0 ^= (w0 ^ r2[0]) & mask;
  w1 ^= (w1 ^ r2[1]) & mask;
  w2 ^= (w2 ^ r2[2]) & mask;
  w3 ^= (w3 ^ r2[3]) & mask;

  borrow = 0;
  r2[0] = subx(w0, m[0], borrow);
  r2[1] = subx(w1, m[1], borrow);
  r2[2] = subx(w2, m[2], borrow);
  r2[3] = subx(w3, m[3], borrow);

  mask = ~(uint64_t(0) - borrow);
  w0 ^= (w0 ^ r2[0]) & mask;
  w1 ^= (w1 ^ r2[1]) & mask;
  w2 ^= (w2 ^ r2[2]) & mask;
  w3 ^= (w3 ^ r2[3]) & mask;

  res[0] = w0;
  res[1] = w1;
  res[2] = w2;
  res[3] = w3;
}

#ifdef __aarch64__
static void mul_raw256_aarch64(uint64_t r[8], const uint64_t a[4], const uint64_t b[4]) {
  uint64_t r0, r1, r2, r3, r4, r5, r6, r7;
  uint64_t a0 = a[0], a1 = a[1], a2 = a[2], a3 = a[3], b0 = b[0], b1 = b[1], b2 = b[2], b3 = b[3];
  asm volatile(
      "umulh  x4,    %[a0], %[b0] \n  mul  %[r0], %[a0], %[b0] \n"
      "umulh  %[r4], %[a1], %[b0] \n  mul  %[r1], %[a1], %[b0] \n  adds %[r1], %[r1], x4    \n"
      "umulh  x4,    %[a2], %[b0] \n  mul  %[r2], %[a2], %[b0] \n  adcs %[r2], %[r2], %[r4] \n"
      "umulh  %[r4], %[a3], %[b0] \n  mul  %[r3], %[a3], %[b0] \n  adcs %[r3], %[r3], x4    \n"
      "adc    %[r4], %[r4], xzr   \n"

      "umulh  x4,    %[a0], %[b1] \n  mul  x0,    %[a0], %[b1] \n"
      "umulh  %[r5], %[a1], %[b1] \n  mul  x1,    %[a1], %[b1] \n  adds x1,    x1,    x4    \n"
      "umulh  x4,    %[a2], %[b1] \n  mul  x2,    %[a2], %[b1] \n  adcs x2,    x2,    %[r5] \n"
      "umulh  %[r5], %[a3], %[b1] \n  mul  x3,    %[a3], %[b1] \n  adcs x3,    x3,    x4    \n"
      "adc    %[r5], %[r5], xzr   \n"
      "adds   %[r1], %[r1], x0    \n  adcs %[r2], %[r2], x1    \n  adcs %[r3], %[r3], x2    \n adcs %[r4], %[r4], x3 \n"
      "adc    %[r5], %[r5], xzr   \n"

      "umulh  x4,    %[a0], %[b2] \n  mul  x0,    %[a0], %[b2] \n"
      "umulh  %[r6], %[a1], %[b2] \n  mul  x1,    %[a1], %[b2] \n  adds x1,    x1,    x4    \n"
      "umulh  x4,    %[a2], %[b2] \n  mul  x2,    %[a2], %[b2] \n  adcs x2,    x2,    %[r6] \n"
      "umulh  %[r6], %[a3], %[b2] \n  mul  x3,    %[a3], %[b2] \n  adcs x3,    x3,    x4    \n"
      "adc    %[r6], %[r6], xzr   \n"
      "adds   %[r2], %[r2], x0    \n  adcs %[r3], %[r3], x1    \n  adcs %[r4], %[r4], x2    \n adcs %[r5], %[r5], x3 \n"
      "adc    %[r6], %[r6], xzr   \n"

      "umulh  x4,    %[a0], %[b3] \n  mul  x0,    %[a0], %[b3] \n"
      "umulh  %[r7], %[a1], %[b3] \n  mul  x1,    %[a1], %[b3] \n  adds x1,    x1,    x4    \n"
      "umulh  x4,    %[a2], %[b3] \n  mul  x2,    %[a2], %[b3] \n  adcs x2,    x2,    %[r7] \n"
      "umulh  %[r7], %[a3], %[b3] \n  mul  x3,    %[a3], %[b3] \n  adcs x3,    x3,    x4    \n"
      "adc    %[r7], %[r7], xzr   \n"
      "adds   %[r3], %[r3], x0    \n  adcs %[r4], %[r4], x1    \n  adcs %[r5], %[r5], x2    \n adcs %[r6], %[r6], x3 \n"
      "adc    %[r7], %[r7], xzr   \n"

      : [r0] "=&r"(r0), [r1] "=&r"(r1), [r2] "=&r"(r2), [r3] "=&r"(r3), [r4] "=&r"(r4), [r5] "=&r"(r5), [r6] "=&r"(r6),
        [r7] "=&r"(r7)
      : [a0] "r"(a0), [a1] "r"(a1), [a2] "r"(a2), [a3] "r"(a3), [b0] "r"(b0), [b1] "r"(b1), [b2] "r"(b2), [b3] "r"(b3)
      : "x0", "x1", "x2", "x3", "x4", "cc");
  r[0] = r0;
  r[1] = r1;
  r[2] = r2;
  r[3] = r3;
  r[4] = r4;
  r[5] = r5;
  r[6] = r6;
  r[7] = r7;
}

static void barrett_reduce_raw256_aarch64(uint64_t* res, uint64_t x[8], const uint64_t* m, const uint64_t* mu) {
  uint64_t r0, r1, r2, r3, r4, r5, r6, r7, r8, r9;
  uint64_t a0 = x[3], a1 = x[4], a2 = x[5], a3 = x[6], a4 = x[7], b0 = mu[0], b1 = mu[1], b2 = mu[2], b3 = mu[3],
           b4 = mu[4];
  asm volatile(
      "umulh  %[r5], %[a0], %[b0] \n"
      "umulh  x5,    %[a1], %[b0] \n  mul  %[r7], %[a1], %[b0] \n  adds %[r7], %[r7], %[r5]  \n"
      "umulh  %[r5], %[a2], %[b0] \n  mul  %[r8], %[a2], %[b0] \n  adcs %[r8], %[r8], x5     \n"
      "umulh  x5,    %[a3], %[b0] \n  mul  %[r9], %[a3], %[b0] \n  adcs %[r9], %[r9], %[r5]  \n"
      "umulh  %[r5], %[a4], %[b0] \n  mul  x6,    %[a4], %[b0] \n  adcs x6,    x6,    x5     \n"
      "adc    %[r5], %[r5], xzr   \n"

      "umulh  %[r6], %[a0], %[b1] \n  mul  x0,    %[a0], %[b1] \n"
      "umulh  x5,    %[a1], %[b1] \n  mul  x1,    %[a1], %[b1] \n  adds x1,    x1,    %[r6]  \n"
      "umulh  %[r6], %[a2], %[b1] \n  mul  x2,    %[a2], %[b1] \n  adcs x2,    x2,    x5     \n"
      "umulh  x5,    %[a3], %[b1] \n  mul  x3,    %[a3], %[b1] \n  adcs x3,    x3,    %[r6]  \n"
      "umulh  %[r6], %[a4], %[b1] \n  mul  x4,    %[a4], %[b1] \n  adcs x4,    x4,    x5     \n"
      "adc    %[r6], %[r6], xzr   \n"
      "adds   xzr,   %[r7], x0    \n  adcs %[r8], %[r8], x1    \n  adcs %[r9], %[r9], x2    \n adcs x6, x6, x3 \n adcs "
      "%[r5], %[r5], x4 \n"
      "adc    %[r6], %[r6], xzr   \n"

      "umulh  %[r7], %[a0], %[b2] \n  mul  x0,    %[a0], %[b2] \n"
      "umulh  x5,    %[a1], %[b2] \n  mul  x1,    %[a1], %[b2] \n  adds x1,    x1,    %[r7] \n"
      "umulh  %[r7], %[a2], %[b2] \n  mul  x2,    %[a2], %[b2] \n  adcs x2,    x2,    x5    \n"
      "umulh  x5,    %[a3], %[b2] \n  mul  x3,    %[a3], %[b2] \n  adcs x3,    x3,    %[r7] \n"
      "umulh  %[r7], %[a4], %[b2] \n  mul  x4,    %[a4], %[b2] \n  adcs x4,    x4,    x5    \n"
      "adc    %[r7], %[r7], xzr   \n"
      "adds   xzr,   %[r8], x0    \n  adcs %[r9], %[r9], x1    \n  adcs x6,    x6,    x2    \n adcs %[r5], %[r5], x3 "
      "\n adcs %[r6], %[r6], x4 \n"
      "adc    %[r7], %[r7], xzr   \n"

      "umulh  %[r8], %[a0], %[b3] \n  mul  x0,    %[a0], %[b3] \n"
      "umulh  x5,    %[a1], %[b3] \n  mul  x1,    %[a1], %[b3] \n  adds x1,    x1,    %[r8] \n"
      "umulh  %[r8], %[a2], %[b3] \n  mul  x2,    %[a2], %[b3] \n  adcs x2,    x2,    x5    \n"
      "umulh  x5,    %[a3], %[b3] \n  mul  x3,    %[a3], %[b3] \n  adcs x3,    x3,    %[r8] \n"
      "umulh  %[r8], %[a4], %[b3] \n  mul  x4,    %[a4], %[b3] \n  adcs x4,    x4,    x5    \n"
      "adc    %[r8], %[r8], xzr   \n"
      "adds   xzr,   %[r9], x0    \n  adcs x6,    x6,    x1    \n  adcs %[r5], %[r5], x2    \n adcs %[r6], %[r6], x3 "
      "\n adcs %[r7], %[r7], x4 \n"
      "adc    %[r8], %[r8], xzr   \n"

      "umulh  %[r9], %[a0], %[b4] \n  mul  x0,    %[a0], %[b4] \n"
      "umulh  x5,    %[a1], %[b4] \n  mul  x1,    %[a1], %[b4] \n  adds x1,    x1,    %[r9] \n"
      "umulh  %[r9], %[a2], %[b4] \n  mul  x2,    %[a2], %[b4] \n  adcs x2,    x2,    x5    \n"
      "umulh  x5,    %[a3], %[b4] \n  mul  x3,    %[a3], %[b4] \n  adcs x3,    x3,    %[r9] \n"
      "umulh  %[r9], %[a4], %[b4] \n  mul  x4,    %[a4], %[b4] \n  adcs x4,    x4,    x5    \n"
      "adc    %[r9], %[r9], xzr   \n"
      "adds   xzr,   x6,    x0    \n  adcs %[r5], %[r5], x1    \n  adcs %[r6], %[r6], x2    \n adcs %[r7], %[r7], x3 "
      "\n adcs %[r8], %[r8], x4 \n"
      "adc    %[r9], %[r9], xzr   \n"

      : [r5] "=&r"(r5), [r6] "=&r"(r6), [r7] "=&r"(r7), [r8] "=&r"(r8), [r9] "=&r"(r9)
      : [a0] "r"(a0), [a1] "r"(a1), [a2] "r"(a2), [a3] "r"(a3), [a4] "r"(a4), [b0] "r"(b0), [b1] "r"(b1), [b2] "r"(b2),
        [b3] "r"(b3), [b4] "r"(b4)
      : "x0", "x1", "x2", "x3", "x4", "x5", "x6", "cc");

  uint64_t m0 = m[0], m1 = m[1], m2 = m[2], m3 = m[3];
  asm volatile(
      "umulh  x4,    %[r5], %[m0] \n  mul  %[r0], %[r5], %[m0] \n"
      "umulh  x3,    %[r6], %[m0] \n  mul  %[r1], %[r6], %[m0] \n  adds %[r1], %[r1], x4  \n"
      "umulh  x4,    %[r7], %[m0] \n  mul  %[r2], %[r7], %[m0] \n  adcs %[r2], %[r2], x3  \n"
      "umulh  x3,    %[r8], %[m0] \n  mul  %[r3], %[r8], %[m0] \n  adcs %[r3], %[r3], x4  \n"
      "                               mul  %[r4], %[r9], %[m0] \n  adc  %[r4], %[r4], x3  \n"

      "umulh  x4,    %[r5], %[m1] \n  mul  x0,    %[r5], %[m1] \n"
      "umulh  x3,    %[r6], %[m1] \n  mul  x1,    %[r6], %[m1] \n  adds x1,    x1,    x4  \n"
      "umulh  x4,    %[r7], %[m1] \n  mul  x2,    %[r7], %[m1] \n  adcs x2,    x2,    x3  \n"
      "                               mul  x3,    %[r8], %[m1] \n  adc  x3,    x3,    x4  \n"
      "adds   %[r1], %[r1], x0    \n  adcs %[r2], %[r2], x1    \n  adcs %[r3], %[r3], x2  \n adc %[r4], %[r4], x3 \n"

      "umulh  x4,    %[r5], %[m2] \n  mul  x0,    %[r5], %[m2] \n"
      "umulh  x3,    %[r6], %[m2] \n  mul  x1,    %[r6], %[m2] \n  adds x1,    x1,    x4  \n"
      "                               mul  x2,    %[r7], %[m2] \n  adc  x2,    x2,    x3  \n"
      "adds   %[r2], %[r2], x0    \n  adcs %[r3], %[r3], x1    \n  adc  %[r4], %[r4], x2  \n"

      "umulh  x4,    %[r5], %[m3] \n  mul  x0,    %[r5], %[m3] \n"
      "                               mul  x1,    %[r6], %[m3] \n  add  x1,    x1,    x4  \n"
      "adds   %[r3], %[r3], x0    \n  adc  %[r4], %[r4], x1    \n"

      : [r0] "=&r"(r0), [r1] "=&r"(r1), [r2] "=&r"(r2), [r3] "=&r"(r3), [r4] "=&r"(r4)
      : [r5] "r"(r5), [r6] "r"(r6), [r7] "r"(r7), [r8] "r"(r8), [r9] "r"(r9), [m0] "r"(m0), [m1] "r"(m1), [m2] "r"(m2),
        [m3] "r"(m3)
      : "x0", "x1", "x2", "x3", "x4", "cc");

  uint64_t w0, w1, w2, w3, u0 = x[0], u1 = x[1], u2 = x[2], u3 = x[3], u4 = x[4];
  asm volatile(
      "subs %[w0], %[u0], %[r0]   \n sbcs %[w1], %[u1], %[r1]   \n sbcs %[w2], %[u2], %[r2]   \n sbcs %[w3], %[u3], "
      "%[r3]   \n sbc  x4,    %[u4], %[r4]   \n"
      "subs x0,    %[w0], %[m0]   \n sbcs x1,    %[w1], %[m1]   \n sbcs x2,    %[w2], %[m2]   \n sbcs x3,    %[w3], "
      "%[m3]   \n sbcs xzr,   x4,    xzr     \n"
      "csel %[w0], %[w0], x0, lo  \n csel %[w1], %[w1], x1, lo  \n csel %[w2], %[w2], x2, lo  \n csel %[w3], %[w3], "
      "x3, lo  \n"
      "subs x0,    %[w0], %[m0]   \n sbcs x1,    %[w1], %[m1]   \n sbcs x2,    %[w2], %[m2]   \n sbcs x3,    %[w3], "
      "%[m3]   \n"
      "csel %[w0], %[w0], x0, lo  \n csel %[w1], %[w1], x1, lo  \n csel %[w2], %[w2], x2, lo  \n csel %[w3], %[w3], "
      "x3, lo  \n"

      : [w0] "=&r"(w0), [w1] "=&r"(w1), [w2] "=&r"(w2), [w3] "=&r"(w3)
      : [r0] "r"(r0), [r1] "r"(r1), [r2] "r"(r2), [r3] "r"(r3), [r4] "r"(r4), [m0] "r"(m0), [m1] "r"(m1), [m2] "r"(m2),
        [m3] "r"(m3), [u0] "r"(u0), [u1] "r"(u1), [u2] "r"(u2), [u3] "r"(u3), [u4] "r"(u4)
      : "x0", "x1", "x2", "x3", "x4", "cc");

  res[0] = w0;
  res[1] = w1;
  res[2] = w2;
  res[3] = w3;
}

#endif

#ifdef __x86_64__
static void __attribute__((naked)) mul_raw256_intel_mulx(uint64_t r[8], const uint64_t a[4], const uint64_t b[4]) {
  asm volatile(
      "\
  push %%rbp;\
  push %%r12;\
  push %%r13;\
  push %%r14;\
  movq %%rdx, %%rcx;\
  \
  movq 0*8(%%rsi), %%rdx;  xorq %%rbp, %%rbp; \
  mulx 0*8(%%rcx), %%r10, %%r9;  adcxq %%rbp, %%r10;  \
  mulx 1*8(%%rcx), %%r11, %%r8;  adcxq %%r9,  %%r11;  \
  mulx 2*8(%%rcx), %%r12, %%r9;  adcxq %%r8,  %%r12;  \
  mulx 3*8(%%rcx), %%r13, %%r14; adcxq %%r9,  %%r13;  \
  adcxq	%%rbp, %%r14; movq %%r10, 0*8(%%rdi); \
  \
  movq 1*8(%%rsi), %%rdx;  xorq %%rbp, %%rbp; \
  mulx 0*8(%%rcx),  %%rax, %%r9;  adcxq %%rbp, %%rax;  adoxq %%rax, %%r11; \
  mulx 1*8(%%rcx),  %%rax, %%r8;  adcxq %%r9,  %%rax;  adoxq %%rax, %%r12; \
  mulx 2*8(%%rcx),  %%rax, %%r9;  adcxq %%r8,  %%rax;  adoxq %%rax, %%r13; \
  mulx 3*8(%%rcx),  %%rax, %%r10; adcxq %%r9,  %%rax;  adoxq %%rax, %%r14; \
  adcxq	%%rbp, %%r10; adoxq	%%rbp, %%r10; movq %%r11, 1*8(%%rdi); \
  \
  movq 2*8(%%rsi), %%rdx;  xorq %%rbp, %%rbp; \
  mulx 0*8(%%rcx),  %%rax, %%r9;  adcxq %%rbp, %%rax;  adoxq %%rax, %%r12; \
  mulx 1*8(%%rcx),  %%rax, %%r8;  adcxq %%r9,  %%rax;  adoxq %%rax, %%r13; \
  mulx 2*8(%%rcx),  %%rax, %%r9;  adcxq %%r8,  %%rax;  adoxq %%rax, %%r14; \
  mulx 3*8(%%rcx),  %%rax, %%r11; adcxq %%r9,  %%rax;  adoxq %%rax, %%r10; \
  adcxq	%%rbp, %%r11; adoxq	%%rbp, %%r11; movq %%r12, 2*8(%%rdi); \
  \
  movq 3*8(%%rsi), %%rdx;  xorq %%rbp, %%rbp; \
  mulx 0*8(%%rcx),  %%rax, %%r9;  adcxq %%rbp, %%rax;  adoxq %%rax, %%r13; \
  mulx 1*8(%%rcx),  %%rax, %%r8;  adcxq %%r9,  %%rax;  adoxq %%rax, %%r14; \
  mulx 2*8(%%rcx),  %%rax, %%r9;  adcxq %%r8,  %%rax;  adoxq %%rax, %%r10; \
  mulx 3*8(%%rcx),  %%rax, %%r12; adcxq %%r9,  %%rax;  adoxq %%rax, %%r11; \
  adcxq	%%rbp, %%r12; adoxq	%%rbp, %%r12; movq %%r13, 3*8(%%rdi); \
  \
  movq %%r14, 4*8(%%rdi); \
  movq %%r10, 5*8(%%rdi); \
  movq %%r11, 6*8(%%rdi); \
  movq %%r12, 7*8(%%rdi); \
  \
  pop %%r14;\
  pop %%r13;\
  pop %%r12;\
  pop %%rbp;\
  ret;\
  "
      :
      :
      :);
}

static void __attribute__((naked)) barrett_reduce_raw256_intel_mulx(uint64_t res[4], uint64_t x[8], const uint64_t m[4],
                                                                    const uint64_t mu[5]) {
  // r0=rbx, r1=rcx, r2=rdi, r3=r14, r4=rbp
  asm volatile(
      "\
  push %%rbx;\
  push %%rbp;\
  push %%r12;\
  push %%r13;\
  push %%r14;\
  push %%r15;\
  \
  push %%rdi;\
  movdqu 0(%%rdx), %%xmm0;\
  movdqu 16(%%rdx), %%xmm1;\
  \
  movq 3*8(%%rsi), %%rdx;  xorq %%rbp, %%rbp; \
  mulx 0*8(%%rcx), %%r10, %%r9;  adcxq %%rbp, %%r10;  \
  mulx 1*8(%%rcx), %%r11, %%r8;  adcxq %%r9,  %%r11;  \
  mulx 2*8(%%rcx), %%r12, %%r9;  adcxq %%r8,  %%r12;  \
  mulx 3*8(%%rcx), %%r13, %%r8;  adcxq %%r9,  %%r13;  \
  mulx 4*8(%%rcx), %%r14, %%r15; adcxq %%r8,  %%r14;  \
  adcxq	%%rbp, %%r15; \
  \
  movq 4*8(%%rsi), %%rdx;  xorq %%rbp, %%rbp; \
  mulx 0*8(%%rcx),  %%rax, %%r9;  adcxq %%rbp, %%rax;  adoxq %%rax, %%r11; \
  mulx 1*8(%%rcx),  %%rax, %%r8;  adcxq %%r9,  %%rax;  adoxq %%rax, %%r12; \
  mulx 2*8(%%rcx),  %%rax, %%r9;  adcxq %%r8,  %%rax;  adoxq %%rax, %%r13; \
  mulx 3*8(%%rcx),  %%rax, %%r8;  adcxq %%r9,  %%rax;  adoxq %%rax, %%r14; \
  mulx 4*8(%%rcx),  %%rax, %%r10; adcxq %%r8,  %%rax;  adoxq %%rax, %%r15; \
  adcxq	%%rbp, %%r10; adoxq	%%rbp, %%r10; \
  \
  movq 5*8(%%rsi), %%rdx;  xorq %%rbp, %%rbp; \
  mulx 0*8(%%rcx),  %%rax, %%r9;  adcxq %%rbp, %%rax;  adoxq %%rax, %%r12; \
  mulx 1*8(%%rcx),  %%rax, %%r8;  adcxq %%r9,  %%rax;  adoxq %%rax, %%r13; \
  mulx 2*8(%%rcx),  %%rax, %%r9;  adcxq %%r8,  %%rax;  adoxq %%rax, %%r14; \
  mulx 3*8(%%rcx),  %%rax, %%r8;  adcxq %%r9,  %%rax;  adoxq %%rax, %%r15; \
  mulx 4*8(%%rcx),  %%rax, %%r11; adcxq %%r8,  %%rax;  adoxq %%rax, %%r10; \
  adcxq	%%rbp, %%r11; adoxq	%%rbp, %%r11; \
  \
  movq 6*8(%%rsi), %%rdx;  xorq %%rbp, %%rbp; \
  mulx 0*8(%%rcx),  %%rax, %%r9;  adcxq %%rbp, %%rax;  adoxq %%rax, %%r13; \
  mulx 1*8(%%rcx),  %%rax, %%r8;  adcxq %%r9,  %%rax;  adoxq %%rax, %%r14; \
  mulx 2*8(%%rcx),  %%rax, %%r9;  adcxq %%r8,  %%rax;  adoxq %%rax, %%r15; \
  mulx 3*8(%%rcx),  %%rax, %%r8;  adcxq %%r9,  %%rax;  adoxq %%rax, %%r10; \
  mulx 4*8(%%rcx),  %%rax, %%r12; adcxq %%r8,  %%rax;  adoxq %%rax, %%r11; \
  adcxq	%%rbp, %%r12; adoxq	%%rbp, %%r12; \
  \
  movq 7*8(%%rsi), %%rdx;  xorq %%rbp, %%rbp; \
  mulx 0*8(%%rcx),  %%rax, %%r9;  adcxq %%rbp, %%rax;  adoxq %%rax, %%r14; \
  mulx 1*8(%%rcx),  %%rax, %%r8;  adcxq %%r9,  %%rax;  adoxq %%rax, %%r15; \
  mulx 2*8(%%rcx),  %%rax, %%r9;  adcxq %%r8,  %%rax;  adoxq %%rax, %%r10; \
  mulx 3*8(%%rcx),  %%rax, %%r8;  adcxq %%r9,  %%rax;  adoxq %%rax, %%r11; \
  mulx 4*8(%%rcx),  %%rax, %%r13; adcxq %%r8,  %%rax;  adoxq %%rax, %%r12; \
  adcxq	%%rbp, %%r13; adoxq	%%rbp, %%r13; \
  \
  \
  movq %%xmm0, %%rdx; xorq %%r8, %%r8; \
  mulx %%r15,  %%rbx, %%r9;  adcxq %%r8, %%rbx; \
  mulx %%r10,  %%rcx, %%r8;  adcxq %%r9, %%rcx; \
  mulx %%r11,  %%rdi, %%r9;  adcxq %%r8, %%rdi; \
  mulx %%r12,  %%r14, %%r8;  adcxq %%r9, %%r14; \
  mulx %%r13,  %%rbp, %%r9;  adcxq %%r8, %%rbp; \
  \
  pextrq $1, %%xmm0, %%rdx;  xorq %%r8, %%r8; \
  mulx %%r15,  %%rax, %%r9;  adcxq %%r8, %%rax;  adoxq %%rax, %%rcx; \
  mulx %%r10,  %%rax, %%r8;  adcxq %%r9, %%rax;  adoxq %%rax, %%rdi; \
  mulx %%r11,  %%rax, %%r9;  adcxq %%r8, %%rax;  adoxq %%rax, %%r14; \
  mulx %%r12,  %%rax, %%r8;  adcxq %%r9, %%rax;  adoxq %%rax, %%rbp; \
  \
  movq %%xmm1, %%rdx;  xorq %%r8, %%r8; \
  mulx %%r15,  %%rax, %%r9;  adcxq %%r8, %%rax;  adoxq %%rax, %%rdi; \
  mulx %%r10,  %%rax, %%r8;  adcxq %%r9, %%rax;  adoxq %%rax, %%r14; \
  mulx %%r11,  %%rax, %%r9;  adcxq %%r8, %%rax;  adoxq %%rax, %%rbp; \
  \
  pextrq $1, %%xmm1, %%rdx;  xorq %%r8, %%r8; \
  mulx %%r15,  %%rax, %%r9;  adcxq %%r8, %%rax;  adoxq %%rax, %%r14; \
  mulx %%r10,  %%rax, %%r8;  adcxq %%r9, %%rax;  adoxq %%rax, %%rbp; \
  \
  movq 0*8(%%rsi), %%r10; subq %%rbx, %%r10; \
  movq 1*8(%%rsi), %%r11; sbbq %%rcx, %%r11; \
  movq 2*8(%%rsi), %%r12; sbbq %%rdi, %%r12; \
  movq 3*8(%%rsi), %%r13; sbbq %%r14, %%r13; \
  movq 4*8(%%rsi), %%r14; sbbq %%rbp, %%r14; \
  \
  setz %%al; \
  movq %%r10, %%rbx; movq       %%xmm0, %%r15;  subq %%r15, %%rbx; \
  movq %%r11, %%rcx; pextrq $1, %%xmm0, %%rdx;  sbbq %%rdx, %%rcx; \
  movq %%r12, %%rdi; movq       %%xmm1, %%r8;   sbbq %%r8,  %%rdi; \
  movq %%r13, %%r14; pextrq $1, %%xmm1, %%r9;   sbbq %%r9,  %%r14; \
  setc %%ah; test %%al, %%ah ;\
  cmovzq %%rbx, %%r10; cmovzq %%rcx, %%r11; cmovzq %%rdi, %%r12; cmovzq %%r14, %%r13; \
  movq %%r10, %%rbx; movq       %%xmm0, %%r15;  subq %%r15, %%rbx; \
  movq %%r11, %%rcx; pextrq $1, %%xmm0, %%rdx;  sbbq %%rdx, %%rcx; \
  movq %%r12, %%rdi; movq       %%xmm1, %%r8;   sbbq %%r8,  %%rdi; \
  movq %%r13, %%r14; pextrq $1, %%xmm1, %%r9;   sbbq %%r9,  %%r14; \
  cmovnbq %%rbx, %%r10; cmovnbq %%rcx, %%r11; cmovnbq %%rdi, %%r12; cmovnbq %%r14, %%r13; \
  \
  pop %%rdi;\
  movq %%r10, 0*8(%%rdi);\
  movq %%r11, 1*8(%%rdi);\
  movq %%r12, 2*8(%%rdi);\
  movq %%r13, 3*8(%%rdi);\
  \
  pop %%r15;\
  pop %%r14;\
  pop %%r13;\
  pop %%r12;\
  pop %%rbp;\
  pop %%rbx;\
  ret;\
  "
      :
      :
      :);
}

#endif

#ifdef __x86_64__
typedef void (*mul_raw256_f)(uint64_t r[8], const uint64_t a[4], const uint64_t b[4]);
static mul_raw256_f mul_raw256_intel = support_x64_mulx() ? mul_raw256_intel_mulx : mul_raw256_noasm;

typedef void (*barrett_reduce_raw256_f)(uint64_t res[4], uint64_t x[8], const uint64_t* m, const uint64_t* mu);
static barrett_reduce_raw256_f barrett_reduce_raw256_intel =
    support_x64_mulx() ? barrett_reduce_raw256_intel_mulx : barrett_reduce_raw256_noasm;
#endif

void barrett_reduce_raw256(uint64_t r[4], uint64_t x[8], const uint64_t m[4], const uint64_t mu[5]) {
#ifdef __x86_64__
  barrett_reduce_raw256_intel(r, x, m, mu);
#elif defined(__aarch64__)
  barrett_reduce_raw256_aarch64(r, x, m, mu);
#else
  barrett_reduce_raw256_noasm(r, x, m, mu);
#endif
}

static void mul_raw256(uint64_t r[8], const uint64_t a[4], const uint64_t b[4]) {
#if defined(__x86_64__)
  mul_raw256_intel(r, a, b);
#elif defined(__aarch64__)
  mul_raw256_aarch64(r, a, b);
#else
  mul_raw256_noasm(r, a, b);
#endif
}

void mul_mod_raw256(uint64_t r[4], const uint64_t a[4], const uint64_t b[4], const uint64_t m[4],
                    const uint64_t mu[5]) {
  alignas(32) uint64_t temp[8];
  mul_raw256(temp, a, b);
  barrett_reduce_raw256(r, temp, m, mu);
}

}  // namespace coinbase::crypto
