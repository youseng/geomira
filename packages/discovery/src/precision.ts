/**
 * ADR-0124 and ADR-0129. Try to falsify an apparent numeric coincidence independently of
 * the figure scale and of the local job's noise estimate. Never accept a
 * candidate on this evidence. Withhold a link if this calculation is unavailable.
 */
import { argMismatch, paramAt, type ClaimKindSpec } from '@geomira/claims/kind';
import { ndgFailure } from '@geomira/claims/ndg';
import type { Screen, ScreenArg } from '@geomira/claims/screen';
import type { Document } from '@geomira/kernel/document';
import { expressionValue, type Evaluation } from '@geomira/kernel/evaluate';
import type { Expr } from '@geomira/kernel/expr';
import type { Registry } from '@geomira/kernel/registry';
import type { EvalContext } from '@geomira/kernel/tool';
import { numbersOf, numOf, type Value, type Vec } from '@geomira/kernel/value';
import { DISCOVERY_GUARD_BITS } from '@geomira/num/tolerance';
import { inexact, isInexact, type Field, type Inexact } from '@geomira/num/field';
import { IntervalField, UNIT, type Interval } from '@geomira/num/interval-field';
import type { Ticking } from './ticking';

// Reserve more than half the 320-bit significand for propagation.
// Two rationals in this range differ by at least 2^-256 if distinct.
const MAX_INPUT = 1n << 128n;
const RESOLUTION = UNIT >> DISCOVERY_GUARD_BITS;
const separate = (x: Interval) => x.lo > 0n || x.hi < 0n;

/** ADR-0158. An arbitrarily narrow enclosure can still lose a small
 * contribution when it is added to another expression. Reject nonzero
 * intermediate values below the resolution budget. A product or quotient
 * of separated inputs cannot be zero, even if rounding now includes it. */
function guarded(x: Interval, nonzero = false): Interval {
  if (x.lo > -RESOLUTION && x.hi < RESOLUTION && (nonzero || separate(x)))
    throw new RangeError('Nonzero contribution below the discovery resolution');
  return x;
}

/** Adding a nonzero unit to a very large term can become an invisible
 * displacement after division by the large term. Protect relative scale
 * before the two terms are combined, including subtraction. */
function combine(a: Interval, b: Interval, operation: 'add' | 'sub') {
  const x = -a.lo > a.hi ? -a.lo : a.hi;
  const y = -b.lo > b.hi ? -b.lo : b.hi;
  if (
    (x < y >> DISCOVERY_GUARD_BITS && separate(a)) ||
    (y < x >> DISCOVERY_GUARD_BITS && separate(b))
  )
    throw new RangeError('Nonzero relative contribution below the discovery resolution');
  return guarded(IntervalField[operation](a, b));
}

function elementary(x: Interval | Inexact) {
  return isInexact(x) ? x : guarded(x);
}

/** Even an ordinary-sized angle can be extremely close to an extremum.
 * The sine or cosine correction is quadratic in the reduced argument. */
function circular(x: Interval, name: 'sin' | 'cos') {
  const right = 90n * UNIT;
  const middle = (x.lo + x.hi) / 2n;
  const nearest = ((middle + (middle < 0n ? -right / 2n : right / 2n)) / right) * right;
  if (
    (x.lo !== nearest || x.hi !== nearest) &&
    x.lo > nearest - RESOLUTION &&
    x.hi < nearest + RESOLUTION
  )
    return inexact('Unresolved deviation from a quarter turn');
  return elementary(IntervalField[name](x));
}

const F: Field<Interval> = Object.freeze({
  ...IntervalField,
  add: (a, b) => combine(a, b, 'add'),
  sub: (a, b) => combine(a, b, 'sub'),
  mul: (a, b) => guarded(IntervalField.mul(a, b), separate(a) && separate(b)),
  div: (a, b) => guarded(IntervalField.div(a, b), separate(a)),
  sin: (x) => circular(x, 'sin'),
  cos: (x) => circular(x, 'cos'),
  atan2: (y, x) => elementary(IntervalField.atan2(y, x)),
  fromRational(r) {
    if (r.num > MAX_INPUT || r.num < -MAX_INPUT || r.den > MAX_INPUT)
      return inexact('Input exceeds the resolution of the discovery check');
    return IntervalField.fromRational(r);
  },
} satisfies Field<Interval>);

function unresolved(x: Interval): boolean {
  return x.hi - x.lo > RESOLUTION;
}

export type GuardedScreen = Screen & { readonly precision?: Precision };
type Outcome = 'excluded' | 'consistent' | 'unavailable' | 'undefined';

function value<T>(e: Evaluation<T>, arg: Expr | ScreenArg): Value<T> {
  if ('kind' in arg) return expressionValue(arg, e);
  if ('id' in arg) return e.values.get(arg.id) ?? inexact('missing reference');
  const x = e.field.fromRational(arg.lit);
  return isInexact(x) ? x : numOf(x, arg.lit);
}

/** ADR-0160. A coordinate of a point used to choose a branch or
 * establish separation. Scaling by a power of two is exact. Allow for
 * truncating a sub-unit component towards zero. */
function closeTo(x: number, y: Interval, band: number): boolean {
  const scaled = x * Number(UNIT);
  const allowed = (band * Number(UNIT)) / 16;
  if (!Number.isFinite(scaled) || !Number.isFinite(allowed) || unresolved(y)) return false;
  const center = BigInt(Math.trunc(scaled));
  const slack = BigInt(Math.floor(allowed)) - 1n;
  return y.lo >= center - slack && y.hi <= center + slack;
}

/** One job-local map for every candidate on this drawing, including inline terms. */
export class Precision {
  constructor(
    private readonly e: Evaluation<Interval>,
    private readonly doc: Document,
  ) {}

  matches(doc: Document, registry: Registry): boolean {
    return this.doc === doc && this.e.registry === registry;
  }

  /** The double position has to agree with the independently evaluated
   * term, including all intermediate displacements. */
  agrees(arg: Expr, point: Vec<number>, band: number): boolean {
    try {
      const v = value(this.e, arg);
      return v.kind === 'point' && closeTo(point.x, v.x, band) && closeTo(point.y, v.y, band);
    } catch (err) {
      if (!(err instanceof RangeError)) throw err;
      return false;
    }
  }

  /** Unbounded carriers. Require separate directions and, if supplied, a
   * resolved location of the temporary meeting point. */
  crossing(a: Expr, b: Expr, band: number, p?: Vec<number>): boolean {
    try {
      const l = value(this.e, a),
        m = value(this.e, b);
      if (l.kind !== 'line' || m.kind !== 'line') return false;
      const cross = (u: Vec<Interval>, v: Vec<Interval>) => F.sub(F.mul(u.x, v.y), F.mul(u.y, v.x));
      const d = cross(l.d, m.d);
      if (!separate(d)) return false;
      if (!p) return true;
      const h = { x: F.sub(m.p.x, l.p.x), y: F.sub(m.p.y, l.p.y) };
      const t = F.div(cross(h, m.d), d);
      const x = F.add(l.p.x, F.mul(l.d.x, t)),
        y = F.add(l.p.y, F.mul(l.d.y, t));
      return closeTo(p.x, x, band) && closeTo(p.y, y, band);
    } catch (err) {
      if (!(err instanceof RangeError)) throw err;
      return false;
    }
  }

  /** After a true ordinary decision, decline inconclusive calculations
   * as well as separated ones. Never substitute the drawing residual. */
  rejection(k: ClaimKindSpec, args: readonly (Expr | ScreenArg)[]): string | undefined {
    const outcome = this.test(k, args);
    if (outcome === 'consistent') return undefined;
    return outcome === 'excluded'
      ? 'separated at higher precision'
      : 'higher-precision check inconclusive';
  }

  test(k: ClaimKindSpec, args: readonly (Expr | ScreenArg)[]): Outcome {
    try {
      const vs: Value<Interval>[] = [];
      for (const [i, arg] of args.entries()) {
        const v = value(this.e, arg);
        if (v.kind === 'undefined') return 'undefined';
        if (isInexact(v) || argMismatch(k, v, paramAt(k, i), i, '')) return 'unavailable';
        if (numbersOf(v).some(unresolved)) return 'unavailable';
        vs.push(v);
      }
      const a = k.algebra(F, vs, this.e.ctx);
      if ('kind' in a) return 'unavailable';
      if (a.conditions.some((x) => x.lo > 0n || x.hi < 0n)) return 'excluded';
      if (a.order.some((o) => (o.strict ? o.value.hi <= 0n : o.value.hi < 0n))) return 'excluded';
      if (a.conditions.some(unresolved) || a.order.some((o) => unresolved(o.value)))
        return 'unavailable';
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
  return new Precision(e, doc);
}
