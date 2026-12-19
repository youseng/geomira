/** ADR-0161. A short list of assignments can represent a very large
 * inexact arithmetic tree. Its value can converge faster than the width
 * of any fixed enclosure. Bound the work of the expanded expression
 * without expanding it, including computations inside a point definition. */
import { selectorExprs, type Expr } from '@geomira/kernel/expr';
import type { Registry } from '@geomira/kernel/registry';
import type { Value } from '@geomira/kernel/value';
import { assertNever } from '@geomira/num/assert';
import type { Rational } from '@geomira/num/rational';
import { DISCOVERY_GUARD_BITS } from '@geomira/num/tolerance';

const LIMIT = Number(DISCOVERY_GUARD_BITS);

function height(r: Rational): number {
  const a = r.num < 0n ? -r.num : r.num;
  return (a > r.den ? a : r.den).toString(2).length;
}

export class ScalarBudget {
  private readonly work = new Map<number, number>();
  constructor(private readonly registry: Registry) {}

  /** Exact arithmetic has a separate checked fraction limit. Other
   * references carry the weight of their definitions at each use. */
  record<T>(id: number, expr: Expr, v: Value<T>): boolean {
    const weight = v.kind === 'number' && v.exact ? height(v.exact) : this.weight(expr);
    this.work.set(id, weight);
    return weight <= LIMIT || (v.kind === 'number' && v.exact !== undefined);
  }

  permits(expr: Expr): boolean {
    return this.weight(expr) <= LIMIT;
  }

  private weight(expr: Expr): number {
    switch (expr.kind) {
      case 'ref':
        return this.work.get(expr.id) ?? 0;
      case 'lit':
      case 'str':
        return 0;
      case 'call': {
        const tool = this.registry.get(expr.tool);
        const arithmetic = tool?.family === 'arithmetic';
        let w = tool?.outputKinds.includes('number') === true ? 1 : 0;
        const measure = (arg: Expr) => {
          const u = arithmetic && arg.kind === 'lit' ? height(arg.value) : this.weight(arg);
          // Sum repeated arithmetic dependencies. A geometric tool carries
          // forward its largest dependency without multiplying shared points.
          w = arithmetic ? w + u : Math.max(w, u);
        };
        for (const a of expr.args) measure(a);
        for (const s of expr.selectors) for (const a of selectorExprs(s)) measure(a);
        return Math.min(w, LIMIT + 1);
      }
      default:
        return assertNever(expr, 'scalar budget');
    }
  }
}
