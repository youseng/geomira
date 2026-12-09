/**
 * ADR-0087 decision 3, per piece: when the carrier coincides with one piece of a two-piece locus
 * (the circumcircle of ABE and ∠APE = ∠ABE, by the inscribed angle theorem), only the slot of
 * that piece has infinitely many solutions; the mirror arc meets the carrier only at A and E,
 * where the angle is undefined, so its slot has none. Before the fix both slots said
 * "infinitely many".
 */
import { FloatField } from '@geomira/num/float-field';
import { RationalField } from '@geomira/num/rational-field';
import type { Field } from '@geomira/num/field';
import { describe, expect, it } from 'vitest';
import { call } from '../src/expr';
import { line, seg } from './helpers/degenerate';
import { OR, sel } from './helpers/degenerate-condition-fixtures';
import { num, pt } from './helpers/doc';

const FIELDS = [RationalField, FloatField] as Field<unknown>[];
const [A, B, E] = [pt(0, 3), pt(-2, 0), pt(4, 2)];
const W = call('circle', [A, B, E]);

const reason = (F: Field<unknown>, sign: 1 | -1): string => {
  const v = sel(F, 'sees', [W, A, E, A, B, E], [OR(sign)]);
  return v.kind === 'undefined' ? v.reason : `defined ${v.kind}`;
};

describe('a condition tool whose carrier is one piece of its locus', () => {
  it('only the coinciding piece has infinitely many solutions', () => {
    for (const F of FIELDS) {
      const reasons = [reason(F, 1), reason(F, -1)];
      const infinite = reasons.filter((r) => r.startsWith('infinitely many'));
      expect(infinite).toEqual([
        'infinitely many: every point of the circle on this branch satisfies ∠APB = θ',
      ]);
      expect(reasons.filter((r) => r.startsWith('not a solution'))).toHaveLength(1);
    }
  });

  it('a segment on the line of a ray piece: infinitely many ahead of the vertex, none behind', () => {
    const [O, X] = [pt(0, 0), pt(1, 0)];
    const on = (a: number, b: number) =>
      [1, -1].map((sign) => {
        const v = sel(
          F0,
          'angle_from',
          [seg(pt(a, a), pt(b, b)), O, X, num(45)],
          [OR(sign as 1 | -1)],
        );
        return v.kind === 'undefined' ? v.reason : 'defined';
      });
    const F0 = RationalField as Field<unknown>;
    expect(on(1, 3).filter((r) => r.startsWith('infinitely many'))).toHaveLength(1);
    expect(on(-3, -1).filter((r) => r.startsWith('infinitely many'))).toEqual([]);
  });

  it('a one-piece locus that is the carrier is infinitely many on the whole carrier', () => {
    for (const F of FIELDS) {
      const v = sel(F, 'equidistant', [line(pt(2, -1), pt(2, 1)), pt(0, 0), pt(4, 0)]);
      expect(v).toEqual({
        kind: 'undefined',
        reason: 'infinitely many: every point of the line satisfies PA = PB',
      });
    }
  });
});
