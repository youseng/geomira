/**
 * Union–find with path halving. A closure may also keep the original merge edges, separately
 * from the compressed tree, so an explanation never treats the class representative as given.
 */
import { best, step, type Input, type Reasons, type Witness } from './provenance';

export class UnionFind {
  private readonly parent = new Map<string, string>();
  private readonly joins = new Map<string, string>();

  constructor(
    private readonly reasons?: Reasons,
    private readonly kind = '',
  ) {}

  find(k: string): string {
    let x = k;
    for (;;) {
      const p = this.parent.get(x);
      if (p === undefined) {
        this.parent.set(x, x);
        return x;
      }
      if (p === x) return x;
      const g = this.parent.get(p) ?? p;
      this.parent.set(x, g);
      x = g;
    }
  }

  private key(a: string, b: string): string {
    return `${this.kind}(${a < b ? a : b},${a < b ? b : a})`;
  }

  /** Joins the classes of a and b, and records shorter direct routes even after a merge. */
  union(a: string, b: string, reason?: Witness): boolean {
    const [ra, rb] = [this.find(a), this.find(b)];
    if (reason !== undefined && a !== b)
      this.reasons?.put(this.key(a, b), `Same ${this.kind}`, [reason], 0);
    if (ra === rb) return false;
    if (this.reasons !== undefined) {
      if (a !== ra || b !== rb)
        this.reasons.put(this.key(ra, rb), `Transitive ${this.kind}`, [
          this.why(a, ra),
          reason,
          this.why(b, rb),
        ]);
      this.joins.set(ra < rb ? rb : ra, ra < rb ? ra : rb);
    }
    // The smaller key represents the class, so representatives do not depend on order.
    if (ra < rb) this.parent.set(rb, ra);
    else this.parent.set(ra, rb);
    return true;
  }

  /** A direct relation or the path to the common ancestor in the original merge forest. */
  why(a: string, b = this.find(a)): Input {
    if (a === b) return null;
    if (this.reasons === undefined || !this.same(a, b)) return undefined;
    const key = this.key(a, b);
    const direct = this.reasons.get(key);
    if (direct?.cost === 0) return direct;
    const path: Input[] = [];
    let x = a;
    let y = b;
    while (x !== y) {
      // Every edge points to a strictly smaller representative.
      const from = x > y ? x : y;
      const to = this.joins.get(from);
      if (to === undefined) return direct;
      path.push(this.reasons.get(this.key(from, to)));
      if (x > y) x = to;
      else y = to;
    }
    return path.length === 1 ? direct : best(direct, step(key, `Transitive ${this.kind}`, path));
  }

  same(a: string, b: string): boolean {
    return this.find(a) === this.find(b);
  }

  /** Every key seen so far. */
  keys(): string[] {
    return [...this.parent.keys()];
  }
}
