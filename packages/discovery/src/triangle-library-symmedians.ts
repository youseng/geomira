/** ADR-0109. For a non-diameter chord BC, its pole is the finite meet of the tangents. */
import { ref, type Expr } from '@geomira/kernel/expr';
import { bandThreshold } from '@geomira/num/tolerance';
import {
  angle,
  refers,
  relation,
  subject,
  uses,
  type Matches,
  type Subject,
  type Triangle,
  type TriangleEntry,
} from './triangle-library-patterns';

/** Premises used to recognize a curve. Empty for a direct construction, absent for no match. */
type Via = readonly Subject[] | undefined;

function circumcircle(t: Triangle, e: Expr | undefined): Via {
  if (t.defs.circleThrough(e, ...t.vertices)) return [];
  // A center identified by a tested equality supplies the otherwise missing radius premise.
  const d = t.defs.definition(e);
  const o = t.role('circumcenter');
  if (!o || d?.tool !== 'circle' || d.args.length !== 2 || !refers(d.args[0], o)) return undefined;
  return t.vertices.some((v) => refers(d.args[1], v)) ? [o] : undefined;
}

function tangent(t: Triangle, e: Expr | undefined, at: Subject): Via {
  const d = t.defs.definition(e);
  if (!d || !refers(d.args[0], at)) return undefined;
  if (d.tool === 'tangent') return circumcircle(t, d.args[1]);
  const o = t.role('circumcenter');
  return d.tool === 'perp' && o && t.defs.through(d.args[1], o, at) ? [o] : undefined;
}

function vertexOfTangents(t: Triangle, b: Subject, c: Subject): Subject | undefined {
  const p = t.defs.definition(ref(b.id)),
    q = t.defs.definition(ref(c.id));
  if (p?.tool !== 'tangent_point' || q?.tool !== 'tangent_point') return undefined;
  const x = p.args[0],
    y = q.args[0];
  if (x?.kind !== 'ref' || y?.kind !== 'ref' || x.id !== y.id) return undefined;
  if (t.defs.env.screen.values.get(x.id)?.kind !== 'point') return undefined;
  const u = circumcircle(t, p.args[1]),
    v = circumcircle(t, q.args[1]);
  return u && v ? subject(x.id, ...u, ...v) : undefined;
}

function* poles(
  t: Triangle,
  b: Subject,
  c: Subject,
): Generator<Subject | undefined, void, unknown> {
  yield vertexOfTangents(t, b, c);
  for (const { id, def } of t.defs.calls('pole')) {
    const [line, circle] = def.args;
    const via = circumcircle(t, circle);
    yield via && t.defs.through(line, b, c) ? subject(id, ...via) : undefined;
  }
  for (const tool of ['tangent', 'perp']) {
    for (const { id, def } of t.defs.intersections(tool)) {
      const [p, q] = def.args;
      const first = tangent(t, p, b);
      const u = first ?? tangent(t, q, b),
        v = tangent(t, first ? q : p, c);
      yield u && v ? subject(id, ...u, ...v) : undefined;
    }
  }
}

/** If the intersection has no name, use a single concurrency claim about the drawn lines. */
function* concurrent(t: Triangle, b: Subject, c: Subject, line: Subject): Matches {
  let u: Subject | undefined;
  let v: Subject | undefined;
  for (const tool of ['tangent', 'perp']) {
    for (const { id, def } of t.defs.calls(tool)) {
      const x = tangent(t, def, b),
        y = tangent(t, def, c);
      if (x) u = subject(id, ...x);
      if (y) v = subject(id, ...y);
      if (u && v) {
        yield relation('concurrent', u, v, line);
        return;
      }
      yield undefined;
    }
  }
}

/** The pole is not finite when angle A is right. Also skip its decision band. */
function finite(t: Triangle, a: Subject, b: Subject, c: Subject): boolean {
  const { values, ctx } = t.defs.env.screen;
  const p = values.get(a.id),
    q = values.get(b.id),
    r = values.get(c.id);
  if (p?.kind !== 'point' || q?.kind !== 'point' || r?.kind !== 'point') return false;
  const dot = (q.x - p.x) * (r.x - p.x) + (q.y - p.y) * (r.y - p.y);
  return Number.isFinite(dot) && Math.abs(dot) > bandThreshold('area', ctx);
}

function* symmedians(t: Triangle): Matches {
  const k = t.role('symmedian_point');
  for (const [a, b, c] of t.cycles) {
    if (!finite(t, a, b, c)) continue;
    let line: Subject | undefined;
    for (const { id, def } of t.defs.calls('symmedian')) {
      if (refers(def.args[0], a) && uses(def.args.slice(1), b, c)) line = subject(id);
      yield undefined;
    }
    const m = t.role('midpoint', a) ?? t.role('centroid');
    if (!line && !k && !m) continue;
    let found = false;
    for (const p of poles(t, b, c)) {
      if (!p || t.defs.env.screen.values.get(p.id)?.kind !== 'point') {
        yield undefined;
        continue;
      }
      found = true;
      if (line) yield relation('on', p, line);
      if (k) yield relation('collinear', a, p, k);
      if (m) yield angle(b, a, p, m, a, c);
    }
    if (!found) {
      const s = line ?? (k && t.defs.line(a, k));
      if (s) yield* concurrent(t, b, c, s);
    }
  }
}

export const SYMMEDIAN_ENTRY: TriangleEntry = {
  name: 'Symmedians',
  reason:
    'The tangents at the endpoints of a side meet on the opposite symmedian, the reflection of the median in the angle bisector.',
  requires: [],
  match: symmedians,
};
