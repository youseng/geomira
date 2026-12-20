/** ADR-0243. A reflected point determines the line of the other arm.
 * The orientation check still has to determine which way its ray goes. */
import { internalBranch } from './bisector-halves';
import type { Closure } from './closure';
import { fixedBy, fixedInputs } from './closure-maps';
import { lineInputs, onInputs } from './closure-reasons';
import { best, step, type Input, type Witness } from './provenance';

function arm(c: Closure, o: string, x: string, mark: string): Input[] | undefined {
  if (c.points.same(o, mark)) return undefined;
  const kinds = c.terms.terms.get(mark)?.kinds;
  if (c.at(mark) ? !c.apart(o, mark) : kinds?.length !== 1 || kinds[0] !== 'point')
    return undefined;
  if (c.points.same(x, mark)) return [c.points.why(x, mark)];
  const l = c.lineThrough(o, x);
  if (!l || !c.lineSets.get(l)?.has(c.points.find(mark))) return undefined;
  return [...lineInputs(c, o, x, l), ...onInputs(c, mark, l)];
}

export function reflectedArms(
  c: Closure,
  goal: string,
  x: string,
  o: string,
  p: string,
  y: string,
) {
  if (!c.terms.images.length) return undefined;
  const inputs = internalBranch(c, x, o, p, y);
  if (!inputs) return undefined;
  let found: Witness | undefined;
  for (const { map, pre, img } of c.terms.images) {
    const m = c.terms.maps.get(map);
    if (
      !m ||
      m.type !== 'anti-similarity' ||
      !m.involution ||
      !m.fixedCurve ||
      !c.isLine(m.fixedCurve) ||
      !fixedBy(c, m, o) ||
      !fixedBy(c, m, p)
    )
      continue;
    // An inline image can lack a separate coordinate entry. A reflection
    // fixing O preserves distance from O, so one resolved separation suffices.
    if (!c.apart(o, pre) && !c.apart(o, img)) continue;
    for (const [a, b] of [
      [pre, img],
      [img, pre],
    ] as const) {
      const first = arm(c, o, x, a),
        second = arm(c, o, y, b);
      if (!first || !second) continue;
      const image = step(
        `reflection(${map},${pre},${img})`,
        'Reflection fixes the vertex and a second point',
        [...fixedInputs(c, m, o), ...fixedInputs(c, m, p)],
      );
      found = best(
        found,
        step(goal, 'Internal bisector of reflected rays', [...inputs, image, ...first, ...second]),
      );
    }
  }
  return found;
}
