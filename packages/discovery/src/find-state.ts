/** Job-local search state and the adapters shared by the first look and the long scan. */
import type { MiquelBase } from './patterns';
import type { Document } from '@geomira/kernel/document';
import type { ClaimKinds } from '@geomira/claims/kind-registry';
import type { Screen } from '@geomira/claims/screen';
import { solutionPoints } from './solution-points';
import { makeCandidate, poolsOf, type Candidate, type Pools } from './candidates';
import { asFact, type ConfirmEnv, type Known } from './confirm';
import type { Knowledge } from './derive';
import { structureFromAngles, explain, LONG_DERIVATION_COST } from './explain';
import { grouped, groupKind, type TrueFact } from './group';
import { groupEnv, Learned } from './find-units';
import { drain } from './ticking';
import type { DiscoveryEnv, Fact, FindBudget, FindJob, KindReport, LemmaTag } from './types';

export interface State {
  readonly budget: Required<FindBudget>;
  readonly kinds: ClaimKinds;
  readonly screen: Screen;
  readonly pools: Pools;
  /** What follows from the construction and the maps. */
  readonly knowledge: Knowledge;
  readonly caps: string[];
  readonly long: Set<string>;
  readonly reports: KindReport[];
  readonly notSearched: { kind: string; reason: string }[];
  /** Screen-true facts of the grouped kinds, by kind (construction facts included). */
  readonly trueFacts: Map<string, TrueFact[]>;
  /** Screen-true facts of the other kinds that do not follow from the construction. */
  readonly singles: Candidate[];
  construction: Fact[];
  /** Each kind's registry index (the test order). */
  readonly kindIndex: ReadonlyMap<string, number>;
  /** Candidate side lines from grouping, rechecked by the configuration library. */
  readonly miquelBases: Map<string, MiquelBase>;
  /** Each unit's lemma tag by its key (set while grouping). */
  readonly tags: Map<string, LemmaTag | undefined>;
}

export function begin(
  doc: Document,
  budget: Required<FindBudget>,
  kinds: ClaimKinds,
  screen: Screen,
  knowledge: Knowledge,
): State {
  const paths = solutionPoints(doc, knowledge.closure);
  const equal = kinds.get('equal');
  const construction: Fact[] = [];
  if (equal)
    for (const [path, member] of paths)
      construction.push(asFact(makeCandidate(equal, [{ id: member }, { id: path }])));
  const pools = poolsOf(
    doc.objects.map((o) => o.id).filter((id) => !paths.has(id)),
    screen.values,
    screen.ctx.scale,
  );
  return {
    budget,
    kinds,
    screen,
    pools,
    knowledge,
    caps: [],
    long: new Set(),
    reports: [],
    notSearched: [],
    trueFacts: new Map(),
    singles: [],
    kindIndex: new Map(kinds.kinds.map((k, i) => [k.name, i])),
    construction,
    tags: new Map(),
    miquelBases: new Map(),
  };
}
/** Decides one screened candidate: kept for grouping, a construction fact, a single, or nothing. */
export function judge(s: State, c: Candidate): void {
  if (s.screen.decide(c.kind, c.args).kind !== 'true') return;
  const fact = asFact(c);
  const d = explain(s.knowledge, fact);
  const construction =
    d !== undefined && d.cost < LONG_DERIVATION_COST && !structureFromAngles(s.knowledge, fact, d);
  if (d && d.cost >= LONG_DERIVATION_COST) s.long.add(c.key);
  if (construction) s.construction.push(fact);
  if (grouped(c.kind.name)) {
    const list = s.trueFacts.get(c.kind.name) ?? [];
    list.push({ c, construction });
    s.trueFacts.set(c.kind.name, list);
  } else if (!construction) s.singles.push(c);
}

/** The knowledge of the construction and of the facts confirmed so far, shared by the rounds. */
export function learned(job: FindJob, env: DiscoveryEnv, s: State): Known {
  return new Learned(s.knowledge, {
    doc: job.doc,
    registry: env.registry,
    kinds: s.kinds,
    values: s.screen.values,
  });
}

/**
 * What the local tests need: the budget (`tests` runs in all, `before` of them made by an
 * earlier round), the tags, the knowledge, and how a class is rebuilt (group.ts).
 */
export function confirmEnv(
  job: FindJob,
  env: DiscoveryEnv,
  s: State,
  known: Known,
  tests: number,
  before: number,
): ConfirmEnv {
  const groups = groupEnv(s.knowledge.closure, s.pools);
  return {
    job,
    env,
    kinds: s.kinds,
    screen: s.screen,
    n: s.budget.n,
    tests,
    before,
    tag: (u) => s.tags.get(u.key),
    known,
    regroup: (u, ok) =>
      u.members === undefined
        ? []
        : drain(
            groupKind(
              u.kind,
              u.members.filter((m) => m.construction || ok.has(m.c.key)),
              groups,
            ),
          ),
  };
}
