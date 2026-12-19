/** ADR-0109. With O as origin, H = A + B + C, G = H/3, N = H/2. */
import type { Expr } from '@geomira/kernel/expr';
import {
  angle,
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

function* euler(t: Triangle): Matches {
  const o = t.role('circumcenter');
  const g = t.role('centroid');
  const h = t.role('orthocenter');
  const n = t.role('ninepoint_center');
  const line = t.distinct([o, g, h, n]);
  if (line.length >= 3) yield relation('collinear', ...line);
  if (o && g && h) {
    yield length(g, h, o, g, 2);
    yield length(o, h, o, g, 3);
  }
  if (o && h && n) yield length(o, n, n, h);
  if (o && g && n) yield length(o, g, g, n, 2);
  if (g && h && n) yield length(g, h, g, n, 4);
}

function* medians(t: Triangle): Matches {
  const g = t.role('centroid');
  for (const [a] of t.cycles) {
    const m = t.role('midpoint', a);
    if (g && m) yield length(a, g, g, m, 2);
  }
}

/** The isogonal directions at each vertex, plus the conjugates themselves if drawn. */
function* isogonal(t: Triangle, h: Subject, o: Subject): Matches {
  if (!t.vertices.every((p) => t.apart(p, h))) return;
  for (const [a, b, c] of t.cycles) yield angle(b, a, h, o, a, c);
  for (const { id, def } of t.defs.calls('isogonal')) {
    const [p, ...vertices] = def.args;
    if (uses(vertices, ...t.vertices) && refers(p, h)) yield relation('equal', subject(id, h), o);
    else if (uses(vertices, ...t.vertices) && refers(p, o))
      yield relation('equal', subject(id, o), h);
    else yield undefined;
  }
}

function* centers(t: Triangle): Matches {
  const h = t.role('orthocenter');
  const o = t.role('circumcenter');
  if (!h || !o) return;
  for (const [a] of t.cycles) {
    const m = t.role('midpoint', a);
    if (m && t.apart(a, h) && t.apart(o, m)) yield length(a, h, o, m, 2);
  }
  yield* isogonal(t, h, o);
}

interface Image {
  readonly vertex: Subject;
  readonly point: Subject;
  readonly antipode: boolean;
}

/** The mirror is a side, its altitude foot (same image), or its midpoint (the antipode). */
function image(t: Triangle, id: number, h: Subject, mirror: Expr | undefined): Image | undefined {
  const def = t.defs.definition(mirror);
  for (const [a, b, c] of t.cycles) {
    const make = (antipode: boolean, ...via: Subject[]): Image => ({
      vertex: a,
      point: subject(id, h, ...via),
      antipode,
    });
    if (t.defs.through(mirror, b, c)) return make(false);
    if (def?.tool === 'midpoint' && uses(def.args, b, c)) return make(true);
    const m = t.role('midpoint', a);
    const d = t.role('foot', a);
    if (m && refers(mirror, m)) return make(true, m);
    if (d && refers(mirror, d)) return make(false, d);
  }
  return undefined;
}

function* images(t: Triangle, h: Subject): Generator<Image | undefined, void, unknown> {
  for (const { id, def } of t.defs.calls('reflect')) {
    const [p, mirror] = def.args;
    yield refers(p, h) ? image(t, id, h, mirror) : undefined;
  }
  for (const { id, def } of t.defs.calls('apply')) {
    const [map, p] = def.args;
    const reflection = t.defs.definition(map);
    yield refers(p, h) && reflection?.tool === 'reflect'
      ? image(t, id, h, reflection.args[0])
      : undefined;
  }
}

function* reflections(t: Triangle): Matches {
  const h = t.role('orthocenter');
  const o = t.role('circumcenter');
  if (!h) return;
  const unique = new Map<string, Subject>();
  for (const x of images(t, h)) {
    if (x) unique.set(`${String(x.vertex.id)}-${String(x.antipode)}`, x.point);
    if (x?.antipode && o) yield relation('collinear', x.vertex, o, x.point);
    else yield undefined;
  }
  const circle = t.distinct([...t.vertices, ...unique.values()]);
  if (circle.length >= 4) yield relation('concyclic', ...circle);
}

export const EULER_ENTRIES: readonly TriangleEntry[] = [
  {
    name: 'Euler line',
    reason:
      'The centroid divides the segment from the circumcenter to the orthocenter in the ratio 1 to 2. The nine-point center bisects it.',
    requires: [],
    match: euler,
  },
  {
    name: 'Reflections of the orthocenter',
    reason:
      'Reflections in the sides and their midpoints lie on the circumcircle. A midpoint reflection is the antipode of the opposite vertex.',
    requires: ['orthocenter'],
    match: reflections,
  },
  {
    name: 'Orthocenter and circumcenter',
    reason:
      'In a non-right triangle the two centers are isogonal conjugates. Each vertex is twice as far from the orthocenter as the opposite side midpoint is from the circumcenter.',
    requires: ['orthocenter', 'circumcenter'],
    match: centers,
  },
  {
    name: 'Medians',
    reason: 'The centroid divides each median in the ratio 2 to 1 from the vertex.',
    requires: ['centroid'],
    match: medians,
  },
];
