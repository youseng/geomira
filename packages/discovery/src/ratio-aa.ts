/** ADR-0112. Use two congruences of the completed angle lattice. No triangle enumeration. */
import { formatRational, ONE, rational, type Rational } from '@geomira/num/rational';
import { angleWitness, anglesFollow } from './angle-lattice';
import type { AngleVars } from './angles';
import type { Closure } from './closure';
import type { TermArg } from './closure-view';
import type { Lattice } from './lattice';
import { step, type Input } from './provenance';
import { equation, RatioBasis, type Equation, type Segment } from './ratio-lattice';
import { orientation } from './ratio-theorems';
import { objectKey } from './terms';

export const AA_WORK = 16;
export const AA_POINTS = 8;
type Triangle = readonly [string, string, string];
type Pair = readonly [Triangle, Triangle];

function join(c: Closure, ab: Segment, ac: Segment): Triangle | undefined {
  const [a, b] = ab.map((p) => c.points.find(p));
  const [u, v] = ac.map((p) => c.points.find(p));
  if (!a || !b || !u || !v) return undefined;
  if (a === u) return [a, b, v];
  if (a === v) return [a, b, u];
  if (b === u) return [b, a, v];
  if (b === v) return [b, a, u];
  return undefined;
}

/** A product AB · DF = AC · DE suggests ABC and DEF, or the other pairing. */
function* products(c: Closure, target: Equation): Generator<Pair> {
  const [ab, df] = target.left,
    [ac, de] = target.right;
  if (!ab || !df || !ac || !de) return;
  for (const [x, y] of [
    [ac, de],
    [de, ac],
  ] as const) {
    const first = join(c, ab, x);
    const second = join(c, y, df);
    if (first && second) yield [first, second];
  }
}

function* ends(c: Closure, [x, y]: Segment): Generator<Segment> {
  const a = c.points.find(x),
    b = c.points.find(y);
  yield [a, b];
  yield [b, a];
}

type Side = { readonly point: string; readonly length: string };

/** A snapshot's point and length classes are fixed. Index just the allowed scales
 * and reuse the short lists of incident sides across requests. */
class Sides {
  private readonly points: string[] = [];
  private readonly known = new Map<string, Map<string, Set<string>>>();
  private readonly cache = new Map<string, Side[]>();

  constructor(private readonly c: Closure) {
    for (const p of c.place.keys()) {
      this.points.push(p);
      if (this.points.length === AA_POINTS) break;
    }
  }

  remember(s: string, t: string, k: Rational) {
    const key = formatRational(k);
    const at = this.known.get(key) ?? new Map<string, Set<string>>();
    const from = this.c.lengths.find(s);
    const to = at.get(from) ?? new Set<string>();
    to.add(this.c.lengths.find(t));
    at.set(from, to);
    this.known.set(key, at);
  }

  private incident(p: string): Side[] {
    const hit = this.cache.get(p);
    if (hit) return hit;
    const result = this.points
      .filter((point) => point !== p)
      .map((point) => ({
        point,
        length: this.c.lengths.find(this.c.segment(p, point)),
      }));
    this.cache.set(p, result);
    return result;
  }

  /** The side AC suggests a corresponding DF, never a proof. The length algebra
   * must still justify the scale when cancelling these sides of the triangles. */
  *pairs(target: Equation): Generator<Pair> {
    const [ab] = target.left,
      [de] = target.right;
    const k = target.scale,
      equal = k.num === k.den;
    const at = this.known.get(formatRational(k));
    if (!ab || !de || (!equal && !at)) return;
    for (const [a, b] of ends(this.c, ab))
      for (const [d, e] of ends(this.c, de)) {
        if (equal && a !== d && d !== b && a !== e)
          yield [
            [a, b, d],
            [d, e, a],
          ];
        for (const { point: x, length: s } of this.incident(a)) {
          const partners = at?.get(s);
          if (x === b || (!equal && !partners)) continue;
          for (const { point: y, length: t } of this.incident(d)) {
            if (y === e || (equal && x === d && y === a)) continue;
            if (equal ? s === t : partners?.has(t))
              yield [
                [a, b, x],
                [d, e, y],
              ];
          }
        }
      }
  }
}

/** Shown angle pairs already name both triangles. Their correspondence still needs
 * two actual angle witnesses. Try both orders of the second pair of arms. */
function* given(c: Closure): Generator<Pair> {
  for (const item of c.premises.slice(0, AA_WORK / 2)) {
    if (item.kind !== 'dangle' && item.kind !== 'angle_eq') continue;
    const [a, b, x, d, e, y] = item.args.flatMap((t) => ('id' in t ? [objectKey(t.id)] : []));
    if (!a || !b || !x || !d || !e || !y) continue;
    yield [
      [a, b, x],
      [d, e, y],
    ];
    yield [
      [a, b, x],
      [y, e, d],
    ];
  }
}

/** Keep the two actual ordered triples in the replay. The canonical
 * claim key may already be a displayed premise (ADR-0175). */
function angles(first: Triangle, [d, e, y]: Triangle, reverse: boolean) {
  const second = reverse ? [y, e, d] : [d, e, y];
  const args: TermArg[] = [{ lit: ONE }, ...[...first, ...second].map((key) => ({ key }))];
  const label = `dangle(${first.join(',')})=dangle(${second.join(',')})`;
  return { args, label };
}

/** The sign for both angles is fixed by the two triangle orientations. Each proper
 * interior angle belongs to (0, π), so a matching residue in that branch gives AA. */
function witnesses(
  c: Closure,
  v: AngleVars,
  l: Lattice,
  [[a, b, x], [d, e, y]]: Pair,
): Input[] | undefined {
  const s = orientation(c, a, b, x),
    t = orientation(c, d, e, y);
  if (!s || !t) return undefined;
  // Comparing a triangle with its own permutation can hide the very isosceles
  // or equilateral observation being sought (ADR-0132). Shared sides are fine.
  if (new Set([a, b, x, d, e, y].map((p) => c.points.find(p))).size < 4) return undefined;
  const first = angles([b, a, x], [e, d, y], s !== t);
  const second = angles([a, b, x], [d, e, y], s !== t);
  const ok = (args: TermArg[]) => anglesFollow(c, v, l, 'dangle', args);
  if (!ok(first.args) || !ok(second.args)) return undefined;
  return [
    step(`orientation(${b},${a},${x})=${String(s)}`, 'Orientation in this drawing', [], 0),
    step(`orientation(${e},${d},${y})=${String(t)}`, 'Orientation in this drawing', [], 0),
    angleWitness(c, v, l, 'dangle', first.args, first.label),
    angleWitness(c, v, l, 'dangle', second.args, second.label),
  ];
}

function add(c: Closure, basis: RatioBasis, [[a, b, x], [d, e, y]]: Pair, inputs: Input[]) {
  const sides = [
    [
      [a, b],
      [d, e],
    ],
    [
      [a, x],
      [d, y],
    ],
    [
      [b, x],
      [e, y],
    ],
  ] as const;
  for (const [i, [s, t]] of sides.entries())
    for (const [u, v] of sides.slice(i + 1))
      basis.insert(equation(c, [s, v], [u, t], ONE, inputs), 'AA similarity');
}

/** Store a small batch of angle-supported rows in the snapshot. Each later query may
 * contribute its own rows to a private copy, independently of the order of queries. */
export class TriangleRatios {
  private readonly sides: Sides;
  constructor(
    private readonly c: Closure,
    private readonly v: AngleVars,
    private readonly l: Lattice,
  ) {
    this.sides = new Sides(c);
  }

  scale(s: string, t: string, k: Rational): void {
    this.sides.remember(s, t, k);
    this.sides.remember(t, s, rational(k.den, k.num));
  }

  seed(basis: RatioBasis) {
    for (const pair of given(this.c)) {
      const inputs = witnesses(this.c, this.v, this.l, pair);
      if (inputs) add(this.c, basis, pair, inputs);
    }
  }

  extend(basis: RatioBasis, target: Equation): RatioBasis | undefined {
    const pairs = target.left.length === 1 ? this.sides.pairs(target) : products(this.c, target);
    let copy: RatioBasis | undefined,
      work = 0;
    for (const pair of pairs) {
      if (++work > AA_WORK) break;
      const inputs = witnesses(this.c, this.v, this.l, pair);
      if (!inputs) continue;
      copy ??= new RatioBasis(basis);
      add(this.c, copy, pair, inputs);
    }
    return copy;
  }
}
