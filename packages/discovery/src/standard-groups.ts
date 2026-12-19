/** Group only hypotheses that belong to the same theorem on the same base triangle. */
import type { ClaimKinds } from '@geomira/claims/kind-registry';
import { makeCandidate, type Candidate } from './candidates';
import { grouped, groupKind, type GroupEnv, type Unit } from './group';
import type { StandardFact } from './patterns';
import type { Ticking } from './ticking';
import type { StandardSource } from './types';

interface Match {
  readonly c: Candidate;
  readonly source: StandardSource;
}

function* unite(matches: readonly Match[], groups: GroupEnv): Ticking<Unit[]> {
  const first = matches[0];
  if (!first) return [];
  const k = first.c.kind;
  const facts = matches.map(({ c }) => ({ c, construction: false }));
  const units: Unit[] = grouped(k.name)
    ? yield* groupKind(k, facts, groups)
    : facts.map(({ c }) => ({ ...c, parts: [c], construction: false }));
  const inputs = new Map(matches.map(({ c, source }) => [c.key, source.parents]));
  return units.map((u) => {
    const parents = [...new Set(u.parts.flatMap((p) => inputs.get(p.key) ?? []))];
    return { ...u, standard: { ...first.source, parents } };
  });
}

/** Tested separately from plain candidates. A coincidence cannot extend the attribution. */
export function* standardUnits(
  kinds: ClaimKinds,
  groups: GroupEnv,
  rows: readonly StandardFact[],
  shown: ReadonlySet<string>,
): Ticking<Unit[]> {
  const sets = new Map<string, Match[]>();
  const seen = new Set<string>();
  for (const { fact, source } of rows) {
    if (seen.has(fact.key) || !source.parents.every((p) => shown.has(p))) continue;
    const k = kinds.get(fact.kind);
    if (!k || fact.expressions) continue;
    seen.add(fact.key);
    const key = JSON.stringify([source.name, source.triangle, source.reason, fact.kind]);
    const set = sets.get(key) ?? [];
    set.push({ c: makeCandidate(k, [...fact.args]), source });
    sets.set(key, set);
  }
  const units: Unit[] = [];
  for (const matches of sets.values()) {
    units.push(...(yield* unite(matches, groups)));
    yield undefined;
  }
  return units;
}
