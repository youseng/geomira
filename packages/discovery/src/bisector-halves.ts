/** ADR-0242. The two bisectors of adjacent equal angles reflect in
 * their common ray. The choices of points on these lines still matter. */
import { circleBase, orientation } from './angles';
import type { Closure } from './closure';
import { aliases, onInputs } from './closure-reasons';
import { best, step, type Input, type Witness } from './provenance';

interface Incidence {
  readonly point: string;
  readonly a: string;
  readonly b: string;
  readonly reason: Witness;
}

/** Keep the reasons for the three actual incidences. A common direction
 * alone could identify the external bisector or reverse one ray. */
function* internal(c: Closure, o: string, points: ReadonlySet<string>): Generator<Incidence> {
  for (const [l, { expr }] of c.terms.terms) {
    if (expr.kind !== 'call' || expr.tool !== 'bisector' || expr.args.length !== 3 || !c.isLine(l))
      continue;
    const [a, v, b] = expr.args.map((t) => c.terms.exprKeys.get(t));
    if (!a || !v || !b || !c.points.same(v, o) || !circleBase(c, [a, v, b])) continue;
    const line = c.lines.find(l);
    const set = c.lineSets.get(line);
    for (const p of points) {
      if (!set?.has(p)) continue;
      const reason = step(
        `bisects(${p},${v},${a},${b})`,
        'Point on the internal bisector',
        [...aliases(c, [l, a, b, v]), ...onInputs(c, p, line)],
        0,
      );
      if (reason) yield { point: p, a: c.points.find(a), b: c.points.find(b), reason };
    }
  }
}

/** X and Y lie on reflected lines. The orientations select the reflected
 * rays, including the case where both rays have been reversed. */
export function internalBranch(
  c: Closure,
  x: string,
  o: string,
  p: string,
  y: string,
): Input[] | undefined {
  const inputs: Input[] = aliases(c, [x, o, p, y]);
  const left = orientation(c, x, o, p, inputs);
  const right = orientation(c, p, o, y, inputs);
  return left && left.sign === right?.sign ? inputs : undefined;
}

export function bisectHalves(c: Closure, goal: string, x: string, o: string, p: string, y: string) {
  const turns = internalBranch(c, x, o, p, y);
  if (!turns) return undefined;
  const target = c.points.find(p);
  const left = new Map<string, Witness>(),
    right = new Map<string, Witness>();
  const full: Incidence[] = [];
  const points = new Set([target, c.points.find(x), c.points.find(y)]);
  for (const hit of internal(c, o, points)) {
    if (hit.point === target) {
      full.push(hit);
      continue;
    }
    const end = hit.a === target ? hit.b : hit.b === target ? hit.a : undefined;
    if (!end) continue;
    const side = hit.point === c.points.find(x) ? left : right;
    const why = best(side.get(end), hit.reason);
    if (why) side.set(end, why);
  }
  let found: Witness | undefined;
  for (const { a, b, reason } of full) {
    for (const [u, v] of [
      [a, b],
      [b, a],
    ] as const) {
      found = best(
        found,
        step(goal, 'Bisectors of two equal angles sharing a ray', [
          ...turns,
          reason,
          left.get(u),
          right.get(v),
        ]),
      );
    }
  }
  return found;
}
