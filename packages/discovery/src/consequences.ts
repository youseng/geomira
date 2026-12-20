/**
 * Where each hidden fact is listed (ADR-0039): nothing hidden is lost. A fact that follows from
 * the construction alone goes to the construction facts; one that follows once a shown fact is
 * known is listed under that fact ("12 consequences of A, B, C, M concyclic"), with its rule and
 * its parents (that fact and the facts shown above it); a part of a shown group is listed under
 * the group. Each list contains every distinct statement it counts.
 */
import { asFact, type Confirmed } from './confirm';
import type { Unit } from './group';
import { structureFromAngles, LONG_DERIVATION_COST, traceTo } from './explain';
import type { Ranked } from './rank';
import {
  CONSTRUCTION_SHOWN,
  type FactList,
  type Derivation,
  type DeriveRule,
  type DiscoveryCommand,
  type DiscoveryProgress,
  type Fact,
  type FoundFact,
  type HiddenFact,
} from './types';

/** Untested units checked against the facts shown between two yields (find.ts's steps). */
const UNITS_PER_STEP = 4;

/** Keep a small preview and a lossless continuation for inspection and scoring. */
export function divideList<T extends Fact>(facts: readonly T[]): FactList<T> {
  const count = facts.length;
  return count <= CONSTRUCTION_SHOWN
    ? { count, shown: facts }
    : {
        count,
        shown: facts.slice(0, CONSTRUCTION_SHOWN),
        remaining: facts.slice(CONSTRUCTION_SHOWN),
      };
}

export class Listing {
  /** Consequences by the shown fact's index. */
  private readonly under = new Map<number, { count: number; shown: HiddenFact[] }>();
  private readonly seen = new Set<string>();
  constructionCount = 0;

  constructor(
    readonly shown: readonly FoundFact[],
    readonly construction: Fact[],
    rejected: readonly string[] = [],
  ) {
    for (const key of rejected) this.seen.add(key);
    for (const f of shown) {
      this.seen.add(f.key);
      for (const link of f.chain ?? []) this.seen.add(link.key);
    }
  }

  has(key: string): boolean {
    return this.seen.has(key);
  }

  /** Lists `f`, which follows from snapshot `at` (0: the construction; i: the first i shown facts). */
  add(f: Fact, at: number, rule: DeriveRule): void {
    if (this.seen.has(f.key)) return;
    this.seen.add(f.key);
    if (at <= 0) {
      this.constructionCount++;
      this.construction.push(f);
      return;
    }
    const parents = this.shown.slice(0, at).map((x) => x.key);
    const list = this.under.get(at - 1) ?? { count: 0, shown: [] };
    list.count++;
    list.shown.push({
      ...f,
      rule,
      parents,
    });
    this.under.set(at - 1, list);
  }

  /** Every consequence listed under a shown fact. */
  get consequenceCount(): number {
    let n = 0;
    for (const l of this.under.values()) n += l.count;
    return n;
  }

  /** The shown facts with their consequences attached. */
  facts(): FoundFact[] {
    return this.shown.map((f, i) => {
      const l = this.under.get(i);
      return l === undefined ? f : { ...f, consequences: divideList(l.shown) };
    });
  }
}

/** Listing can itself take several steps on a large construction. */
function* addConstruction(
  listing: Listing,
  construction: readonly Fact[],
  halt: { stopped: boolean },
): Generator<DiscoveryProgress, boolean, DiscoveryCommand> {
  for (const [i, f] of construction.entries()) {
    if (!halt.stopped && i % 256 === 255) {
      const cmd = yield {
        kind: 'progress',
        job: 'find',
        phase: 'listing construction facts',
        done: i,
        total: construction.length,
      };
      if (cmd === 'cancel') return false;
      if (cmd === 'stop') halt.stopped = true;
    }
    listing.add(f, 0, 'incidence');
  }
  return true;
}

/**
 * Lists every hidden fact under what it follows from (the Listing above): the confirmed facts the
 * ranking hid, the parts of shown groups, and the untested units that follow from the facts
 * shown; units that do not follow stay untested (counted).
 */
export function* listHidden(
  construction: Fact[],
  units: readonly Unit[],
  t: Confirmed,
  ranked: Ranked,
  halt: { stopped: boolean },
): Generator<
  DiscoveryProgress,
  { listing: Listing; untested: number } | 'cancel',
  DiscoveryCommand
> {
  const listing = new Listing(
    ranked.shown,
    [],
    t.unconfirmed.map((u) => u.fact.key),
  );
  if (!(yield* addConstruction(listing, construction, halt))) return 'cancel';
  // A found fact's own unit first: a class rebuilt from its confirmed checks may carry the key
  // of the class it came from, whose parts include the member that failed.
  const byKey = new Map([...units.map((u) => [u.key, u] as const), ...t.unitOf]);

  for (const h of ranked.hidden) {
    addDerived(listing, h.fact, h.at, h.derivation, byKey.get(h.fact.key));
  }
  ranked.shown.forEach((f, i) => {
    for (const p of byKey.get(f.key)?.parts ?? [])
      if (p.key !== f.key) listing.add(part(asFact(p), f.key), i + 1, 'part');
  });
  // Regrouping can synthesize star links absent from the screen. Check their
  // derivations just as for the units left when the test budget ran out.
  const pending = [
    ...units.filter((u) => !t.tested.has(u.key)),
    ...t.construction.filter((u) => u.chain),
  ];
  const untested = yield* listPending(listing, pending, ranked.snapshots, halt);
  return untested === 'cancel' ? 'cancel' : { listing, untested };
}

function* listPending(
  listing: Listing,
  pending: readonly Unit[],
  snaps: Ranked['snapshots'],
  halt: { stopped: boolean },
): Generator<DiscoveryProgress, number | 'cancel', DiscoveryCommand> {
  const assessed = new Set<string>();
  let untested = 0;
  for (const [i, u] of pending.entries()) {
    if (!halt.stopped && i % UNITS_PER_STEP === UNITS_PER_STEP - 1) {
      const cmd = yield {
        kind: 'progress',
        job: 'find',
        phase: 'listing consequences',
        done: i,
        total: pending.length,
      };
      if (cmd === 'cancel') return 'cancel';
      if (cmd === 'stop') halt.stopped = true;
    }
    if (assessed.has(u.key)) continue;
    assessed.add(u.key);
    const uf = { ...asFact(u), ...(u.chain === undefined ? {} : { chain: u.chain.map(asFact) }) };
    const d = halt.stopped ? undefined : snaps.derive(uf, true);
    if (
      !d ||
      d.cost >= LONG_DERIVATION_COST ||
      structureFromAngles(snaps.last, uf, d, snaps.arguments)
    ) {
      untested++;
      if (!halt.stopped && u.chain) {
        const cmd = yield* shortMembers(listing, u, snaps);
        if (cmd === 'cancel') return 'cancel';
        if (cmd === 'stop') halt.stopped = true;
      }
      continue;
    }
    addDerived(listing, uf, snaps.owner(d), d, u);
  }
  return untested;
}

/** A costly or incomplete class may still have individually short facts. */
function* shortMembers(
  listing: Listing,
  u: Unit,
  snaps: Ranked['snapshots'],
): Generator<DiscoveryProgress, DiscoveryCommand, DiscoveryCommand> {
  const members = [...(u.chain ?? []), ...u.parts];
  for (const [i, c] of members.entries()) {
    if (i % UNITS_PER_STEP === UNITS_PER_STEP - 1) {
      const cmd = yield {
        kind: 'progress',
        job: 'find',
        phase: 'listing class members',
        done: i,
        total: members.length,
      };
      if (cmd) return cmd;
    }
    if (listing.has(c.key)) continue;
    const f = asFact(c);
    const d = snaps.derive(f, true);
    if (d && d.cost < LONG_DERIVATION_COST) addDerived(listing, f, snaps.owner(d), d);
  }
  return undefined;
}

/** A checked n-ary membership or a link in an equality class implies each listed part. */
function part(f: Fact, group: string, d?: Derivation, assembled = false): Fact {
  if (f.key === group) return d ? { ...f, derivation: d } : f;
  const steps = d?.steps ?? [];
  if (d && steps.some((t) => t.output === f.key))
    return { ...f, derivation: { ...traceTo(d, f.key), rule: 'part' } };
  return {
    ...f,
    derivation: {
      parents: d?.parents ?? [group],
      rule: 'part',
      // An assembled class includes transitivity (ADR-0137). Restricting
      // an incidence derivation reuses the same carrier (ADR-0175).
      cost: (d?.cost ?? 0) + (assembled ? 0 : 1),
      steps: [...steps, { rule: 'Member of the group', inputs: [group], output: f.key }],
    },
  };
}

function addDerived(
  listing: Listing,
  f: Fact & { readonly chain?: readonly Fact[] },
  at: number,
  d: Derivation,
  u?: Unit,
): void {
  const rule = d.rule === 'library' || d.rule === 'ratio' ? 'incidence' : d.rule;
  const add = (fact: Fact, how: DeriveRule) => {
    const member = part(fact, f.key, d, !f.chain || f.chain.length > 1);
    const parents = member.derivation?.parents;
    const owner =
      parents && parents.length < d.parents.length
        ? listing.shown.reduce((i, r, j) => (parents.includes(r.key) ? j + 1 : i), 0)
        : at;
    listing.add(member, owner, how);
  };
  for (const link of f.chain ?? [f]) add(link, rule);
  for (const p of u?.parts ?? []) add(asFact(p), 'part');
}
