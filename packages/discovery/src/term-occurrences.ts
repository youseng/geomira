/** ADR-0244. A user can put one expression object into several independently
 * movable slots. Its address then cannot identify a particular occurrence. */
import type { Document } from '@geomira/kernel/document';
import { selectorExprs, type Expr } from '@geomira/kernel/expr';
import { TICK, type Ticking } from './ticking';

/** Visit the original syntax, including branches omitted from the closure.
 * Follow a shared call twice so the second occurrence reaches its descendants.
 * Further visits would add no information, even on a graph of shared subtrees. */
export function* omitSharedInputs(doc: Document, keys: Map<Expr, string>): Ticking<void> {
  const seen = new WeakSet<Expr>();
  const repeated = new WeakSet<Expr>();
  const stack: Expr[] = [];
  let work = 0;
  for (const object of doc.objects) {
    stack.push(object.def);
    while (stack.length) {
      if (++work % TICK === 0) yield undefined;
      const e = stack.pop();
      if (e?.kind !== 'call' || repeated.has(e)) continue;
      if (seen.has(e)) {
        repeated.add(e);
        // Only occurrence keys depend on position. A deterministic construction
        // has the same meaning in every slot, even if its syntax is shared.
        if (keys.get(e)?.startsWith('@')) keys.delete(e);
      } else seen.add(e);
      for (const arg of e.args) stack.push(arg);
      for (const selector of e.selectors) stack.push(...selectorExprs(selector));
    }
  }
}
