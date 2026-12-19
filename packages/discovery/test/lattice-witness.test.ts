import { describe, expect, it } from 'vitest';
import { createRng } from '@geomira/num/rng';
import { lawCount } from '../../claims/test/helpers/laws';
import { CONST, Lattice, type Vector } from '../src/lattice';

function row(a: number, b = 0, constant = 0): Vector {
  return new Map([
    [0, a],
    [1, b],
    [CONST, constant],
  ]);
}

describe('safe-integer angle arithmetic', () => {
  it('refuses an overflowing product even when cancellation hides the roundoff', () => {
    const l = new Lattice();
    const m = 2 ** 52;
    l.insert(row(1, m - 1));
    l.insert(row(0, 2));
    // 3(m − 1) is odd, m is even. Their difference cannot be a multiple of 2.
    // In binary64 the product rounds to an even integer before the subtraction.
    expect(l.contains(row(3, m))).toBe(false);
  });

  it('refuses non-integer entries and unsafe integers at both boundaries', () => {
    const l = new Lattice();
    expect(l.insert(row(1, 2 ** 53))).toBe(false);
    expect(l.insert(row(1, 0, 0.5))).toBe(false);
    expect(l.size).toBe(1);
    l.insert(row(1));
    expect(l.contains(row(2 ** 53))).toBe(false);
  });
});

/** Independent oracle. The non-constant columns must cancel over ℤ, not mod 180. */
function replay(target: Vector, rows: Vector[], coefficients: Vector): void {
  const residual = new Map([...target].map(([k, v]) => [k, BigInt(v)]));
  for (const [i, w] of coefficients) {
    const source = rows[i];
    expect(source).toBeDefined();
    expect(Number.isSafeInteger(w) && w !== 0).toBe(true);
    for (const [k, v] of source ?? [])
      residual.set(k, (residual.get(k) ?? 0n) - BigInt(w) * BigInt(v));
  }
  for (const [k, v] of residual) expect(k === CONST ? v % 180n : v).toBe(0n);
}

describe('integer angle witnesses', () => {
  it('replays signed integer combinations over the original rows, including a gcd pivot', () => {
    const l = new Lattice();
    const sources = [row(-4, 4, 180), row(6, -6), row(0, 1, 90)];
    for (const v of sources) l.insert(v);
    const target = row(2, -5, 90);
    const weights = l.combination(target);
    expect(weights).toBeDefined();
    replay(target, sources, weights ?? new Map<number, number>());
    expect(l.combination(row(1, -1))).toBeUndefined();
    expect(l.combination(row(2, -5))).toBeUndefined();
    expect(l.combination(row(0, 0, -360))).toEqual(new Map());
  });

  it('clones without renumbering witnesses or changing independent snapshots', () => {
    const l = new Lattice();
    const sources = [row(1, 1), row(1, 1), row(0, 2)];
    for (const v of sources) l.insert(v);
    const before = l.clone();
    const target = row(1, -1);
    const weights = before.combination(target);
    expect(weights).toEqual(
      new Map([
        [0, 1],
        [2, -1],
      ]),
    );
    l.insert(row(0, 1));
    expect(before.combination(row(0, 1))).toBeUndefined();
    expect(l.combination(row(0, 1))).toEqual(new Map([[3, 1]]));
    replay(target, sources, weights ?? new Map<number, number>());
  });

  it('never uses a dropped source after a later pivot overflows', () => {
    const l = new Lattice();
    const big = 2 ** 52;
    l.insert(row(2));
    l.insert(
      new Map([
        [1, 1],
        [2, big],
      ]),
    );
    const dropped = row(1, 2);
    // Pivot 0 would become 1, but pivot 1 then requires multiplying big by four.
    expect(l.insert(dropped)).toBe(false);
    expect(l.contains(dropped)).toBe(false);
    expect(l.combination(dropped)).toBeUndefined();
  });

  it('refuses coefficient overflow even when the reduced entries themselves stay tiny', () => {
    const l = new Lattice();
    l.insert(row(1));
    l.insert(row(2 ** 52, 1));
    // x and y can both be eliminated, but the weight of the first source overflows.
    expect(l.contains(row(0, 3))).toBe(true);
    expect(l.combination(row(0, 3))).toBeUndefined();
  });
});

it('replays random integer combinations independently with BigInt, including constants', () => {
  const rng = createRng(107);
  const next = () => rng.nextInt(13) - 6;
  for (let trial = 0; trial < lawCount(300); ++trial) {
    const l = new Lattice();
    const sources = Array.from({ length: 5 }, () => row(next(), next(), next() * 15));
    const target = new Map<number, number>([[CONST, 180 * next()]]);
    for (const v of sources) {
      expect(l.insert(v)).toBe(true);
      const w = next();
      for (const [k, x] of v) target.set(k, (target.get(k) ?? 0) + w * x);
    }
    const coefficients = l.combination(target);
    if (coefficients === undefined) throw new Error('Lost a small integer combination');
    replay(target, sources, coefficients);
    const other = row(next(), next(), next());
    const witness = l.combination(other);
    if (witness !== undefined) replay(other, sources, witness);
  }
});
