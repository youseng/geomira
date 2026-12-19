import { describe, expect, it } from 'vitest';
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
