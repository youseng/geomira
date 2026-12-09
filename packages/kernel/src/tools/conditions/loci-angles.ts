/**
 * The loci of the angle conditions (ADR-0087), field-generic, with cot θ instead of θ so that
 * angles given by points stay exact (cot = dot / cross, no trigonometry):
 *   - sees: ∠APB = θ (undirected, 0° < θ < 180°): two arcs through A and B, mirror images in
 *     AB. orient(+) is the arc on the left of A → B (cross(B − A, P − A) > 0), the circle with
 *     centre M + (cot θ / 2)·rot90(B − A) (M the midpoint of AB); orient(−) its mirror image;
 *   - dsees: ∡APB = θ (directed, mod 180°, counter-clockwise from line PA to line PB): one
 *     circle through A and B, the same centre M + (cot θ / 2)·rot90(B − A);
 *   - angle_from: ∠PAB = θ (vertex A): two rays from A, directions cot θ·(B − A) ± rot90(B − A),
 *     orient(+) on the left of A → B.
 * θ is a number of degrees or the angle of three points (∠XYZ; for dsees ∡XYZ or the directed
 * angle from line l to line m). Degenerate cases (each → Undefined): A = B; θ outside
 * (0°, 180°) (sees, angle_from) or θ ≡ 0° mod 180° (dsees: the locus is line AB); an angle of
 * three points with X = Y or Z = Y, or a flat one; parallel lines l, m (dsees: θ = 0°).
 * cot θ not representable (θ not 45°, 90° or 135° as a number over Q) → Inexact.
 */
import { assertNever } from '@geomira/num/assert';
import { inexact, isInexact, type Field, type Inexact } from '@geomira/num/field';
import * as Q from '@geomira/num/rational';
import { abs, half, isZeroVec, vAdd, vCross, vDot, vRot90, vScale, vSub } from '../../geom';
import type { EvalContext } from '../../tool';
import { undef, type Num, type Undefined, type Value, type Vec } from '../../value';
import { lineAt, numAt, pointAt } from '../args';
import type { Locus } from './solutions';

type Out<T> = Locus<T> | Undefined | Inexact | 'bad';
type Cot<T> = T | Undefined | Inexact;

const EXACT_COT: readonly (readonly [number, number])[] = [
  [45, 1],
  [90, 0],
  [135, -1],
];

/** n as a field element (integers are representable in every field of the kernel). */
function int<T>(F: Field<T>, n: number): T | Inexact {
  return F.fromRational(Q.fromInteger(n));
}

/**
 * cot θ of a number of degrees: undirected 0° < θ < 180°, directed θ reduced mod 180° (≢ 0°);
 * exact for 45°, 90° and 135°. Degenerate: θ out of range → Undefined; no order (mod p) or cos θ,
 * sin θ not representable → Inexact.
 */
function cotDegrees<T>(F: Field<T>, n: Num<T>, directed: boolean, ctx: EvalContext): Cot<T> {
  if (F.sign(n.v, 'dimensionless', ctx) === 'none')
    return inexact(`an angle in degrees needs an order, which ${F.name} lacks`);
  const k = directed ? Math.floor(F.toNumber(n.v) / 180) : 0;
  if (!Number.isSafeInteger(180 * k)) return undef('the angle is too large to reduce mod 180°');
  const shift = int(F, 180 * k);
  const top = int(F, 180);
  if (isInexact(shift)) return shift;
  if (isInexact(top)) return top;
  const v = F.sub(n.v, shift);
  const inRange =
    F.sign(v, 'dimensionless', ctx) === 1 && F.sign(F.sub(top, v), 'dimensionless', ctx) === 1;
  if (!inRange)
    return undef(
      directed
        ? '∡APB ≡ 0° (mod 180°): P would lie on line AB'
        : 'the angle must lie strictly between 0° and 180°',
    );
  const exact = n.exact === undefined ? undefined : Q.sub(n.exact, Q.fromInteger(180 * k));
  for (const [deg, cot] of EXACT_COT)
    if (exact !== undefined && Q.eq(exact, Q.fromInteger(deg))) {
      const c = int(F, cot);
      if (!isInexact(c)) return c;
    }
  const [c, s] = [F.cos(v), F.sin(v)];
  if (isInexact(c)) return c;
  if (isInexact(s)) return s;
  return F.div(c, s);
}

/** cot of the angle from u to v: directed (dot / cross) or undirected (dot / |cross|). */
function cotOf<T>(F: Field<T>, u: Vec<T>, v: Vec<T>, directed: boolean, ctx: EvalContext): Cot<T> {
  if (isZeroVec(F, u, ctx) || isZeroVec(F, v, ctx)) return undef('the angle has coincident points');
  const cross = vCross(F, u, v);
  const flat = F.isZero(cross, 'area', ctx);
  if (flat)
    return undef(directed ? 'the angle is 0° (mod 180°)' : 'the angle is flat (0° or 180°)');
  const c = directed ? cross : abs(F, cross, 'area', ctx);
  return isInexact(c) ? c : F.div(vDot(F, u, v), c);
}

/** The angle argument(s) from index i: θ, X Y Z, or (dsees) two lines. */
function angleArg<T>(
  F: Field<T>,
  args: readonly Value<T>[],
  i: number,
  directed: boolean,
  ctx: EvalContext,
): Cot<T> | 'bad' {
  const n = numAt(args, i);
  if (n !== undefined && args.length === i + 1) return cotDegrees(F, n, directed, ctx);
  const [X, Y, Z] = [pointAt(args, i), pointAt(args, i + 1), pointAt(args, i + 2)];
  if (X !== undefined && Y !== undefined && Z !== undefined && args.length === i + 3)
    return cotOf(F, vSub(F, X, Y), vSub(F, Z, Y), directed, ctx);
  const [l, m] = [lineAt(args, i), lineAt(args, i + 1)];
  if (directed && l !== undefined && m !== undefined && args.length === i + 2)
    return cotOf(F, l.d, m.d, true, ctx);
  return 'bad';
}

function points2<T>(args: readonly Value<T>[]): [Vec<T>, Vec<T>] | undefined {
  const [A, B] = [pointAt(args, 0), pointAt(args, 1)];
  return A === undefined || B === undefined ? undefined : [A, B];
}

/** The centre M + (cot / 2)·rot90(B − A) of the circle through A and B of the angle. */
function centre<T>(F: Field<T>, A: Vec<T>, B: Vec<T>, cot: T, sign: 1 | -1): Vec<T> {
  const M = vScale(F, vAdd(F, A, B), half(F));
  const k = F.mul(half(F), sign === 1 ? cot : F.neg(cot));
  return vAdd(F, M, vScale(F, vRot90(F, vSub(F, B, A)), k));
}

function dist2<T>(F: Field<T>, a: Vec<T>, b: Vec<T>): T {
  const w = vSub(F, a, b);
  return vDot(F, w, w);
}

const SAME = undef('A = B: the angle at P is undefined');

/** ∠APB = θ: two arcs. */
export function seesLocus<T>(F: Field<T>, args: readonly Value<T>[], ctx: EvalContext): Out<T> {
  return angleLocus(F, args, ctx, 'sees');
}

/** ∡APB = θ: one circle. */
export function dseesLocus<T>(F: Field<T>, args: readonly Value<T>[], ctx: EvalContext): Out<T> {
  return angleLocus(F, args, ctx, 'dsees');
}

/** ∠APB = θ (two arcs) or ∡APB = θ (one circle). */
function angleLocus<T>(
  F: Field<T>,
  args: readonly Value<T>[],
  ctx: EvalContext,
  kind: 'sees' | 'dsees',
): Out<T> {
  const AB = points2(args);
  if (AB === undefined) return 'bad';
  const [A, B] = AB;
  const cot = angleArg(F, args, 2, kind === 'dsees', ctx);
  if (cot === 'bad') return 'bad';
  if (isZeroVec(F, vSub(F, B, A), ctx)) return SAME;
  if (typeof cot === 'object' && cot !== null && 'kind' in cot) return cot;
  const base = {
    excluded: [A, B],
    excludedWhy:
      'not a solution: P would be one of the two points the angle is seen from, where it is undefined',
  };
  const O = centre(F, A, B, cot, 1);
  const r2 = dist2(F, O, A);
  switch (kind) {
    case 'dsees':
      return {
        ...base,
        what: '∡APB = θ',
        pieces: [{ curve: { kind: 'circle', c: O, r2, arc: null, anchor: A }, label: 0 }],
      };
    case 'sees': {
      const O2 = centre(F, A, B, cot, -1);
      return {
        ...base,
        what: '∠APB = θ',
        pieces: [
          { curve: { kind: 'circle', c: O, r2, arc: { from: B, to: A }, anchor: B }, label: 1 },
          { curve: { kind: 'circle', c: O2, r2, arc: { from: A, to: B }, anchor: A }, label: -1 },
        ],
      };
    }
    default:
      return assertNever(kind, 'angle locus');
  }
}

/** ∠PAB = θ: two rays from A. */
export function angleFromLocus<T>(
  F: Field<T>,
  args: readonly Value<T>[],
  ctx: EvalContext,
): Out<T> {
  const AB = points2(args);
  if (AB === undefined) return 'bad';
  const [A, B] = AB;
  const cot = angleArg(F, args, 2, false, ctx);
  if (cot === 'bad') return 'bad';
  const d = vSub(F, B, A);
  if (isZeroVec(F, d, ctx)) return undef('A = B: the angle at A is undefined');
  if (typeof cot === 'object' && cot !== null && 'kind' in cot) return cot;
  const ray = (sign: 1 | -1) => {
    const n = vRot90(F, d);
    const dir = vAdd(F, vScale(F, d, cot), sign === 1 ? n : vScale(F, n, F.neg(F.one)));
    return { kind: 'line', p: A, d: dir, lo: F.zero, hi: null, chiral: false } as const;
  };
  return {
    pieces: [
      { curve: ray(1), label: 1 },
      { curve: ray(-1), label: -1 },
    ],
    excluded: [A],
    excludedWhy: 'not a solution: the angle at A is undefined at P = A',
    what: '∠PAB = θ',
  };
}
