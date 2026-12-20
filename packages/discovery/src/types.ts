/**
 * The discovery jobs' data (ADR-0035, ADR-0036): jobs, their environment, progress, commands
 * and results. Results carry their seed and every cap they hit; facts name the figure's
 * objects by id, so the host prints them with the language (packages/discovery cannot).
 */
import type { EntropySource, Seed } from '@geomira/num/rng';
import type { Document } from '@geomira/kernel/document';
import type { Evaluation } from '@geomira/kernel/evaluate';
import type { Expr, Selector } from '@geomira/kernel/expr';
import { lit, ref } from '@geomira/kernel/expr';
import type { Registry } from '@geomira/kernel/registry';
import type { Vec } from '@geomira/kernel/value';
import type { ClaimKinds } from '@geomira/claims/kind-registry';
import type { ScreenArg } from '@geomira/claims/screen';
import type { Verdict } from '@geomira/claims/verdict';

/**
 * The GUI selector choice the host supplies for branch fixes (ADR-0036): packages/editor's
 * `chooseSelectors`, which discovery cannot import (SPEC §2).
 */
export type Chooser = (
  doc: Document,
  values: Evaluation<number>,
  registry: Registry,
  tool: string,
  argIds: readonly number[],
  click: Vec<number>,
) =>
  | { readonly ok: true; readonly selectors: readonly Selector[] }
  | { readonly ok: false; readonly reason: string };

export interface DiscoveryEnv {
  readonly registry: Registry;
  /** The claim kinds (default: v1's). */
  readonly kinds?: ClaimKinds;
  /** Cryptographic randomness for the mod-p rung of the local and global tests. */
  readonly entropy?: EntropySource;
  /** The GUI selector choice (branch fixes); without it the low-level selectors are written. */
  readonly choose?: Chooser;
}

/** `cancel`: stop and report nothing; `stop`: the host's time budget, report what is confirmed. */
export type DiscoveryCommand = 'cancel' | 'stop' | undefined;

export type DiscoveryJobKind = 'find' | 'hunt' | 'branchFix';

export interface DiscoveryProgress {
  readonly kind: 'progress';
  readonly job: DiscoveryJobKind;
  /** What the job is doing ("screening collinear", "testing 3 of 12", …). */
  readonly phase: string;
  readonly done: number;
  readonly total: number;
}

/** Indices into the document, in a stable order. A vertex-specific role names the vertex separately. */
export type BaseTriangle = readonly [number, number, number];

export type PointRole =
  | 'orthocenter'
  | 'circumcenter'
  | 'centroid'
  | 'ninepoint_center'
  | 'incenter'
  | 'excenter'
  | 'midpoint'
  | 'foot'
  | 'arc_midpoint'
  | 'arc_midpoint_other'
  | 'symmedian_point'
  | 'kimberling';

/** A proposal until confirmed. The printed equality always uses the actual expression tested. */
export interface Recognition {
  readonly triangle: BaseTriangle;
  readonly point: number;
  readonly role: PointRole;
  /** Opposite vertex for side roles, the altitude's vertex for a foot. */
  readonly vertex?: number;
  /** Kimberling index, where applicable. */
  readonly index?: number;
  readonly expression: Expr;
  /** True only for an identical construction (no positional assumption). */
  readonly byDefinition: boolean;
}

/** A replay step. References use term or claim keys, independent of object names. */
export interface DerivationStep {
  readonly rule: string;
  readonly inputs: readonly string[];
  readonly output: string;
  /** Multiplicity in an integer linear combination, with sign. */
  readonly coefficient?: number;
}

export interface Derivation {
  readonly rule: DeriveRule | 'library' | 'ratio';
  readonly cost: number;
  /** Keys of the displayed premises. An empty list means the construction suffices. */
  readonly parents: readonly string[];
  readonly steps: readonly DerivationStep[];
}

/** Fold by triangle and entry in display order. Entry names never depend on object names. */
export interface StandardSource {
  readonly name: string;
  readonly triangle?: BaseTriangle;
  readonly reason: string;
  /** Keys of the confirmed identifications or displayed hypotheses required by this entry. */
  readonly parents: readonly string[];
}

/** A fact about the figure's objects. */
export interface Fact {
  readonly kind: string;
  readonly args: readonly ScreenArg[];
  /** Present for an inline construction. Its expressions replace args, including in Add as claim. */
  readonly expressions?: readonly Expr[];
  /** How this follows, when the finder has a derivation. */
  readonly derivation?: Derivation;
  /** Its claim key (equal keys: the same claim up to the kind's symmetries). */
  readonly key: string;
  /** The objects it names, in argument order, without repeats. */
  readonly objects: readonly number[];
}

/** A claim's data for a fact: references and exact literals (a host prints it with lang). */
export function claimArgsOf(f: Pick<Fact, 'args' | 'expressions'>): Expr[] {
  if (f.expressions !== undefined) return [...f.expressions];
  return f.args.map((a) => ('id' in a ? ref(a.id) : lit(a.lit)));
}

/** A well-known named result a fact is an instance of (ADR-0035 decision 14). */
export interface LemmaTag {
  readonly name: string;
  readonly hint: string;
}

/**
 * How a hidden fact follows (ADR-0039): by the closure (incidence, lengths, the maps' facts),
 * by angle chasing, by transport through a map, or as a part of a group shown whole.
 */
export type DeriveRule = 'incidence' | 'angles' | 'transport' | 'part';

/** A fact hidden because it follows; `parents` are the keys of the shown facts it follows from. */
export interface HiddenFact extends Fact {
  readonly rule: DeriveRule;
  /** Shown facts (keys) it follows from with the construction; empty: the construction alone. */
  readonly parents: readonly string[];
}

/** Hidden facts listed under a shown fact: each member and the rule that supports it. */
export interface FactList<T extends Fact> {
  readonly count: number;
  /** First batch, retaining the original preview boundary. */
  readonly shown: readonly T[];
  /** Every subsequent statement, in order. Absent for a short list. */
  readonly remaining?: readonly T[];
}
export type Consequences = FactList<HiddenFact>;

export interface FoundFact extends Fact {
  /** Display order. A construction fact or short consequence lives in a separate list (tier 5). */
  readonly tier?: 1 | 2 | 3 | 4;
  /** The time limit interrupted comparison with the construction or earlier findings. */
  readonly rankingIncomplete?: true;
  /** Only the position within the range is new. The full carrier is known by construction. */
  readonly carrierKnown?: true;
  /** A checked line, circle or parallel pair discovered from angle data, including a short converse. */
  readonly fromAngles?: true;
  readonly identification?: Recognition;
  readonly standard?: StandardSource;
  /** The local test's verdict (HOLDS IN THIS CONFIGURATION). */
  readonly verdict: Verdict;
  /** "exact over Q, 200/200" or "numeric, 200/200" (the rungs the local test used). */
  readonly rungs: string;
  /** Every valid sample was decided by an exact rung. */
  readonly exact: boolean;
  readonly tag?: LemmaTag;
  /** A class (AB = CD = EF): its links from the first member, the claims it stands for. */
  readonly chain?: readonly Fact[];
  /** Indices of checked links to show in the short title of a mixed equality class. */
  readonly focusLinks?: readonly number[];
  /** How many screened facts it stands for (a group: its members; 1 for a single fact). */
  readonly standsFor?: number;
  /** The hidden facts that follow from it (with the facts above it and the construction). */
  readonly consequences?: Consequences;
}

export interface FindBudget {
  /** Candidates screened per claim kind. */
  readonly candidatesPerKind: number;
  /** Tuples counted per kind to state its total. */
  readonly countLimit: number;
  /** Local tests of surviving facts. */
  readonly tests: number;
  /** Facts reported. */
  readonly results: number;
  /** Figures per local test (the Test button's n). */
  readonly n: number;
  /**
   * Candidates per kind in the first look (ADR-0052): screened for every kind, and their facts
   * tested with half the test budget, before any kind's long scan (absent: the default's).
   */
  readonly firstLook?: number;
  /** Pattern search limits, reported separately from the per-kind scans. */
  readonly triangleLimit?: number;
  readonly centerLimit?: number;
  readonly matchLimit?: number;
  readonly patternLimit?: number;
  readonly factLimit?: number;
  /** Number of point pairs used to build unnamed lines and midpoints. */
  readonly probeLimit?: number;
  /** Additional candidate checks over the temporary constructions. */
  readonly inlineLimit?: number;
}

export const DEFAULT_FIND_BUDGET: Required<FindBudget> = Object.freeze({
  candidatesPerKind: 20_000,
  countLimit: 2_000_000,
  tests: 60,
  results: 50,
  n: 200,
  firstLook: 1_000,
  triangleLimit: 24,
  centerLimit: 24 * 215,
  matchLimit: 128,
  patternLimit: 4_000,
  factLimit: 64,
  probeLimit: 120,
  inlineLimit: 20_000,
});

export interface FindJob {
  readonly kind: 'find';
  readonly doc: Document;
  readonly seed: Seed;
  readonly budget?: Partial<FindBudget>;
}

/** What the screen covered for one kind. */
export interface KindReport {
  readonly kind: string;
  readonly checked: number;
  /** The kind's candidates (a count limited by countLimit when `more`). */
  readonly total: number;
  readonly more: boolean;
  /** False when the total counts tuples before a non-transposition symmetry (an upper bound). */
  readonly exact: boolean;
  /** Why the screen stopped before the end: the candidate budget or the host's time. */
  readonly stop?: 'budget' | 'time';
}

export interface Unconfirmed {
  readonly fact: Fact;
  /** The local verdict's kind (mixed, false, inconclusive) or why the test could not run. */
  readonly verdict: string;
}

/** A name used only inside a replay trace. Never a document reference in a statement. */
export interface InlineTerm {
  readonly id: number;
  readonly expression: Expr;
}
export interface FindResult {
  readonly inlineTerms?: readonly InlineTerm[];
  readonly kind: 'found';
  readonly seed: Seed;
  readonly budget: FindBudget;
  /** Limits in effect for this run, distinct from counts and stops. */
  readonly limits?: readonly string[];
  /** The reported facts, ranked (at most budget.results). */
  readonly facts: readonly FoundFact[];
  /** Confirmed facts beyond budget.results (counted, not shown). */
  readonly beyondResults: number;
  /** Construction facts: all distinct statements, including group members. */
  readonly construction: FactList<Fact>;
  /** Facts the screen called true that the local test did not confirm. */
  readonly unconfirmed: readonly Unconfirmed[];
  /** Surviving facts not tested (the test budget or the time). */
  readonly untested: number;
  /** Completed local checks, counting group members individually (ADR-0039 and ADR-0253). */
  readonly testsRun?: number;
  /** Every hidden consequence of the facts shown (listed under them; absent: none). */
  readonly consequenceCount?: number;
  readonly kinds: readonly KindReport[];
  readonly notSearched: readonly { readonly kind: string; readonly reason: string }[];
  /** The host's time budget stopped the job (`stop`). */
  readonly stopped: boolean;
  /** The caps hit, as sentences ("checked 4,000 of 18,000 collinear candidates: budget"). */
  readonly caps: readonly string[];
}

/** Legacy first-page size. It no longer truncates the result. */
export const CONSTRUCTION_SHOWN = 200;

export type Cancelled = { readonly kind: 'cancelled' };
export type Invalid = { readonly kind: 'invalid'; readonly reason: string };

export type FindOutcome = FindResult | Cancelled | Invalid;
