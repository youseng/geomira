/**
 * The `find` job (ADR-0035, ADR-0039): "what is special about this figure?". Screens every
 * searched claim kind's candidates in the current figure (the numeric rung on shared
 * perturbations; the first look of every kind before any kind's long scan, ADR-0052), sets aside the facts that follow from the construction and the maps (the
 * knowledge of derive.ts), merges the rest into maximal facts (group.ts), confirms them with the
 * LOCAL test (claims' runJob, n = 200 by default) and reports only HOLDS IN THIS CONFIGURATION,
 * ranked; a confirmed fact that follows from the construction and the facts shown above it is
 * hidden and listed under the fact it follows from, as are the facts a group stands for. Every
 * bounded step yields progress; `cancel` ends with nothing, `stop` (the host's time budget) ends
 * with what is confirmed. Every cap is in the result. When the first look settles every kind
 * there is one round of tests; otherwise two (twoRounds).
 */
import { deriveSeed } from '@geomira/num/rng';
import { claimKindRegistry } from '@geomira/claims/kind-registry';
import type { GuardedScreen } from './precision';
import { nearbySteps } from './nearby';
import { begin, judge, learned, confirmEnv, type State } from './find-state';
import { confirmUnits, type Confirmed, type Known, withFact } from './confirm';
import { divideList, listHidden } from './consequences';
import { knowledgeSteps, type Knowledge } from './derive';
import type { Unit } from './group';
import { earlyChecks, supplements } from './supplement';
import { interleave } from './interleave';
import { resolveInline, type Resolved } from './inline-knowledge';
import { type Built, unitSteps } from './find-units';
import { rankFacts, type Ranked } from './rank';
import { allSettled, firstLook, firstTests, longScan, lookReports, type Look } from './scan-rounds';
import { searchLimits } from './search-limits';
import { capLines } from './text';
import { asSteps } from './ticking';
import {
  DEFAULT_FIND_BUDGET,
  type DiscoveryCommand,
  type DiscoveryEnv,
  type DiscoveryProgress,
  type FindBudget,
  type FindJob,
  type FindOutcome,
  type FindResult,
  type FoundFact,
} from './types';

export { withFact };

function progress(phase: string, done: number, total: number): DiscoveryProgress {
  return { kind: 'progress', job: 'find', phase, done, total };
}

/** Runs a find job (see the module comment). */
export function* runFind(
  job: FindJob,
  env: DiscoveryEnv,
): Generator<DiscoveryProgress, FindOutcome, DiscoveryCommand> {
  const kinds = env.kinds ?? claimKindRegistry();
  const budget = { ...DEFAULT_FIND_BUDGET, ...job.budget };
  const screened = yield* asSteps<
    GuardedScreen | { readonly reason: string },
    DiscoveryProgress,
    DiscoveryCommand
  >(nearbySteps(job.doc, env.registry, deriveSeed(job.seed, 0)), () =>
    progress('evaluating the figure', 0, 1),
  );
  if ('cmd' in screened)
    return screened.cmd === 'cancel' ? { kind: 'cancelled' } : stoppedEarly(job, budget);
  const screen = screened.value;
  if ('reason' in screen) return { kind: 'invalid', reason: screen.reason };
  const built = yield* asSteps<Knowledge, DiscoveryProgress, DiscoveryCommand>(
    knowledgeSteps(job.doc, env.registry, kinds, {
      values: screen.values,
      ...(screen.precision ? { precision: screen.precision } : {}),
    }),
    () => progress('collecting construction facts', 0, 1),
  );
  if ('cmd' in built)
    return built.cmd === 'cancel' ? { kind: 'cancelled' } : stoppedEarly(job, budget);
  const s = begin(job.doc, budget, kinds, screen, built.value);
  const look = yield* firstLook(kinds, s.pools, budget, (c) => {
    judge(s, c);
  });
  if (look.cmd === 'cancel') return { kind: 'cancelled' };
  s.notSearched.push(...look.notSearched);
  // Once stopped, nothing more is tested: the job ends without another step.
  if (look.cmd === 'stop') {
    s.reports.push(...lookReports(look.looks));
    return yield* confirm(job, env, s, [], undefined);
  }
  const known = learned(job, env, s);
  if (!allSettled(look.looks)) return yield* twoRounds(job, env, s, known, look.looks);
  // The first look settled every kind: one round, the whole test budget.
  s.reports.push(...lookReports(look.looks));
  const { units, built: groups } = yield* grouping(s);
  if (units === 'cancel') return { kind: 'cancelled' };
  list(s, groups);
  if (units === 'stop') return yield* confirm(job, env, s, [], undefined);
  const t = yield* supplements(confirmEnv(job, env, s, known, s.budget.tests, 0), s, units);
  return yield* confirm(job, env, s, [...units, ...t.units], t.tested);
}

/**
 * Groups the true facts so far (find-units.ts) as job steps: the units, or the command that
 * stopped it, and the groups that hold by construction (`built`, listed by `list`).
 */
function* grouping(
  s: State,
): Generator<
  DiscoveryProgress,
  { readonly units: Unit[] | 'cancel' | 'stop'; readonly built: Built },
  DiscoveryCommand
> {
  const built: Built = { shown: [] };
  const units = yield* asSteps<Unit[], DiscoveryProgress, DiscoveryCommand>(
    unitSteps(s, built),
    () => progress('grouping facts', 0, 1),
  );
  return { units: 'cmd' in units ? units.cmd : units.value, built };
}

/** Lists the construction groups of one grouping (the last complete one, ADR-0052). */
function list(s: State, built: Built): void {
  s.construction = [...built.shown, ...s.construction];
}

/**
 * ADR-0052: the first look's facts are grouped and tested with the first share of the test
 * budget; then the long scan; then every true fact is grouped again (without the facts the
 * first round did not confirm) and the units not tested yet are tested with the rest. A stop
 * ends the job with what is confirmed, its reports saying which kinds the time cut. The
 * construction groups listed are those of the last complete grouping (the second covers every
 * true fact the first did).
 */
function* twoRounds(
  job: FindJob,
  env: DiscoveryEnv,
  s: State,
  known: Known,
  looks: readonly Look[],
): Generator<DiscoveryProgress, FindOutcome, DiscoveryCommand> {
  const first = yield* grouping(s);
  if (first.units === 'cancel') return { kind: 'cancelled' };
  const units1 = first.units === 'stop' ? [] : first.units;
  const t1 =
    first.units === 'stop'
      ? undefined
      : yield* confirmUnits(confirmEnv(job, env, s, known, firstTests(s.budget.tests), 0), units1);
  if (t1 === undefined || t1.cmd !== undefined) {
    list(s, first.built);
    s.reports.push(...lookReports(looks));
    return yield* confirm(job, env, s, units1, t1);
  }
  const e = confirmEnv(job, env, s, known, s.budget.tests, t1.runs);
  const { scan, other } = yield* interleave(
    longScan(looks, s.pools, s.budget, (c) => {
      judge(s, c);
    }),
    earlyChecks(e, s, units1, t1),
  );
  s.reports.push(...scan.reports);
  const ends = () => {
    list(s, first.built);
    const checked = !other
      ? { units: [], tested: t1 }
      : 'tested' in other
        ? other
        : other.c.finish();
    if (other && 'built' in other) s.construction.push(...other.built);
    const cmd = scan.cmd ?? checked.tested.cmd ?? 'stop';
    return confirm(job, env, s, [...units1, ...checked.units], { ...checked.tested, cmd });
  };
  if (scan.cmd || !other || 'tested' in other) return yield* ends();
  const rejected = new Set(t1.unconfirmed.map((u) => u.fact.key));
  for (const [kind, list] of s.trueFacts)
    s.trueFacts.set(
      kind,
      list.filter((f) => !rejected.has(f.c.key)),
    );
  const second = yield* grouping(s);
  if (second.units === 'cancel') return { kind: 'cancelled' };
  if (second.units === 'stop') return yield* ends();
  list(s, second.built);
  const all = second.units;

  const t2 = yield* supplements(e, s, all, other);
  return yield* confirm(job, env, s, [...all, ...t2.units], t2.tested);
}

/** The result of a job stopped before its screen began: nothing checked, said so. */
function stoppedEarly(job: FindJob, budget: Required<FindBudget>): FindResult {
  const result = {
    kind: 'found' as const,
    seed: job.seed,
    budget,
    limits: searchLimits(budget),
    facts: [],
    beyondResults: 0,
    construction: { count: 0, shown: [] },
    unconfirmed: [],
    untested: 0,
    testsRun: 0,
    consequenceCount: 0,
    kinds: [],
    notSearched: [],
    stopped: true,
  };
  return { ...result, caps: capLines(result) };
}

/**
 * The end: what the local tests confirmed (`tested`; none: stopped before any test), ranked, and
 * what is hidden listed; the result.
 */
function* confirm(
  job: FindJob,
  env: DiscoveryEnv,
  s: State,
  units: readonly Unit[],
  tested: Confirmed | undefined,
): Generator<DiscoveryProgress, FindOutcome, DiscoveryCommand> {
  const stoppedBefore = tested === undefined;
  const t: Confirmed = tested ?? {
    found: [],
    unconfirmed: [],
    tested: new Set(),
    runs: 0,
    construction: [],
    retriesUntested: 0,
    unitOf: new Map(),
    cmd: 'stop',
  };
  if (t.cmd === 'cancel') return { kind: 'cancelled' };
  // A stop while ranking or listing ends the "follows" checks and the steps: the job then ends
  // without another yield, stopped.
  const halt = { stopped: stoppedBefore || t.cmd === 'stop' };
  const r = yield* rank(job, env, s, t.found, halt);
  if (r === 'cancel') return { kind: 'cancelled' };
  const { ranked, space } = r;
  const listed = yield* listHidden(s.construction, units, t, ranked, halt);
  if (listed === 'cancel') return { kind: 'cancelled' };
  const facts = listed.listing.facts().slice(0, s.budget.results);
  const result = {
    kind: 'found' as const,
    seed: job.seed,
    budget: s.budget,
    limits: searchLimits(s.budget),
    facts,
    beyondResults: ranked.beyond,
    ...(space?.terms.length ? { inlineTerms: space.terms } : {}),
    construction: divideList(listed.listing.construction),
    unconfirmed: t.unconfirmed,
    untested: listed.untested + t.retriesUntested,
    testsRun: t.runs,
    consequenceCount: listed.listing.consequenceCount,
    kinds: s.reports,
    notSearched: s.notSearched,
    stopped: halt.stopped,
  };
  return { ...result, caps: [...s.caps, ...capLines(result)] };
}

/** Ranks the confirmed facts (rank.ts) as job steps; a stop ends the steps (see confirm). */
function* rank(
  job: FindJob,
  env: DiscoveryEnv,
  s: State,
  found: readonly FoundFact[],
  halt: { stopped: boolean },
): Generator<
  DiscoveryProgress,
  { ranked: Ranked; space: Resolved | undefined } | 'cancel',
  DiscoveryCommand
> {
  let space: Resolved | undefined;
  if (!halt.stopped && found.some((f) => f.expressions)) {
    const step = yield* asSteps<Resolved, DiscoveryProgress, DiscoveryCommand>(
      resolveInline(job.doc, env.registry, s, found),
      () => progress('resolving inline statements', 0, 1),
    );
    if ('cmd' in step) {
      if (step.cmd === 'cancel') return 'cancel';
      halt.stopped = true;
    } else space = step.value;
  }
  const base = space?.knowledge ?? s.knowledge;
  const ranking = rankFacts(
    found,
    {
      doc: space?.doc ?? job.doc,
      registry: env.registry,
      kinds: s.kinds,
      values: space?.values ?? s.screen.values,
      order: s.pools.order,
      terms: base.closure.terms,
      construction: s.knowledge,
      ...(space ? { arguments: space.arguments } : {}),
      limit: s.budget.results,
    },
    base,
    () => halt.stopped,
  );
  let r = ranking.next();
  while (r.done !== true) {
    const cmd = halt.stopped ? undefined : yield progress('ranking', 0, found.length);
    if (cmd === 'cancel') return 'cancel';
    if (cmd === 'stop') halt.stopped = true;
    r = ranking.next();
  }
  return { ranked: r.value, space };
}

/** Runs a find job to completion (tests; hosts that need no slicing). */
export function find(job: FindJob, env: DiscoveryEnv): FindOutcome {
  const it = runFind(job, env);
  for (;;) {
    const r = it.next();
    if (r.done === true) return r.value;
  }
}
