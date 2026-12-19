/** ADR-0178. Recover a second endpoint when the foot on the chord is marked. */
import { expressionValue } from '@geomira/kernel/evaluate';
import { call, ref } from '@geomira/kernel/expr';
import { circleBase } from './angles';
import { unmarked } from './auxiliary-circles';
import { endpoint } from './auxiliary-contacts';
import { maybe, type Attempts } from './auxiliary-search';
import type { AuxView } from './auxiliary-view';
import { objectKey } from './terms';
import { grouped } from './text';

/** If OM is perpendicular to TM then O is equidistant from T and its
 * reflection through M. B supplies the third point of the circle. */
function chord(v: AuxView, o: number, m: number, t: number, b: number) {
  const k = v.s.knowledge.closure;
  const om = k.lineThrough(objectKey(o), objectKey(m));
  const tm = k.lineThrough(objectKey(t), objectKey(m));
  if (!om || !tm || !k.perps.get(k.parallelClass(om))?.has(k.parallelClass(tm))) return;
  if (!circleBase(k, [o, m, t, b].map(objectKey))) return;
  const y = unmarked(v, call('reflect', [ref(t), ref(m)]));
  const x = endpoint(v, o);
  if (!y || !x) return;
  const expr = call('circumcenter', [ref(b), y.expr, ref(t)]);
  const value = expressionValue(expr, v.eval);
  if (value.kind !== 'point') return;
  const p = maybe(v, 'equal', x, { expr, value });
  const standard = {
    name: 'Reflected chord',
    parents: [],
    reason:
      'The perpendicular from the center bisects the chord. Reflecting the endpoint through its foot gives another point on the same circle.',
  };
  return p && { ...p, standard };
}

/** Use only known centers, radii and perpendiculars. One third point
 * suffices, irrespective of how many other marks lie on the circle. */
function* proposals(v: AuxView): Attempts {
  const k = v.s.knowledge.closure;
  if (!k.centerOf.size || !k.perps.size) return;
  const ids = new Map<string, number>();
  for (const id of v.s.pools.point) {
    const key = k.points.find(objectKey(id));
    if (!ids.has(key)) ids.set(key, id);
    yield undefined;
  }
  for (const [w, c] of k.centerOf) {
    yield undefined;
    const o = ids.get(c);
    if (o === undefined) continue;
    const marks: number[] = [];
    for (const key of k.circleSets.get(w) ?? []) {
      const id = ids.get(key);
      if (id !== undefined && k.apart(key, c)) marks.push(id);
      yield undefined;
    }
    if (marks.length < 2) continue;
    for (const t of marks) {
      const b = marks[0] === t ? marks[1] : marks[0];
      if (b === undefined) continue;
      for (const m of ids.values()) {
        if (m === b || m === o || m === t) continue;
        yield chord(v, o, m, t, b);
      }
    }
  }
}

export function* reflectedChords(v: AuxView): Attempts {
  let count = 0;
  for (const p of proposals(v)) {
    if (count >= v.s.budget.patternLimit) {
      v.s.caps.push(`Checked ${grouped(count)} chord reflections (limit reached)`);
      return;
    }
    count++;
    yield p;
  }
}
