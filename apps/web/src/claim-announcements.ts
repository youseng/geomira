import type { Claim } from '@geomira/kernel/document';
import { exprEquals } from '@geomira/kernel/expr';
import type { ClaimValue } from '@geomira/claims/eval-claim';

type Verdict = ClaimValue['value'];
type Results = ReadonlyMap<number, ClaimValue>;

export function sameStatement(a: Claim, b: Claim): boolean {
  return (
    a === b ||
    (a.kind === b.kind &&
      a.args.length === b.args.length &&
      a.args.every((arg, i) => b.args[i] !== undefined && exprEquals(arg, b.args[i])))
  );
}

/** Saved claims start quietly. Each new or changed verdict has its own three-second lifetime. */
export class ClaimAnnouncements {
  private readonly previous = new Map<number, { claim: Claim; value?: Verdict }>();
  private readonly visible = new Map<number, ClaimValue>();
  private readonly timers = new Map<number, ReturnType<typeof setTimeout>>();

  constructor(
    initial: readonly Claim[],
    private readonly publish: (results: Results) => void,
  ) {
    for (const claim of initial) this.previous.set(claim.id, { claim });
  }

  follow(claims: readonly Claim[]): void {
    const current = new Map(claims.map((c) => [c.id, c]));
    let changed = false;
    for (const [id, previous] of this.previous) {
      const next = current.get(id);
      if (next && sameStatement(previous.claim, next)) continue;
      this.previous.delete(id);
      if (this.remove(id)) changed = true;
    }
    if (changed) this.publish(new Map(this.visible));
  }

  // A worker can finish the opening figure after the first drag has already started.
  seed(claims: readonly Claim[], values: Results): void {
    for (const claim of claims) {
      const prior = this.previous.get(claim.id);
      const result = values.get(claim.id);
      if (prior && prior.value === undefined && result && sameStatement(claim, prior.claim))
        prior.value = result.value;
    }
  }

  accept(claims: readonly Claim[], values: Results): void {
    let changed = false;
    for (const claim of claims) {
      const result = values.get(claim.id);
      if (!result) continue;
      const prior = this.previous.get(claim.id);
      this.previous.set(claim.id, { claim, value: result.value });
      if (prior && (prior.value === undefined || prior.value === result.value)) continue;
      this.remove(claim.id);
      this.visible.set(claim.id, result);
      this.timers.set(
        claim.id,
        setTimeout(() => {
          this.remove(claim.id);
          this.publish(new Map(this.visible));
        }, 3000),
      );
      changed = true;
    }
    if (changed) this.publish(new Map(this.visible));
  }

  private remove(id: number): boolean {
    clearTimeout(this.timers.get(id));
    this.timers.delete(id);
    return this.visible.delete(id);
  }

  close(): void {
    for (const timer of this.timers.values()) clearTimeout(timer);
    this.timers.clear();
    this.visible.clear();
  }
}
