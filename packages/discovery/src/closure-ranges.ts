/**
 * A carrier class has no endpoint information. For a range-sensitive on claim retain the
 * original curve term and require a premise that actually implies membership in its range.
 */
import type { Value } from '@geomira/kernel/value';
import type { ClosureView, ClosureState, TermArg } from './closure-view';
import { interiorSteps } from './interior';
import type { Ticking } from './ticking';
import { onKey } from './closure-reasons';
import { objectKey, type Instance } from './terms';
import { step, type Witness } from './provenance';

export class Ranges {
  private readonly full = new Set<string>();
  private readonly exact = new Set<string>();
  private readonly endpoints = new Map<string, string>();

  /** Unknown or anonymous curves are treated conservatively. The kernel exposes all ranges. */
  *register(
    c: ClosureState,
    values: ReadonlyMap<number, Value<number>>,
    inst: readonly Instance[],
  ): Ticking<void> {
    for (const [id, v] of values) {
      if (
        (v.kind === 'line' && v.lo === null && v.hi === null && v.outside !== true) ||
        (v.kind === 'circle' && v.arc === null) ||
        v.kind === 'conic'
      )
        this.full.add(objectKey(id));
    }
    this.identicalRanges(c);
    if (this.endpoints.size)
      yield* interiorSteps(c, inst, (k, p, reason, a, b) => {
        const key = this.key(c, p, k);
        this.exact.add(key);
        c.reasons?.put(
          key,
          'Between the defining endpoints',
          [reason, c.points.why(a), c.points.why(b)],
          0,
        );
      });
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
      const known = this.endpoints.get(k);
      const same = known ? (c.reasons?.get(this.label(k, known)) ?? null) : null;
      c.reasons?.put(
        key,
        'Incidence within the range',
        [c.reasons.instance(x), c.points.why(p), same],
        0,
      );
    }
  }

  /** Repeating the same segment under a new name or in reverse order
   * preserves every point of its range. A ray keeps the endpoint order. */
  private identicalRanges(c: ClosureState): void {
    for (const [k, t] of c.terms.terms) {
      const e = t.expr;
      if (e.kind !== 'call' || (e.tool !== 'segment' && e.tool !== 'ray') || e.args.length !== 2)
        continue;
      const [a, b] = e.args;
      if (a?.kind !== 'ref' || b?.kind !== 'ref') continue;
      const ends = [objectKey(a.id), objectKey(b.id)];
      if (e.tool === 'segment') ends.sort();
      this.endpoints.set(k, e.tool + '(' + ends.join(',') + ')');
    }
    for (const [k, def] of c.terms.same) {
      const range = this.endpoints.get(def);
      if (!range) continue;
      this.endpoints.set(k, range);
      c.reasons?.put(
        this.label(k, range),
        'Same endpoints and range',
        [c.reasons.get(k + '=' + def)],
        0,
      );
    }
  }

  private label(k: string, range: string): string {
    return `range(${k})=${range}`;
  }

  private key(c: ClosureView, p: string, k: string): string {
    return `range(${onKey(c.points.find(p), this.endpoints.get(k) ?? k)})`;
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
    const known = this.endpoints.get(k);
    const same = known ? (c.reasons?.get(this.label(k, known)) ?? null) : null;
    return p === undefined
      ? undefined
      : step(
          goal,
          'Incidence within the range',
          [c.reasons?.get(this.key(c, p, k)), c.points.why(p), same],
          0,
        );
  }
}
