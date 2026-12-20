/**
 * ADR-0107. A witness is immutable. In particular compressing a union–find path later cannot
 * silently change an earlier explanation. An absent prerequisite invalidates the entire route.
 */
import { claimKey } from '@geomira/claims/symmetry';
import type { ClaimKinds } from '@geomira/claims/kind-registry';
import { formatRational, parseRational } from '@geomira/num/rational';
import type { FactData, TermArg } from './closure-data';
import { objectKey, type Instance } from './terms';
import type { Derivation, DerivationStep } from './types';

export interface Witness {
  readonly output: string;
  readonly rule: string;
  readonly cost: number;
  readonly inputs: readonly Witness[];
  readonly external?: Derivation;
  readonly coefficient?: number;
}

/** Use the full derivation as a premise, preserving all its displayed parents. */
export function witness(d: Derivation | undefined): Witness | undefined {
  const end = d?.steps.at(-1);
  return d && end
    ? { output: end.output, cost: d.cost, rule: end.rule, inputs: [], external: d }
    : undefined;
}

/** null is reflexivity (same term), undefined is an unknown premise. */
export type Input = Witness | null | undefined;

export function step(
  output: string,
  rule: string,
  sources: readonly Input[] = [],
  charge = 1,
  coefficient?: number,
): Witness | undefined {
  const inputs: Witness[] = [];
  for (const source of sources) {
    if (source === undefined) return undefined;
    if (source === null) continue;
    // Two paths (or a cache hit) can supply the same premise with different witnesses.
    const i = inputs.findIndex((x) => x.output === source.output);
    const previous = inputs[i];
    if (previous === undefined) inputs.push(source);
    else if (source.cost < previous.cost) inputs[i] = source;
  }
  let cost = charge;
  for (const input of inputs) cost += input.cost;
  if (!Number.isSafeInteger(cost) || cost < 0) return undefined;
  return { output, rule, inputs, cost, ...(coefficient === undefined ? {} : { coefficient }) };
}

/** Shorter route first, preserving discovery order among ties. */
export function best(a: Witness | undefined, b: Witness | undefined): Witness | undefined {
  return b !== undefined && (a === undefined || b.cost < a.cost) ? b : a;
}

/** A shown link can have a displayed key different from its individual claim key. */
export function goalKey(kinds: ClaimKinds, kind: string, args: readonly TermArg[]): string {
  const spec = kinds.get(kind);
  const text = (a: TermArg) => ('lit' in a ? `q${formatRational(a.lit)}` : a.key);
  return spec === undefined ? `${kind}(${args.map(text).join('|')})` : claimKey(spec, args);
}

export function givenKey(kinds: ClaimKinds, f: FactData): string {
  return (
    f.key ??
    goalKey(
      kinds,
      f.kind,
      f.args.map((a) => ('id' in a ? { key: objectKey(a.id) } : a)),
    )
  );
}

/** Raw recorded claims use their original term order, before class substitutions. */
function raw(x: Instance): string {
  const key = `${x.claim}(${x.args.join(',')})`;
  // The incidence store's on(P,k) denotes membership of the carrier. A given on(P,k)
  // can instead require a range. Neither may replace that original premise.
  if (x.claim !== 'on') return key;
  return x.carrierOnly === true ? `carrier(${key})` : `recorded(${key})`;
}

/** Symmetries of a claim can depend on its literal, e.g. length ratio one. */
export function instanceArgs(x: Instance): TermArg[] {
  return x.args.map((key) => {
    if (key.startsWith('q')) {
      const lit = parseRational(key.slice(1));
      if (lit.ok) return { lit: lit.value };
    }
    return { key };
  });
}

/** One index per closure. The editor's synchronous dependency check does not build one. */
export class Reasons {
  private readonly facts = new Map<string, Witness>();
  private readonly direct = new Map<string, Witness>();

  /** No substitutions needed when the canonical claim was itself recorded. */
  original(key: string, goal: string): Witness | undefined {
    const source = this.direct.get(key);
    if (source?.external?.steps.at(-1)?.output === goal) return { ...source, output: goal };
    return source === undefined ? undefined : step(goal, 'Same statement', [source], 0);
  }

  put(output: string, rule: string, sources: readonly Input[] = [], cost = 1): Witness | undefined {
    const candidate = step(output, rule, sources, cost);
    const chosen = best(this.facts.get(output), candidate);
    if (chosen !== undefined && chosen === candidate) this.facts.set(output, chosen);
    return chosen;
  }

  get(output: string): Witness | undefined {
    return this.facts.get(output);
  }

  instance(x: Instance): Witness | undefined {
    return this.get(raw(x));
  }

  seed(kinds: ClaimKinds, x: Instance, given?: FactData): void {
    this.record(kinds, x, given);
    if (x.carrierOnly === true) return;
    const key = goalKey(kinds, x.claim, instanceArgs(x));
    const result = best(this.direct.get(key), this.instance(x));
    if (result !== undefined) this.direct.set(key, result);
  }

  private record(kinds: ClaimKinds, x: Instance, given?: FactData): void {
    const output = raw(x);
    if (given === undefined) {
      this.put(
        output,
        x.origin === undefined ? 'By construction' : `By construction (${x.origin})`,
        [],
        0,
      );
      return;
    }
    const external = given.derivation ?? {
      rule: 'incidence',
      parents: [givenKey(kinds, given)],
      steps: [],
      cost: 0,
    };
    const candidate: Witness = {
      output,
      rule: 'Shown fact',
      inputs: [],
      cost: external.cost,
      external,
    };
    if (best(this.facts.get(output), candidate) === candidate) this.facts.set(output, candidate);
  }
}

/** A very large trace can remain a screening hit, but is never returned half-expanded. */
const MAX_STEPS = 1024;

/** An imported derivation can end at a group key. Require a finite, ordered explanation. */
export function validPremise(f: FactData): boolean {
  const d = f.derivation;
  if (d === undefined) return true;
  if (!Number.isSafeInteger(d.cost) || d.cost < 0 || d.steps.length > MAX_STEPS) return false;
  const parents = new Set(d.parents);
  const seen = new Set<string>();
  for (const s of d.steps) {
    const k = s.coefficient;
    if (k !== undefined && (!Number.isSafeInteger(k) || k === 0)) return false;
    if (seen.has(s.output) || s.inputs.some((i) => !parents.has(i) && !seen.has(i))) return false;
    seen.add(s.output);
  }
  return true;
}

/**
 * Retain the first complete route to a common step. Replacing it in place
 * could introduce a forward reference to an input from a later route.
 * Walk back from the requested member to discard unused premises.
 */
export function traceTo(d: Derivation, target: string): Derivation {
  const supplied = new Set(d.parents);
  const routes = new Map<string, DerivationStep>();
  for (const s of d.steps) {
    // A direct query can end at a parent key. When used inside a
    // larger explanation, the displayed statement is already available.
    if (s.output !== target && supplied.has(s.output)) continue;
    if (!routes.has(s.output)) routes.set(s.output, s);
  }
  const needed = new Set([target]);
  const steps: DerivationStep[] = [];
  for (const s of [...routes.values()].reverse()) {
    if (!needed.delete(s.output)) continue;
    steps.push(s);
    for (const x of s.inputs) needed.add(x);
  }
  return { ...d, parents: d.parents.filter((x) => needed.has(x)), steps: steps.reverse() };
}

/** Topological order, with one copy of a shared dependency, and only the actual shown parents. */
export function expand(rule: Derivation['rule'], root: Witness): Derivation | undefined {
  const parents = new Set<string>();
  const seen = new Set<string>();
  const steps: DerivationStep[] = [];
  const visit = (x: Witness, depth: number): boolean => {
    if (seen.has(x.output)) return true;
    if (depth > MAX_STEPS || x.inputs.some((s) => !visit(s, depth + 1))) return false;
    if (seen.has(x.output)) return true;
    const inputs = x.inputs.map((s) => s.output);
    if (x.external !== undefined) {
      for (const p of x.external.parents) parents.add(p);
      for (const s of x.external.steps) {
        if (!seen.has(s.output)) steps.push(s);
        seen.add(s.output);
      }
      const terminal = x.external.steps.at(-1);
      if (terminal === undefined) inputs.push(...x.external.parents);
      else inputs.push(terminal.output);
    }
    if (!seen.has(x.output))
      steps.push({
        rule: x.rule,
        inputs,
        output: x.output,
        ...(x.coefficient === undefined ? {} : { coefficient: x.coefficient }),
      });
    seen.add(x.output);
    return steps.length <= MAX_STEPS;
  };
  if (!visit(root, 0)) return undefined;
  const d = { rule, cost: root.cost, parents: [...parents], steps };
  // Remove a nested relabelling of an already displayed premise and the
  // steps that served only that relabelling (ADR-0175).
  return d.parents.some((p) => p !== root.output && seen.has(p)) ? traceTo(d, root.output) : d;
}
