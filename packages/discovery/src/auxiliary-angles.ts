/** ADR-0176. Angles suggested by a drawn join at an altitude foot or by a tangent. */
import { call, lit, ref, type Expr } from '@geomira/kernel/expr';
import { numOf } from '@geomira/kernel/value';
import { ONE } from '@geomira/num/rational';
import { circleBase } from './angles';
import { unmarked } from './auxiliary-circles';
import { endpoint } from './auxiliary-contacts';
import { maybe, type Attempts } from './auxiliary-search';
import type { AuxView } from './auxiliary-view';
import { objectKey } from './terms';
import { Triangle, type Definitions } from './triangle-library-patterns';

/** Two altitude feet suggest H. At a drawn join PE try the similarity
 * BPE ~ BHP with reversed orientation. This is never an assumption. */
function* turns(v: AuxView, t: Triangle): Attempts {
  if (!t.proper(...t.vertices)) return;
  const feet = t.vertices.flatMap((a) => {
    const f = t.role('foot', a);
    return f && t.apart(f, a) ? [{ vertex: a.id, foot: f.id }] : [];
  });
  if (feet.length < 2 || new Set(feet.map((x) => x.foot)).size < 2) return;
  const h = unmarked(v, call('orthocenter', t.ids.map(ref)));
  if (!h) return;
  const one = { expr: lit(ONE), value: numOf(1, ONE) };
  for (const { vertex, foot } of feet) {
    const b = endpoint(v, vertex),
      e = endpoint(v, foot);
    if (!b || !e) continue;
    for (const id of v.drawn.get(foot) ?? []) {
      yield undefined;
      if (
        t.ids.includes(id) ||
        !circleBase(v.s.knowledge.closure, [vertex, id, foot].map(objectKey))
      )
        continue;
      const p = endpoint(v, id);
      if (p) yield maybe(v, 'dangle', one, b, p, e, p, h, b);
    }
  }
}

/** A diameter circle or a right angle on a three-point carrier.
 * Require known perpendicular lines, including at a projected vertex. */
function diameter(
  v: AuxView,
  defs: Definitions,
  w: Expr | undefined,
): readonly [number, number] | undefined {
  const d = defs.definition(w);
  if (!d) return;
  const [a, b, c] = d.args;
  if (a?.kind !== 'ref' || b?.kind !== 'ref') return;
  if (d.tool === 'diameter_circle') return [a.id, b.id];
  if ((d.tool !== 'arc' && d.tool !== 'circumcircle') || c?.kind !== 'ref') return;
  const k = v.s.knowledge.closure;
  if (!circleBase(k, [a.id, b.id, c.id].map(objectKey))) return;
  for (const [x, y, z] of [
    [a, b, c],
    [b, c, a],
    [c, a, b],
  ] as const) {
    const l = k.lineThrough(objectKey(x.id), objectKey(y.id));
    const m = k.lineThrough(objectKey(y.id), objectKey(z.id));
    if (l && m && k.perps.get(k.parallelClass(l))?.has(k.parallelClass(m))) return [x.id, z.id];
  }
  return;
}

/** The tangent source P must be on the diameter line. Of the two
 * possible ends only the nearer one bisects the ordinary angle. */
function bisector(v: AuxView, p: number, q: number, a: number, b: number) {
  const k = v.s.knowledge.closure;
  const l = k.lineThrough(objectKey(a), objectKey(b));
  if (
    !l ||
    !k.lineSets.get(l)?.has(k.points.find(objectKey(p))) ||
    !circleBase(k, [p, q, a, b].map(objectKey))
  )
    return;
  const s = endpoint(v, p),
    t = endpoint(v, q),
    x = endpoint(v, a),
    y = endpoint(v, b);
  if (!s || !t || !x || !y) return;
  const dist = (u: typeof x) => Math.hypot(u.value.x - s.value.x, u.value.y - s.value.y);
  const delta = dist(x) - dist(y);
  if (!(Math.abs(delta) > k.band)) return;
  const [near, far] = delta < 0 ? ([x, y] as const) : ([y, x] as const);
  const foot = unmarked(v, call('foot', [t.expr, near.expr, far.expr]));
  if (!foot) return;
  const result = maybe(v, 'angle_eq', s, t, near, near, t, foot);
  const standard = {
    name: 'Tangent and diameter',
    parents: [],
    reason:
      'From the tangent point, the chord to the nearer end of the diameter bisects the angle between the tangent ray and the perpendicular to the diameter.',
  };
  return result && { ...result, standard };
}

export function* centerAngles(v: AuxView, defs: Definitions): Attempts {
  for (const { id, def } of defs.calls('tangent_point')) {
    yield undefined;
    const [p, w] = def.args;
    if (p?.kind !== 'ref') continue;
    const base = diameter(v, defs, w);
    if (base) yield bisector(v, p.id, id, ...base);
  }
  for (const ids of defs.env.triangles) {
    yield undefined;
    yield* turns(v, new Triangle(ids, defs));
  }
}
