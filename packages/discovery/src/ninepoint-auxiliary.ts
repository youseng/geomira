/** ADR-0151. An unnamed midpoint K of AH already among the pair
 * probes has NK = OA/2. Its supporting centers must be known. */
import { lit, ref } from '@geomira/kernel/expr';
import { numOf } from '@geomira/kernel/value';
import { rational } from '@geomira/num/rational';
import { unmarked } from './auxiliary-circles';
import { maybe, type Attempts } from './auxiliary-search';
import type { AuxView } from './auxiliary-view';
import type { LibraryEnv } from './patterns';
import { NINE_POINT_ENTRY } from './triangle-library-nine';
import { Definitions, Triangle, subject, type Subject } from './triangle-library-patterns';

function radius(v: AuxView, t: Triangle, a: Subject, h: Subject, o: Subject, n: Subject) {
  const m = v.mids.find((x) => x.points.includes(a.id) && x.points.includes(h.id));
  const k = m && unmarked(v, m.expr);
  const x = v.eval.values.get(o.id),
    y = v.eval.values.get(a.id),
    z = v.eval.values.get(n.id);
  if (!k || x?.kind !== 'point' || y?.kind !== 'point' || z?.kind !== 'point') return undefined;
  const two = rational(2n);
  const p = maybe(
    v,
    'length',
    { expr: ref(o.id), value: x },
    { expr: ref(a.id), value: y },
    { expr: ref(n.id), value: z },
    k,
    { expr: lit(two), value: numOf(2, two) },
  );
  if (!p) return undefined;
  const standard = {
    name: NINE_POINT_ENTRY.name,
    reason:
      'The nine-point circle passes through the midpoint between each vertex and the orthocenter. Its radius is half the circumradius.',
    triangle: t.ids,
    parents: subject(a.id, o, n, h).parents,
  };
  return { ...p, standard };
}

/** Every proposal still has to pass the ordinary screen and local test.
 * Skip right and equilateral triangles and all existing named endpoints. */
export function* ninePointRadii(v: AuxView, env: LibraryEnv): Attempts {
  if (!env.points.length || !v.mids.length) return;
  const defs = new Definitions(env);
  for (const p of env.points) {
    defs.addPoint(p);
    yield undefined;
  }
  let attempts = 0;
  for (const tri of env.triangles) {
    const t = new Triangle(tri, defs);
    const o = t.role('circumcenter'),
      h = t.role('orthocenter'),
      n = t.role('ninepoint_center');
    if (
      !o ||
      !h ||
      !n ||
      !t.proper(...t.vertices) ||
      t.distinct([o, h, n, ...t.vertices]).length !== 6
    ) {
      yield undefined;
      continue;
    }
    for (const a of t.vertices) {
      if (attempts >= env.patternLimit) {
        v.s.caps.push(`Checked ${String(attempts)} nine-point radii (limit reached)`);
        return;
      }
      attempts++;
      yield radius(v, t, a, h, o, n);
    }
  }
}
