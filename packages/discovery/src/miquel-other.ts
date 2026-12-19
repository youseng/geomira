/** ADR-0119. The three marked corner circles can determine an unmarked Miquel point. */
import { findObject } from '@geomira/kernel/document';
import { expressionValue } from '@geomira/kernel/evaluate';
import type { Expr } from '@geomira/kernel/expr';
import { FloatField } from '@geomira/num/float-field';
import { MIQUEL } from './configuration-library-miquel';
import type { Unit } from './group';
import type { LibraryEnv } from './patterns';
import { objectKey } from './terms';
import type { Ticking } from './ticking';
import { Definitions, Triangle, subject, type Subject } from './triangle-library-patterns';

function corner(env: LibraryEnv, expr: Expr | undefined): number[] {
  if (expr?.kind !== 'ref' || env.screen.values.get(expr.id)?.kind !== 'circle') return [];
  const e = findObject(env.doc, expr.id)?.def;
  if (
    e?.kind !== 'call' ||
    e.args.length !== 3 ||
    e.selectors.length ||
    !['circle', 'circumcircle'].includes(e.tool)
  )
    return [];
  return e.args.flatMap((x) => (x.kind === 'ref' ? [x.id] : []));
}
function side(env: LibraryEnv, x: Subject, y: Subject, p: Subject) {
  const c = env.knowledge.closure;
  const l = c.lineThrough(objectKey(x.id), objectKey(y.id));
  return !!l && !!c.lineSets.get(l)?.has(c.points.find(objectKey(p.id)));
}

/** Read the six distinct marks from the actual definitions. Their positions
 * can veto a match, but only the construction can put them on the side lines. */
function match(defs: Definitions, u: Unit) {
  const { env } = defs;
  const [m, z] = u.expressions ?? [];
  if (m?.kind !== 'call' || m.tool !== 'other' || m.args.length !== 3 || m.selectors.length) return;
  const [i, j, k] = m.args;
  if (k?.kind !== 'ref') return;
  const l = corner(env, i),
    r = corner(env, j),
    w = corner(env, z);
  if (l.length !== 3 || r.length !== 3 || w.length !== 3 || !l.includes(k.id) || !r.includes(k.id))
    return;
  const [a, b, c, d, e, f] = [
    l.find((x) => x !== k.id && !w.includes(x)),
    r.find((x) => x !== k.id && !w.includes(x)),
    w.find((x) => !l.includes(x) && !r.includes(x)),
    w.find((x) => r.includes(x)),
    w.find((x) => l.includes(x)),
    k.id,
  ].map((id) => (id === undefined ? undefined : subject(id)));
  if (!a || !b || !c || !d || !e || !f) return;
  const vertexIds = [a.id, b.id, c.id];
  const tri = env.triangles.find((t) => t.every((id) => vertexIds.includes(id)));
  if (!tri) return;
  const t = new Triangle(tri, defs);
  const marks = [a, b, c, d, e, f];
  if (
    t.distinct(marks).length !== 6 ||
    !t.proper(a, b, c) ||
    !t.proper(a, e, f) ||
    !t.proper(b, f, d) ||
    !t.proper(c, d, e)
  )
    return;
  if (!side(env, a, b, f) || !side(env, b, c, d) || !side(env, c, a, e)) return;
  const { values, ctx } = env.screen;
  const p = expressionValue(m, { values, ctx, registry: env.registry, field: FloatField });
  if (p.kind !== 'point') return;
  for (const mark of marks) {
    const q = values.get(mark.id);
    if (q?.kind !== 'point' || Math.hypot(p.x - q.x, p.y - q.y) <= env.knowledge.closure.band)
      return;
  }
  return { triangle: tri, name: MIQUEL.name, reason: MIQUEL.reason, parents: [] };
}

/** Uses one pattern visit per auxiliary involving a second intersection. */
export function* identifyMiquel(
  env: LibraryEnv,
  input: readonly Unit[],
): Ticking<{ units: Unit[]; caps: string[] }> {
  const units = [...input],
    caps: string[] = [];
  const defs = new Definitions(env);
  let count = 0;
  for (const [i, u] of input.entries()) {
    const x = u.expressions?.[0];
    if (u.kind.name !== 'on' || x?.kind !== 'call' || x.tool !== 'other') continue;
    if (count >= env.patternLimit) {
      caps.push(`Checked ${String(count)} Miquel patterns (limit reached)`);
      break;
    }
    count++;
    yield undefined;
    const standard = match(defs, u);
    if (standard) units[i] = { ...u, standard };
  }
  return { units, caps };
}
