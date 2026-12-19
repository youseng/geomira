/** ADR-0168. Two drawn transversals can cut off a parallel section of a triangle.
 * Search for the parallelism. Neither the cuts nor the parallelism are assumed. */
import { expressionValue } from '@geomira/kernel/evaluate';
import { call, ref, type Expr } from '@geomira/kernel/expr';
import { circleBase } from './angles';
import { unmarked } from './auxiliary-circles';
import { maybe, type Attempts } from './auxiliary-search';
import type { AuxView } from './auxiliary-view';
import { objectKey } from './terms';
import { grouped } from './text';

function join(v: AuxView, x: number, y: number) {
  const order = v.s.pools.order;
  return call('line', ((order.get(x) ?? 0) < (order.get(y) ?? 0) ? [x, y] : [y, x]).map(ref));
}

function parallel(v: AuxView, x: Expr, y: Expr, base: Expr) {
  const expr = call('line', [x, y]);
  const value = expressionValue(expr, v.eval);
  const b = expressionValue(base, v.eval);
  if (value.kind !== 'line' || b.kind !== 'line') return undefined;
  return maybe(v, 'parallel', { expr, value }, { expr: base, value: b });
}

/** OAB is a triangle of drawn edges. BD cuts OA at U, AE cuts OB at V.
 * Do not generate alternate descriptions of a section with a marked cut. */
function* cuts(v: AuxView, o: number, a: number, b: number): Attempts {
  const k = v.s.knowledge.closure;
  if (!circleBase(k, [o, a, b].map(objectKey))) return;
  for (const d of v.drawn.get(b) ?? []) {
    yield undefined;
    if (d === o || d === a) continue;
    const u = unmarked(v, call('intersect', [join(v, o, a), join(v, b, d)]));
    if (!u) continue;
    for (const e of v.drawn.get(a) ?? []) {
      yield undefined;
      if (e === o || e === b) continue;
      const w = unmarked(v, call('intersect', [join(v, o, b), join(v, a, e)]));
      if (!w) continue;
      yield parallel(v, u.expr, w.expr, join(v, a, b));
    }
  }
}

function* patterns(v: AuxView): Attempts {
  for (const [o, adjacent] of v.drawn) {
    yield undefined;
    if (adjacent.size < 2) continue;
    for (const a of adjacent) {
      const left = v.drawn.get(a);
      yield undefined;
      if (!left || left.size < 3) continue;
      for (const b of adjacent) {
        yield undefined;
        if (a >= b || !left.has(b) || (v.drawn.get(b)?.size ?? 0) < 3) continue;
        yield* cuts(v, o, a, b);
      }
    }
  }
}

export function* sections(v: AuxView): Attempts {
  let count = 0;
  for (const p of patterns(v)) {
    if (count >= v.s.budget.patternLimit) {
      v.s.caps.push(`Checked ${grouped(count)} triangle section patterns (limit reached)`);
      return;
    }
    count++;
    yield p;
  }
}
