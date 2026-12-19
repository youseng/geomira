/** ADR-0115. Attribute the two-join expression for a reflected orthocenter. */
import type { Expr } from '@geomira/kernel/expr';
import type { Unit } from './group';
import type { LibraryEnv } from './patterns';
import type { Ticking } from './ticking';
import { Definitions, Triangle, subject, uses, type Subject } from './triangle-library-patterns';
import type { StandardSource } from './types';

function join(x: Expr | undefined, a: Subject, b: Subject): boolean {
  return x?.kind === 'call' && x.tool === 'line' && uses(x.args, a, b);
}

/**
 * Origin O gives H=A+B+C and 2M=B+C. Thus the antipode -A=2M-H lies on
 * both AO and HM. Require two distinct lines and a proper ABC so their unique
 * intersection is that antipode. Only the actual circumcircle qualifies.
 */
function match(t: Triangle, u: Unit): StandardSource | undefined {
  const [x, w] = u.expressions ?? [];
  if (
    x?.kind !== 'call' ||
    x.tool !== 'intersect' ||
    x.args.length !== 2 ||
    x.selectors.length ||
    !t.defs.circleThrough(w, ...t.vertices)
  )
    return undefined;
  const [p, q] = x.args;
  const h = t.role('orthocenter'),
    o = t.role('circumcenter');
  if (!o || !h || !t.proper(...t.vertices)) return undefined;
  for (const a of t.vertices) {
    const m = t.role('midpoint', a);
    if (!m || !t.proper(a, o, h) || !t.apart(h, m)) continue;
    if ((join(p, a, o) && join(q, h, m)) || (join(q, a, o) && join(p, h, m)))
      return {
        name: 'Reflections of the orthocenter',
        triangle: t.ids,
        reason:
          'The line from the orthocenter through the side midpoint meets the diameter of the opposite vertex at its antipode.',
        parents: subject(a.id, o, h, m).parents,
      };
  }
  return undefined;
}

/** This classification confers no verdict. The auxiliary job still tests each expression. */
export function* identifyAntipodes(
  env: LibraryEnv,
  units: readonly Unit[],
): Ticking<{ units: Unit[]; caps: string[] }> {
  const defs = new Definitions(env);
  for (const p of env.points) {
    defs.addPoint(p);
    yield undefined;
  }
  const result = [...units];
  const caps: string[] = [];
  const candidates = units.filter(
    (u) =>
      u.kind.name === 'on' &&
      u.expressions?.[0]?.kind === 'call' &&
      u.expressions[0].tool === 'intersect',
  );
  let attempts = 0;
  for (const u of candidates) {
    for (const tri of env.triangles) {
      if (attempts >= env.patternLimit) {
        caps.push(`Checked ${String(attempts)} antipode patterns (limit reached)`);
        return { units: result, caps };
      }
      if (++attempts % 8 === 0) yield undefined;
      const source = match(new Triangle(tri, defs), u);
      if (!source) continue;
      result[units.indexOf(u)] = { ...u, standard: source };
      break;
    }
  }
  return { units: result, caps };
}
