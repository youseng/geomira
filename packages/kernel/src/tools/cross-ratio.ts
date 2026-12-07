/**
 * cross_ratio (ADR-0086): the signed, ordered cross ratio as a number, with the convention
 *   (A, B; C, D) = ((a − c)(b − d)) / ((a − d)(b − c)),
 * the same as the claim kind `cross_ratio` (ADR-0040 decision 15). Rational in its arguments:
 * exact over Q and mod p.
 *
 * Points (four points, any of them may be a point at infinity):
 *   - Four finite points: a, b, c, d are complex coordinates. The value is real exactly when the
 *     four are collinear or concyclic, so the measurement accepts exactly those configurations:
 *     on a line it is the ratio of directed lengths, on a circle the cross ratio of the complex
 *     coordinates in the order picked (a self-crossing order included). Realness is decided on
 *     Im(N·D̄)/(|N|·|D|) as a dimensionless sine with the band (N, D the numerator and the
 *     denominator): within EPS real; inside the band Undefined (ambiguous); beyond it Undefined
 *     (neither collinear nor concyclic: an arbitrary quadrilateral is rejected).
 *   - One point at infinity X∞: the other three must lie on one line with X∞'s direction; the
 *     value is the limit, the two factors with X∞ dropped (e.g. (A, B; C, ∞) = (a − c)/(b − c)).
 *   - Four points at infinity: the cross ratio of their directions (a pencil of parallels'
 *     directions, the points of the line at infinity), as for lines below.
 *   - Two or three points at infinity with finite points: no line holds them → Undefined.
 * Lines (four lines, one of them may be the line at infinity):
 *   - Four concurrent lines with directions u: cross(ua, uc)·cross(ub, ud) over
 *     cross(ua, ud)·cross(ub, uc): the cross ratio of the points where any transversal cuts them.
 *   - Four parallel lines (concurrent at a point at infinity): the ratio of their signed offsets
 *     s along a common normal, the cross ratio of their points on a perpendicular transversal.
 *     The line at infinity belongs to that pencil (its offset is ∞: the limit as above).
 *   - Not concurrent (decided as an incidence with the band) → Undefined.
 * Degenerate cases are in the tool's `degenerate` list (each a test).
 */
import type { Field } from '@geomira/num/field';
import { cConj, cMul, cSub, complex, type Complex } from '@geomira/num/complex';
import { isZeroVec, signNormalized, vAdd, vCross, vDot, vRot90, vScale, vSub } from '../geom';
import { requireOnLine } from '../incidence';
import type { EvalContext, ExampleArg, Signature, ToolSpec } from '../tool';
import { numOf, undef, type IdealPoint, type Line, type Value, type Vec } from '../value';
import { badArgs, degenerateLine } from './args';
import { parallelism } from './parallel-lines';

const NAME = 'cross_ratio';
const ORDINAL = ['first', 'second', 'third', 'fourth'] as const;
const PAIRS: readonly (readonly [number, number])[] = [
  [0, 1],
  [0, 2],
  [0, 3],
  [1, 2],
  [1, 3],
  [2, 3],
];

function repeated(i: number, j: number, what: string): Value<never> {
  return undef(
    `repeated input: the ${ORDINAL[i] ?? ''} and ${ORDINAL[j] ?? ''} ${what} coincide (a cross ratio needs four distinct ${what})`,
  );
}

/** A banded zero decision of x/√n (dimensionless): true, false or the ambiguous Undefined. */
function zeroSine<T>(F: Field<T>, x: T, n: T, ctx: EvalContext, what: string): boolean | Value<T> {
  const s = signNormalized(F, x, n, 'dimensionless', ctx);
  if (s === 'ambiguous') return undef(`ambiguous: ${what} within the band`);
  return s === 0 || (s === 'none' && F.eq(x, F.zero));
}

/** (n0·n1)/(d0·d1) for real factors; the caller has excluded zero denominators. */
function quotient<T>(F: Field<T>, n0: T, n1: T, d0: T, d1: T): Value<T> {
  return numOf(F.div(F.mul(n0, n1), F.mul(d0, d1)));
}

/** The cross ratio of four directions (cross products; distinct directions checked). */
function ofDirections<T>(
  F: Field<T>,
  u: readonly Vec<T>[],
  ctx: EvalContext,
  what: string,
): Value<T> {
  const [a, b, c, d] = u;
  if (a === undefined || b === undefined || c === undefined || d === undefined)
    return badArgs(NAME);
  for (const [i, j] of PAIRS) {
    const [p, q] = [u[i], u[j]];
    if (p === undefined || q === undefined) continue;
    const z = zeroSine(F, vCross(F, p, q), F.mul(vDot(F, p, p), vDot(F, q, q)), ctx, `two ${what}`);
    if (typeof z !== 'boolean') return z;
    if (z) return repeated(i, j, what);
  }
  return quotient(F, vCross(F, a, c), vCross(F, b, d), vCross(F, a, d), vCross(F, b, c));
}

const toC = <T>(v: Vec<T>): Complex<T> => complex(v.x, v.y);

/** Four finite points: the complex cross ratio, real exactly on a line or a circle. */
function finitePoints<T>(F: Field<T>, p: readonly Vec<T>[], ctx: EvalContext): Value<T> {
  const [a, b, c, d] = p.map(toC);
  if (a === undefined || b === undefined || c === undefined || d === undefined)
    return badArgs(NAME);
  const N = cMul(F, cSub(F, a, c), cSub(F, b, d));
  const D = cMul(F, cSub(F, a, d), cSub(F, b, c));
  const ND = cMul(F, N, cConj(F, D));
  const nn = F.mul(
    F.add(F.mul(N.re, N.re), F.mul(N.im, N.im)),
    F.add(F.mul(D.re, D.re), F.mul(D.im, D.im)),
  );
  const real = zeroSine(F, ND.im, nn, ctx, 'the four points are nearly on a line or a circle:');
  if (typeof real !== 'boolean') return real;
  if (!real)
    return undef(
      'the four points are neither collinear nor concyclic: their cross ratio is not a real number',
    );
  return numOf(F.div(ND.re, F.add(F.mul(D.re, D.re), F.mul(D.im, D.im))));
}

/**
 * One point at infinity at index k: the three finite points on one line with its direction; the
 * value drops the two factors that contain it.
 */
function oneAtInfinity<T>(
  F: Field<T>,
  p: readonly (Vec<T> | IdealPoint<T>)[],
  k: number,
  ctx: EvalContext,
): Value<T> {
  const X = p[k];
  const fin = p.filter((v): v is Vec<T> => !('kind' in v));
  const [P, Q, R] = fin;
  if (X === undefined || !('kind' in X) || P === undefined || Q === undefined || R === undefined)
    return badArgs(NAME);
  for (const [u, v] of [
    [Q, R],
    [P, R],
  ] as const) {
    const w = vSub(F, v, u);
    const on = zeroSine(
      F,
      vCross(F, w, X.d),
      F.mul(vDot(F, w, w), vDot(F, X.d, X.d)),
      ctx,
      'the line',
    );
    if (typeof on !== 'boolean') return on;
    if (!on)
      return undef(
        'the three finite points are not on one line with the direction of the point at infinity',
      );
  }
  // Directed coordinates along X's direction: t(V) = V·d (a common positive factor cancels).
  const t = p.map((v) => ('kind' in v ? F.zero : vDot(F, v, X.d)));
  const [a, b, c, d] = t;
  if (a === undefined || b === undefined || c === undefined || d === undefined)
    return badArgs(NAME);
  const factors: readonly [T | null, T | null, T | null, T | null] = [
    k === 0 || k === 2 ? null : F.sub(a, c),
    k === 1 || k === 3 ? null : F.sub(b, d),
    k === 0 || k === 3 ? null : F.sub(a, d),
    k === 1 || k === 2 ? null : F.sub(b, c),
  ];
  const [n0, n1, d0, d1] = factors.map((f) => f ?? F.one);
  if (n0 === undefined || n1 === undefined || d0 === undefined || d1 === undefined)
    return badArgs(NAME);
  return quotient(F, n0, n1, d0, d1);
}

function pointsForm<T>(F: Field<T>, args: readonly Value<T>[], ctx: EvalContext): Value<T> {
  const p: (Vec<T> | IdealPoint<T>)[] = [];
  for (const v of args) {
    if (v.kind === 'point') p.push({ x: v.x, y: v.y });
    else if (v.kind === 'ideal_point') p.push(v);
    else return badArgs(NAME);
  }
  const ideals = p.flatMap((v, i) => ('kind' in v ? [i] : []));
  if (ideals.length === 4)
    return ofDirections(
      F,
      p.map((v) => ('kind' in v ? v.d : v)),
      ctx,
      'points',
    );
  for (const [i, j] of PAIRS) {
    const [u, v] = [p[i], p[j]];
    if (u === undefined || v === undefined || 'kind' in u || 'kind' in v) continue;
    if (isZeroVec(F, vSub(F, u, v), ctx)) return repeated(i, j, 'points');
  }
  if (ideals.length >= 2) {
    const [i, j] = ideals;
    const [u, v] = [p[i ?? 0], p[j ?? 0]];
    if (u !== undefined && v !== undefined && 'kind' in u && 'kind' in v) {
      const same = zeroSine(
        F,
        vCross(F, u.d, v.d),
        F.mul(vDot(F, u.d, u.d), vDot(F, v.d, v.d)),
        ctx,
        'two points',
      );
      if (same === true) return repeated(i ?? 0, j ?? 0, 'points');
    }
    return undef('no line holds two points at infinity and a finite point: not collinear');
  }
  const [k] = ideals;
  if (k !== undefined) return oneAtInfinity(F, p, k, ctx);
  return finitePoints(
    F,
    p.filter((v): v is Vec<T> => !('kind' in v)),
    ctx,
  );
}

/** The signed offset of l from the line through o with normal n: the s with o + s·n on l. */
function offset<T>(F: Field<T>, l: Line<T>, o: Vec<T>, n: Vec<T>): T {
  return F.div(vCross(F, l.d, vSub(F, l.p, o)), vCross(F, l.d, n));
}

/** Four lines (one may be the line at infinity): see the module comment. */
function linesForm<T>(F: Field<T>, args: readonly Value<T>[], ctx: EvalContext): Value<T> {
  const ls: (Line<T> | null)[] = [];
  for (const v of args) {
    if (v.kind === 'line') {
      const bad = degenerateLine(F, v, ctx);
      if (bad !== undefined) return bad;
      ls.push(v);
    } else if (v.kind === 'ideal_line') ls.push(null);
    else return badArgs(NAME);
  }
  const infs = ls.flatMap((l, i) => (l === null ? [i] : []));
  if (infs.length > 1) return repeated(infs[0] ?? 0, infs[1] ?? 0, 'lines');
  let allParallel = true;
  for (const [i, j] of PAIRS) {
    const [u, v] = [ls[i], ls[j]];
    if (u === undefined || v === undefined || u === null || v === null) continue;
    const r = parallelism(F, u, v, ctx);
    if (r === 'coincident') return repeated(i, j, 'lines');
    if (r === 'meet') allParallel = false;
  }
  const notConcurrent = undef('the four lines are not concurrent: a pencil needs one common point');
  const finite = ls.filter((l): l is Line<T> => l !== null);
  const [a] = finite;
  if (a === undefined) return badArgs(NAME);
  if (allParallel) {
    const n = vRot90(F, a.d);
    const s = ls.map((l) => (l === null ? null : offset(F, l, a.p, n)));
    const [sa, sb, sc, sd] = s;
    const f = (x: T | null | undefined, y: T | null | undefined): T | null =>
      x === null || y === null || x === undefined || y === undefined ? null : F.sub(x, y);
    const [n0, n1, d0, d1] = [f(sa, sc), f(sb, sd), f(sa, sd), f(sb, sc)].map((x) => x ?? F.one);
    if (n0 === undefined || n1 === undefined || d0 === undefined || d1 === undefined)
      return badArgs(NAME);
    return quotient(F, n0, n1, d0, d1);
  }
  if (infs.length > 0) return notConcurrent;
  const b = finite.find((l) => parallelism(F, a, l, ctx) === 'meet');
  if (b === undefined) return notConcurrent;
  const den = vCross(F, a.d, b.d);
  const P = vAdd(F, a.p, vScale(F, a.d, F.div(vCross(F, vSub(F, b.p, a.p), b.d), den)));
  for (const l of finite) {
    const off = requireOnLine(
      F,
      P,
      l,
      ctx,
      'the four lines are not concurrent: a pencil needs one common point',
    );
    if (off !== undefined) return off;
  }
  return ofDirections(
    F,
    finite.map((l) => l.d),
    ctx,
    'lines',
  );
}

function crossRatio<T>(F: Field<T>, args: readonly Value<T>[], ctx: EvalContext): Value<T> {
  if (args.length !== 4) return badArgs(NAME);
  return args.some((v) => v.kind === 'line' || v.kind === 'ideal_line')
    ? linesForm(F, args, ctx)
    : pointsForm(F, args, ctx);
}

const POINTS: Signature = {
  params: ['ppoint', 'ppoint', 'ppoint', 'ppoint'],
  // (A, B; C, D) = (B, A; D, C), a double transposition: no 'permute' symmetry states it.
  symmetry: [],
  output: ['number'],
};
const LINES: Signature = {
  params: ['pline', 'pline', 'pline', 'pline'],
  symmetry: [],
  output: ['number'],
};
const P = (x: string, y: string): readonly [string, string] => [x, y];
const line = (a: readonly [string, string], b: readonly [string, string]): ExampleArg => ({
  through: [a, b],
  as: 'line',
});

export const CROSS_RATIO_TOOLS: readonly ToolSpec[] = [
  {
    id: NAME,
    name: NAME,
    family: 'measures',
    signatures: [POINTS, LINES],
    outputKinds: ['number'],
    compute: crossRatio,
    degenerate: [
      'two of the four points coincide → Undefined (repeated input)',
      'four points neither collinear nor concyclic → Undefined',
      'four points within the band of a line or a circle → Undefined (ambiguous)',
      'a point at infinity with the three others on a line of its direction → the limit',
      'a point at infinity off the direction of the three others → Undefined',
      'two or three points at infinity with finite points → Undefined (not collinear)',
      'four points at infinity → the cross ratio of their directions',
      'two of the four lines coincide → Undefined (repeated input)',
      'four lines that are not concurrent → Undefined (within the band: ambiguous)',
      'four parallel lines → the cross ratio of their offsets (concurrent at infinity)',
      'the line at infinity with three parallel lines → the limit; with lines that meet → Undefined',
    ],
    export: 'numeric',
    doc: 'cross_ratio(A, B, C, D) = ((a − c)(b − d)) / ((a − d)(b − c)), signed and in the order given, for four distinct collinear points (directed lengths; a point at infinity by the limit) or four distinct concyclic points (complex coordinates); any other four points → Undefined. cross_ratio(a, b, c, d) for four distinct concurrent lines (or parallel lines, concurrent at infinity): the cross ratio of the pencil, equal to that of its points on any transversal. Exact.',
    examples: [
      { args: [P('-1', '0'), P('1', '0'), P('0', '0'), P('3', '0')] },
      { args: [P('0', '0'), P('1', '0'), P('1', '1'), P('0', '1')] },
      {
        args: [
          line(P('0', '0'), P('1', '0')),
          line(P('0', '0'), P('0', '1')),
          line(P('0', '0'), P('1', '1')),
          line(P('0', '0'), P('1', '2')),
        ],
      },
    ],
  },
];
