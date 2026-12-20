/**
 * The find job's confirmation (ADR-0035 decision 11, ADR-0039): each unit (a fact, or a group
 * standing for several) is appended to the document as a claim and tested by claims' runJob in
 * the LOCAL regime; a class is tested link by link, and when a check fails it is
 * rebuilt from the checks that hold (a numeric coincidence of the screen never sinks the facts
 * it was grouped with); an n-ary group that fails is tested part by part after the other units.
 * Only HOLDS IN THIS CONFIGURATION is reported, with the rungs used. Every runJob is one test of the budget; each
 * sample is one step of the job.
 */
import type { Verdict } from '@geomira/claims/verdict';
import type { Candidate } from './candidates';
import type { Unit } from './group';
import { checkFact, type CheckEnv } from './local-check';
import { asSteps } from './ticking';
import { rungText } from './text';
import type {
  DiscoveryCommand,
  DiscoveryProgress,
  Fact,
  FoundFact,
  LemmaTag,
  Unconfirmed,
} from './types';

export { withFact } from './local-check';

export function asFact(c: Candidate): Fact {
  return {
    kind: c.kind.name,
    args: c.args,
    key: c.key,
    objects: c.objects,
    ...(c.expressions === undefined ? {} : { expressions: c.expressions }),
  };
}

export interface ConfirmEnv extends CheckEnv {
  /** runJob runs allowed in all (the test budget), the runs made before included. */
  readonly tests: number;
  /** runJob runs made before, by an earlier round (ADR-0052; none: 0). They number the seeds. */
  readonly before?: number;
  readonly tag: (u: Unit) => LemmaTag | undefined;
  /** A class rebuilt from its construction members and the checks confirmed (keys). */
  readonly regroup: (u: Unit, ok: ReadonlySet<string>) => readonly Unit[];
  /** What follows from the construction and the facts confirmed so far (none: test all). */
  readonly known?: Known;
}

/**
 * The knowledge of the facts confirmed so far: a unit that follows from it is not tested (it is
 * listed with what it follows from after the ranking, find.ts), so the budget goes to new facts.
 */
export interface Known {
  follows(u: Unit): boolean;
  /** Learns a confirmed fact (the knowledge rebuilt in bounded steps). */
  learn(f: FoundFact): Generator<undefined, void, unknown>;
}

function progress(phase: string, done: number, total: number): DiscoveryProgress {
  return { kind: 'progress', job: 'find', phase, done, total };
}

/** Check the links as displayed, even when a smaller spanning forest would join the class. */
function claimsOf(u: Unit): readonly Candidate[] {
  if (u.chain === undefined) return [u];
  // The independent bridges also guard regrouping when a link fails.
  return [...new Map([...(u.checks ?? []), ...u.chain].map((c) => [c.key, c])).values()];
}

/** The rungs of every link, as one text when they agree. */
function rungsOf(vs: readonly Verdict[]): { text: string; exact: boolean } {
  const rs = vs.map(rungText);
  const texts = [...new Set(rs.map((r) => r.text))];
  return { text: texts.join('; '), exact: rs.every((r) => r.exact) };
}

export interface Confirmed {
  readonly found: FoundFact[];
  readonly unconfirmed: Unconfirmed[];
  /** Keys of the units tested (confirmed or not). */
  readonly tested: ReadonlySet<string>;
  /** Completed checks, excluding a check interrupted by a stop (ADR-0253). */
  readonly runs: number;
  /** Parts of a class rebuilt from its confirmed members that hold by construction. */
  readonly construction: Unit[];
  /** Parts of failed n-ary groups queued to be tested on their own and not tested. */
  readonly retriesUntested: number;
  /** The unit each found fact is (a rebuilt class may carry its first class's key). */
  readonly unitOf: ReadonlyMap<string, Unit>;
  readonly cmd?: 'cancel' | 'stop';
}

/** What a unit's local tests gave, by claim key: HOLDS with its verdict, or why not. */
type Outcomes = Map<string, { readonly holds: Verdict } | { readonly not: string }>;

interface Progress {
  readonly found: FoundFact[];
  readonly unconfirmed: Unconfirmed[];
  readonly tested: Set<string>;
  readonly construction: Unit[];
  readonly unitOf: Map<string, Unit>;
  /** Units still to test (a failed n-ary group's parts join the end). */
  readonly queue: Unit[];
  runs: number;
  /** Includes retries queued after a failed group, up to the budget. */
  total: number;
}

/** The local tests of one unit's claims (a class: every check; else up to the first failure). */
function* testUnit(
  e: ConfirmEnv,
  u: Unit,
  p: Progress,
): Generator<DiscoveryProgress, Outcomes | { cmd: 'cancel' | 'stop' }, DiscoveryCommand> {
  const out: Outcomes = new Map();
  for (const c of claimsOf(u)) {
    const run = p.runs;
    const t = yield* asSteps<Verdict | string, DiscoveryProgress, DiscoveryCommand>(
      checkFact(e, asFact(c), run),
      () => progress(`testing ${String(run + 1)} of ${String(p.total)}`, run, p.total),
    );
    if ('cmd' in t) return { cmd: t.cmd };
    p.runs++;
    const o = typeof t.value === 'string' ? { not: t.value } : { holds: t.value };
    out.set(c.key, o);
    if ('not' in o && u.chain === undefined) break;
  }
  return out;
}

function found(p: Progress, u: Unit, f: FoundFact): void {
  p.found.push(f);
  p.unitOf.set(f.key, u);
}

/** The verdicts of a unit's claims when every one holds. */
function holding(u: Unit, out: Outcomes): Verdict[] | undefined {
  const vs: Verdict[] = [];
  for (const c of claimsOf(u)) {
    const o = out.get(c.key);
    if (o === undefined || !('holds' in o)) return undefined;
    vs.push(o.holds);
  }
  return vs;
}

/**
 * A unit whose claims did not all hold: a class is rebuilt from its construction members and
 * its confirmed checks (each failing check is unconfirmed on its own); an n-ary group is
 * unconfirmed and its parts are tested on their own after the other units.
 */
function settleFailed(e: ConfirmEnv, u: Unit, out: Outcomes, p: Progress): void {
  if (u.chain === undefined) {
    const bad = [...out.values()].find((o) => 'not' in o);
    p.unconfirmed.push({
      fact: asFact(u),
      verdict: bad !== undefined && 'not' in bad ? bad.not : 'none',
    });
    if (u.parts.length > 1) {
      p.queue.push(...u.parts.map((c) => ({ ...c, parts: [c], construction: false })));
      p.total = Math.min(e.tests, p.total + u.parts.length);
    }
    return;
  }
  const ok = new Set<string>();
  for (const c of claimsOf(u)) {
    const o = out.get(c.key);
    if (o !== undefined && 'holds' in o) ok.add(c.key);
    else
      p.unconfirmed.push({
        fact: asFact(c),
        verdict: o !== undefined && 'not' in o ? o.not : 'none',
      });
  }
  const covered = new Set<string>();
  for (const v of e.regroup(u, ok)) {
    if (v.construction) p.construction.push(v);
    else {
      const vs = holding(v, out);
      const last = vs?.[vs.length - 1];
      if (vs === undefined || last === undefined) continue;
      const unit = u.standard === undefined ? v : { ...v, standard: u.standard };
      found(p, unit, foundFact(unit, last, rungsOf(vs), e.tag(v)));
    }
    p.tested.add(v.key);
    for (const c of [...claimsOf(v), ...v.parts]) covered.add(c.key);
  }
  // Regrouping may require a new link we never tested. Keep the checks that did pass.
  for (const c of claimsOf(u)) {
    const v = out.get(c.key);
    if (covered.has(c.key) || !v || !('holds' in v)) continue;
    const unit = {
      ...c,
      parts: [c],
      construction: false,
      ...(u.standard === undefined ? {} : { standard: u.standard }),
    };
    p.tested.add(c.key);
    found(p, unit, foundFact(unit, v.holds, rungText(v.holds), e.tag(unit)));
  }
}

/** Learns a confirmed fact as job steps; the host's command, if one came. */
function* learn(
  e: ConfirmEnv,
  f: FoundFact,
  p: Progress,
): Generator<DiscoveryProgress, 'cancel' | 'stop' | undefined, DiscoveryCommand> {
  if (e.known === undefined) return undefined;
  const g = e.known.learn(f);
  for (let r = g.next(); r.done !== true; r = g.next()) {
    const cmd = yield progress('learning the facts confirmed', p.runs, p.total);
    if (cmd !== undefined) return cmd;
  }
  return undefined;
}

/** The local tests of the units, in order, while runJob runs remain in the budget. */
export function* confirmUnits(
  e: ConfirmEnv,
  units: readonly Unit[],
): Generator<DiscoveryProgress, Confirmed, DiscoveryCommand> {
  const before = e.before ?? 0;
  const p: Progress = {
    found: [],
    unconfirmed: [],
    tested: new Set(),
    construction: [],
    unitOf: new Map(),
    queue: [...units],
    runs: before,
    total: Math.min(
      e.tests,
      units.reduce((n, u) => n + claimsOf(u).length, before),
    ),
  };
  const done = (cmd?: 'cancel' | 'stop'): Confirmed => ({
    found: p.found,
    unconfirmed: p.unconfirmed,
    tested: p.tested,
    runs: p.runs,
    construction: p.construction,
    unitOf: p.unitOf,
    retriesUntested: p.queue.slice(units.length).filter((u) => !p.tested.has(u.key)).length,
    ...(cmd === undefined ? {} : { cmd }),
  });
  for (let i = 0; i < p.queue.length; i++) {
    const u = p.queue[i];
    // A unit that does not fit in the runs left stays untested; smaller ones after it may fit.
    if (u === undefined || p.runs + claimsOf(u).length > e.tests) continue;
    if (e.known?.follows(u) === true) continue;
    const out = yield* testUnit(e, u, p);
    if ('cmd' in out) return done(out.cmd);
    p.tested.add(u.key);
    const before = p.found.length;
    const vs = holding(u, out);
    const last = vs?.[vs.length - 1];
    if (vs !== undefined && last !== undefined)
      found(p, u, foundFact(u, last, rungsOf(vs), e.tag(u)));
    else settleFailed(e, u, out, p);
    for (const f of p.found.slice(before)) {
      const cmd = yield* learn(e, f, p);
      if (cmd !== undefined) return done(cmd);
    }
  }
  return done();
}

/**
 * Two rounds' tests as one (ADR-0052): `b` ran after `a` (its runs count `a`'s), the units it
 * tested are new; a fact unconfirmed in both is listed once.
 */
export function joined(a: Confirmed, b: Confirmed): Confirmed {
  const listed = new Set(a.unconfirmed.map((u) => u.fact.key));
  return {
    found: [...a.found, ...b.found],
    unconfirmed: [...a.unconfirmed, ...b.unconfirmed.filter((u) => !listed.has(u.fact.key))],
    tested: new Set([...a.tested, ...b.tested]),
    runs: b.runs,
    construction: [...a.construction, ...b.construction],
    retriesUntested: a.retriesUntested + b.retriesUntested,
    unitOf: new Map([...a.unitOf, ...b.unitOf]),
    ...(b.cmd === undefined ? {} : { cmd: b.cmd }),
  };
}

function foundFact(
  u: Unit,
  v: Verdict,
  r: { text: string; exact: boolean },
  tag: LemmaTag | undefined,
): FoundFact {
  return {
    ...asFact(u),
    ...(u.identification === undefined
      ? {}
      : { tier: 3 as const, identification: u.identification }),
    ...(u.standard === undefined ? {} : { tier: 4 as const, standard: u.standard }),
    verdict: v,
    rungs: r.text,
    exact: r.exact,
    standsFor: Math.max(1, u.parts.length),
    ...(u.chain === undefined ? {} : { chain: u.chain.map(asFact) }),
    ...(u.focusLinks === undefined ? {} : { focusLinks: u.focusLinks }),
    ...(tag === undefined ? {} : { tag }),
  };
}
