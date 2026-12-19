import type { Attempts, Configuration, ConfigurationView } from './configuration-library-view';

/**
 * Direct similarity about S. In coordinates based at S, C = qA, D = qB.
 * The directions of AC, BD are (q−1)A, (q−1)B. At their meet X this gives
 * ∡AXB = ∡ASB = ∡CSD = ∡CXD (mod 180°). A translation has no S. A homothety
 * gives X = S. Neither can supply six distinct finite points and two proper triples.
 */
function* circles(
  v: ConfigurationView,
  s: number,
  a: number,
  b: number,
  c: number,
  d: number,
): Attempts {
  yield undefined;
  const ac = v.line(a, c);
  const bd = v.line(b, d);
  if (ac === undefined || bd === undefined || ac === bd) return;
  for (const key of v.c.lineSets.get(ac) ?? []) {
    yield undefined;
    const x = v.points.get(key);
    if (x === undefined || v.c.lineSets.get(bd)?.has(key) !== true) continue;
    if (!v.distinct(s, x, a, b, c, d) || !v.proper(x, a, b) || !v.proper(x, c, d)) continue;
    yield* v.cyclic([x, a, b], s);
    yield* v.cyclic([x, c, d], s);
  }
}

/** (C−S)(B−S) = (D−S)(A−S), so B and C can trade roles. */
function* bothPairings(
  v: ConfigurationView,
  s: number,
  a: number,
  b: number,
  c: number,
  d: number,
): Attempts {
  yield* circles(v, s, a, b, c, d);
  yield* circles(v, s, a, c, b, d);
}

/** The definition of spiral_center, or two point images under one direct map fixing S. */
function* match(v: ConfigurationView): Attempts {
  for (const { id, def } of v.env.doc.objects) {
    yield undefined;
    if (def.kind !== 'call' || def.tool !== 'spiral_center') continue;
    const [a, b, c, d] = def.args;
    if (a?.kind === 'ref' && b?.kind === 'ref' && c?.kind === 'ref' && d?.kind === 'ref')
      yield* bothPairings(v, id, a.id, b.id, c.id, d.id);
  }
  const pairs = new Map<string, [number, number][]>();
  for (const { map, pre, img } of v.c.terms.images) {
    yield undefined;
    const m = v.c.terms.maps.get(map);
    if (m?.type !== 'similarity') continue;
    const fixed = m.fixedPoints[0];
    if (fixed === undefined) continue;
    const s = v.points.get(v.c.points.find(fixed));
    const b = v.points.get(v.c.points.find(pre));
    const d = v.points.get(v.c.points.find(img));
    if (s === undefined || b === undefined || d === undefined) continue;
    const list = pairs.get(map) ?? [];
    for (const [a, c] of list) yield* bothPairings(v, s, a, b, c, d);
    list.push([b, d]);
    pairs.set(map, list);
  }
}

export const SPIRAL: Configuration = {
  name: 'Spiral similarity',
  reason:
    'For a direct similarity, the lines joining two points to their images meet at the second common point of the circles through the center and each pair.',
  match,
};
