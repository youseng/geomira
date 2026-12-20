/** ADR-0147. Candidate expressions at the center or a contact. No measured
 * relation supplies a construction premise. Check each full expression. */
import { call, lit, ref } from '@geomira/kernel/expr';
import { numOf, type Point } from '@geomira/kernel/value';
import { ONE } from '@geomira/num/rational';
import { unmarked } from './auxiliary-circles';
import { maybe, type Attempts } from './auxiliary-search';
import type { AuxView, Shape } from './auxiliary-view';
import { objectKey } from './terms';

type Mark = Shape<Point<number>>;

/** Two marks on the same circle and another point off it may be
 * concyclic with the center. Opposite endpoints fail the circle guard. */
export function* centerCircles(v: AuxView): Attempts {
  for (const w of v.circles) {
    yield undefined;
    if (w.value.arc) continue;
    const o = unmarked(v, call('center', [w.expr]));
    if (!o) continue;
    const on: Mark[] = [],
      off: Mark[] = [];
    for (const p of v.points) {
      yield undefined;
      if (maybe(v, 'on', p, w)) on.push(p);
      else off.push(p);
    }
    if (!off.length) continue;
    for (const [i, p] of on.entries())
      for (const q of on.slice(i + 1)) for (const x of off) yield maybe(v, 'concyclic', x, o, p, q);
  }
}

export function endpoint(v: AuxView, id: number): Mark | undefined {
  const value = v.eval.values.get(id);
  return value?.kind === 'point' ? { expr: ref(id), value } : undefined;
}

/** Compare the two contacts made by different circles along a drawn side.
 * One proposal per pair of contacts, with endpoints in drawing order. */
export function* contactLengths(v: AuxView): Attempts {
  if (v.circles.length < 2) return;
  const c = v.s.knowledge.closure;
  const one = { expr: lit(ONE), value: numOf(1, ONE) };
  for (const [line, [a, b]] of v.edges) {
    yield undefined;
    const x = endpoint(v, a),
      y = endpoint(v, b);
    if (!x || !y) continue;
    const feet: Mark[] = [];
    for (const w of v.circles) {
      yield undefined;
      if (w.expr.kind !== 'ref' || w.value.arc) continue;
      const key = [c.classOf(objectKey(w.expr.id)), 'L' + line].sort().join('&');
      if (!c.tangents.has(key)) continue;
      const q = unmarked(v, call('foot', [call('center', [w.expr]), x.expr, y.expr]));
      if (!q) continue;
      for (const p of feet) {
        if (maybe(v, 'equal', p, q)) {
          yield undefined;
          continue;
        }
        yield maybe(v, 'length', x, p, y, q, one) ?? maybe(v, 'length', x, q, y, p, one);
      }
      feet.push(q);
    }
  }
}
