/** Additional bounded searches. All confirmations spend the ordinary numbered test budget. */
import { identifyMiquel } from './miquel-other';
import { identifyAntipodes } from './antipode';
import { auxiliaryUnits } from './auxiliary';
import { orderAuxiliary } from './priority';
import { configurationLibrary } from './configuration-library';
import { resolveInline } from './inline-knowledge';
import { explanationSteps, LONG_DERIVATION_COST, structureFromAngles } from './explain';
import { asFact, confirmUnits, joined, type Confirmed, type ConfirmEnv } from './confirm';
import { groupEnv, tagUnit } from './find-units';
import type { State } from './find-state';
import type { Unit } from './group';
import { identify, knownPoints } from './identify';
import { lemmaTagger } from './lemmas';
import type { KnownPoint, LibraryReport } from './patterns';
import { recognitionSteps } from './recognition';
import { constructionMembers, standardUnits } from './standard-groups';
import { asSteps, type Ticking } from './ticking';
import { triangleLibrary } from './triangle-library';
import { DEFAULT_FIND_BUDGET } from './types';
import type { BaseTriangle, DiscoveryCommand, DiscoveryProgress, Fact } from './types';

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
  s: State,
  source: Ticking<LibraryReport>,
  points: readonly KnownPoint[],
  construction: Fact[],
  seen: Set<string>,
): Ticking<Unit[]> {
  const built = yield* source;
  s.caps.push(...built.caps);
  const groups = groupEnv(s.knowledge.closure, s.pools);
  const given = new Set(points.flatMap((p) => (p.byDefinition ? [] : [p.factKey])));
  const units = yield* standardUnits(s.kinds, groups, built.facts, given, seen);
  const tagger = lemmaTagger(s.knowledge.closure);
  const selected: Unit[] = [];
  for (const u of units) {
    yield undefined;
    const members = yield* constructionMembers(u, (f) => {
      const d = s.knowledge.geometric(f);
      return d && !structureFromAngles(s.knowledge, f, d) ? d.cost : undefined;
    });
    if (members) {
      construction.push(...members);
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
    const f = asFact(u);
    const d = yield* explanationSteps(resolved.knowledge, f, resolved.arguments);
    const short =
      d &&
      d.cost < LONG_DERIVATION_COST &&
      !structureFromAngles(resolved.knowledge, f, d, resolved.arguments);
    (short ? later : early).push(u);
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

type Checked = { units: Unit[]; tested: Confirmed };

interface Early {
  readonly c: Checks;
  readonly allowance: number;
  readonly slots: number;
  readonly left: number;
  readonly roles: ReadonlySet<string>;
  readonly triangles: readonly BaseTriangle[];
  readonly points: readonly KnownPoint[];
  readonly built: Fact[];
  readonly seen: Set<string>;
}

/** Only reuse an ordinary unit for the same complete statement. */
function attach(c: Checks, ordinary: readonly Unit[], units: readonly Unit[]) {
  const original = new Map(ordinary.map((u) => [u.key, u]));
  const groups = units.map((u) => {
    const base = original.get(u.key);
    return base && u.standard ? { ...base, standard: u.standard } : u;
  });
  c.attach(groups);
  return groups;
}

/** Reserve the same shares as a single pass. Start the point and triangle
 * checks during the long scan. They depend only on the original drawing,
 * its construction closure and checked point identifications. */
export function* earlyChecks(
  e: ConfirmEnv,
  s: State,
  ordinary: readonly Unit[],
  prior?: Confirmed,
): Scheduled<Early | Checked> {
  const c = new Checks(e, prior ?? (yield* confirmUnits(e, [])));
  const allowance = e.tests - c.result.runs;
  const slots = Math.floor(s.budget.results / 2);
  const ids = yield* stage('recognizing standard points', matches(e, s));
  if ('cmd' in ids) return c.finish(ids.cmd);
  const { plan, triangles } = ids.value;
  yield* c.test(plan.units, Math.min(slots, Math.floor(allowance / 4)));
  if (c.interrupted()) return c.finish();
  const points = knownPoints(plan, c.result.found);
  const seen = new Set<string>();
  const built: Fact[] = [];
  const source = triangleLibrary({ ...pattern(e, s), triangles, points });
  const std = yield* stage(
    'matching standard configurations',
    library(s, source, points, built, seen),
  );
  if ('cmd' in std) {
    s.construction.push(...built);
    return c.finish(std.cmd);
  }
  const groups = attach(c, ordinary, std.value);
  const taken = c.result.found.filter((f) => f.standard || f.identification).length;
  const share = Math.min(slots - taken, Math.floor(allowance / 3));
  const before = c.result.runs;
  yield* c.test(groups, share);
  if (c.interrupted()) {
    s.construction.push(...built);
    return c.finish();
  }
  const left = share - (c.result.runs - before);
  const roles = new Set(plan.roles.keys());
  return { c, allowance, slots, left, roles, triangles, points, built, seen };
}

/** Only completed checks survive interruption. The second grouping may add
 * Miquel bases, so the general configurations still wait for it. */
export function* supplements(
  e: ConfirmEnv,
  s: State,
  ordinary: readonly Unit[],
  early?: Early,
): Scheduled<Checked> {
  const start = early ?? (yield* earlyChecks(e, s, ordinary));
  if ('tested' in start) return start;
  const { c, allowance, slots, left, roles, triangles, points, built, seen } = start;
  s.construction.push(...built);
  const source = configurationLibrary({
    ...pattern(e, s),
    triangles,
    points,
    miquelBases: s.miquelBases,
  });
  const std = yield* stage(
    'matching standard configurations',
    library(s, source, points, s.construction, seen),
  );
  if ('cmd' in std) return c.finish(std.cmd);
  const groups = attach(c, ordinary, std.value);
  const taken = c.result.found.filter((f) => f.standard || f.identification).length;
  yield* c.test(groups, Math.min(slots - taken, left));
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
  const pool = corners.value.units.filter((u) => !roles.has(u.key));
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
