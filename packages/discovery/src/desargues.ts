/** Desargues for two proper perspective triangles (ADR-0138). No side
 * intersection must already have a name. No points are added to the drawing. */
import { expressionValue } from '@geomira/kernel/evaluate';
import { call, ref } from '@geomira/kernel/expr';
import type { Point } from '@geomira/kernel/value';
import { circleBase } from './angles';
import { maybe, type Attempts, type Proposal } from './auxiliary-search';
import type { AuxView, Shape } from './auxiliary-view';
import { onKey } from './closure-reasons';
import { objectKey } from './terms';
import { grouped } from './text';
import type { BaseTriangle } from './types';

export const DESARGUES = {
  name: 'Desargues',
  reason:
    'The lines joining corresponding vertices meet at one point. The intersections of corresponding sides are collinear.',
};

function axisPoint(
  v: AuxView,
  a: number,
  b: number,
  d: number,
  e: number,
): Shape<Point<number>> | undefined {
  const join = (x: number, y: number) => call('line', [ref(x), ref(y)]);
  const expr = call('intersect', [join(a, b), join(d, e)]);
  const value = expressionValue(expr, v.eval);
  return value.kind === 'point' ? { expr, value } : undefined;
}

function axis(v: AuxView, t: BaseTriangle, other: BaseTriangle, o: number): Proposal | undefined {
  const k = v.s.knowledge.closure;
  const [a, b, c] = t,
    [d, e, f] = other;
  if (!circleBase(k, [...t, ...other, o].map(objectKey)) || !circleBase(k, other.map(objectKey)))
    return;
  const x = axisPoint(v, a, b, d, e),
    y = axisPoint(v, b, c, e, f),
    z = axisPoint(v, c, a, f, d);
  if (!x || !y || !z) return;
  const apart = (p: Point<number>, q: Point<number>) => Math.hypot(p.x - q.x, p.y - q.y) > k.band;
  if (!apart(x.value, y.value) || !apart(y.value, z.value) || !apart(z.value, x.value)) return;
  const proposed = maybe(v, 'collinear', x, y, z);
  return proposed && { ...proposed, standard: { ...DESARGUES, triangle: t, parents: [] } };
}

/** The three incidences on each join must come from the construction. */
function choices(v: AuxView, vertex: number, o: number): number[] {
  const c = v.s.knowledge.closure;
  const line = c.lineThrough(objectKey(vertex), objectKey(o));
  if (!line) return [];
  const set = c.lineSets.get(line);
  const known = (id: number) => {
    const p = c.points.find(objectKey(id));
    return set?.has(p) && c.reasons?.get(onKey(p, line));
  };
  if (!known(o) || !known(vertex)) return [];
  return v.s.pools.point.filter((id) => id !== o && id !== vertex && known(id));
}

/** A second base triangle, or three direct constructions each naming
 * its source vertex and the center. Mere incidence with three rays can
 * pick many unrelated triples of diagonal points in a quadrilateral. */
function correspondences(v: AuxView, triangles: readonly BaseTriangle[]) {
  const key = (t: BaseTriangle) => [...t].sort((a, b) => a - b).join(',');
  const known = new Set(triangles.map(key));
  const { terms, same } = v.s.knowledge.closure.terms;
  const defs = new Map(same);
  const direct = (id: number, x: number | undefined, o: number) => {
    const term = defs.get(objectKey(id));
    const e = term === undefined ? undefined : terms.get(term)?.expr;
    if (e?.kind !== 'call') return false;
    return (
      e.args.some((a) => a.kind === 'ref' && a.id === o) &&
      e.args.some((a) => a.kind === 'ref' && a.id === x)
    );
  };
  return (a: BaseTriangle, b: BaseTriangle, o: number) =>
    known.has(key(b)) || b.every((id, i) => direct(id, a[i], o));
}

function* candidates(
  v: AuxView,
  triangles: readonly BaseTriangle[],
): Generator<(() => Proposal | undefined) | undefined> {
  const k = v.s.knowledge.closure;
  const seen = new Set<string>();
  const corresponds = correspondences(v, triangles);
  for (const t of triangles)
    for (const o of v.s.pools.point) {
      yield undefined;
      const [a, b, c] = t;
      if (
        t.includes(o) ||
        !circleBase(k, [a, b, o].map(objectKey)) ||
        !circleBase(k, [b, c, o].map(objectKey)) ||
        !circleBase(k, [c, a, o].map(objectKey))
      )
        continue;
      const left = choices(v, a, o);
      if (!left.length) continue;
      const middle = choices(v, b, o);
      if (!middle.length) continue;
      const right = choices(v, c, o);
      if (!right.length) continue;
      for (const d of left)
        for (const e of middle)
          for (const f of right) {
            if (!corresponds(t, [d, e, f], o)) {
              yield undefined;
              continue;
            }
            // Exchanging the triangles or permuting their corresponding vertices
            // gives the same axis. Exchanging only one pair can give a different one.
            const first = [
              [a, d],
              [b, e],
              [c, f],
            ].sort(([x], [y]) => (x ?? 0) - (y ?? 0));
            const second = [
              [d, a],
              [e, b],
              [f, c],
            ].sort(([x], [y]) => (x ?? 0) - (y ?? 0));
            const key = [JSON.stringify(first), JSON.stringify(second)].sort().join('/');
            if (seen.has(key)) {
              yield undefined;
              continue;
            }
            seen.add(key);
            yield () => axis(v, t, [d, e, f], o);
          }
    }
}

export function* desargues(v: AuxView, triangles: readonly BaseTriangle[]): Attempts {
  let count = 0;
  for (const match of candidates(v, triangles)) {
    if (count >= v.s.budget.patternLimit) {
      v.s.caps.push(`Checked ${grouped(count)} Desargues patterns (limit reached)`);
      return;
    }
    count++;
    yield match?.();
  }
}
