/**
 * Degenerate cases of the condition tools (ADR-0087), spread into degenerate.test.ts. Each tool
 * has a fixture (degenerate-condition-fixtures.ts): arguments after the carrier, a carrier line
 * `two` that meets the locus twice (both solutions on the full line, exact over Q), the
 * selectors that name one of them, a segment `short` of that line that misses both, and a
 * segment `edge` that ends within the band of one solution.
 */
import { FloatField } from '@geomira/num/float-field';
import type { Field } from '@geomira/num/field';
import { ModPField } from '@geomira/num/modp';
import { RationalField } from '@geomira/num/rational-field';
import { expect } from 'vitest';
import { call, type Expr } from '../../src/expr';
import type { Value } from '../../src/value';
import { FIELDS, ORDERED, line, plain, reason } from './degenerate';
import { circ } from './degenerate-circles';
import { Builder, REGISTRY, evalDoc, num, pt, valueOf } from './doc';
import {
  O,
  A4,
  XAXIS,
  YAXIS,
  vline,
  hline,
  sel,
  OR,
  AL,
  fix,
} from './degenerate-condition-fixtures';
/** The values of expressions (evaluated in one document). */
function values<T>(F: Field<T>, exprs: readonly Expr[]): Value<T>[] {
  const b = new Builder();
  exprs.forEach((e, i) => b.add(`a${String(i)}`, e));
  const ev = evalDoc(b.doc, F);
  return exprs.map((_, i) => valueOf(b.doc, ev, `a${String(i)}`));
}

const FLAT: Value<number> = {
  kind: 'line',
  p: { x: 0, y: 0 },
  d: { x: 0, y: 0 },
  lo: null,
  hi: null,
  chiral: false,
};
const DOT: Value<number> = { kind: 'circle', c: { x: 0, y: 0 }, r2: 0, arc: null };

export const CARRIER_CASES = (tool: string, two: boolean): Record<string, () => void> => {
  const f = fix(tool);
  const out: Record<string, () => void> = {
    'a carrier line with no direction or a circle with no positive radius → Undefined': () => {
      const spec = REGISTRY.get(tool);
      if (spec === undefined) throw new Error(tool);
      const rest = values(FloatField, f.args);
      for (const c of [FLAT, DOT])
        expect(reason(spec.compute(FloatField, [c, ...rest], { scale: 10 }, []))).toMatch(
          /^undefined: the (line|circle) has no/,
        );
    },
    'the carrier shares a stretch with a piece of the locus → Undefined (infinitely many, only the slot of that piece; ranges that meet only at an end are not a stretch)':
      () => {
        const carrier = call(tool, f.args, [...f.piece]);
        // The slot of that piece (its orient label, if the locus has two pieces).
        const keep = f.pick[0].filter((x) => f.piece.length === 0 || x.kind !== 'orient');
        for (const F of ORDERED)
          expect(reason(sel(F, tool, [carrier, ...f.args], [...f.piece, ...keep]))).toMatch(
            /^undefined: infinitely many: every point of the (line|circle|ray|arc)( on this branch)? satisfies/,
          );
        // The mirror piece is another curve: its slot is not "infinitely many".
        const [mirror] = f.piece;
        if (mirror?.kind !== 'orient') return;
        const other = [{ kind: 'orient' as const, sign: mirror.sign === 1 ? -1 : 1 } as const];
        for (const F of ORDERED)
          expect(reason(sel(F, tool, [carrier, ...f.args], [...other, ...keep]))).not.toMatch(
            /infinitely many/,
          );
      },
    'no candidate satisfies the selectors → Undefined: the reason of the branch they name (outside the segment, ray or arc; its own side left; at an excluded point; does not meet)':
      () => {
        for (const F of ORDERED)
          expect(reason(sel(F, tool, [f.short, ...f.args], [...f.pick[0]]))).toMatch(
            /^undefined: no solution: (this branch lies outside the segment|no point of the (segment|circle) satisfies)/,
          );
      },
    'two or more solutions and no selector that singles one out → Undefined (ambiguous: add a selector)':
      () => {
        for (const F of FIELDS)
          expect(reason(sel(F, tool, [f.two, ...f.args]))).toMatch(
            /^(undefined: ambiguous: add a selector|inexact: )/,
          );
        for (const F of ORDERED)
          for (const i of [0, 1] as const)
            expect(plain(F, sel(F, tool, [f.two, ...f.args], [...f.pick[i]]))).toEqual(f.points[i]);
      },
    'a candidate within the band of an end of a segment, ray or arc, or of its side → that candidate Undefined (ambiguous)':
      () => {
        const [carrier, s] = f.edge;
        expect(reason(sel(FloatField, tool, [carrier, ...f.args], s))).toMatch(
          /^undefined: ambiguous: the solution is within the band of an end/,
        );
      },
  };
  if (two)
    out['a locus call (no carrier) of two pieces without orient(±) → Undefined (ambiguous)'] =
      () => {
        for (const F of ORDERED) {
          expect(reason(sel(F, tool, f.args))).toMatch(/^undefined: ambiguous: add a selector/);
          expect(sel(F, tool, f.args, [...f.piece]).kind).not.toBe('undefined');
        }
      };
  return out;
};

const undefinedIn =
  (tool: string, args: Expr[], re: RegExp, fields = FIELDS): (() => void) =>
  () => {
    for (const F of fields)
      expect(reason(sel(F, tool, [fix(tool).two, ...args], [...fix(tool).pick[0]]))).toMatch(re);
  };

const ANGLE_CASES = (tool: string): Record<string, () => void> => ({
  'A = B → Undefined': undefinedIn(tool, [O, O, num(45)], /^undefined: A = B/),
  'an angle of three points with coincident points, or flat → Undefined': () => {
    for (const F of ORDERED) {
      for (const [X, Y, Z] of [
        [O, O, A4],
        [O, pt(1, 0), A4],
      ] as const)
        expect(
          reason(sel(F, tool, [fix(tool).two, O, A4, X, Y, Z], [...fix(tool).pick[0]])),
        ).toMatch(/^undefined: the angle (has coincident points|is flat|is 0°)/);
    }
  },
  'cot θ not representable (θ not 45°, 90° or 135° as a number, over Q and mod p) → Inexact':
    () => {
      expect(
        sel(RationalField, tool, [fix(tool).two, O, A4, num(60)], [...fix(tool).pick[0]]).kind,
      ).toBe('inexact');
      expect(
        sel(ModPField, tool, [fix(tool).two, O, A4, num(45)], [...fix(tool).pick[0]]).kind,
      ).toBe('inexact');
      // An angle of three points stays exact over Q.
      const v = sel(
        RationalField,
        tool,
        [fix(tool).two, O, A4, pt(1, 0), O, pt(1, 1)],
        [...fix(tool).pick[0]],
      );
      expect(v.kind).not.toBe('inexact');
    },
});

const RANGE = 'θ a number outside (0°, 180°) → Undefined';

export const CONDITION_CASES: Record<string, Record<string, () => void>> = {
  equidistant: {
    ...CARRIER_CASES('equidistant', false),
    'A = B → Undefined': undefinedIn('equidistant', [O, O], /^undefined: A = B/),
  },
  at_distance: {
    ...CARRIER_CASES('at_distance', false),
    'r ≤ 0, or B = C → Undefined': () => {
      for (const args of [
        [O, num(0)],
        [O, num(-2)],
        [O, A4, A4],
      ])
        undefinedIn(
          'at_distance',
          args,
          /^undefined: (r = 0|the size must be positive|B = C)/,
          ORDERED,
        )();
    },
  },
  sees: {
    ...CARRIER_CASES('sees', true),
    ...ANGLE_CASES('sees'),
    [RANGE]: () => {
      for (const t of [0, 180, 200, -30])
        undefinedIn('sees', [O, A4, num(t)], /^undefined: the angle must lie strictly between/, [
          FloatField,
          RationalField,
        ])();
    },
    'P = A or P = B (the angle is undefined there) → not a solution': () => {
      // Line AB's x-axis through A: the other common point comes from Vieta, A is never one.
      for (const F of ORDERED) {
        const onB = line(A4, pt(0, 4));
        expect(plain(F, sel(F, 'sees', [onB, O, A4, num(90)], [OR(1)]))).toEqual([2, 2]);
        expect(reason(sel(F, 'sees', [onB, O, A4, num(90)], [OR(1), AL(-1)]))).toBe(
          'undefined: not a solution: P would be one of the two points the angle is seen from, where it is undefined',
        );
      }
    },
  },
  dsees: {
    ...CARRIER_CASES('dsees', false),
    'A = B → Undefined': ANGLE_CASES('dsees')['A = B → Undefined'] ?? (() => undefined),
    'an angle of three points with coincident points, or flat → Undefined':
      ANGLE_CASES('dsees')[
        'an angle of three points with coincident points, or flat → Undefined'
      ] ?? (() => undefined),
    'cot θ not representable (θ not 45°, 90° or 135° as a number, over Q and mod p) → Inexact':
      ANGLE_CASES('dsees')[
        'cot θ not representable (θ not 45°, 90° or 135° as a number, over Q and mod p) → Inexact'
      ] ?? (() => undefined),
    'θ ≡ 0° (mod 180°), or parallel lines l, m → Undefined (P on line AB)': () => {
      for (const t of [0, 180, 360])
        undefinedIn('dsees', [O, A4, num(t)], /^undefined: ∡APB ≡ 0°/, ORDERED)();
      undefinedIn('dsees', [O, A4, XAXIS, hline(3)], /^undefined: the angle is 0°/, ORDERED)();
      // 225° is 45° mod 180°.
      for (const F of ORDERED)
        expect(plain(F, sel(F, 'dsees', [hline(4), O, A4, num(225)], [AL(1)]))).toEqual([4, 4]);
    },
    'P = A or P = B → not a solution': () => {
      for (const F of ORDERED)
        expect(plain(F, sel(F, 'dsees', [line(O, pt(0, 4)), O, A4, num(45)]))).toEqual([0, 4]);
    },
  },
  angle_from: {
    ...CARRIER_CASES('angle_from', true),
    ...ANGLE_CASES('angle_from'),
    [RANGE]: () => {
      for (const t of [0, 180, -45])
        undefinedIn(
          'angle_from',
          [O, A4, num(t)],
          /^undefined: the angle must lie strictly between/,
          ORDERED,
        )();
    },
    'P = A → not a solution': () => {
      for (const F of ORDERED)
        expect(reason(sel(F, 'angle_from', [YAXIS, O, A4, num(45)], [OR(1)]))).toBe(
          'undefined: not a solution: the angle at A is undefined at P = A',
        );
    },
  },
  in_ratio: {
    ...CARRIER_CASES('in_ratio', false),
    'A = B, k ≤ 0 → Undefined': () => {
      undefinedIn('in_ratio', [O, O, num(2)], /^undefined: A = B/)();
      undefinedIn('in_ratio', [O, A4, num(0)], /^undefined: k = 0/, ORDERED)();
      undefinedIn('in_ratio', [O, A4, num(-1)], /^undefined: the size must be positive/, ORDERED)();
    },
    'k = 1 → Undefined (use equidistant)': undefinedIn(
      'in_ratio',
      [O, A4, num(1)],
      /^undefined: k = 1: .*use equidistant/,
      ORDERED,
    ),
  },
  dist_line: {
    ...CARRIER_CASES('dist_line', true),
    'ℓ with no direction, r ≤ 0 → Undefined': () => {
      undefinedIn('dist_line', [XAXIS, num(0)], /^undefined: r = 0/, ORDERED)();
      undefinedIn(
        'dist_line',
        [XAXIS, num(-1)],
        /^undefined: the size must be positive/,
        ORDERED,
      )();
      const spec = REGISTRY.get('dist_line');
      const r = spec?.compute(FloatField, [FLAT, { kind: 'number', v: 2 }], { scale: 10 }, []);
      expect(r === undefined ? '' : reason(r)).toBe('undefined: the line has no direction');
    },
    'the unit normal not representable → Inexact': () => {
      const tilted = line(O, pt(1, 1));
      expect(sel(RationalField, 'dist_line', [vline(1), tilted, num(2)], [OR(1)]).kind).toBe(
        'inexact',
      );
      expect(sel(FloatField, 'dist_line', [vline(1), tilted, num(2)], [OR(1)]).kind).toBe('point');
    },
  },
  equidistant_lines: {
    ...CARRIER_CASES('equidistant_lines', true),
    'ℓ = m → Undefined (every point)': undefinedIn(
      'equidistant_lines',
      [XAXIS, line(pt(3, 0), pt(5, 0))],
      /^undefined: ℓ = m/,
    ),
    'a unit normal not representable → Inexact': () => {
      expect(
        sel(RationalField, 'equidistant_lines', [vline(2), XAXIS, line(O, pt(1, 2))], [OR(1)]).kind,
      ).toBe('inexact');
      // Parallel lines: the midline alone, orient(+).
      for (const F of ORDERED) {
        expect(plain(F, sel(F, 'equidistant_lines', [vline(2), XAXIS, hline(4)], [OR(1)]))).toEqual(
          [2, 2],
        );
        expect(reason(sel(F, 'equidistant_lines', [vline(2), XAXIS, hline(4)], [OR(-1)]))).toMatch(
          /^undefined: no solution/,
        );
      }
    },
  },
  area_point: {
    ...CARRIER_CASES('area_point', true),
    'A = B, k ≤ 0 → Undefined': () => {
      undefinedIn('area_point', [O, O, num(2)], /^undefined: A = B/)();
      undefinedIn('area_point', [O, A4, num(0)], /^undefined: k = 0/, ORDERED)();
    },
  },
  sq_sum: {
    ...CARRIER_CASES('sq_sum', false),
    'k ≤ AB²/2 → Undefined (no point, or the midpoint alone)': () => {
      for (const k of [8, 3])
        undefinedIn('sq_sum', [O, A4, num(k)], /^undefined: no point: PA² \+ PB²/, ORDERED)();
    },
  },
  sq_diff: {
    ...CARRIER_CASES('sq_diff', false),
    'A = B → Undefined': undefinedIn('sq_diff', [O, O, num(1)], /^undefined: A = B/),
  },
  equal_power: {
    ...CARRIER_CASES('equal_power', false),
    'concentric circles → Undefined': undefinedIn(
      'equal_power',
      [circ(O, num(1)), circ(O, num(2))],
      /^undefined: concentric circles/,
    ),
  },
  at_power: {
    ...CARRIER_CASES('at_power', false),
    'r² + k ≤ 0 → Undefined': () => {
      for (const k of [-1, -3])
        undefinedIn(
          'at_power',
          [circ(O, num(1)), num(k)],
          /^undefined: no point: the power/,
          ORDERED,
        )();
    },
  },
};
