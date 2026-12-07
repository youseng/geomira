/**
 * The cross ratio's acceptance values (ADR-0086): a unit square in vertex order, its swap,
 * a vertex moved off the circle and back, the points −1, 1, 0, ∞ on a line, a pencil
 * against its transversal and four non-concurrent lines.
 */
import { FloatField } from '@geomira/num/float-field';
import { RationalField } from '@geomira/num/rational-field';
import type { Field } from '@geomira/num/field';
import { describe, expect, it } from 'vitest';
import { call, type Expr } from '../src/expr';
import { at, line, reason } from './helpers/degenerate';
import { pt } from './helpers/doc';

const FIELDS = [RationalField, FloatField] as Field<unknown>[];
const cr = (F: Field<unknown>, ...a: Expr[]): number | string => {
  const v = at(F, 'cross_ratio', ...a);
  return v.kind === 'number' ? F.toNumber(v.v) : reason(v);
};
const [A, B, C, D] = [pt(0, 0), pt(1, 0), pt(1, 1), pt(0, 1)];

describe('cross_ratio acceptance', () => {
  it('a unit square in vertex order is 2; swapping the last two gives 1/2', () => {
    for (const F of FIELDS) {
      expect(cr(F, A, B, C, D)).toBe(2);
      expect(cr(F, A, B, D, C)).toBe(0.5);
    }
  });

  it('a vertex moved off the circle is Undefined; moving it back restores the value', () => {
    for (const F of FIELDS) {
      expect(cr(F, A, B, pt(1, '6/5'), D)).toBe(
        'undefined: the four points are neither collinear nor concyclic: their cross ratio is not a real number',
      );
      expect(cr(F, A, B, pt(1, 1), D)).toBe(2);
    }
  });

  it('a self-crossing order keeps its sign: (A, C; B, D) of the square is −1', () => {
    for (const F of FIELDS) expect(cr(F, A, C, B, D)).toBe(-1);
  });

  it('−1, 1, 0, ∞ on a line give −1', () => {
    const inf = call('intersect', [line(pt(0, 0), pt(1, 0)), call('line_at_infinity', [])]);
    for (const F of FIELDS) expect(cr(F, pt(-1, 0), pt(1, 0), pt(0, 0), inf)).toBe(-1);
  });

  it('a pencil of four concurrent lines equals the cross ratio of its points on a transversal', () => {
    const O = pt(2, 3);
    const X = [pt(-3, 0), pt(5, 0), pt(1, 0), pt(7, 0)];
    const ls = X.map((x) => line(O, x));
    const t = line(pt(0, -1), pt(4, 1));
    const Y = ls.map((l) => call('intersect', [l, t]));
    for (const F of FIELDS) {
      const value = cr(F, ...X);
      expect(typeof value).toBe('number');
      expect(cr(F, ...ls)).toBeCloseTo(value as number, 12);
      expect(cr(F, ...Y)).toBeCloseTo(value as number, 12);
    }
  });

  it('four lines that are not concurrent are rejected', () => {
    const ls = [line(pt(0, 0), pt(1, 0)), line(pt(0, 0), pt(0, 1)), line(pt(0, 0), pt(1, 1))];
    for (const F of FIELDS)
      expect(cr(F, ...ls, line(pt(0, 1), pt(1, 3)))).toBe(
        'undefined: the four lines are not concurrent: a pencil needs one common point',
      );
  });
});
