import { BAND } from '@geomira/num/tolerance';
import { axes, type Axis } from './configuration-library-radical-axis';
import type { Attempts, Configuration, ConfigurationView } from './configuration-library-view';

/** Three defined circles, with the least height and the least angle sine outside the band. */
function properCenters(v: ConfigurationView, a: string, b: string, c: string): boolean {
  const x = v.circleCenters.get(a);
  const y = v.circleCenters.get(b);
  const z = v.circleCenters.get(c);
  if (x === undefined || y === undefined || z === undefined) return false;
  const area = Math.abs((y.x - x.x) * (z.y - x.y) - (y.y - x.y) * (z.x - x.x));
  const xy = Math.hypot(x.x - y.x, x.y - y.y);
  const xz = Math.hypot(x.x - z.x, x.y - z.y);
  const yz = Math.hypot(y.x - z.x, y.y - z.y);
  return (
    Number.isFinite(area) &&
    area > v.c.band * Math.max(xy, xz, yz) &&
    area > BAND * Math.max(xy * xz, xz * yz, yz * xy)
  );
}

function named(v: ConfigurationView, edge: Axis): number | undefined {
  return edge.line === undefined ? undefined : v.lines.get(edge.line);
}

/** A named meet of two axes has the same power to all three circles. */
function* through(v: ConfigurationView, x: Axis, y: Axis, z: Axis): Attempts {
  if (x.line === undefined || y.line === undefined || x.line === y.line) return;
  const third = named(v, z);
  const known = z.line === undefined ? undefined : v.c.lineSets.get(z.line);
  for (const key of v.c.lineSets.get(x.line) ?? []) {
    yield undefined;
    const p = v.points.get(key);
    if (p === undefined || v.c.lineSets.get(y.line)?.has(key) !== true || known?.has(key) === true)
      continue;
    if (third !== undefined) yield { kind: 'on', ids: [p, third] };
    if (z.chord !== undefined && v.distinct(p, ...z.chord))
      yield { kind: 'collinear', ids: [p, ...z.chord] };
  }
}

/** Insert a circle pair and visit just the triples of circles whose last pair this supplies. */
function* match(v: ConfigurationView): Attempts {
  const graph = new Map<string, Map<string, Axis[]>>();
  for (const z of axes(v)) {
    yield undefined;
    if (z === undefined) continue;
    const left = graph.get(z.a) ?? new Map<string, Axis[]>();
    const right = graph.get(z.b) ?? new Map<string, Axis[]>();
    for (const [c, xs] of left) {
      yield undefined;
      const ys = right.get(c);
      if (ys === undefined || !properCenters(v, z.a, z.b, c)) continue;
      for (const x of xs)
        for (const y of ys) {
          const [l, m, n] = [named(v, x), named(v, y), named(v, z)];
          yield l !== undefined && m !== undefined && n !== undefined
            ? { kind: 'concurrent', ids: [l, m, n] }
            : undefined;
          yield* through(v, x, y, z);
          yield* through(v, y, z, x);
          yield* through(v, z, x, y);
        }
    }
    const pair = left.get(z.b) ?? [];
    pair.push(z);
    left.set(z.b, pair);
    right.set(z.a, pair);
    graph.set(z.a, left);
    graph.set(z.b, right);
  }
}

export const RADICAL_CENTER: Configuration = {
  name: 'Radical center',
  reason:
    'For three circles with noncollinear centers, any two radical axes meet at a point of equal power to all three. It lies on the third axis.',
  match,
};
