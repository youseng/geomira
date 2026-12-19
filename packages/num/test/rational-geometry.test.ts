import { describe, expect, it } from 'vitest';
import { add, div, mul, neg, rational, sub, type Rational } from '../src/rational';
import { createRng } from '../src/rng';

/** Normalize independently of the fast paths used in geometric predicates. */
function reduced(num: bigint, den: bigint) {
  let a = num < 0n ? -num : num;
  let b = den < 0n ? -den : den;
  while (b) [a, b] = [b, a % b];
  const d = den < 0n ? -a : a;
  return { num: num / d, den: den / d };
}

function compare(a: Rational, b: Rational) {
  expect(add(a, b)).toEqual(reduced(a.num * b.den + b.num * a.den, a.den * b.den));
  expect(sub(a, b)).toEqual(reduced(a.num * b.den - b.num * a.den, a.den * b.den));
  expect(mul(a, b)).toEqual(reduced(a.num * b.num, a.den * b.den));
  if (b.num !== 0n) expect(div(a, b)).toEqual(reduced(a.num * b.den, a.den * b.num));
}

describe('Integer coordinates and repeated denominators (ADR-0143)', () => {
  it('keeps integer offsets, signs, squares and common-denominator sums in normal form', () => {
    const rng = createRng(143);
    for (let i = 0; i < 100; i++) {
      const d = 1n << BigInt(rng.nextInt(500));
      const n = BigInt(rng.nextInt(1001) - 500) * d;
      const a = rational(n + 1n, d);
      const values = [
        a,
        { ...a },
        neg(a),
        rational(n - 3n, d),
        rational(n),
        rational(0n),
        rational(1n),
        rational(-1n),
      ];
      for (const u of values) {
        for (const v of [a, rational(n), rational(-3n)]) {
          compare(u, v);
          compare(v, u);
        }
      }
    }
  });
  it('still rejects invalid denominators and zero divisors', () => {
    expect(() => rational(0n, 0n)).toThrow(RangeError);
    expect(() => div(rational(0n), rational(0n))).toThrow(RangeError);
  });
});
