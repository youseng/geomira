/** ADR-0218. A second intersection on each of a pair of secants can reveal
 * equal powers. A common vertex only suggests the search, never the result. */
import type { Document } from '@geomira/kernel/document';
import { expressionValue } from '@geomira/kernel/evaluate';
import { call, ref, type Expr } from '@geomira/kernel/expr';
import type { Point } from '@geomira/kernel/value';
import { unmarked } from './auxiliary-circles';
import { maybe, type Attempts } from './auxiliary-search';
import type { AuxView, Shape } from './auxiliary-view';

interface Secant {
  readonly line: string;
  readonly circle: string;
  readonly vertices: readonly number[];
  readonly known: Shape<Point<number>>;
  readonly other: Shape<Point<number>>;
}

function cut(
  v: AuxView,
  defs: Map<number, Expr>,
  id: number,
  definition: Expr,
): Secant | undefined {
  if (definition.kind !== 'call' || definition.tool !== 'intersect') return undefined;
  const [a, b] = definition.args;
  const value = v.eval.values.get(id);
  if (!a || !b || value?.kind !== 'point') return undefined;
  const k = v.s.knowledge.closure;
  const x = k.terms.exprKeys.get(a);
  const y = k.terms.exprKeys.get(b);
  if (!x || !y) return undefined;
  const [l, w, first, second] = k.isLine(x) ? [x, y, a, b] : [y, x, b, a];
  if (!k.isCircle(w) || !k.isLine(l)) return undefined;
  const shape = first.kind === 'ref' ? defs.get(first.id) : first;
  if (shape?.kind !== 'call' || !['line', 'segment', 'ray'].includes(shape.tool)) return undefined;
  const vertices = shape.args.flatMap((x) => (x.kind === 'ref' ? [x.id] : []));
  if (vertices.length !== 2) return undefined;
  const circle = expressionValue(second, v.eval);
  if (circle.kind !== 'circle' || circle.arc) return undefined;
  const known = { expr: ref(id), value };
  const other = unmarked(v, call('other', [call('line', shape.args), second, known.expr]));
  if (!other) return undefined;
  return { line: k.lines.find(l), circle: k.circles.find(w), vertices, known, other };
}

export function* pairedSecants(v: AuxView, doc: Document): Attempts {
  const prior: Secant[] = [];
  const defs = new Map<number, Expr>();
  for (const { id, def } of doc.objects) {
    yield undefined;
    defs.set(id, def);
    if (!v.s.pools.order.has(id)) continue;
    const next = cut(v, defs, id, def);
    if (!next) continue;
    for (const p of prior) {
      yield undefined;
      if (p.line === next.line || p.circle === next.circle) continue;
      if (!p.vertices.some((x) => next.vertices.includes(x))) continue;
      yield maybe(v, 'concyclic', p.known, next.known, p.other, next.other);
    }
    prior.push(next);
  }
}
