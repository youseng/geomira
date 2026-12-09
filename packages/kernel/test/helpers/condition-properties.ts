/**
 * Property tests of the condition tools (ADR-0087), spread into tools.property.test.ts: on random
 * figures every solution lies on its carrier and satisfies its condition, exactly over Q where
 * the tool is exact there (a carrier line through an excluded point: Vieta; line ∩ line), and
 * the locus calls (no carrier) are the loci (a glider on them satisfies the condition).
 */
import type { Field } from '@geomira/num/field';
import { FloatField } from '@geomira/num/float-field';
import { RationalField } from '@geomira/num/rational-field';
import { call, type Expr, type Selector } from '../../src/expr';
import type { Vec } from '../../src/value';
import { num } from './doc';
import { asPoint, type Figure } from './figure';
import type { V11Property } from './v11-properties';

const BOTH = [RationalField, FloatField] as Field<unknown>[];
const FLOAT = [FloatField] as Field<unknown>[];

const near = (p: Expr): Selector => ({ kind: 'near', p });
const along = (sign: 1 | -1): Selector => ({ kind: 'along', sign });
const orient = (sign: 1 | -1): Selector => ({ kind: 'orient', sign });

/** x = y exactly (exact fields) or to 10⁻⁷ relative (FloatField). */
function close<T>(F: Field<T>, x: T, y: T): boolean {
  if (F.kind !== 'float') return F.eq(x, y);
  const [a, b] = [F.toNumber(x), F.toNumber(y)];
  return Math.abs(a - b) <= 1e-7 * (1 + Math.abs(a) + Math.abs(b));
}

const sub = <T>(F: Field<T>, a: Vec<T>, b: Vec<T>): Vec<T> => ({
  x: F.sub(a.x, b.x),
  y: F.sub(a.y, b.y),
});
const dot = <T>(F: Field<T>, a: Vec<T>, b: Vec<T>): T => F.add(F.mul(a.x, b.x), F.mul(a.y, b.y));
const cross = <T>(F: Field<T>, a: Vec<T>, b: Vec<T>): T => F.sub(F.mul(a.x, b.y), F.mul(a.y, b.x));
const d2 = <T>(F: Field<T>, a: Vec<T>, b: Vec<T>): T => dot(F, sub(F, a, b), sub(F, a, b));
const absF = <T>(F: Field<T>, x: T): T => (F.toNumber(x) < 0 ? F.neg(x) : x);

/** The named points. */
function pts<T, N extends readonly string[]>(
  f: Figure<T>,
  ...names: N
): { [K in keyof N]: Vec<T> } {
  // The mapped tuple has one Vec per name, in order: what map returns.
  return names.map((n) => asPoint(f.get(n))) as { [K in keyof N]: Vec<T> };
}

/** The angle ∠(u, v) equals ∠(s, t): cot equality, directed or undirected. */
function sameAngle<T>(
  F: Field<T>,
  u: Vec<T>,
  v: Vec<T>,
  s: Vec<T>,
  t: Vec<T>,
  directed: boolean,
): boolean {
  const [c1, c2] = [cross(F, u, v), cross(F, s, t)];
  const [k1, k2] = directed ? [c1, c2] : [absF(F, c1), absF(F, c2)];
  return close(F, F.mul(dot(F, u, v), k2), F.mul(dot(F, s, t), k1));
}

/** P lies on line(X, Y). */
function onLine<T>(F: Field<T>, P: Vec<T>, X: Vec<T>, Y: Vec<T>): boolean {
  return close(F, cross(F, sub(F, Y, X), sub(F, P, X)), F.zero);
}

export const CONDITION_PROPERTIES: readonly V11Property[] = [
  {
    tools: ['equidistant'],
    name: 'equidistant(line(C, D), A, B) is on CD with PA = PB; equidistant(A, B) is the perpendicular bisector',
    build: (b, [A, B, C, D]) => {
      b.call('P', 'equidistant', call('line', [C, D]), A, B);
      b.add('Q', call('on', [call('equidistant', [A, B]), num('3/7')]));
    },
    required: ['P', 'Q'],
    check: (f) => {
      const F = f.F;
      const [P, Q, A, B, C, D] = pts(f, 'P', 'Q', 'A', 'B', 'C', 'D');
      return (
        onLine(F, P, C, D) &&
        close(F, d2(F, P, A), d2(F, P, B)) &&
        close(F, d2(F, Q, A), d2(F, Q, B))
      );
    },
    fields: BOTH,
  },
  {
    tools: ['at_distance'],
    name: 'at_distance(line(A, C), A, B, D, along(±)): PA = BD on line AC, two points',
    build: (b, [A, B, C, D]) => {
      for (const s of [1, -1] as const)
        b.add(
          s === 1 ? 'P' : 'P_2',
          call('at_distance', [call('line', [A, C]), A, B, D], [along(s)]),
        );
    },
    required: ['P', 'P_2'],
    check: (f) => {
      const F = f.F;
      const [P, Q, A, B, C, D] = pts(f, 'P', 'P_2', 'A', 'B', 'C', 'D');
      return [P, Q].every((X) => onLine(F, X, A, C) && close(F, d2(F, X, A), d2(F, B, D)));
    },
    fields: FLOAT,
  },
  {
    tools: ['sees'],
    name: 'sees(line(B, C), A, B, C, D, A, near(C)): ∠APB = ∠CDA (Vieta through B: exact)',
    build: (b, [A, B, C, D]) => {
      b.add('P', call('sees', [call('line', [B, C]), A, B, C, D, A], [near(C)]));
    },
    required: ['P'],
    check: (f) => {
      const F = f.F;
      const [P, A, B, C, D] = pts(f, 'P', 'A', 'B', 'C', 'D');
      return (
        onLine(F, P, B, C) &&
        sameAngle(F, sub(F, A, P), sub(F, B, P), sub(F, C, D), sub(F, A, D), false)
      );
    },
    fields: BOTH,
  },
  {
    tools: ['sees', 'intersect'],
    name: 'the midpoint of the arc sees(A, B, C, D, A, orient(±)) (on the bisector equidistant(A, B)) sees AB at ∠CDA, on the side orient names',
    build: (b, [A, B, C, D]) => {
      for (const s of [1, -1] as const)
        b.add(
          s === 1 ? 'Q' : 'Q_2',
          call('intersect', [
            call('sees', [A, B, C, D, A], [orient(s)]),
            call('equidistant', [A, B]),
          ]),
        );
    },
    required: ['Q', 'Q_2'],
    check: (f) => {
      const F = f.F;
      const [Q1, Q2, A, B, C, D] = pts(f, 'Q', 'Q_2', 'A', 'B', 'C', 'D');
      return (
        [Q1, Q2].every((Q) =>
          sameAngle(F, sub(F, A, Q), sub(F, B, Q), sub(F, C, D), sub(F, A, D), false),
        ) &&
        F.toNumber(cross(F, sub(F, B, A), sub(F, Q1, A))) > 0 &&
        F.toNumber(cross(F, sub(F, B, A), sub(F, Q2, A))) < 0
      );
    },
    fields: FLOAT,
  },
  {
    tools: ['dsees'],
    name: 'dsees(line(B, C), A, B, C, D, A): ∡APB = ∡CDA (one circle; Vieta through B: exact)',
    build: (b, [A, B, C, D]) => {
      b.add('P', call('dsees', [call('line', [B, C]), A, B, C, D, A]));
      b.add(
        'Q',
        call('dsees', [call('line', [B, C]), A, B, call('line', [C, D]), call('line', [D, A])]),
      );
    },
    required: ['P', 'Q'],
    check: (f) => {
      const F = f.F;
      const [P, Q, A, B, C, D] = pts(f, 'P', 'Q', 'A', 'B', 'C', 'D');
      return (
        onLine(F, P, B, C) &&
        sameAngle(F, sub(F, A, P), sub(F, B, P), sub(F, C, D), sub(F, A, D), true) &&
        sameAngle(F, sub(F, A, Q), sub(F, B, Q), sub(F, D, C), sub(F, A, D), true)
      );
    },
    fields: BOTH,
  },
  {
    tools: ['angle_from'],
    name: 'angle_from(line(C, D), A, B, C, D, B, orient(±)): ∠PAB = ∠CDB where defined (line ∩ ray: exact); on circle(A, C) both rays meet',
    build: (b, [A, B, C, D]) => {
      for (const s of [1, -1] as const) {
        b.add(
          s === 1 ? 'P' : 'P_2',
          call('angle_from', [call('line', [C, D]), A, B, C, D, B], [orient(s)]),
        );
        b.add(
          s === 1 ? 'Q' : 'Q_2',
          call('angle_from', [call('circle', [A, C]), A, B, C, D, B], [orient(s)]),
        );
      }
    },
    required: [],
    check: (f) => {
      const F = f.F;
      const [A, B, C, D] = pts(f, 'A', 'B', 'C', 'D');
      const ok = (name: string, on: boolean): boolean => {
        const v = f.get(name);
        if (v.kind !== 'point') return !on && (v.kind === 'undefined' || v.kind === 'inexact');
        return sameAngle(F, sub(F, v, A), sub(F, B, A), sub(F, C, D), sub(F, B, D), false);
      };
      const circle = F.kind === 'float';
      return ok('P', false) && ok('P_2', false) && ok('Q', circle) && ok('Q_2', circle);
    },
    fields: BOTH,
  },
  {
    tools: ['in_ratio'],
    name: 'in_ratio(line(A, B), A, B, 3, along(±)): PA = 3·PB',
    build: (b, [A, B]) => {
      for (const s of [1, -1] as const)
        b.add(
          s === 1 ? 'P' : 'P_2',
          call('in_ratio', [call('line', [A, B]), A, B, num(3)], [along(s)]),
        );
    },
    required: ['P', 'P_2'],
    check: (f) => {
      const F = f.F;
      const [P, Q, A, B] = pts(f, 'P', 'P_2', 'A', 'B');
      return [P, Q].every((X) => close(F, d2(F, X, A), F.mul(num9(F), d2(F, X, B))));
    },
    fields: FLOAT,
  },
  {
    tools: ['dist_line'],
    name: 'dist_line(line(C, D), line(A, B), 3, near(C)): the distance to AB is 3',
    build: (b, [A, B, C, D]) => {
      b.add(
        'P',
        call('dist_line', [call('line', [C, D]), call('line', [A, B]), num(3)], [near(C)]),
      );
    },
    required: ['P'],
    check: (f) => {
      const F = f.F;
      const [P, A, B, C, D] = pts(f, 'P', 'A', 'B', 'C', 'D');
      const c = cross(F, sub(F, B, A), sub(F, P, A));
      return onLine(F, P, C, D) && close(F, F.mul(c, c), F.mul(num9(F), d2(F, A, B)));
    },
    fields: FLOAT,
  },
  {
    tools: ['equidistant_lines'],
    name: 'equidistant_lines(line(C, D), line(A, B), line(A, C), near(D)): as far from AB as from AC',
    build: (b, [A, B, C, D]) => {
      b.add(
        'P',
        call(
          'equidistant_lines',
          [call('line', [C, D]), call('line', [A, B]), call('line', [A, C])],
          [near(D)],
        ),
      );
    },
    required: ['P'],
    check: (f) => {
      const F = f.F;
      const [P, A, B, C] = pts(f, 'P', 'A', 'B', 'C');
      const [s, t] = [cross(F, sub(F, B, A), sub(F, P, A)), cross(F, sub(F, C, A), sub(F, P, A))];
      return close(F, F.mul(F.mul(s, s), d2(F, A, C)), F.mul(F.mul(t, t), d2(F, A, B)));
    },
    fields: FLOAT,
  },
  {
    tools: ['area_point'],
    name: 'area_point(line(C, D), A, B, 5, near(C)): [PAB] = 5 (line ∩ line: exact)',
    build: (b, [A, B, C, D]) => {
      b.add('P', call('area_point', [call('line', [C, D]), A, B, num(5)], [near(C)]));
    },
    required: ['P'],
    check: (f) => {
      const F = f.F;
      const [P, A, B, C, D] = pts(f, 'P', 'A', 'B', 'C', 'D');
      const ten = F.add(num9(F), F.one);
      return onLine(F, P, C, D) && close(F, absF(F, cross(F, sub(F, B, A), sub(F, P, A))), ten);
    },
    fields: BOTH,
  },
  {
    tools: ['sq_sum', 'sq_diff'],
    name: 'sq_sum(line(A, B), A, B, 2·AB², along(+)) has PA² + PB² = 2·AB²; sq_diff(line(A, B), A, B, 9) has PA² − PB² = 9',
    build: (b, [A, B]) => {
      const ab = call('dist', [A, B]);
      b.add(
        'P',
        call(
          'sq_sum',
          [call('line', [A, B]), A, B, call('mul', [num(2), call('mul', [ab, ab])])],
          [along(1)],
        ),
      );
      b.add('Q', call('sq_diff', [call('line', [A, B]), A, B, num(9)]));
    },
    required: ['P', 'Q'],
    check: (f) => {
      const F = f.F;
      const [P, Q, A, B] = pts(f, 'P', 'Q', 'A', 'B');
      const ab = d2(F, A, B);
      return (
        close(F, F.add(d2(F, P, A), d2(F, P, B)), F.add(ab, ab)) &&
        close(F, F.sub(d2(F, Q, A), d2(F, Q, B)), num9(F))
      );
    },
    fields: FLOAT,
  },
  {
    tools: ['equal_power'],
    name: 'equal_power(line(A, C), circle(A, B), circle(C, D)): equal powers (line ∩ line: exact)',
    build: (b, [A, B, C, D]) => {
      b.add(
        'P',
        call('equal_power', [call('line', [A, C]), call('circle', [A, B]), call('circle', [C, D])]),
      );
    },
    required: ['P'],
    check: (f) => {
      const F = f.F;
      const [P, A, B, C, D] = pts(f, 'P', 'A', 'B', 'C', 'D');
      return (
        onLine(F, P, A, C) &&
        close(F, F.sub(d2(F, P, A), d2(F, A, B)), F.sub(d2(F, P, C), d2(F, C, D)))
      );
    },
    fields: BOTH,
  },
  {
    tools: ['at_power'],
    name: 'at_power(line(A, C), circle(A, B), 9, along(±)): power 9 with respect to circle(A, B)',
    build: (b, [A, B, C]) => {
      for (const s of [1, -1] as const)
        b.add(
          s === 1 ? 'P' : 'P_2',
          call('at_power', [call('line', [A, C]), call('circle', [A, B]), num(9)], [along(s)]),
        );
    },
    required: ['P', 'P_2'],
    check: (f) => {
      const F = f.F;
      const [P, Q, A, B] = pts(f, 'P', 'P_2', 'A', 'B');
      return [P, Q].every((X) => close(F, F.sub(d2(F, X, A), d2(F, A, B)), num9(F)));
    },
    fields: FLOAT,
  },
];

/** 9 in F. */
function num9<T>(F: Field<T>): T {
  const three = F.add(F.one, F.add(F.one, F.one));
  return F.mul(three, three);
}
