/**
 * A carrier class has no endpoint information. For a range-sensitive on claim retain the
 * original curve term and require a premise that actually implies membership in its range.
 */
import type { Value } from '@geomira/kernel/value';
import type { ClosureView, TermArg } from './closure-view';
import { onKey } from './closure-reasons';
import { objectKey, type Instance } from './terms';
import { step, type Witness } from './provenance';

export class Ranges {
  private readonly full = new Set<string>();
  private readonly exact = new Set<string>();

  /** Unknown or anonymous curves are treated conservatively. The kernel exposes all ranges. */
  register(
    c: ClosureView,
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
