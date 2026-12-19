/** Discovery costs (ADR-0107). A group is short only if every link has a short derivation. */
import type { ScreenArg } from '@geomira/claims/screen';
import type { FactData } from './closure';
import { validPremise } from './provenance';
import { inlineRule } from './inline-rules';
import type { Knowledge } from './derive';
import type { Derivation, DerivationStep, Fact } from './types';

export const LONG_DERIVATION_COST = 20;
export type ArgumentsByKey = ReadonlyMap<string, readonly ScreenArg[]>;
type Chained = Fact & { readonly chain?: readonly Fact[] };

/** A local confirmation is always about the original expression. Only the closure uses probes. */
function resolve(f: Fact, args?: ArgumentsByKey): FactData | undefined {
  const terms = f.expressions === undefined ? f.args : args?.get(f.key);
  return terms === undefined ? undefined : { kind: f.kind, args: terms, key: f.key };
}

/** Feed shown links to the closure under the single key of their owner. */
export function claimsOf(f: Chained, args?: ArgumentsByKey): FactData[] {
  const result: FactData[] = [];
  for (const link of f.chain ?? [f]) {
    const d = resolve(link, args);
    if (d !== undefined) result.push({ ...d, key: f.key });
  }
  return result;
}

export function explain(
  k: Knowledge,
  f: Chained,
  args?: ArgumentsByKey,
  currentOnly = false,
): Derivation | undefined {
  const parts: Derivation[] = [];
  const links = f.chain ?? [f];
  for (const x of links) {
    const data = resolve(x, args);
    if (!data) return undefined;
    let d = currentOnly ? k.explainCurrent(data) : k.explain(data);
    // The shortest inline route may require the old carrier representative.
    // Every shortcut costs at least one application. Bulk screening uses just the last view.
    if (x.expressions && (!d || d.cost > 1)) {
      for (const prefix of currentOnly ? [k] : k.prefixes()) {
        const shortcut = inlineRule(prefix, x, data);
        if (shortcut && (!d || d.cost > shortcut.cost)) d = shortcut;
        if (d?.cost === 1) break;
      }
    }
    if (!d) return undefined;
    parts.push(d);
  }
  const first = parts[0];
  if (!first || !f.chain) return first;
  const derivation = traceTo(
    {
      rule: parts.reduce((a, b) => (a.cost >= b.cost ? a : b)).rule,
      // The class represents all pairs. Count the transitive closure here, before
      // choosing a tier, so reading a member never pushes a short class over it.
      cost: Math.max(...parts.map((x) => x.cost)) + (links.length > 1 ? 1 : 0),
      parents: [...new Set(parts.flatMap((x) => x.parents))],
      steps: [
        ...parts.flatMap((x) => x.steps),
        { rule: 'Equality class', inputs: links.map((x) => x.key), output: f.key },
      ],
    },
    f.key,
  );
  const goal = resolve(f, args);
  return goal && validPremise({ ...goal, derivation }) ? derivation : undefined;
}

/**
 * Retain the first complete route to a common step. Replacing it in place
 * could introduce a forward reference to an input from a later route.
 * Walk back from the requested member to discard unused premises.
 */
export function traceTo(d: Derivation, target: string): Derivation {
  const routes = new Map<string, DerivationStep>();
  for (const s of d.steps) if (!routes.has(s.output)) routes.set(s.output, s);
  const needed = new Set([target]);
  const steps: DerivationStep[] = [];
  for (const s of [...routes.values()].reverse()) {
    if (!needed.delete(s.output)) continue;
    steps.push(s);
    for (const x of s.inputs) needed.add(x);
  }
  return { ...d, parents: d.parents.filter((x) => needed.has(x)), steps: steps.reverse() };
}

export function follows(k: Knowledge, f: Chained, args?: ArgumentsByKey): boolean {
  const d = explain(k, f, args, true);
  return d !== undefined && d.cost < LONG_DERIVATION_COST;
}
