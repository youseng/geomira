/** ADR-0178. Recover a second endpoint when the foot on the chord is marked. */
import { expressionValue } from '@geomira/kernel/evaluate';
import { call, ref } from '@geomira/kernel/expr';
import { circleBase } from './angles';
import { endpoint } from './auxiliary-contacts';
import { maybe, type Attempts } from './auxiliary-search';
import { unnamed, type AuxView } from './auxiliary-view';
import { objectKey } from './terms';

/** If OM is perpendicular to TM then O is equidistant from T and its
 * reflection through M. B supplies the third point of the circle. */
function* chord(v: AuxView, o: number, m: number, t: number, marks: readonly number[]): Attempts {
  const k = v.s.knowledge.closure;
  const om = k.lineThrough(objectKey(o), objectKey(m));
  const tm = k.lineThrough(objectKey(t), objectKey(m));
  if (!om || !tm || !k.perps.get(k.parallelClass(om))?.has(k.parallelClass(tm))) return;
  if (!circleBase(k, [o, m, t].map(objectKey))) return;
  // A second endpoint already on this line by construction also
  // rules out the reverse description of a named reflection.
  const through = k.lineSets.get(k.lines.find(tm));
  for (const b of marks) {
    yield undefined;
    if (b !== t && through?.has(k.points.find(objectKey(b)))) return;
  }
  const y = call('reflect', [ref(t), ref(m)]);
  const x = endpoint(v, o);
  if (!x || !unnamed(v, y)) return;
  // A preceding glider can coincide with either endpoint. Keep
  // looking until one nonsingular triangle supplies a witness.
  for (const b of marks) {
    yield undefined;
    if (b === t || b === m || !circleBase(k, [o, m, t, b].map(objectKey))) continue;
    const expr = call('circumcenter', [ref(b), y, ref(t)]);
    const value = expressionValue(expr, v.eval);
    if (value.kind !== 'point') continue;
    const p = maybe(v, 'equal', x, { expr, value });
    const standard = {
      name: 'Reflected chord',
      parents: [],
      reason:
        'The perpendicular from the center bisects the chord. Reflecting the endpoint through its foot gives another point on the same circle.',
    };
    if (!p) continue;
    yield { ...p, standard };
    return;
  }
}

/** Use only known centers, radii and perpendiculars. One third point
 * suffices, irrespective of how many other marks lie on the circle. */
export function* reflectedChords(v: AuxView): Attempts {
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
      for (const m of ids.values()) {
        if (m === o || m === t) continue;
        yield undefined;
        yield* chord(v, o, m, t, marks);
      }
    }
  }
}
