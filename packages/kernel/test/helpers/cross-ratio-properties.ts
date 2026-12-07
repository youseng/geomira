/**
 * Property tests of the line at infinity and the cross ratio (ADR-0086), spread into
 * tools.property.test.ts's PROPERTIES. The cross ratio is rational, so the identities are
 * checked exactly over Q (law L3 compares the floats with this oracle).
 */
import type { Field } from '@geomira/num/field';
import { RationalField } from '@geomira/num/rational-field';
import { call } from '../../src/expr';
import { num } from './doc';
import { asNum, type Figure } from './figure';
import type { V11Property } from './v11-properties';

const EXACT = [RationalField] as Field<unknown>[];

/** The named number. */
function n<T>(f: Figure<T>, x: string): T {
  return asNum(f.get(x));
}

/** Whether two named numbers are equal. */
function same<T>(f: Figure<T>, a: string, b: string): boolean {
  return f.F.eq(n(f, a), n(f, b));
}

export const CROSS_RATIO_PROPERTIES: readonly V11Property[] = [
  {
    tools: ['cross_ratio', 'divide'],
    name: 'cross_ratio on a line: (A,B;D,C) = 1/(A,B;C,D), (B,A;C,D) = 1/(A,B;C,D), (A,C;B,D) = 1 − (A,B;C,D)',
    build: (b, [A, B]) => {
      const C = b.call('C1', 'divide', A, B, num('2/7'));
      const D = b.call('D1', 'divide', A, B, num('-5/3'));
      b.call('r', 'cross_ratio', A, B, C, D);
      b.call('r_dc', 'cross_ratio', A, B, D, C);
      b.call('r_ba', 'cross_ratio', B, A, C, D);
      b.call('r_cb', 'cross_ratio', A, C, B, D);
    },
    required: ['r', 'r_dc', 'r_ba', 'r_cb'],
    check: (f) => {
      const F = f.F;
      const r = n(f, 'r');
      return (
        F.eq(F.mul(r, n(f, 'r_dc')), F.one) &&
        F.eq(F.mul(r, n(f, 'r_ba')), F.one) &&
        F.eq(F.add(r, n(f, 'r_cb')), F.one)
      );
    },
    fields: EXACT,
  },
  {
    tools: ['cross_ratio', 'line', 'intersect'],
    name: 'the cross ratio of the pencil through C equals that of its points on AB and on another transversal',
    build: (b, [A, B, C, D]) => {
      const P = [num('1/3'), num('5/2'), num('-2/5'), num('7/4')].map((r, i) =>
        b.call(`X${String(i)}`, 'divide', A, B, r),
      );
      const ls = P.map((X, i) => b.call(`m${String(i)}`, 'line', C, X));
      const t = b.call('t', 'line', D, call('midpoint', [A, C]));
      const Y = ls.map((l, i) => b.call(`Y${String(i)}`, 'intersect', l, t));
      b.call('r_pts', 'cross_ratio', ...P);
      b.call('r_lines', 'cross_ratio', ...ls);
      b.call('r_t', 'cross_ratio', ...Y);
    },
    required: ['r_pts', 'r_lines'],
    check: (f) =>
      same(f, 'r_pts', 'r_lines') &&
      // The transversal may meet a line of the pencil at infinity: then that point is ideal.
      (f.get('r_t').kind !== 'number' || same(f, 'r_t', 'r_lines')),
    fields: EXACT,
  },
  {
    tools: ['cross_ratio', 'circumcircle', 'other'],
    name: 'four concyclic points: their cross ratio equals that of the pencil from a fifth point of the circle (Chasles)',
    build: (b, [A, B, C, D]) => {
      const c = b.call('c', 'circumcircle', A, B, C);
      const E = b.call('E', 'other', call('line', [A, D]), c, A);
      const P = b.call('P', 'other', call('line', [B, D]), c, B);
      b.call('r_pts', 'cross_ratio', A, B, C, E);
      b.call('r_lines', 'cross_ratio', ...[A, B, C, E].map((X) => call('line', [P, X])));
    },
    required: ['r_pts', 'r_lines'],
    check: (f) => same(f, 'r_pts', 'r_lines'),
    fields: EXACT,
  },
  {
    tools: ['line_at_infinity', 'cross_ratio', 'intersect', 'harmonic_conjugate'],
    name: 'with the point at infinity of AB, the midpoint is harmonic: (A,B;M,X∞) = −1; the harmonic conjugate of ℓ∞ in two parallels is the midway parallel',
    build: (b, [A, B, C]) => {
      const M = b.call('M', 'midpoint', A, B);
      const X = b.call('X', 'intersect', call('line', [A, B]), call('line_at_infinity', []));
      b.call('r', 'cross_ratio', A, B, M, X);
      const k = b.call('k', 'parallel', C, call('line', [A, B]));
      const h = b.call(
        'h',
        'harmonic_conjugate',
        call('line', [A, B]),
        k,
        call('line_at_infinity', []),
      );
      b.call('N', 'intersect', h, call('line', [A, C]));
      b.call('N2', 'midpoint', A, C);
    },
    required: ['r', 'h'],
    check: (f) => {
      const [x, h] = [f.get('X'), f.get('h')];
      const [N, N2] = [f.get('N'), f.get('N2')];
      return (
        x.kind === 'ideal_point' &&
        f.F.eq(n(f, 'r'), f.F.neg(f.F.one)) &&
        h.kind === 'line' &&
        N.kind === 'point' &&
        N2.kind === 'point' &&
        f.F.eq(N.x, N2.x) &&
        f.F.eq(N.y, N2.y)
      );
    },
    fields: EXACT,
  },
];
