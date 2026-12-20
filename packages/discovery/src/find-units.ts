/**
 * The find job's helpers for units (ADR-0039): when a determining subset is proper in the figure
 * (group.ts merges facts only through proper ones: two points apart, three points apart and not
 * on a line, two lines not parallel), and the lemma tag of a unit (a group carries the tag of
 * the first tagged fact it stands for: the tags match facts of their own size), and the
 * knowledge of the facts confirmed so far (a unit that follows from it is not tested). And the
 * units to test, in test order, from the screen's true facts (ADR-0039 decision 6; the find job
 * groups them once per round, ADR-0052).
 */
import type { MiquelBase } from './patterns';
import type { Document } from '@geomira/kernel/document';
import type { Registry } from '@geomira/kernel/registry';
import type { Value } from '@geomira/kernel/value';
import type { ClaimKinds } from '@geomira/claims/kind-registry';
import type { Closure, FactData } from './closure';
import type { Candidate, Pools } from './candidates';
import { asFact, type Known } from './confirm';
import { knowledgeSteps, type Knowledge } from './derive';
import { constructionClass } from './class-route';
import { groupKind, type GroupEnv, type TrueFact, type Unit } from './group';
import { orderOf } from './priority';
import { lemmaTagger } from './lemmas';
import { claimsOf, follows } from './explain';
import { objectKey } from './terms';
import { TICK } from './ticking';
import type { Fact, FoundFact, LemmaTag } from './types';

/**
 * Units tagged between two yields: each costs up to a millisecond on a large figure (a lemma's
 * search), so a step stays short.
 */
export const UNITS_PER_STEP = 16;

/** Parts of a group asked for a tag at most (the rest are not looked at). */
const TAGGED_PARTS = 8;

function notCollinear(c: Closure, a: string, b: string, d: string): boolean {
  const [pa, pb, pd] = [c.at(a), c.at(b), c.at(d)];
  if (pa === undefined || pb === undefined || pd === undefined) return false;
  const cross = (pa.x - pb.x) * (pd.y - pb.y) - (pa.y - pb.y) * (pd.x - pb.x);
  const size = Math.hypot(pa.x - pb.x, pa.y - pb.y) * Math.hypot(pd.x - pb.x, pd.y - pb.y);
  return size > 0 && Math.abs(cross) > c.band * Math.sqrt(size);
}

/** Points pairwise apart, no three of them collinear (ADR-0042: five of them determine a conic). */
function generalPosition(c: Closure, pts: readonly string[]): boolean {
  const apart = pts.every((x, i) => pts.slice(i + 1).every((y) => c.apart(x, y)));
  return (
    apart &&
    pts.every((x, i) =>
      pts.slice(i + 1).every((y, j) => pts.slice(i + j + 2).every((z) => notCollinear(c, x, y, z))),
    )
  );
}

function notParallel(p: Pools, band: number, l: number, m: number): boolean {
  const [a, b] = [p.values.get(l), p.values.get(m)];
  if (a?.kind !== 'line' || b?.kind !== 'line') return false;
  const cross = a.d.x * b.d.y - a.d.y * b.d.x;
  const size = Math.hypot(a.d.x, a.d.y) * Math.hypot(b.d.x, b.d.y);
  return size > 0 && Math.abs(cross) > (band / p.scale) * size;
}

/** The figure facts group.ts needs. */
export function groupEnv(c: Closure, p: Pools): GroupEnv {
  const k = objectKey;
  return {
    order: p.order,
    proper: (kind, ids) => {
      const [a, b, d] = ids;
      if (a === undefined || b === undefined) return false;
      if (kind === 'concurrent') return notParallel(p, c.band, a, b);
      if (kind === 'conconic') return generalPosition(c, ids.map(k));
      if (!c.apart(k(a), k(b))) return false;
      if (kind === 'collinear') return true;
      return (
        d !== undefined &&
        c.apart(k(a), k(d)) &&
        c.apart(k(b), k(d)) &&
        notCollinear(c, k(a), k(b), k(d))
      );
    },
    // Lines of one concurrent group through one point coincide when parallel.
    coincide: (kind, a, b) =>
      kind === 'concurrent' ? !notParallel(p, c.band, a, b) : !c.apart(k(a), k(b)),
  };
}

/** A unit's lemma tag: its own, else the first tagged part's. */
export function tagUnit(
  tagger: (f: FactData) => LemmaTag | undefined,
  u: Unit,
): LemmaTag | undefined {
  const own = tagger({ kind: u.kind.name, args: u.args });
  if (own !== undefined) return own;
  const parts: readonly Candidate[] = u.parts.slice(0, TAGGED_PARTS);
  for (const p of parts) {
    const t = tagger({ kind: p.kind.name, args: p.args });
    if (t !== undefined) return t;
  }
  return undefined;
}

/** Knowledge rebuilds while testing (beyond them units are tested without the check). */
const MAX_LEARNED = 12;

/** The knowledge of the construction and of the facts confirmed so far (confirm.ts). */
export class Learned implements Known {
  private readonly given: FactData[] = [];
  private rebuilds = 0;

  constructor(
    private knowledge: Knowledge,
    private readonly env: {
      readonly doc: Document;
      readonly registry: Registry;
      readonly kinds: ClaimKinds;
      readonly values: ReadonlyMap<number, Value<number>>;
    },
  ) {}

  follows(u: Unit): boolean {
    return follows(this.knowledge, {
      ...asFact(u),
      ...(u.chain === undefined ? {} : { chain: u.chain.map(asFact) }),
    });
  }

  *learn(f: FoundFact): Generator<undefined, void, unknown> {
    if (this.rebuilds >= MAX_LEARNED) return;
    this.rebuilds++;
    if (f.expressions) return;
    this.given.push(...claimsOf(f));
    this.knowledge = yield* knowledgeSteps(this.env.doc, this.env.registry, this.env.kinds, {
      extra: [...this.given],
      previous: this.knowledge,
      values: this.env.values,
      terms: this.knowledge.closure.terms,
    });
  }
}

/** What the grouping reads of the find job's state (find.ts). */
export interface Screened {
  readonly kinds: ClaimKinds;
  readonly pools: Pools;
  readonly knowledge: Knowledge;
  /** Screen-true facts of the grouped kinds, by kind (construction facts included). */
  readonly trueFacts: ReadonlyMap<string, readonly TrueFact[]>;
  /** Screen-true facts of the other kinds that do not follow from the construction. */
  readonly singles: readonly Candidate[];
  /** Each kind's registry index (the test order). */
  readonly kindIndex: ReadonlyMap<string, number>;
  /** Candidate side lines from grouping, rechecked by the configuration library. */
  readonly miquelBases?: Map<string, MiquelBase>;
  /** Each unit's lemma tag by its key (set while grouping). */
  readonly tags: Map<string, LemmaTag | undefined>;
  readonly long: Set<string>;
}

/** Groups that hold by construction, found while grouping. */
export interface Built {
  readonly shown: Fact[];
}

/**
 * The order units are tested in (the test budget cuts the end): unexplained first, then long and tagged, then fewer
 * distinct objects (a group counts as one fact of its kind: an n-ary group the kind's arity, a
 * class its first link), a group standing for more facts first, the kind's registry order, the
 * newest objects first (ADR-0035 decision 12's criteria that need no verdict), then the key.
 */
function testOrder(s: Screened, units: readonly Unit[]): Unit[] {
  const keyOf = (u: Unit) => ({
    u,
    level: orderOf(u.kind.name, u, s.knowledge.closure),
    priority: s.tags.get(u.key) !== undefined ? 4 : u.parts.every((c) => s.long.has(c.key)) ? 2 : 1,
    size:
      u.chain?.[0]?.objects.length ??
      (u.parts.length > 1 ? Math.min(u.objects.length, u.kind.params.length) : u.objects.length),
    kind: s.kindIndex.get(u.kind.name) ?? 0,
    latest: Math.max(-1, ...u.objects.map((id) => s.pools.order.get(id) ?? -1)),
  });
  return units
    .map(keyOf)
    .sort(
      (a, b) =>
        a.priority - b.priority ||
        a.level - b.level ||
        a.size - b.size ||
        b.u.parts.length - a.u.parts.length ||
        a.kind - b.kind ||
        b.latest - a.latest ||
        (a.u.key < b.u.key ? -1 : a.u.key > b.u.key ? 1 : 0),
    )
    .map((x) => x.u);
}

/**
 * The units to test, in test order: groups of the grouped kinds, and the single facts. Groups
 * that hold by construction go to `built` (the caller lists them), never to the units.
 */
export function* unitSteps(s: Screened, built: Built): Generator<undefined, Unit[], unknown> {
  const env = groupEnv(s.knowledge.closure, s.pools);
  const out: Unit[] = [];
  for (const kind of s.kinds.kinds) {
    const facts = s.trueFacts.get(kind.name);
    if (facts === undefined) continue;
    for (const u of yield* groupKind(kind, facts, env)) {
      if (!u.construction) {
        out.push(u);
        continue;
      }
      // Prefer the screened orientation to a star link with the same symmetric key.
      // Preserve the maximal incidences at the head of the construction preview.
      if (u.objects.length > kind.params.length || u.parts.length > 0) {
        if (u.chain) yield* constructionClass(s.knowledge, u, built.shown, out, s.long);
        else for (const c of [u, ...u.parts]) built.shown.push(asFact(c));
      }
    }
    yield undefined;
  }
  for (const [i, c] of s.singles.entries()) {
    out.push({ ...c, parts: [c], construction: false });
    if (i % TICK === TICK - 1) yield undefined;
  }
  const tagger = lemmaTagger(s.knowledge.closure, s.miquelBases);
  for (const [i, u] of out.entries()) {
    s.tags.set(u.key, tagUnit(tagger, u));
    if (i % UNITS_PER_STEP === UNITS_PER_STEP - 1) yield undefined;
  }
  return testOrder(s, out);
}
