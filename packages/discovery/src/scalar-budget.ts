/** ADR-0161 and ADR-0180. Count arithmetic through geometric constructions
 * as well as named scalar references. A single-use chain can also converge
 * faster than a fixed enclosure, even with no scalar subexpressions. */
import { selectorExprs, type CallExpr, type Expr } from '@geomira/kernel/expr';
import type { Registry } from '@geomira/kernel/registry';
import type { Value } from '@geomira/kernel/value';
import { assertNever } from '@geomira/num/assert';
import { INTERVAL_BITS } from '@geomira/num/interval-field';
import type { Rational } from '@geomira/num/rational';
import { DISCOVERY_GUARD_BITS } from '@geomira/num/tolerance';

const LIMIT = Number(DISCOVERY_GUARD_BITS);
const GEOMETRY_COST = 8;
const EXPANSION_LIMIT = Number(INTERVAL_BITS / 2n);

function positioned(e: CallExpr) {
  if (e.tool === 'point') return e.args.every((x) => x.kind === 'lit');
  if (e.tool === 'on') return e.args.slice(1).every((x) => x.kind === 'lit');
  return false;
}

/** A point on a line or circle at a fixed parameter and an ordinary join
 * transport positions. A new center, intersection, projection or arbitrary
 * tool can square a small discrepancy even in a well-conditioned drawing. */
function expansion(e: CallExpr): number {
  if (positioned(e)) return 1;
  if (e.tool === 'rotate' || e.tool === 'divide') return e.args.at(-1)?.kind === 'lit' ? 1 : 2;
  return [
    'add',
    'sub',
    'neg',
    'param',
    'line',
    'parallel',
    'perp',
    'perp_bisector',
    'midpoint',
    'translate',
    'segment',
    'ray',
    'polygon',
    'circle',
  ].includes(e.tool)
    ? 1
    : 2;
}

function height(r: Rational): number {
  const a = r.num < 0n ? -r.num : r.num;
  return (a > r.den ? a : r.den).toString(2).length;
}

interface Cost {
  /** Fully expanded arithmetic and measurements. */
  readonly work: number;
  /** Longest geometric construction, including implicit scaling factors. */
  readonly path: number;
  /** Repeated nonlinear constructions along one path. */
  readonly growth: number;
  /** Sum for the two homogeneous endpoints of an ordinary join. */
  readonly join?: number;
}
const input: Cost = { work: 0, path: 0, growth: 0 };
function fits(c: Cost) {
  // Scalar work and nonlinear amplification spend the same reserve.
  return c.work <= LIMIT && c.path <= LIMIT && c.growth + c.work <= EXPANSION_LIMIT;
}

/** Each cross product uses one coordinate of each input. If one
 * carrier is elementary it contributes its own cost, not a second
 * copy of the longer expression. A repeated input contributes twice. */
function projectedGrowth(e: CallExpr, children: readonly Cost[], growth: number) {
  const [a, b] = children;
  if (
    e.tool === 'intersect' &&
    e.args.length === 2 &&
    a?.join !== undefined &&
    b?.join !== undefined
  )
    return Math.max(growth, a.join + b.join);
  return expansion(e) * growth;
}

export class ScalarBudget {
  private readonly costs = new Map<number, Cost>();
  constructor(private readonly registry: Registry) {}

  /** A checked rational restarts the calculation at its own fraction height.
   * Free coordinates are inputs. A derived point retains its entire history. */
  record<T>(id: number, expr: Expr, v: Value<T>): boolean {
    if (v.kind === 'number' && v.exact) {
      const h = height(v.exact);
      this.costs.set(id, { work: h, path: h, growth: h });
      return true;
    }
    const free =
      expr.kind === 'call' && expr.tool === 'point' && expr.args.every((a) => a.kind === 'lit');
    const cost = free ? input : this.weight(expr);
    this.costs.set(id, cost);
    return fits(cost);
  }

  permits(expr: Expr): boolean {
    return fits(this.weight(expr));
  }

  private weight(expr: Expr): Cost {
    switch (expr.kind) {
      case 'ref':
        return this.costs.get(expr.id) ?? input;
      case 'lit':
      case 'str':
        return input;
      case 'call': {
        const tool = this.registry.get(expr.tool);
        const position = positioned(expr);
        // Account for degrees as a fraction of a half-turn before an
        // angular displacement enters a nonlinear construction.
        const degrees =
          ['rotate', 'sin', 'cos', 'tan'].includes(expr.tool) ||
          (expr.tool === 'on' && expr.args.length === 2 && !position);
        const arithmetic = tool?.family === 'arithmetic';
        let work = tool?.outputKinds.includes('number') === true ? 1 : 0;
        let path = 0,
          growth = 0,
          literal = degrees ? (180).toString(2).length : 0;
        const children: Cost[] = [];
        const measure = (arg: Expr) => {
          if (arg.kind === 'lit') {
            const h = height(arg.value);
            if (arithmetic) work += h;
            if (!position)
              literal = Math.max(
                literal,
                degrees ? height({ num: arg.value.num, den: 180n * arg.value.den }) : h,
              );
          } else {
            const u = this.weight(arg);
            children.push(u);
            work += u.work;
            path = Math.max(path, u.path);
            growth = Math.max(growth, u.growth);
          }
        };
        for (const a of expr.args) measure(a);
        // Selectors choose between computed candidates. In particular,
        // "other P" is not a coordinate used in the quadratic for Q.
        // Charge its path and work, but do not square its growth again.
        const candidate = projectedGrowth(expr, children, growth);
        for (const s of expr.selectors) for (const a of selectorExprs(s)) measure(a);
        return {
          work: Math.min(work, LIMIT + 1),
          ...(expr.tool === 'line' && children.length === 2
            ? { join: children.reduce((v, t) => v + t.growth, 1) }
            : {}),
          growth: Math.min(
            Math.max(candidate, growth) + (degrees ? expansion(expr) : 1) * literal + 1,
            EXPANSION_LIMIT + 1,
          ),
          path: path + literal + (arithmetic ? 1 : GEOMETRY_COST),
        };
      }
      default:
        return assertNever(expr, 'scalar budget');
    }
  }
}
