/**
 * Degenerate cases of the line at infinity and the cross ratio (ADR-0086): the new entries
 * of line, polar, pole, other and harmonic_conjugate merged with their earlier tables, the
 * cases intersect gains (spread into degenerate.test.ts's `intersect` entry), and the
 * tables of line_at_infinity and cross_ratio.
 */
import type { Field } from '@geomira/num/field';
import { FloatField } from '@geomira/num/float-field';
import { RationalField } from '@geomira/num/rational-field';
import { expect } from 'vitest';
import { call, type Expr } from '../../src/expr';
import type { Value } from '../../src/value';
import { FIELDS, ORDERED, at, line, ray, reason, seg } from './degenerate';
import { ALONG_P, ORIENT_M, ORIENT_P, choose, other } from './degenerate-branch';
import { C5, O0 } from './degenerate-circles';
import { CONIC_CASES, ELL, HYP, PAR } from './degenerate-conics';
import { H_INF, PROJECTIVE_CASES, V_INF } from './degenerate-projective';
import { pt } from './doc';

const INF: Expr = call('line_at_infinity', []);
const NEAR_PAR = call('conic', [
  pt(0, 0),
  pt(Math.sqrt(1 - 1e-9), 1),
  pt(-Math.sqrt(1 - 1e-9), 1),
  pt(Math.sqrt(4 - 16e-9), 4),
  pt(-Math.sqrt(4 - 16e-9), 4),
]);

/** The point at infinity of the direction (2, 1). */
const D21: Expr = call('intersect', [line(O0, pt(2, 1)), line(pt(0, 1), pt(2, 2))]);

/** u × v as a number, v given as a vector or as its two coordinates. */
function crossNum<T>(
  F: Field<T>,
  u: { x: T; y: T },
  v: { x: T; y: T } | number,
  vy?: number,
): number {
  const [x, y] = typeof v === 'number' ? [v, vy ?? 0] : [F.toNumber(v.x), F.toNumber(v.y)];
  return F.toNumber(u.x) * y - F.toNumber(u.y) * x + 0;
}

/** The value as a number (Undefined and the rest as their kind). */
function value<T>(F: Field<T>, v: Value<T>): number | string {
  return v.kind === 'number' ? F.toNumber(v.v) : v.kind;
}

/** The direction of a point at infinity as its slope y/x (∞ for vertical), else the kind. */
function slope<T>(F: Field<T>, v: Value<T>): number | string {
  if (v.kind !== 'ideal_point') return v.kind;
  const [x, y] = [F.toNumber(v.d.x), F.toNumber(v.d.y)];
  return x === 0 ? 'vertical' : y / x + 0;
}

const POLAR_INF: Record<string, () => void> = {
  "a conic: X the point at infinity of a parabola's axis → the line at infinity (its tangent there)":
    () => {
      for (const F of FIELDS) expect(at(F, 'polar', V_INF, PAR).kind).toBe('ideal_line');
    },
  'a point at infinity X → the diameter perpendicular to X (a circle), conjugate to X (a conic)':
    () => {
      for (const F of ORDERED) {
        // The circle: the diameter x = 0 perpendicular to the horizontal direction.
        const d = at(F, 'polar', H_INF, C5);
        expect(d.kind === 'line' && [F.toNumber(d.p.x) + 0, F.toNumber(d.d.x) + 0]).toEqual([0, 0]);
        // xy = 1: the horizontal direction is asymptotic, so its polar is the asymptote y = 0.
        const c = at(F, 'polar', H_INF, HYP);
        expect(c.kind === 'line' && [F.toNumber(c.p.y) + 0, F.toNumber(c.d.y) + 0]).toEqual([0, 0]);
        // xy = 1: the direction (2, 1) is conjugate to (2, −1) through the center.
        const h = at(F, 'polar', D21, HYP);
        expect(h.kind === 'line' && [crossNum(F, h.d, 2, -1), crossNum(F, h.p, h.d)]).toEqual([
          0, 0,
        ]);
        // x²/4 + y² = 1: the direction (2, 1) is conjugate to (2, −1) through the center.
        const e = at(F, 'polar', D21, ELL);
        expect(e.kind === 'line' && [crossNum(F, e.d, 2, -1), crossNum(F, e.p, e.d)]).toEqual([
          0, 0,
        ]);
      }
    },
};

const POLE_INF: Record<string, () => void> = {
  'the line at infinity → the center (a parabola: the point at infinity of its axis)': () => {
    for (const F of FIELDS) {
      const c = at(F, 'pole', INF, C5);
      expect(c.kind === 'point' && [F.toNumber(c.x), F.toNumber(c.y)]).toEqual([0, 0]);
      expect(at(F, 'pole', INF, HYP).kind).toBe('point');
      expect(at(F, 'pole', INF, PAR).kind).toBe('ideal_point');
    }
    for (const F of ORDERED) expect(slope(F, at(F, 'pole', INF, PAR))).toBe('vertical');
  },
};

const OTHER_INF: Record<string, () => void> = {
  'segment or ray and conic: an asymptotic direction → Undefined (the other point is at infinity)':
    () => {
      for (const F of FIELDS)
        expect(reason(at(F, 'other', seg(pt(0, 1), pt(2, 1)), HYP, pt(1, 1)))).toBe(
          'undefined: the other intersection is at infinity (the line has an asymptotic direction)',
        );
    },
};

const HARMONIC_INF: Record<string, () => void> = {
  'lines: c the line at infinity, a ∥ b → the parallel midway; a and b meeting → Undefined': () => {
    const y = (k: number) => line(pt(0, k), pt(1, k));
    for (const F of ORDERED) {
      const v = at(F, 'harmonic_conjugate', y(0), y(6), INF);
      expect(v.kind === 'line' && [F.toNumber(v.p.y), F.toNumber(v.d.y) + 0]).toEqual([3, 0]);
    }
    for (const F of FIELDS)
      expect(at(F, 'harmonic_conjugate', y(0), line(O0, pt(1, 1)), INF).kind).toBe('undefined');
  },
};

/** The cases intersect gains for the line at infinity. */
export const INFINITY_INTERSECT_CASES: Record<string, () => void> = {
  'the line at infinity ∩ a segment or ray → Undefined (no point at infinity is on them)': () => {
    for (const F of FIELDS) {
      expect(reason(at(F, 'intersect', INF, seg(O0, pt(1, 2))))).toBe(
        'undefined: a segment or ray contains no point at infinity',
      );
      expect(reason(at(F, 'intersect', ray(O0, pt(1, 2)), INF))).toBe(
        'undefined: a segment or ray contains no point at infinity',
      );
    }
    for (const F of ORDERED) expect(slope(F, at(F, 'intersect', INF, line(O0, pt(1, 2))))).toBe(2);
  },
  'the line at infinity ∩ the line at infinity → Undefined (the same line)': () => {
    for (const F of FIELDS)
      expect(reason(at(F, 'intersect', INF, INF))).toBe(
        'undefined: coincident lines: both are the line at infinity',
      );
  },
  'the line at infinity ∩ a circle → Undefined (the circular points are not real)': () => {
    for (const F of FIELDS)
      expect(reason(at(F, 'intersect', C5, INF))).toBe(
        'undefined: no intersection: a circle meets the line at infinity only at two non-real points',
      );
  },
  'the line at infinity ∩ an ellipse → Undefined (no real points at infinity)': () => {
    for (const F of ORDERED)
      expect(reason(choose(F, 'intersect', [INF, ELL], [ORIENT_P]))).toBe(
        'undefined: no intersection: an ellipse has no real points at infinity',
      );
  },
  'the line at infinity ∩ a parabola → the point at infinity of its axis (the double point)':
    () => {
      for (const F of ORDERED) {
        expect(slope(F, choose(F, 'intersect', [INF, PAR]))).toBe('vertical');
        expect(slope(F, choose(F, 'intersect', [PAR, INF], [ORIENT_M]))).toBe('vertical');
      }
    },
  'the line at infinity ∩ a hyperbola → its two asymptotic directions, orient(±) or other(X)':
    () => {
      for (const F of ORDERED) {
        const plus = slope(F, choose(F, 'intersect', [INF, HYP], [ORIENT_P]));
        const minus = slope(F, choose(F, 'intersect', [INF, HYP], [ORIENT_M]));
        expect([plus, minus].sort()).toEqual([0, 'vertical']);
        expect(slope(F, choose(F, 'intersect', [HYP, INF], [other(H_INF)]))).toBe('vertical');
        expect(slope(F, choose(F, 'intersect', [INF, HYP], [other(V_INF)]))).toBe(0);
        expect(reason(choose(F, 'intersect', [INF, HYP]))).toMatch(/^undefined: ambiguous/);
      }
    },
  'the line at infinity ∩ a conic within the band of a parabola → Undefined (ambiguous)': () => {
    expect(reason(choose(FloatField, 'intersect', [INF, NEAR_PAR], [ORIENT_P]))).toBe(
      'undefined: ambiguous: the conic is within the band of a parabola',
    );
    expect(slope(RationalField, choose(RationalField, 'intersect', [INF, PAR]))).toBe('vertical');
  },
  'the line at infinity ∩ a conic: near, far_from and the filters → Undefined (they judge positions)':
    () => {
      for (const F of ORDERED) {
        for (const s of [
          { kind: 'near', p: O0 } as const,
          { kind: 'far_from', p: O0 } as const,
          ALONG_P,
        ])
          expect(reason(choose(F, 'intersect', [INF, HYP], [s]))).toMatch(
            /does not apply to points at infinity/,
          );
      }
    },
};

const crv = (F: Field<unknown>, ...ps: Expr[]): number | string =>
  value(F, at(F, 'cross_ratio', ...ps));
const SQ = [pt(0, 0), pt(1, 0), pt(1, 1), pt(0, 1)] as const;
const through = (x: number, y: number): Expr => line(O0, pt(x, y));
const horiz = (k: number | string): Expr => line(pt(0, k), pt(1, k));

const CROSS_RATIO: Record<string, () => void> = {
  'two of the four points coincide → Undefined (repeated input)': () => {
    for (const F of FIELDS)
      expect(reason(at(F, 'cross_ratio', SQ[0], SQ[1], SQ[0], SQ[3]))).toBe(
        'undefined: repeated input: the first and third points coincide (a cross ratio needs four distinct points)',
      );
  },
  'four points neither collinear nor concyclic → Undefined': () => {
    for (const F of FIELDS)
      expect(reason(at(F, 'cross_ratio', SQ[0], SQ[1], pt(2, 1), SQ[3]))).toBe(
        'undefined: the four points are neither collinear nor concyclic: their cross ratio is not a real number',
      );
  },
  'four points within the band of a line or a circle → Undefined (ambiguous)': () => {
    expect(reason(at(FloatField, 'cross_ratio', SQ[0], SQ[1], pt(1, 1 + 1e-8), SQ[3]))).toMatch(
      /^undefined: ambiguous/,
    );
    expect(crv(RationalField, SQ[0], SQ[1], pt(1, '1000000001/1000000000'), SQ[3])).toBe(
      'undefined',
    );
  },
  'a point at infinity with the three others on a line of its direction → the limit': () => {
    for (const F of ORDERED) {
      expect(crv(F, pt(-1, 0), pt(1, 0), pt(0, 0), H_INF)).toBe(-1);
      // a = ∞: (b − d)/(b − c); c = ∞: (b − d)/(a − d).
      expect(crv(F, H_INF, pt(1, 0), pt(0, 0), pt(-1, 0))).toBe(2);
      expect(crv(F, pt(-1, 0), pt(1, 0), H_INF, pt(0, 0))).toBe(-1);
    }
  },
  'a point at infinity off the direction of the three others → Undefined': () => {
    for (const F of FIELDS)
      expect(reason(at(F, 'cross_ratio', pt(-1, 0), pt(1, 0), pt(0, 0), V_INF))).toBe(
        'undefined: the three finite points are not on one line with the direction of the point at infinity',
      );
  },
  'two or three points at infinity with finite points → Undefined (not collinear)': () => {
    for (const F of FIELDS) {
      expect(reason(at(F, 'cross_ratio', pt(-1, 0), H_INF, pt(0, 0), V_INF))).toBe(
        'undefined: no line holds two points at infinity and a finite point: not collinear',
      );
      expect(reason(at(F, 'cross_ratio', pt(-1, 0), H_INF, pt(0, 0), H_INF))).toBe(
        'undefined: repeated input: the second and fourth points coincide (a cross ratio needs four distinct points)',
      );
    }
  },
  'four points at infinity → the cross ratio of their directions': () => {
    const dir = (x: number, y: number): Expr =>
      call('intersect', [through(x, y), line(pt(5, 7), pt(5 + x, 7 + y))]);
    for (const F of ORDERED) {
      const ideal = crv(F, dir(1, 0), dir(0, 1), dir(1, 1), dir(1, -1));
      expect(ideal).toBe(crv(F, through(1, 0), through(0, 1), through(1, 1), through(1, -1)));
      expect(ideal).toBe(-1);
    }
  },
  'two of the four lines coincide → Undefined (repeated input)': () => {
    for (const F of FIELDS)
      expect(
        reason(at(F, 'cross_ratio', through(1, 0), through(2, 0), through(1, 1), through(0, 1))),
      ).toBe(
        'undefined: repeated input: the first and second lines coincide (a cross ratio needs four distinct lines)',
      );
  },
  'four lines that are not concurrent → Undefined (within the band: ambiguous)': () => {
    for (const F of FIELDS)
      expect(
        reason(at(F, 'cross_ratio', through(1, 0), through(0, 1), through(1, 1), horiz(1))),
      ).toBe('undefined: the four lines are not concurrent: a pencil needs one common point');
    const off = line(pt(0, 1e-8), pt(1, -1 + 1e-8));
    expect(
      reason(at(FloatField, 'cross_ratio', through(1, 0), through(0, 1), through(1, 1), off)),
    ).toMatch(/^undefined: ambiguous/);
  },
  'four parallel lines → the cross ratio of their offsets (concurrent at infinity)': () => {
    for (const F of ORDERED) {
      expect(crv(F, horiz(-1), horiz(1), horiz(0), horiz(3))).toBe(
        crv(F, pt(0, -1), pt(0, 1), pt(0, 0), pt(0, 3)),
      );
      expect(crv(F, horiz(0), horiz(1), horiz(2), horiz(3))).toBe(4 / 3);
    }
  },
  'the line at infinity with three parallel lines → the limit; with lines that meet → Undefined':
    () => {
      for (const F of ORDERED) expect(crv(F, horiz(-1), horiz(1), horiz(0), INF)).toBe(-1);
      for (const F of FIELDS) {
        expect(reason(at(F, 'cross_ratio', through(1, 0), through(0, 1), through(1, 1), INF))).toBe(
          'undefined: the four lines are not concurrent: a pencil needs one common point',
        );
        expect(reason(at(F, 'cross_ratio', horiz(0), INF, horiz(2), INF))).toMatch(
          /repeated input/,
        );
      }
    },
};

/** The entries to spread at the end of the table (each merged with its earlier cases). */
export const INFINITY_CASES: Record<string, Record<string, () => void>> = {
  polar: { ...CONIC_CASES['polar'], ...POLAR_INF },
  pole: { ...CONIC_CASES['pole'], ...POLE_INF },
  other: { ...CONIC_CASES['other'], ...OTHER_INF },
  harmonic_conjugate: { ...PROJECTIVE_CASES['harmonic_conjugate'], ...HARMONIC_INF },
  line_at_infinity: {},
  cross_ratio: CROSS_RATIO,
};
