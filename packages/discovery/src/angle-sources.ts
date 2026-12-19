/** The original integer equations behind the pivot rows. Keys use term names, never column IDs. */
import { CONST, MODULUS, type Vector } from './lattice';
import { best, step, type Input, type Witness } from './provenance';

export interface Relation {
  readonly v: Vector;
  readonly rule: string;
  readonly inputs: readonly Input[];
}

export class AngleSources {
  readonly names: string[] = [];
  private readonly original = new Map<number, Witness>();
  private readonly direct = new Map<string, Witness>();

  /** A stable congruence key, including its sign. The constant is the negative RHS. */
  equation(v: Vector, sign = 1): string {
    const terms: string[] = [];
    for (const [i, k] of v)
      if (i !== CONST) terms.push(`${String(k * sign)}·${this.names[i] ?? ''}`);
    const value = -sign * ((v.get(CONST) ?? 0) % MODULUS);
    const rhs = (value + MODULUS) % MODULUS;
    return `${terms.sort().join(' + ') || '0'} ≡ ${String(rhs)}°`;
  }

  /** Every accepted row retains its source. Identical equations share the cheaper witness. */
  remember(i: number, { v, rule, inputs }: Relation): void {
    const key = this.equation(v);
    const source = best(this.direct.get(key), step(key, rule, inputs, 0));
    if (source === undefined) return;
    this.direct.set(key, source);
    this.original.set(i, source);
  }

  /** Use each signed coefficient once. Its absolute size is the row's contribution to cost. */
  private weighted(row: Witness, k: number): Witness | undefined {
    return step(`${String(k)} × (${row.output})`, row.rule, row.inputs, Math.abs(k), k);
  }

  combination(target: Vector, weights: Vector | undefined): Witness | undefined {
    const key = this.equation(target);
    const opposite = this.equation(target, -1);
    const positive = this.direct.get(key);
    const negative = this.direct.get(opposite);
    let result = positive === undefined ? undefined : this.weighted(positive, 1);
    if (negative !== undefined) result = best(result, this.weighted(negative, -1));
    if (weights !== undefined) {
      const parts: Input[] = [];
      for (const [i, w] of weights) {
        const raw = this.original.get(i);
        if (raw === undefined) return result;
        const source = this.direct.get(raw.output) ?? raw;
        parts.push(this.weighted(source, w));
      }
      result = best(
        result,
        step(`sum(${key})`, 'Add directed angles modulo 180°', parts, parts.length === 0 ? 1 : 0),
      );
    }
    return result;
  }
}
