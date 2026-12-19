/** ADR-0223. Given a marked cut P on a join UV, look for a circle through
 * the mirror image of P and the point where the join meets the mirror. */
import type { Document } from '@geomira/kernel/document';
import { call, ref, type Expr } from '@geomira/kernel/expr';
import type { Point } from '@geomira/kernel/value';
import { unmarked } from './auxiliary-circles';
import { maybe, type Attempts } from './auxiliary-search';
import type { AuxView, Shape } from './auxiliary-view';
import { objectKey } from './terms';

interface Cut {
  readonly point: number;
  readonly line: Expr;
  readonly ends: readonly number[];
}

function* cuts(v: AuxView, doc: Document): Generator<Cut | undefined, void, unknown> {
  const defs = new Map<number, Expr>();
  for (const { id, def } of doc.objects) {
    defs.set(id, def);
    yield undefined;
    if (def.kind !== 'call' || def.tool !== 'intersect' || !v.s.pools.order.has(id)) continue;
    const value = v.eval.values.get(id);
    if (value?.kind !== 'point') continue;
    for (const input of def.args.slice(0, 2)) {
      const l = input.kind === 'ref' ? defs.get(input.id) : input;
      if (l?.kind !== 'call' || l.tool !== 'line') continue;
      const ends = l.args.flatMap((a) => (a.kind === 'ref' ? [a.id] : []));
      if (ends.length === 2 && ends.every((a) => v.s.pools.order.has(a)))
        yield { point: id, line: input, ends };
    }
  }
}

function* circles(
  v: AuxView,
  axis: Expr,
  cut: Cut,
  marks: Map<number, Shape<Point<number>>>,
): Attempts {
  const { line, point, ends } = cut;
  const meet = unmarked(v, call('intersect', [line, axis]));
  if (!meet) return;
  const image = unmarked(v, call('reflect', [ref(point), axis]));
  if (!image) return;
  for (const id of ends) {
    const endpoint = marks.get(id);
    if (!endpoint) continue;
    for (const [p, mark] of marks) {
      if (ends.includes(p) || p === point) continue;
      yield maybe(v, 'concyclic', endpoint, mark, image, meet);
    }
  }
}

export function* reflectedSections(v: AuxView, doc: Document): Attempts {
  const sections: Cut[] = [];
  for (const cut of cuts(v, doc)) {
    if (cut) sections.push(cut);
    yield undefined;
  }
  if (!sections.length) return;
  const marks = new Map<number, Shape<Point<number>>>();
  for (const p of v.points) if (p.expr.kind === 'ref') marks.set(p.expr.id, p);
  const c = v.s.knowledge.closure;
  const seen = new Set<string>();
  for (const { expr } of c.terms.terms.values()) {
    yield undefined;
    if (expr.kind !== 'call' || !['midpoint', 'perp_bisector'].includes(expr.tool)) continue;
    const [a, b] = expr.args;
    if (a?.kind !== 'ref' || b?.kind !== 'ref' || !marks.has(a.id) || !marks.has(b.id)) continue;
    const x = objectKey(a.id),
      y = objectKey(b.id);
    const key = c.segment(x, y);
    if (seen.has(key) || !c.apart(x, y)) continue;
    seen.add(key);
    const axis = call('perp_bisector', [a, b]);
    for (const s of sections) {
      yield undefined;
      yield* circles(v, axis, s, marks);
    }
  }
}
