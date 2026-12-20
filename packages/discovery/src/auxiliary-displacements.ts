/** ADR-0224. Translate two equal directed segments to the same origin,
 * then compare one to the mirror image of the other. */
import { expressionValue } from '@geomira/kernel/evaluate';
import { call, ref, type Expr } from '@geomira/kernel/expr';
import { ONE } from '@geomira/num/rational';
import { unmarked } from './auxiliary-circles';
import { maybe, type Attempts } from './auxiliary-search';
import type { AuxView } from './auxiliary-view';
import { objectKey } from './terms';

type Edge = readonly [number, number];

function equalSides(v: AuxView, [a, b]: Edge, [x, y]: Edge) {
  const { kinds, screen, knowledge } = v.s;
  const spec = kinds.get('length');
  const args = [{ id: a }, { id: b }, { id: x }, { id: y }, { lit: ONE }];
  if (!spec || screen.decide(spec, args).kind !== 'true') return false;
  return !!knowledge.explainCurrent({ kind: 'length', args });
}

function separate(v: AuxView, ids: number[]) {
  const k = v.s.knowledge.closure;
  return ids.every((a, i) => ids.slice(0, i).every((b) => k.apart(objectKey(a), objectKey(b))));
}

function displaced([a, b]: Edge, o: number) {
  return call('translate', [ref(a), ref(b), ref(o)]);
}

function mirrorsEndpoint(v: AuxView, axis: Expr, a: number, [x, y]: Edge) {
  const expr = call('reflect', [ref(a), axis]);
  const image = expressionValue(expr, v.eval);
  if (image.kind !== 'point') return false;
  const p = v.eval.values.get(x),
    q = v.eval.values.get(y);
  if (p?.kind !== 'point' || q?.kind !== 'point') return false;
  const mark = { expr, value: image };
  return !!(
    maybe(v, 'equal', mark, { expr: ref(x), value: p }) ||
    maybe(v, 'equal', mark, { expr: ref(y), value: q })
  );
}

function compare(v: AuxView, first: Edge, next: Edge, [o, t]: Edge) {
  if (!separate(v, [...first, ...next, o, t])) return;
  const axis = call('line', [ref(o), ref(t)]);
  if (first.every((a) => mirrorsEndpoint(v, axis, a, next))) return;
  const source = unmarked(v, displaced(first, o));
  if (!source) return;
  const expr = call('reflect', [source.expr, axis]);
  const value = expressionValue(expr, v.eval);
  if (value.kind !== 'point') return;
  for (const side of [next, [next[1], next[0]] as const]) {
    const target = unmarked(v, displaced(side, o));
    if (!target) continue;
    const candidate = maybe(v, 'equal', target, { expr, value });
    if (!candidate) continue;
    // A fixed or reversed displacement just repeats parallel sides.
    if (maybe(v, 'equal', source, target)) return;
    const opposite = displaced([first[1], first[0]], o);
    const reverse = expressionValue(opposite, v.eval);
    if (reverse.kind === 'point' && maybe(v, 'equal', target, { expr: opposite, value: reverse }))
      return;
    return candidate;
  }
  return undefined;
}

export function* reflectedDisplacements(v: AuxView): Attempts {
  if (v.drawn.size < 6) return;
  const seen = new Set<number>();
  const edges: Edge[] = [];
  for (const [a, others] of v.drawn) {
    seen.add(a);
    for (const b of others) {
      yield undefined;
      if (!seen.has(b)) edges.push([a, b]);
    }
  }
  for (const [i, first] of edges.entries()) {
    for (const next of edges.slice(i + 1)) {
      yield undefined;
      if (!separate(v, [...first, ...next]) || !equalSides(v, first, next)) continue;
      for (const axis of edges) yield compare(v, first, next, axis);
    }
  }
}
