/** Additional bounded searches. All confirmations spend the ordinary numbered test budget. */
import { identifyMiquel } from './miquel-other';
import { identifyAntipodes } from './antipode';
import { auxiliaryUnits } from './auxiliary';
import { orderAuxiliary } from './priority';
import { configurationLibrary } from './configuration-library';
import { resolveInline } from './inline-knowledge';
import { explanationSteps, LONG_DERIVATION_COST } from './explain';
import { asFact, confirmUnits, joined, type Confirmed, type ConfirmEnv } from './confirm';
import { groupEnv, tagUnit } from './find-units';
import type { State } from './find-state';
import type { Unit } from './group';
import { identify, knownPoints } from './identify';
import { lemmaTagger } from './lemmas';
import type { KnownPoint } from './patterns';
import { recognitionSteps } from './recognition';
import { constructionMembers, standardUnits } from './standard-groups';
import { asSteps, type Ticking } from './ticking';
import { triangleLibrary } from './triangle-library';
import { DEFAULT_FIND_BUDGET } from './types';
import type { BaseTriangle, DiscoveryCommand, DiscoveryProgress } from './types';

type Scheduled<T> = Generator<DiscoveryProgress, T, DiscoveryCommand>;

function* stage<T>(phase: string, work: Ticking<T>) {
  return yield* asSteps<T, DiscoveryProgress, DiscoveryCommand>(work, () => ({
    kind: 'progress',
    job: 'find',
    phase,
    done: 0,
    total: 1,
  }));
}

function pattern(e: ConfirmEnv, s: State) {
  return {
    doc: e.job.doc,
    registry: e.env.registry,
    kinds: s.kinds,
    screen: s.screen,
    knowledge: s.knowledge,
    ...s.budget,
  };
}

function* matches(e: ConfirmEnv, s: State) {
  const found = yield* recognitionSteps(pattern(e, s));
  s.caps.push(...found.caps);
  const plan = yield* identify(e, found.matches);
  return { plan, triangles: found.triangles };
}

function* library(
  e: ConfirmEnv,
  s: State,
  triangles: readonly BaseTriangle[],
  points: readonly KnownPoint[],
): Ticking<Unit[]> {
  const env = { ...pattern(e, s), triangles, points, miquelBases: s.miquelBases };
  const a = yield* triangleLibrary(env);
  const b = yield* configurationLibrary(env);
  s.caps.push(...a.caps, ...b.caps);
  const groups = groupEnv(s.knowledge.closure, s.pools);
  const given = new Set(points.flatMap((p) => (p.byDefinition ? [] : [p.factKey])));
  const units = yield* standardUnits(s.kinds, groups, [...a.facts, ...b.facts], given);
  const tagger = lemmaTagger(s.knowledge.closure);
  const selected: Unit[] = [];
  for (const u of units) {
    yield undefined;
    const members = yield* constructionMembers(u, (f) => s.knowledge.geometric(f)?.cost);
    if (members) {
      s.construction.push(...members);
      continue;
    }
    const tag = tagUnit(tagger, u);
    if (tag) s.tags.set(u.key, tag);
    selected.push(u);
  }
  return selected;
}

/**
 * A pair of inline joins can have a one-step explanation even when
 * neither line is named. Give unexplained candidates the first turns.
 * The provisional probe document is used only for scheduling.
 */
function* schedule(
  e: ConfirmEnv,
  s: State,
  units: readonly Unit[],
  share: number,
): Ticking<Unit[]> {
  const list = orderAuxiliary(units);
  if (!share || list.length <= share) return list;
  const preview = list.slice(0, DEFAULT_FIND_BUDGET.tests);
  const resolved = yield* resolveInline(e.job.doc, e.env.registry, s, preview.map(asFact));
  const early: Unit[] = [],
    later: Unit[] = [];
  for (const u of preview) {
    yield undefined;
    const d = yield* explanationSteps(resolved.knowledge, asFact(u), resolved.arguments);
    (d && d.cost < LONG_DERIVATION_COST ? later : early).push(u);
  }
  return [...early, ...list.slice(preview.length), ...later];
}

/** Number the tests continuously. An unconfirmed proposal is never learned as a premise. */
class Checks {
  readonly units: Unit[] = [];
  constructor(
    readonly e: ConfirmEnv,
    public result: Confirmed,
  ) {}

  /** A plain check from the first look is reusable for exactly the same entire statement. */
  attach(units: readonly Unit[]): void {
    const byKey = new Map(units.map((u) => [u.key, u]));
    const found = this.result.found.map((f) => {
      const spec = byKey.get(f.key);
      return spec?.standard ? { ...f, tier: 4 as const, standard: spec.standard } : f;
    });
    this.result = { ...this.result, found };
  }

  *test(units: readonly Unit[], share: number): Scheduled<void> {
    for (const u of units) if (!this.units.includes(u)) this.units.push(u);
    const before = this.result.runs;
    const tests = Math.min(this.e.tests, before + Math.max(0, share));
    const { job, env, kinds, n, tag, regroup } = this.e;
    const fresh = units.filter((x) => !this.result.tested.has(x.key));
    const t = yield* confirmUnits(
      {
        job,
        env,
        kinds,
        n,
        tag,
        regroup,
        before,
        tests,
        ...(this.e.screen ? { screen: this.e.screen } : {}),
      },
      fresh,
    );
    this.result = joined(this.result, t);
  }

  interrupted(): boolean {
    return this.result.cmd !== undefined;
  }

  finish(cmd?: 'cancel' | 'stop') {
    const t = this.result;
    return { units: this.units, tested: cmd === undefined ? t : { ...t, cmd } };
  }
}

/**
 * Preserve a majority share of display slots for the main search. Spend unused
 * identification and standard slots on later candidates. The first look has already
 * run in a two-round job. When interrupted only completed checks survive.
 */
export function* supplements(
  e: ConfirmEnv,
  s: State,
  ordinary: readonly Unit[],
  prior?: Confirmed,
): Scheduled<{ units: Unit[]; tested: Confirmed }> {
  const c = new Checks(e, prior ?? (yield* confirmUnits(e, [])));
  const allowance = e.tests - c.result.runs;
  const slots = Math.floor(s.budget.results / 2);
  const ids = yield* stage('recognizing standard points', matches(e, s));
  if ('cmd' in ids) return c.finish(ids.cmd);
  const { plan, triangles } = ids.value;
  yield* c.test(plan.units, Math.min(slots, Math.floor(allowance / 4)));
  if (c.interrupted()) return c.finish();
  const points = knownPoints(plan, c.result.found);
  const std = yield* stage('matching standard configurations', library(e, s, triangles, points));
  if ('cmd' in std) return c.finish(std.cmd);
  const original = new Map(ordinary.map((u) => [u.key, u]));
  const groups = std.value.map((u) => {
    const base = original.get(u.key);
    return base && u.standard ? { ...base, standard: u.standard } : u;
  });
  c.attach(groups);
  const taken = c.result.found.filter((f) => f.standard || f.identification).length;
  yield* c.test(groups, Math.min(slots - taken, Math.floor(allowance / 3)));
  if (c.interrupted()) return c.finish();
  const aux = yield* stage(
    'checking auxiliary constructions',
    auxiliaryUnits(e.job, e.env, s, triangles, points),
  );
  if ('cmd' in aux) return c.finish(aux.cmd);
  const matched = yield* stage(
    'matching reflected points',
    identifyAntipodes({ ...pattern(e, s), triangles, points }, aux.value),
  );
  if ('cmd' in matched) return c.finish(matched.cmd);
  s.caps.push(...matched.value.caps);
  const corners = yield* stage(
    'matching corner circles',
    identifyMiquel({ ...pattern(e, s), triangles, points }, matched.value.units),
  );
  if ('cmd' in corners) return c.finish(corners.cmd);
  s.caps.push(...corners.value.caps);
  const pool = corners.value.units.filter((u) => !plan.roles.has(u.key));
  const share = Math.floor(allowance / 3);
  const ordered = yield* stage('ordering auxiliary claims', schedule(e, s, pool, share));
  if ('cmd' in ordered) return c.finish(ordered.cmd);
  const other = ordered.value;
  yield* c.test(other, share);
  if (c.interrupted()) return c.finish();
  const before = c.result.runs;
  const fresh = ordinary.filter((u) => !c.result.tested.has(u.key));
  const checked = yield* confirmUnits({ ...e, before }, fresh);
  c.result = joined(c.result, checked);
  if (c.interrupted()) return c.finish();
  // A short main list can leave part of the budget unused. Spend it on remaining inline checks.
  if (c.result.runs < e.tests) yield* c.test(other, e.tests - c.result.runs);
  return c.finish();
}
