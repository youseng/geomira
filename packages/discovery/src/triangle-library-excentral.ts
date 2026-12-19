/** ADR-0109. The vertices are the feet of the excentral triangle. */
import { fromInteger } from '@geomira/num/rational';
import {
  length,
  refers,
  relation,
  subject,
  uses,
  type Matches,
  type Statement,
  type Subject,
  type Triangle,
  type TriangleEntry,
} from './triangle-library-patterns';

type Center = Subject | undefined;

/** The arc midpoint is also the midpoint of the indicated diameter through the two centers. */
function* arc(
  t: Triangle,
  a: Subject,
  b: Subject,
  c: Subject,
  m: Center,
  p: Center,
  q: Center,
): Matches {
  if (!m || (!p && !q)) return;
  yield length(m, b, m, c);
  if (p) yield length(m, b, m, p);
  if (q) yield length(m, b, m, q);
  const line = t.distinct([a, p, m, q]);
  if (line.length >= 3) yield relation('collinear', ...line);
}

function* arcMidpoints(t: Triangle): Matches {
  const i = t.role('incenter');
  const points: Subject[] = [...t.vertices];
  for (const [a, b, c] of t.cycles) {
    const j = t.role('excenter', a),
      k = t.role('excenter', b),
      l = t.role('excenter', c);
    const m = t.role('arc_midpoint', a),
      other = t.role('arc_midpoint_other', a);
    if (m && (i || j)) points.push(m);
    if (other && (k || l)) points.push(other);
    yield* arc(t, a, b, c, m, i, j);
    yield* arc(t, a, b, c, other, k, l);
  }
  const circle = t.distinct(points);
  if (circle.length >= 4) yield relation('concyclic', ...circle);
}

/** The ordinary right angle of ADR-0105 when the perpendicular lines are not named. */
function rightAngle(x: Subject, a: Subject, y: Subject): Statement {
  const repeated = relation('angle_sum', x, a, y, x, a, y);
  return { ...repeated, args: [...repeated.args, { lit: fromInteger(180) }] };
}

function* altitude(t: Triangle, a: Subject, i: Center, j: Center, k: Center, l: Center): Matches {
  const x = j ?? i,
    y = k ?? l;
  if (!x || !y) return;
  const line = (p: Subject, q: Subject) => t.defs.line(p, q);
  const altitudeLine = (j && i && line(j, i)) ?? line(a, x);
  const side = (k && l && line(k, l)) ?? line(a, y);
  yield altitudeLine && side ? relation('perpendicular', altitudeLine, side) : rightAngle(x, a, y);
  if (!k || !l) return;
  for (const { id, def } of t.defs.calls('foot')) {
    const [from, ...on] = def.args;
    const source = j && refers(from, j) ? j : i && refers(from, i) ? i : undefined;
    if (source && (uses(on, k, l) || (on.length === 1 && t.defs.through(on[0], k, l))))
      yield relation('equal', a, subject(id, source, k, l));
    else yield undefined;
  }
}

function* excentral(t: Triangle): Matches {
  const i = t.role('incenter');
  for (const [a, b, c] of t.cycles) {
    const j = t.role('excenter', a),
      k = t.role('excenter', b),
      l = t.role('excenter', c);
    if (i && j) {
      if (!t.role('arc_midpoint', a)) yield relation('collinear', a, i, j);
      yield relation('concyclic', b, c, i, j);
    }
    if (k && l) {
      if (!t.role('arc_midpoint_other', a)) yield relation('collinear', a, k, l);
      yield relation('concyclic', b, c, k, l);
    }
    yield* altitude(t, a, i, j, k, l);
  }
  const [j, k, l] = t.vertices.map((a) => t.role('excenter', a));
  if (!i || !j || !k || !l || !t.proper(j, k, l)) return;
  for (const { id, def } of t.defs.calls('orthocenter')) {
    if (uses(def.args, j, k, l)) yield relation('equal', i, subject(id, j, k, l));
    else yield undefined;
  }
}

export const EXCENTRAL_ENTRIES: readonly TriangleEntry[] = [
  {
    name: 'Incenter–excenter lemma',
    reason:
      'The midpoint of the arc opposite a vertex is equidistant from its endpoints, the incenter and the opposite excenter. The other arc midpoint is equidistant from the endpoints and the two remaining excenters.',
    requires: [],
    match: arcMidpoints,
  },
  {
    name: 'Excentral triangle',
    reason:
      'The internal and external bisectors are perpendicular. The original vertices are the altitude feet of the excentral triangle, and the incenter is its orthocenter.',
    requires: [],
    match: excentral,
  },
];
