/**
 * A carrier class has no endpoint information. For a range-sensitive on claim retain the
 * original curve term and require a premise that actually implies membership in its range.
 */
import type { Value } from '@geomira/kernel/value';
import type { ClosureView, ClosureState, TermArg } from './closure-view';
import { midpointsOf } from './closure-mid';
import { midKey, onKey } from './closure-reasons';
import { objectKey, type Instance } from './terms';
import { step, type Witness } from './provenance';

export class Ranges {
  private readonly full = new Set<string>();
  private readonly exact = new Set<string>();

  /** Unknown or anonymous curves are treated conservatively. The kernel exposes all ranges. */
  register(
    c: ClosureState,
    values: ReadonlyMap<number, Value<number>>,
    inst: readonly Instance[],
  ): void {
    for (const [id, v] of values) {
      if (
        (v.kind === 'line' && v.lo === null && v.hi === null && v.outside !== true) ||
        (v.kind === 'circle' && v.arc === null) ||
        v.kind === 'conic'
      )
        this.full.add(objectKey(id));
    }
    this.midpoints(c);
    for (const x of inst) {
      const [p, k] = x.args;
      if (
        x.claim !== 'on' ||
        x.carrierOnly === true ||
        p === undefined ||
        k === undefined ||
        this.full.has(k)
      )
        continue;
      const key = this.key(c, p, k);
      this.exact.add(key);
      c.reasons?.put(
        key,
        'Incidence within the range',
        [c.reasons.instance(x), c.points.why(p)],
        0,
      );
    }
  }

  /** XY has its midpoint at parameter 1/2 on segment(X,Y) and ray(X,Y).
   * Never transfer that conclusion through equality of the underlying carriers. */
  private midpoints(c: ClosureState): void {
    if (!c.mids.size) return;
    const mids = new Map(midpointsOf(c).map((t) => [c.segment(t.x, t.y), t]));
    for (const [k, def] of c.terms.same) {
      const expr = c.terms.terms.get(def)?.expr;
      if (expr?.kind !== 'call' || (expr.tool !== 'segment' && expr.tool !== 'ray')) continue;
      const [a, b] = expr.args;
      if (a?.kind !== 'ref' || b?.kind !== 'ref') continue;
      const p = objectKey(a.id),
        q = objectKey(b.id);
      if (!c.apart(p, q)) continue;
      const t = mids.get(c.segment(p, q));
      if (!t) continue;
      const key = this.key(c, t.m, k);
      this.exact.add(key);
      c.reasons?.put(key, 'Midpoint of the defining endpoints', [
        c.reasons.get(midKey(t.m, t.x, t.y)),
        c.points.why(p),
        c.points.why(q),
        c.reasons.get(k + '=' + def),
      ]);
    }
  }

  private key(c: ClosureView, p: string, k: string): string {
    return `range(${onKey(c.points.find(p), k)})`;
  }

  required(kind: string, args: readonly TermArg[]): string | undefined {
    const curve = args[1];
    return kind === 'on' && curve !== undefined && 'key' in curve && !this.full.has(curve.key)
      ? curve.key
      : undefined;
  }

  holds(c: ClosureView, p: string | undefined, k: string): boolean {
    return p !== undefined && this.exact.has(this.key(c, p, k));
  }

  explain(c: ClosureView, p: string | undefined, k: string, goal: string): Witness | undefined {
    return p === undefined
      ? undefined
      : step(
          goal,
          'Incidence within the range',
          [c.reasons?.get(this.key(c, p, k)), c.points.why(p)],
          0,
        );
  }
}
