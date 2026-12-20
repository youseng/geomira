/** ADR-0163. For distinct endpoints the equidistance locus is a single
 * line. Use only actual distance, direction and incidence premises. */
import { ONE } from '@geomira/num/rational';
import { lineDir, pointDir } from './angle-rules';
import { MAX_CIRCLE_POINTS, Row } from './angles';
import { termArgs, type FactData } from './closure';
import { onInputs } from './closure-reasons';
import type { Knowledge } from './derive';
import { best, step, witness, type Input, type Witness } from './provenance';
import { objectKey } from './terms';

function distance(k: Knowledge, p: number, x: number, y: number) {
  const a = objectKey(p),
    c = k.closure;
  if (!c.apart(a, objectKey(x)) || !c.apart(a, objectKey(y))) return undefined;
  return witness(
    k.explainCurrent({
      kind: 'length',
      args: [{ id: p }, { id: x }, { id: p }, { id: y }, { lit: ONE }],
    }),
  );
}

/** OX = OY makes the perpendicular bisector of XY the internal
 * bisector line at O. The caller has checked a proper triangle XOY. */
export function isoscelesAxis(
  k: Knowledge,
  key: string,
  p: number,
  x: number,
  o: number,
  y: number,
) {
  const first = distance(k, o, x, y);
  return first && step(key, 'Axis of an isosceles triangle', [first, distance(k, p, x, y)]);
}

function normal(k: Knowledge, l: string, x: string, y: string) {
  const inputs: Input[] = [];
  const d = lineDir(k.closure, l, inputs),
    e = pointDir(k.closure, x, y, inputs);
  if (!d || !e || d === e) return undefined;
  const row = new Row(k.vars).add(d, 1).add(e, -1).equals(90);
  const angle = k.vars.sources.combination(row, k.lattice);
  return (
    angle && step(`normal(${l},${x},${y})`, 'Perpendicular to the chord', [...inputs, angle], 0)
  );
}

/** Two distinct equidistant marks suffice. A known perpendicular
 * direction replaces the second mark. Neither gives bounds on a ray. */
export function axisMidpoint(k: Knowledge, key: string, data: FactData, [x, y]: [number, number]) {
  const curve = data.args[1];
  const c = k.closure;
  if (!curve || !('id' in curve) || c.ranges.required('on', termArgs(data.args)) !== undefined)
    return undefined;
  const a = objectKey(x),
    b = objectKey(y),
    l = objectKey(curve.id);
  if (!c.apart(a, b) || !c.isLine(l)) return undefined;
  const line = c.lines.find(l);
  const marks = c.lineSets.get(line);
  if (!marks) return undefined;
  const known: { p: string; d: Witness }[] = [];
  let chosen: Witness | undefined;
  for (const p of [...marks].slice(0, MAX_CIRCLE_POINTS)) {
    const e = c.terms.terms.get(p)?.expr;
    if (e?.kind !== 'ref') continue;
    const lengths = distance(k, e.id, x, y);
    if (!lengths) continue;
    const d = step(
      `axis(${p},${line},${a},${b})`,
      'Equidistant point on the line',
      [lengths, ...onInputs(c, p, line)],
      0,
    );
    if (!d) continue;
    for (const q of known) {
      if (!c.apart(q.p, p)) continue;
      chosen = best(
        chosen,
        step(key, 'Two points determine the perpendicular bisector', [c.lines.why(l), d, q.d]),
      );
    }
    known.push({ p, d });
  }
  if (!known.length || (chosen && chosen.cost <= 1)) return chosen;
  const direction = normal(k, l, a, b);
  if (direction)
    for (const { d } of known)
      chosen = best(
        chosen,
        step(key, 'Normal through an equidistant point', [c.lines.why(l), d, direction]),
      );
  return chosen;
}
