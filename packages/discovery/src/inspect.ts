/**
 * Opening a hidden result (ADR-0110). The address selects one of the statements retained by
 * find. There is no claim parameter, public Test action or worker dispatch. Each bounded step
 * can be abandoned if the section closes, the run changes or the figure goes stale.
 */
import { claimKindRegistry } from '@geomira/claims/kind-registry';
import type { Document } from '@geomira/kernel/document';
import { deriveSeed } from '@geomira/num/rng';
import { knowledgeSteps } from './derive';
import { checkFact } from './local-check';
import { rungText } from './text';
import type { Ticking } from './ticking';
import type {
  DeriveRule,
  DiscoveryEnv,
  Fact,
  FactList,
  FindResult,
  FoundFact,
  HiddenFact,
} from './types';

export interface HiddenLocation {
  /** Index of a displayed fact, or the list that follows from the definitions alone. */
  readonly owner: number | 'construction';
  readonly index: number;
}

export interface InspectedFact extends FoundFact {
  readonly inspection: HiddenLocation & { readonly source: Fact };
  readonly rule: DeriveRule;
  readonly parents: readonly string[];
}

function at<T extends Fact>(list: FactList<T> | undefined, index: number): T | undefined {
  if (!Number.isSafeInteger(index) || !list || index < 0 || index >= list.count) return undefined;
  return index < list.shown.length
    ? list.shown[index]
    : list.remaining?.[index - list.shown.length];
}

function consequence(result: FindResult, loc: HiddenLocation): HiddenFact | undefined {
  return loc.owner === 'construction'
    ? undefined
    : at(result.facts[loc.owner]?.consequences, loc.index);
}

/** Membership by position and identity, also checked before an edit. */
export function hiddenAt(result: FindResult, loc: HiddenLocation): Fact | undefined {
  return loc.owner === 'construction'
    ? at(result.construction, loc.index)
    : consequence(result, loc);
}

/** No statement is returned for an unconfirmed entry. */
export function* inspectHidden(
  doc: Document,
  result: FindResult,
  loc: HiddenLocation,
  env: DiscoveryEnv,
): Ticking<InspectedFact | { readonly reason: string }> {
  const h = consequence(result, loc);
  const f = hiddenAt(result, loc);
  if (f === undefined) return { reason: 'No such entry in this result.' };
  const seed = deriveSeed(result.seed, loc.owner === 'construction' ? 0 : loc.owner + 1);
  const job = { kind: 'find' as const, seed, doc };
  const kinds = env.kinds ?? claimKindRegistry();
  const check = yield* checkFact({ job, env, kinds, n: result.budget.n }, f, loc.index);
  if (typeof check === 'string') return { reason: check };
  const d = f.derivation ?? (yield* knowledgeSteps(doc, env.registry, kinds)).explain(f);
  if (!d) return { reason: 'Could not reproduce the construction rule.' };
  const rule = h?.rule ?? (d.rule === 'library' || d.rule === 'ratio' ? 'incidence' : d.rule);
  const { text, exact } = rungText(check);
  return {
    kind: f.kind,
    args: f.args,
    objects: f.objects,
    key: f.key,
    ...(f.expressions === undefined ? {} : { expressions: f.expressions }),
    derivation: d,
    inspection: { ...loc, source: f },
    rule,
    parents: h?.parents ?? [],
    verdict: check,
    rungs: text,
    exact,
  };
}
