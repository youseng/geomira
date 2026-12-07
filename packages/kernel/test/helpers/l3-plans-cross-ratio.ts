/**
 * Argument plans of law L3 for cross_ratio (ADR-0086). Random points are never collinear or
 * concyclic, so the oracle could not compare the defined cross ratio without a plan: four
 * dyadic points on a line of integer direction (every coordinate exact in floats), four
 * points at distance 5k from a dyadic center along the integer vectors of length 5
 * (concyclic, exact), or four lines through one dyadic point with integer directions (or
 * four parallels). A quarter of the samples are left to the sampler (Undefined compared).
 */
import { add, mul, rational, type Rational } from '@geomira/num/rational';
import type { Rng } from '@geomira/num/rng';
import { call, lit, type Expr } from '../../src/expr';
import type { Capability } from '../../src/value';
import type { Builder } from './doc';

type XY = readonly [Rational, Rational];

const LENGTH5: readonly (readonly [number, number])[] = [
  [5, 0],
  [0, 5],
  [-5, 0],
  [0, -5],
  [3, 4],
  [4, 3],
  [-3, 4],
  [-4, 3],
  [3, -4],
  [4, -3],
  [-3, -4],
  [-4, -3],
];

function dyadic(rng: Rng): Rational {
  return rational(BigInt(rng.nextInt(16385) - 8192), 512n);
}

/** Four distinct entries of xs, in a random order. */
function fourOf<X>(rng: Rng, xs: readonly X[]): X[] {
  const left = [...xs];
  const out: X[] = [];
  while (out.length < 4 && left.length > 0) {
    const [x] = left.splice(rng.nextInt(left.length), 1);
    if (x !== undefined) out.push(x);
  }
  return out;
}

function at(b: Builder, [x, y]: XY): Expr {
  return b.add(`Q_{${String(b.doc.objects.length)}}`, call('point', [lit(x), lit(y)]));
}

function along([x, y]: XY, k: Rational, [vx, vy]: readonly [number, number]): XY {
  return [add(x, mul(k, rational(BigInt(vx)))), add(y, mul(k, rational(BigInt(vy))))];
}

function direction(rng: Rng): readonly [number, number] {
  const v: [number, number] = [rng.nextInt(9) - 4, rng.nextInt(9) - 4];
  return v[0] === 0 && v[1] === 0 ? [1, 0] : v;
}

function points(b: Builder, rng: Rng): Expr[] {
  const o: XY = [dyadic(rng), dyadic(rng)];
  if (rng.nextFloat() < 0.5) {
    const v = direction(rng);
    const ks = fourOf(
      rng,
      [-7, -5, -3, -2, -1, 1, 2, 3, 5, 8].map((n) => rational(BigInt(n), 4n)),
    );
    return ks.map((k) => at(b, along(o, k, v)));
  }
  const k = rational(BigInt(rng.nextInt(8) + 1), 8n);
  return fourOf(rng, LENGTH5).map((v) => at(b, along(o, k, v)));
}

function lines(b: Builder, rng: Rng): Expr[] {
  const o: XY = [dyadic(rng), dyadic(rng)];
  const name = () => `k${String(b.doc.objects.length)}`;
  if (rng.nextFloat() < 0.2) {
    const v = direction(rng);
    const offsets = fourOf(
      rng,
      [-3, -2, -1, 1, 2, 4].map((n) => rational(BigInt(n), 2n)),
    );
    return offsets.map((s) => {
      const p = along(o, s, [-v[1], v[0]]);
      return b.add(name(), call('line', [at(b, p), at(b, along(p, rational(1n), v))]));
    });
  }
  const P = at(b, o);
  const ds = fourOf(rng, [
    [1, 0],
    [0, 1],
    [1, 1],
    [1, -1],
    [2, 1],
    [1, 2],
    [-1, 3],
    [3, -2],
  ] as const);
  return ds.map((v) => b.add(name(), call('line', [P, at(b, along(o, rational(1n), v))])));
}

/** The planned arguments of cross_ratio, or undefined for the sampler's own draws. */
export function crossRatioPlan(
  b: Builder,
  rng: Rng,
  tool: string,
  caps: readonly Capability[],
): Expr[] | undefined {
  if (tool !== 'cross_ratio' || rng.nextFloat() < 0.25) return undefined;
  return caps[0] === 'pline' ? lines(b, rng) : points(b, rng);
}
