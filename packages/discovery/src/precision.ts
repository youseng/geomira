/**
 * ADR-0124. Try to falsify an apparent numeric coincidence independently of
 * the figure scale and of the local job's noise estimate. Never accept a
 * candidate on this evidence. An unavailable calculation supplies no evidence.
 */
import { argMismatch, paramAt, type ClaimKindSpec } from '@geomira/claims/kind';
import { ndgFailure } from '@geomira/claims/ndg';
import type { Screen, ScreenArg } from '@geomira/claims/screen';
import type { Document } from '@geomira/kernel/document';
import { expressionValue, type Evaluation } from '@geomira/kernel/evaluate';
import type { Expr } from '@geomira/kernel/expr';
import type { Registry } from '@geomira/kernel/registry';
import type { EvalContext } from '@geomira/kernel/tool';
import { isUnavailable, numOf, type Value } from '@geomira/kernel/value';
import { FloatField } from '@geomira/num/float-field';
import { FLOOR_MIN } from '@geomira/num/tolerance';
import { inexact, isInexact } from '@geomira/num/field';
import { IntervalField as F, type Interval } from '@geomira/num/interval-field';
import type { Ticking } from './ticking';

export type GuardedScreen = Screen & { readonly precision?: Precision };
type Outcome = 'excluded' | 'consistent' | 'unavailable' | 'undefined';

function value<T>(e: Evaluation<T>, arg: Expr | ScreenArg): Value<T> {
  if ('kind' in arg) return expressionValue(arg, e);
  if ('id' in arg) return e.values.get(arg.id) ?? inexact('missing reference');
  const x = e.field.fromRational(arg.lit);
  return isInexact(x) ? x : numOf(x, arg.lit);
}

/** One job-local map for every candidate on this drawing, including inline terms. */
export class Precision {
  constructor(private readonly e: Evaluation<Interval>) {}

  /** Only after a true ordinary decision. A failed construction or
   * a large residual on a numerical-only path can also veto discovery.
   * Keep all of these cases distinct in the independent audit. */
  rejects(screen: Screen, k: ClaimKindSpec, args: readonly (Expr | ScreenArg)[]): boolean {
    const outcome = this.test(k, args);
    if (outcome !== 'unavailable') return outcome !== 'consistent';
    const e = { ...this.e, field: FloatField, values: screen.values };
    const vs = args.map((a) => value(e, a));
    if (vs.some(isUnavailable)) return true;
    return !(screen.residual(k, vs) <= FLOOR_MIN);
  }

  test(k: ClaimKindSpec, args: readonly (Expr | ScreenArg)[]): Outcome {
    try {
      const vs: Value<Interval>[] = [];
      for (const [i, arg] of args.entries()) {
        const v = value(this.e, arg);
        if (v.kind === 'undefined') return 'undefined';
        if (isInexact(v) || argMismatch(k, v, paramAt(k, i), i, '')) return 'unavailable';
        vs.push(v);
      }
      const a = k.algebra(F, vs, this.e.ctx);
      if ('kind' in a) return 'unavailable';
      if (a.conditions.some((x) => x.lo > 0n || x.hi < 0n)) return 'excluded';
      if (a.order.some((o) => (o.strict ? o.value.hi <= 0n : o.value.hi < 0n))) return 'excluded';
      const ndg = ndgFailure(F, a.ndg, this.e.ctx);
      return ndg ? (ndg.status === 'degenerate' ? 'excluded' : 'unavailable') : 'consistent';
    } catch (err) {
      if (!(err instanceof RangeError)) throw err;
      return 'unavailable';
    }
  }
}

/** Bound the work between progress reports. An uncertain divisor or an
 * oversized intermediate disables only the expressions depending on it. */
export function* precisionSteps(
  doc: Document,
  registry: Registry,
  ctx: EvalContext,
): Ticking<Precision> {
  const values = new Map<number, Value<Interval>>();
  const e = { field: F, registry, ctx, values };
  for (const o of doc.objects) {
    try {
      values.set(o.id, expressionValue(o.def, e));
    } catch (err) {
      if (!(err instanceof RangeError)) throw err;
      values.set(o.id, inexact('interval calculation unavailable'));
    }
    if (values.size % 8 === 0) yield undefined;
  }
  return new Precision(e);
}
