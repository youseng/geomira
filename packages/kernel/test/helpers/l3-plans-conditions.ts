/**
 * Argument plans of law L3 for the condition tools (ADR-0087). Random inputs rarely give a
 * condition an exact solution, and on a full line most tools have two or four candidates
 * (ambiguous without a selector). The plan builds a dyadic point P, a short segment of
 * integer direction around P (so P is the only solution in range), and the condition's
 * data made from P so that P satisfies it exactly:
 *   - sees: A and B with ∠APB = 45°, 90° or 135° (B − P a multiple of A − P turned by that
 *     angle), or an angle of three points given by a translated copy of A, P, B;
 *   - dist_line: a line ℓ of Pythagorean direction (unit normal exact) through a point Q
 *     with P − Q a multiple of the normal, and r = |P − Q|;
 *   - area_point and sq_sum: random A and B, and k = [PAB] or PA² + PB².
 * A quarter of the samples are left to the sampler (Undefined and Inexact compared too).
 */
import { abs, add, div, mul, rational, sub, type Rational } from '@geomira/num/rational';
import type { Rng } from '@geomira/num/rng';
import { call, lit, type Expr } from '../../src/expr';
import type { Capability } from '../../src/value';
import type { Builder } from './doc';

type XY = readonly [Rational, Rational];

export const CONDITION_PLANNED = ['sees', 'dist_line', 'area_point', 'sq_sum'];

function dyadic(rng: Rng): Rational {
  return rational(BigInt(rng.nextInt(16385) - 8192), 512n);
}

function at(b: Builder, [x, y]: XY): Expr {
  return b.add(`Q_{${String(b.doc.objects.length)}}`, call('point', [lit(x), lit(y)]));
}

function plus([x, y]: XY, k: Rational, [vx, vy]: XY): XY {
  return [add(x, mul(k, vx)), add(y, mul(k, vy))];
}

function int(n: number): Rational {
  return rational(BigInt(n));
}

function small(rng: Rng): XY {
  const v: XY = [int(rng.nextInt(9) - 4), int(rng.nextInt(9) - 4)];
  return v[0].num === 0n && v[1].num === 0n ? [int(1), int(2)] : v;
}

/** The short segment of integer direction around p: P is its only solution. */
function carrier(b: Builder, rng: Rng, p: XY): Expr {
  const d = small(rng);
  const e = rational(1n, 64n);
  const [u, v] = [at(b, plus(p, rational(-1n, 64n), d)), at(b, plus(p, e, d))];
  return b.add(`k${String(b.doc.objects.length)}`, call('segment', [u, v]));
}

/** u turned by 45°, 90° or 135° (unnormalised: lengths are scaled by √2 for 45° and 135°). */
function turned(u: XY, quarter: 1 | 2 | 3): XY {
  const [a, c] = u;
  if (quarter === 1) return [sub(a, c), add(a, c)];
  if (quarter === 2) return [sub(int(0), c), a];
  return [sub(sub(int(0), a), c), sub(a, c)];
}

function seesArgs(b: Builder, rng: Rng, p: XY, caps: readonly Capability[]): Expr[] {
  const u = small(rng);
  const quarter = ([1, 2, 3] as const)[rng.nextInt(3)] ?? 2;
  const s = rational(BigInt(rng.nextInt(7) + 1), 2n);
  const a = plus(p, int(1), u);
  const c = plus(p, s, turned(u, quarter));
  const [A, B] = [at(b, a), at(b, c)];
  if (caps.length === 4) return [A, B, lit(int(45 * quarter))];
  const t: XY = [dyadic(rng), dyadic(rng)];
  const shift = (q: XY): Expr => at(b, plus(q, int(1), t));
  return [A, B, shift(a), shift(p), shift(c)];
}

const PYTHAGOREAN: readonly XY[] = [
  [int(3), int(4)],
  [int(4), int(-3)],
  [int(-5), int(12)],
  [int(12), int(5)],
  [int(1), int(0)],
  [int(0), int(1)],
];

function distLineArgs(b: Builder, rng: Rng, p: XY): Expr[] {
  const d = PYTHAGOREAN[rng.nextInt(PYTHAGOREAN.length)] ?? [int(3), int(4)];
  const len = int(
    d[0].num === 0n || d[1].num === 0n ? 1 : d[1].num === 5n || d[0].num === -5n ? 13 : 5,
  );
  const m = rational(BigInt(rng.nextInt(15) + 1), 4n);
  const q = plus(p, m, [sub(int(0), d[1]), d[0]]);
  const Q = at(b, q);
  const l = b.add(`k${String(b.doc.objects.length)}`, call('line', [Q, at(b, plus(q, int(1), d))]));
  return [l, lit(mul(m, len))];
}

function sizeArgs(b: Builder, rng: Rng, p: XY, tool: string): Expr[] {
  const [a, c]: [XY, XY] = [
    [dyadic(rng), dyadic(rng)],
    [dyadic(rng), dyadic(rng)],
  ];
  const sq = (q: XY): Rational => {
    const [x, y] = [sub(q[0], p[0]), sub(q[1], p[1])];
    return add(mul(x, x), mul(y, y));
  };
  if (tool === 'sq_sum') return [at(b, a), at(b, c), lit(add(sq(a), sq(c)))];
  const cross = sub(mul(sub(a[0], p[0]), sub(c[1], p[1])), mul(sub(a[1], p[1]), sub(c[0], p[0])));
  return [at(b, a), at(b, c), lit(abs(div(cross, int(2))))];
}

/** The planned arguments of a condition tool, or undefined for the sampler's own draws. */
export function conditionPlan(
  b: Builder,
  rng: Rng,
  tool: string,
  caps: readonly Capability[],
): Expr[] | undefined {
  const carried = caps[0] === 'linear' && (tool !== 'dist_line' || caps.length === 3);
  if (!CONDITION_PLANNED.includes(tool) || !carried || rng.nextFloat() < 0.25) return undefined;
  const p: XY = [dyadic(rng), dyadic(rng)];
  const on = carrier(b, rng, p);
  if (tool === 'sees') return [on, ...seesArgs(b, rng, p, caps)];
  if (tool === 'dist_line') return [on, ...distLineArgs(b, rng, p)];
  return [on, ...sizeArgs(b, rng, p, tool)];
}
