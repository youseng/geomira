/** ADR-0109. With O as origin, the endpoints M_a, K_a are N − A/2 and N + A/2. */
import type { Expr } from '@geomira/kernel/expr';
import {
  length,
  refers,
  relation,
  subject,
  uses,
  type Matches,
  type Subject,
  type Triangle,
  type TriangleEntry,
} from './triangle-library-patterns';

/** Midpoint with the orthocenter. The latter may be inline or a known named point. */
function half(t: Triangle, id: number, endpoint: Expr | undefined): Subject | undefined {
  const h = t.role('orthocenter');
  if (h && refers(endpoint, h)) return subject(id, h);
  if (
    endpoint?.kind === 'call' &&
    endpoint.tool === 'orthocenter' &&
    uses(endpoint.args, ...t.vertices)
  )
    return subject(id);
  return undefined;
}

/** Collect at most one midpoint of each of AH, BH, CH. Each inspected object costs an attempt. */
function* collect(t: Triangle, halves: Map<number, Subject>): Matches {
  for (const tool of ['midpoint', 'divide']) {
    for (const { id, def } of t.defs.calls(tool)) {
      const [p, q, factor] = def.args;
      if (
        tool === 'midpoint' ||
        (factor?.kind === 'lit' && factor.value.num * 2n === factor.value.den)
      ) {
        for (const v of t.vertices) {
          const k = refers(p, v) ? half(t, id, q) : refers(q, v) ? half(t, id, p) : undefined;
          if (k) halves.set(v.id, k);
        }
      }
      yield undefined;
    }
  }
}

function* diameters(t: Triangle, halves: ReadonlyMap<number, Subject>): Matches {
  const o = t.role('circumcenter');
  const n = t.role('ninepoint_center');
  let first: readonly [Subject, Subject] | undefined;
  for (const a of t.vertices) {
    const m = t.role('midpoint', a);
    const k = halves.get(a.id);
    if (!m || !k || !t.apart(m, k)) continue;
    if (n) yield relation('collinear', m, n, k);
    if (o) yield length(m, k, o, a);
    else if (first) yield length(...first, m, k);
    else first = [m, k];
  }
}

function* ninePointCircle(t: Triangle): Matches {
  const halves = new Map<number, Subject>();
  yield* collect(t, halves);
  const points = t.distinct([
    ...t.vertices.map((a) => t.role('midpoint', a)),
    ...t.vertices.map((a) => t.role('foot', a)),
    ...t.vertices.map((a) => halves.get(a.id)),
  ]);
  if (points.length >= 4) yield relation('concyclic', ...points);
  // Three distinct points suffice to tie this group to the drawn circle and its center.
  const [x, y, z] = points;
  if (!x) return;
  const o = t.role('circumcenter');
  const n = t.role('ninepoint_center');
  if (n) {
    if (o) yield length(o, t.vertices[0], n, x, 2);
    if (y) yield length(n, x, n, y);
    if (z) yield length(n, x, n, z);
  }
  yield* diameters(t, halves);
  for (const { id, def } of t.defs.calls('ninepoint_circle')) {
    if (uses(def.args, ...t.vertices)) {
      for (const p of points.slice(0, 3)) yield relation('on', p, subject(id));
    } else yield undefined;
  }
}

export const NINE_POINT_ENTRY: TriangleEntry = {
  name: 'Nine-point circle',
  reason:
    'Each side midpoint and the midpoint from the opposite vertex to the orthocenter form a diameter. The circle has half the circumradius and contains all three altitude feet.',
  requires: [],
  match: ninePointCircle,
};
