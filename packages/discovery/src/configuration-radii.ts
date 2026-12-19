/** ADR-0177. These are proposals for folded facts. No proposed term enters the closure. */
import { call, lit, ref, type Expr } from '@geomira/kernel/expr';
import { numOf, type Point } from '@geomira/kernel/value';
import { rational } from '@geomira/num/rational';
import { unmarked } from './auxiliary-circles';
import { endpoint } from './auxiliary-contacts';
import { maybe, type Attempts, type Proposal } from './auxiliary-search';
import type { AuxView, Shape } from './auxiliary-view';
import { EQUILATERAL } from './configuration-library-equilateral';
import { ConfigurationView } from './configuration-library-view';
import type { LibraryEnv } from './patterns';
import { objectKey } from './terms';
import { definitions } from './triangle-library';
import { Triangle, type Definitions } from './triangle-library-patterns';
import { contacts } from './triangle-library-tangents';
import type { BaseTriangle, StandardSource } from './types';

type Mark = Shape<Point<number>> | undefined;

function length(
  v: AuxView,
  source: StandardSource,
  factor: 1 | 2,
  a: Mark,
  b: Mark,
  c: Mark,
  d: Mark,
): Proposal | undefined {
  if (!a || !b || !c || !d) return undefined;
  const k = rational(BigInt(factor));
  const p = maybe(v, 'length', a, b, c, d, { expr: lit(k), value: numOf(factor, k) });
  return p && { ...p, standard: source };
}

/** The two length rows of a literal sixth turn give one pair of radii. */
function* radii(v: AuxView, view: ConfigurationView): Attempts {
  if (!view.c.terms.images.length) return;
  for (const id of v.s.pools.point) {
    const k = view.point(id);
    if (!view.points.has(k)) view.points.set(k, id);
    yield undefined;
  }
  const seen = new Set<string>();
  for (const p of EQUILATERAL.match(view)) {
    yield undefined;
    const triangle = p?.triangle;
    if (!triangle) continue;
    const key = [...triangle].sort((a, b) => a - b).join(',');
    if (seen.has(key)) continue;
    seen.add(key);
    const [a, b, c] = triangle;
    const o = unmarked(v, call('circumcenter', triangle.map(ref)));
    const i = unmarked(v, call('incenter', triangle.map(ref)));
    const d = i && unmarked(v, call('foot', [i.expr, ref(b), ref(c)]));
    const source = {
      name: EQUILATERAL.name,
      triangle,
      parents: [],
      reason:
        'In an equilateral triangle the common center divides a median in the ratio 2 to 1. The circumradius is twice the inradius.',
    };
    yield length(v, source, 2, o, endpoint(v, a), i, d);
  }
}

/** Leave rays, unrelated lines, and non-point projections alone. */
function carrier(defs: Definitions, side: readonly Expr[]): readonly Expr[] {
  if (side.length !== 1) return side;
  const d = defs.definition(side[0]);
  return d?.tool === 'line' ? d.args : [];
}

function diameter(v: AuxView, view: ConfigurationView, p: number, triangle: BaseTriangle) {
  const [u, a, w] = triangle;
  if (!view.distinct(p, u, a, w) || !view.proper(u, a, w)) return undefined;
  const o = unmarked(v, call('circumcenter', triangle.map(ref)));
  const vertex = endpoint(v, a);
  const source = {
    name: 'Pedal circle',
    parents: [],
    reason:
      'The two perpendicular feet and the vertex lie on the circle with the segment from the vertex to the projected point as diameter.',
  };
  return length(v, source, 2, vertex, endpoint(v, p), vertex, o);
}

/** Index by source and shared vertex. Show a single representative for each diameter. */
function* pedals(v: AuxView, defs: Definitions, view: ConfigurationView): Attempts {
  const first = new Map<string, number>();
  const done = new Set<string>();
  for (const { id, def } of defs.calls('foot')) {
    yield undefined;
    const [p, ...line] = def.args;
    if (p?.kind !== 'ref') continue;
    const side = carrier(defs, line);
    if (side.length !== 2 || !side.every((e) => e.kind === 'ref')) continue;
    for (const a of side) {
      const key = String(p.id) + ',' + String(a.id);
      if (done.has(key)) continue;
      const u = first.get(key);
      if (u === undefined) first.set(key, id);
      else {
        const result = diameter(v, view, p.id, [u, a.id, id]);
        if (result) done.add(key);
        yield result;
      }
    }
  }
}

/** Use the opposite side only when its length has another known representative
 * at the contact. A numerical tie is insufficient. */
function* gaps(v: AuxView, t: Triangle): Attempts {
  const k = v.s.knowledge.closure;
  for (const hit of contacts(t)) {
    yield undefined;
    if (hit?.circle.key !== 'in' || hit.vertices.length !== 2) continue;
    const z = hit.point.id;
    const c = t.vertices.find((x) => !hit.vertices.includes(x));
    if (!c || !t.vertices.every((x) => t.apart(x, hit.point))) continue;
    for (const a of hit.vertices) {
      const b = hit.vertices.find((x) => x !== a);
      if (!b) continue;
      const side = k.segment(objectKey(b.id), objectKey(c.id));
      for (const q of v.s.pools.point) {
        yield undefined;
        if (
          !k.apart(objectKey(q), objectKey(z)) ||
          t.vertices.some((x) => !k.apart(objectKey(x.id), objectKey(q)))
        )
          continue;
        if (!k.lengths.same(side, k.segment(objectKey(z), objectKey(q)))) continue;
        const ex = call('excenter', [a.id, b.id, c.id].map(ref));
        const foot = unmarked(v, call('foot', [ex, ref(a.id), ref(b.id)]));
        const start = endpoint(v, z);
        const source = {
          name: 'Incircle and excircle contacts',
          triangle: t.ids,
          parents: hit.point.parents,
          reason:
            'From a vertex along either side the corresponding excircle touches at the semiperimeter. The incircle touches one opposite side length earlier. That length is copied at the contact.',
        };
        yield length(v, source, 1, start, foot, start, endpoint(v, q));
        break;
      }
    }
  }
}

function* search(v: AuxView, env: LibraryEnv): Attempts {
  const view = new ConfigurationView(env);
  yield* radii(v, view);
  const defs = yield* definitions(env);
  yield* pedals(v, defs, view);
  for (const ids of env.triangles) {
    yield undefined;
    const t = new Triangle(ids, defs);
    if (t.proper(...t.vertices)) yield* gaps(v, t);
  }
}

export function* configurationRadii(v: AuxView, env: LibraryEnv): Attempts {
  let count = 0;
  for (const proposal of search(v, env)) {
    if (count >= env.patternLimit) {
      v.s.caps.push(`Checked ${String(count)} radius and contact patterns (limit reached)`);
      return;
    }
    count++;
    yield proposal;
  }
}
