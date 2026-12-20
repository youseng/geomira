import type { Ticking } from './ticking';
import type { Attempts, Configuration, ConfigurationView } from './configuration-library-view';

/** Named Q on the side with PQ perpendicular to it, including hand-built projections. */
function* foot(v: ConfigurationView, p: number, side: string): Ticking<number | undefined> {
  const normals = v.c.perps.get(v.c.parallelClass(side));
  if (normals === undefined) return undefined;
  for (const key of v.c.lineSets.get(side) ?? []) {
    yield undefined;
    const q = v.points.get(key);
    if (q === undefined || !v.distinct(p, q)) continue;
    const drop = v.line(p, q);
    if (drop !== undefined && normals.has(v.c.parallelClass(drop))) return q;
  }
  return undefined;
}

/** A proper triangle and a fourth point on its circle are both necessary premises. */
function* match(v: ConfigurationView): Attempts {
  for (const triangle of v.env.triangles) {
    yield undefined;
    const [a, b, c] = triangle;
    if (!v.distinct(a, b, c) || !v.proper(a, b, c)) continue;
    const [bc, ca, ab] = [v.line(b, c), v.line(c, a), v.line(a, b)];
    if (bc === undefined || ca === undefined || ab === undefined) continue;
    for (const circle of v.circlesAt.get(v.point(a)) ?? []) {
      yield undefined;
      const set = v.c.circleSets.get(circle);
      if (set?.has(v.point(b)) !== true || !set.has(v.point(c))) continue;
      for (const key of set) {
        yield undefined;
        const p = v.points.get(key);
        if (p === undefined || !v.distinct(a, b, c, p)) continue;
        const x = yield* foot(v, p, bc);
        if (x === undefined) continue;
        const y = yield* foot(v, p, ca);
        if (y === undefined) continue;
        const z = yield* foot(v, p, ab);
        if (z !== undefined && v.distinct(x, y, z))
          yield { kind: 'collinear', ids: [x, y, z], triangle };
      }
    }
  }
}

export const SIMSON: Configuration = {
  name: 'Simson line',
  reason:
    'The perpendicular feet from a nonvertex point of the circumcircle onto the three side lines are collinear.',
  match,
};
