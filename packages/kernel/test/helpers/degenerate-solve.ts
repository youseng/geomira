/**
 * Degenerate cases of solve and unknown (ADR-0087), spread into degenerate.test.ts. The sides
 * use unknown() for the point being solved for; the carrier is the segment, line or circle of
 * each case.
 */
import { FloatField } from '@geomira/num/float-field';
import { ModPField } from '@geomira/num/modp';
import { RationalField } from '@geomira/num/rational-field';
import { expect } from 'vitest';
import { call, type Expr } from '../../src/expr';
import { at, line, plain, reason, seg } from './degenerate';
import { circ } from './degenerate-circles';
import { num, pt } from './doc';

const U = call('unknown', []);
const dist = (a: Expr, b: Expr): Expr => call('dist', [a, b]);
const angle = (a: Expr, b: Expr, c: Expr): Expr => call('angle', [a, b, c]);
const SEG = seg(pt(-4, -1), pt(6, -1));
const XAXIS = line(pt(0, 0), pt(1, 0));
const PA = dist(U, pt(0, 3));
const PB = dist(U, pt(4, 3));

const solve = (...args: Expr[]) => at(FloatField, 'solve', ...args);

export const SOLVE_CASES: Record<string, Record<string, () => void>> = {
  solve: {
    'an exact field (Q, mod p) → Inexact (the roots are found numerically)': () => {
      expect(at(RationalField, 'solve', SEG, num('0.5'), PA, PB).kind).toBe('inexact');
      expect(at(ModPField, 'solve', SEG, num('0.5'), PA, PB).kind).toBe('inexact');
      expect(plain(FloatField, solve(SEG, num('0.5'), PA, PB))).toEqual([2, -1]);
    },
    'a circle of radius 0 or a line without direction → Undefined': () => {
      expect(solve(circ(pt(1, 1), num(0)), num(0), PA, PB).kind).toBe('undefined');
      expect(solve(line(pt(1, 1), pt(1, 1)), num(0), PA, PB).kind).toBe('undefined');
    },
    'the condition holds at every sampled point → Undefined (infinitely many)': () => {
      const onBisector = line(pt(2, -5), pt(2, 7));
      expect(reason(solve(onBisector, num(0), PA, PB))).toBe(
        'undefined: infinitely many: every point of the line satisfies the condition',
      );
      expect(reason(solve(XAXIS, num(0), num(2), num(2)))).toMatch(/^undefined: infinitely many/u);
    },
    'the condition holds on a whole stretch of the object → Undefined (infinitely many)': () => {
      // On the circle through A and B, ∠APB is the inscribed angle on one arc only.
      const c = circ(pt(0, 0), pt(5, 0));
      const v = solve(c, num(90), angle(pt(-3, -4), U, pt(3, -4)), num('36.86989764584402'));
      expect(reason(v)).toBe(
        'undefined: infinitely many: every point of a stretch of the circle satisfies the condition',
      );
    },
    'no root → Undefined (no solution)': () => {
      expect(reason(solve(SEG, num(0), PA, num(1)))).toBe(
        'undefined: no solution: no point of the segment satisfies the condition',
      );
      expect(reason(solve(XAXIS, num(0), num(1), num(2)))).toMatch(/^undefined: no solution/u);
    },
    'two roots equally near the hint → Undefined (ambiguous)': () => {
      // PA = 5 on the x-axis around A = (0, 3): x = ±4; the hint 0 is midway.
      const v = solve(XAXIS, num(0), dist(U, pt(0, 3)), num(5));
      expect(reason(v)).toBe(
        'undefined: ambiguous: two solutions are equally near the stored hint',
      );
      expect(plain(FloatField, solve(XAXIS, num(1), dist(U, pt(0, 3)), num(5)))).toEqual([4, 0]);
    },
    'a side undefined at a trial point → that point is skipped': () => {
      // ∠APB is undefined at P = A = (0, 0) on the x-axis; the root x = 2 is still found.
      const v = solve(XAXIS, num(1), angle(pt(0, 0), U, pt(2, 2)), num(90));
      const xy = plain(FloatField, v);
      expect(Array.isArray(xy)).toBe(true);
      if (Array.isArray(xy)) expect(xy[0]).toBeCloseTo(2, 9);
    },
    'mode other than 0 or 1 → Undefined': () => {
      expect(reason(solve(SEG, num(0), PA, PB, num(2)))).toMatch(/mode/u);
      expect(plain(FloatField, solve(SEG, num(0), PA, PB, num(0)))).toEqual([2, -1]);
    },
    'unknown() outside solve(…) → Undefined': () => {
      expect(reason(at(FloatField, 'dist', U, pt(0, 0)))).toBe(
        'undefined: unknown() stands for the point solve(…) looks for: it has a value only inside solve',
      );
    },
  },
};
