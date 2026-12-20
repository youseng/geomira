/** ADR-0252. Replay references and re-evaluate conclusions on the original drawing. */
import { evalClaim } from '../../packages/claims/src/eval-claim';
import { claimKindRegistry } from '../../packages/claims/src/kind-registry';
import { knowledgeSteps } from '../../packages/discovery/src/derive';
import { LONG_DERIVATION_COST } from '../../packages/discovery/src/explain';
import { withFact } from '../../packages/discovery/src/local-check';
import { drain } from '../../packages/discovery/src/ticking';
import type { Derivation, Fact, FactList, FindResult } from '../../packages/discovery/src/types';
import type { Document } from '../../packages/kernel/src/document';
import type { Registry } from '../../packages/kernel/src/registry';
import { directChecks } from './direct';

export function checkSteps(key: string, d: Derivation, available: ReadonlySet<string>) {
  if (d.steps.at(-1)?.output !== key) return 'different conclusion';
  if (d.parents.some((p) => !available.has(p))) return 'missing premise';
  const unused = new Set(d.parents);
  const ready = new Set(d.parents);
  for (const step of d.steps) {
    for (const input of step.inputs) {
      if (!ready.has(input)) return 'input unavailable at this step';
      unused.delete(input);
    }
    if (ready.has(step.output)) return 'repeated output';
    ready.add(step.output);
  }
  return unused.size ? 'unused premise' : undefined;
}

export function counts() {
  return { links: 0, halves: 0, midline: 0, radii: 0, circle: 0, supplement: 0 };
}

export function auditReasons(doc: Document, registry: Registry, r: FindResult) {
  const construction = drain(knowledgeSteps(doc, registry, claimKindRegistry()));
  const seen = new Set<string>();
  const visible = new Set(r.facts.map((f) => f.key));
  const direct = directChecks(doc);
  const groups = {
    upper: counts(),
    identification: counts(),
    standard: counts(),
    hidden: counts(),
  };
  const errors: string[] = [];
  let checked = 0;

  function scan(f: Fact, group: keyof typeof groups) {
    const tally = groups[group];
    tally.links++;
    const match = direct(f);
    if (match) tally[match]++;
  }
  function replay(f: Fact, tier: 2 | 4 | 5, owner?: string) {
    checked++;
    const d = f.derivation ?? construction.explain(f);
    const issue = d ? checkSteps(f.key, d, tier === 2 ? visible : seen) : 'no explanation';
    if (issue) errors.push(f.key + ' • ' + issue);
    if (owner !== undefined && d && !d.parents.includes(owner))
      errors.push(f.key + ' • wrong owner');
    if (tier === 5 && d && d.cost >= LONG_DERIVATION_COST)
      errors.push(f.key + ' • hidden long derivation');
    const w = withFact(doc, f);
    const current = evalClaim(w.doc, w.id, registry);
    if (current.value !== 'true') errors.push(f.key + ' • ' + current.value);
  }
  function hidden(list: FactList<Fact>, owner?: string) {
    const all = [...list.shown, ...(list.remaining ?? [])];
    if (all.length !== list.count) errors.push('missing hidden entries');
    for (const f of all) {
      scan(f, 'hidden');
      replay(f, 5, owner);
    }
  }

  hidden(r.construction);
  for (const f of r.facts) {
    const group = f.tier === 4 ? 'standard' : f.tier === 3 ? 'identification' : 'upper';
    for (const link of f.chain ?? [f]) scan(link, group);
    if (f.tier === 2 || f.tier === 4) replay(f, f.tier);
    seen.add(f.key);
    if (f.consequences) hidden(f.consequences, f.key);
  }
  return { groups, checked, errors };
}
