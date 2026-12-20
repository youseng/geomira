/** ADR-0165. If M is the midpoint of XT and TY is parallel to the
 * carrier through M, the midpoint of XY lies on that carrier. */
import { termArgs, type Closure, type FactData } from './closure';
import { midpointsOf } from './closure-mid';
import { aliases, directionInputs, lineInputs, midKey, onInputs } from './closure-reasons';
import { best, step, type Witness } from './provenance';
import { objectKey } from './terms';

export function parallelMidline(c: Closure, key: string, data: FactData, ends: [number, number]) {
  const curve = data.args[1];
  if (!curve || !('id' in curve) || c.ranges.required('on', termArgs(data.args)) !== undefined)
    return undefined;
  const l = objectKey(curve.id);
  const [a, b] = ends.map(objectKey);
  if (!a || !b || !c.apart(a, b) || !c.isLine(l) || !c.mids.size) return undefined;
  const line = c.lines.find(l);
  const marks = c.lineSets.get(line);
  if (!marks) return undefined;
  let chosen: Witness | undefined;
  for (const { m, x, y } of midpointsOf(c)) {
    if (!marks.has(m)) continue;
    for (const [p, q] of [
      [a, b],
      [b, a],
    ] as const) {
      const t = c.points.same(x, p) ? y : c.points.same(y, p) ? x : undefined;
      if (!t || !(c.apart(t, q) || c.terms.checked?.apart(t, q, c.band))) continue;
      const side = c.lineThrough(t, q);
      if (!side || c.parallelClass(side) !== c.parallelClass(line)) continue;
      chosen = best(
        chosen,
        step(key, 'Midline through a known midpoint', [
          ...aliases(c, [p, q, l]),
          c.reasons?.get(midKey(m, x, y)),
          ...onInputs(c, m, line),
          ...lineInputs(c, t, q, side),
          ...directionInputs(c, line),
          ...directionInputs(c, side),
        ]),
      );
    }
  }
  return chosen;
}
