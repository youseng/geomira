/** ADR-0110. Establish the tested library first. Present unexplained findings before
 * longer derivations, identifications and the folded standard entries, in that order.
 * Only facts actually kept for display can become premises or own consequences. */
import { parallelChords } from './parallel-chords';
import { discoveredAxis } from './inline-rules';
import { centralConic } from './central-conic';
import { attribute, displayOrder } from './standard-attribution';
import { commonJoins, knownCarrier, orderOf } from './priority';
import { positionReason, positionsForTriples } from './position-order';
import {
  claimsOf,
  structureFromAngles,
  explain,
  explanationSteps,
  LONG_DERIVATION_COST,
  type ArgumentsByKey,
} from './explain';
import type { Derivation } from './types';
import type { Document } from '@geomira/kernel/document';
import type { Registry } from '@geomira/kernel/registry';
import type { Value } from '@geomira/kernel/value';
import type { ClaimKinds } from '@geomira/claims/kind-registry';
import type { FactData, Closure } from './closure';
import { drain, type Ticking } from './ticking';
import { knowledgeSteps, type Knowledge } from './derive';
import type { Terms } from './terms';
import type { Fact, FoundFact } from './types';

export interface RankEnv {
  readonly doc: Document;
  readonly registry: Registry;
  readonly kinds: ClaimKinds;
  readonly values: ReadonlyMap<number, Value<number>>;
  /** Construction order of the objects. */
  readonly order: ReadonlyMap<number, number>;
  /** The document's terms (collected once, by the find job's closure). */
  readonly terms?: Terms;
  readonly construction?: Knowledge;
  readonly arguments?: ArgumentsByKey;
  readonly limit?: number;
}

function cmp(a: number, b: number): number {
  return a < b ? -1 : a > b ? 1 : 0;
}

/** The preliminary order (b)–(f). */
export function preliminary(
  facts: readonly FoundFact[],
  kinds: ClaimKinds,
  order: ReadonlyMap<number, number>,
  closure?: Closure,
  positions: ReadonlySet<string> = new Set(),
): FoundFact[] {
  const shared = commonJoins(facts);
  const level = (f: FoundFact) =>
    positions.has(f.key) ? -2 : shared.has(f.key) ? -1 : orderOf(f.kind, f, closure);
  const kindIndex = (k: string) => kinds.kinds.findIndex((x) => x.name === k);
  const latest = (f: FoundFact) => Math.max(-1, ...f.objects.map((id) => order.get(id) ?? -1));
  // A group counts as one fact of its kind: an n-ary group its kind's arity, a class its link.
  const arity = (k: string) => kinds.kinds.find((x) => x.name === k)?.params.length ?? Infinity;
  const size = (f: FoundFact) =>
    f.chain?.[0]?.objects.length ??
    ((f.standsFor ?? 1) > 1 ? Math.min(f.objects.length, arity(f.kind)) : f.objects.length);
  return [...facts].sort(
    (a, b) =>
      cmp(a.tier ?? 1, b.tier ?? 1) ||
      cmp(a.tag === undefined ? 0 : 1, b.tag === undefined ? 0 : 1) ||
      cmp(level(a), level(b)) ||
      cmp(a.exact ? 0 : 1, b.exact ? 0 : 1) ||
      cmp(size(a), size(b)) ||
      cmp(b.standsFor ?? 1, a.standsFor ?? 1) ||
      cmp(latest(b), latest(a)) ||
      cmp(kindIndex(a.kind), kindIndex(b.kind)) ||
      (a.key < b.key ? -1 : a.key > b.key ? 1 : 0),
  );
}

type Chained = Fact & { readonly chain?: readonly Fact[] };

/** One snapshot per actual displayed input, in the order used for deduction. */
class Snapshots {
  readonly list: Knowledge[];
  private readonly at = new Map<string, number>();
  constructor(
    initial: Knowledge,
    private readonly env: RankEnv,
  ) {
    this.list = [initial];
  }

  get arguments(): ArgumentsByKey | undefined {
    return this.env.arguments;
  }

  get last(): Knowledge {
    const last = this.list.at(-1);
    if (last === undefined) throw new Error('Missing construction');
    return last;
  }

  derive(f: Chained, currentOnly = false): Derivation | undefined {
    return currentOnly
      ? explain(this.last, f, this.env.arguments, true)
      : drain(this.deriveSteps(f));
  }

  *deriveSteps(f: Chained): Ticking<Derivation | undefined> {
    const current = yield* explanationSteps(this.last, f, this.env.arguments);
    const k = this.env.construction;
    // Resolving an inline term may change the chosen carrier or the integer basis.
    if (!k || k === this.list[0] || f.expressions || current?.cost === 0) return current;
    const base = yield* explanationSteps(k, f);
    return base && (!current || base.cost <= current.cost) ? base : current;
  }

  /** Position in final display order, independent of the order of the input snapshots. */
  order(shown: readonly FoundFact[]): void {
    shown.forEach((f, i) => this.at.set(f.key, i + 1));
  }

  owner(d: Derivation): number {
    return Math.max(0, ...d.parents.map((p) => this.at.get(p) ?? 0));
  }
}

export interface Ranked {
  readonly shown: FoundFact[];
  readonly hidden: {
    readonly fact: FoundFact;
    readonly at: number;
    readonly derivation: Derivation;
  }[];
  readonly snapshots: Snapshots;
  readonly beyond: number;
}

/** ADR-0173. When a mixed class supplies MX and MY, retain the independently
 * checked identification as well. A class of radii in a fold stays together. */
function identifiesMidpoint(f: FoundFact, d: Derivation, shown: readonly FoundFact[]): boolean {
  if (f.kind !== 'equal' || !f.expressions || f.chain) return false;
  const m = f.expressions.find((a) => a.kind === 'ref');
  const mid = f.expressions.find((a) => a.kind === 'call' && a.tool === 'midpoint');
  if (!m || mid?.kind !== 'call') return false;
  const [x, y] = mid.args;
  if (x?.kind !== 'ref' || y?.kind !== 'ref' || x.id === y.id) return false;
  const parents = d.parents.map((k) => shown.find((v) => v.key === k));
  if (parents.some((p) => !p || p.tier === 4)) return false;
  return parents.some((p) => {
    if (p?.kind !== 'length' || !p.chain || p.chain.length < 2) return false;
    const ends = new Set<number>();
    for (const link of p.chain) {
      const scale = link.args[4];
      if (link.expressions || !scale || !('lit' in scale) || scale.lit.num !== scale.lit.den)
        continue;
      for (const j of [0, 2]) {
        const a = link.args[j],
          b = link.args[j + 1];
        if (!a || !b || !('id' in a) || !('id' in b)) continue;
        if (a.id === m.id) ends.add(b.id);
        if (b.id === m.id) ends.add(a.id);
      }
    }
    return ends.has(x.id) && ends.has(y.id);
  });
}

class Display {
  readonly snaps: Snapshots;
  private readonly shown: FoundFact[] = [];
  private readonly hidden: { fact: FoundFact; derivation: Derivation }[] = [];
  private readonly inputs: FactData[] = [];
  private beyond = 0;

  constructor(
    private readonly env: RankEnv,
    initial: Knowledge,
    private readonly stopped: () => boolean,
    private readonly positions: ReadonlyMap<string, string>,
  ) {
    this.snaps = new Snapshots(initial, env);
  }

  /** ADR-0185. Test only title candidates, before adding this class to the
   * closure. Unexplained links and links with costly explanations stay. */
  private *headline(f: FoundFact): Ticking<FoundFact> {
    const links = f.chain;
    if (!links || links.length < 2 || f.standard || f.identification || !this.shown.length)
      return f;
    const original = f.focusLinks ?? links.map((_, i) => i);
    if (original.length < 2) return f;
    const focusLinks: number[] = [];
    for (const i of original) {
      if (this.stopped()) return f;
      const link = links[i];
      if (!link) return f;
      if (i !== original[0]) yield undefined;
      const d = yield* this.derive(link);
      if (!d || d.cost >= LONG_DERIVATION_COST) focusLinks.push(i);
    }
    if (this.stopped() || !focusLinks.length || focusLinks.length === original.length) return f;
    return { ...f, focusLinks };
  }

  /** Never grant a premise when a result limit prevents it from being displayed. */
  *show(f: FoundFact): Ticking<void> {
    if (this.shown.length >= (this.env.limit ?? Infinity)) {
      this.beyond++;
      return;
    }
    this.shown.push(yield* this.headline(f));
    if (this.stopped()) return;
    const links = claimsOf(f, this.env.arguments);
    if (links.length === 0) {
      this.snaps.list.push(this.snaps.last);
      return;
    }
    this.inputs.push(...links);
    const e = this.env;
    const g = knowledgeSteps(e.doc, e.registry, e.kinds, {
      extra: [...this.inputs],
      previous: this.snaps.last,
      values: e.values,
      ...(e.terms === undefined ? {} : { terms: e.terms }),
    });
    // A stop must abandon the pending rebuild immediately (ADR-0052).
    while (!this.stopped()) {
      const r = g.next();
      if (r.done) {
        this.snaps.list.push(r.value);
        yield undefined;
        return;
      }
      yield undefined;
    }
  }

  /** A partial derivation cannot hide a checked statement. */
  private *derive(f: Chained): Ticking<Derivation | undefined> {
    const g = this.snaps.deriveSteps(f);
    while (!this.stopped()) {
      const next = g.next();
      if (next.done) return next.value;
      yield undefined;
    }
    return f.derivation;
  }

  /** Show a long fact only after exhausting shortcuts through the unexplained ones. */
  *consider(f: FoundFact, long?: FoundFact[]): Ticking<void> {
    if (!this.stopped()) {
      const c = this.snaps.last.closure;
      const group = parallelChords(c, f, this.shown) ?? centralConic(c, f, this.shown);
      if (group) return yield* this.show(group);
    }
    const d = positionReason(f.key, this.positions, this.shown) ?? (yield* this.derive(f));
    const axis = !this.stopped() && discoveredAxis(this.snaps.last.closure, f, d, this.shown);
    if (axis && d) return yield* this.show({ ...f, tier: 4, standard: axis, derivation: d });
    if (d === undefined) {
      if (this.stopped()) return yield* this.show({ ...f, tier: 1, rankingIncomplete: true });
      const placement = knownCarrier(f.kind, f, this.snaps.list[0]?.closure);
      yield* this.show({ ...f, tier: 1, ...(placement ? { carrierKnown: true as const } : {}) });
    } else if (!this.stopped() && identifiesMidpoint(f, d, this.shown))
      yield* this.show({ ...f, tier: 3, derivation: d });
    else if (!this.stopped() && structureFromAngles(this.snaps.last, f, d, this.snaps.arguments))
      yield* this.show({ ...f, tier: 2, derivation: d, fromAngles: true });
    else if (d.cost < LONG_DERIVATION_COST) this.hidden.push({ fact: f, derivation: d });
    else if (long) long.push({ ...f, tier: 2, derivation: d });
    else {
      const standard = attribute(this.shown, d.parents);
      yield* this.show(
        standard ? { ...f, tier: 4, standard, derivation: d } : { ...f, tier: 2, derivation: d },
      );
    }
  }

  finish(): Ranked {
    const shown = displayOrder(this.shown);
    this.snaps.order(shown);
    const hidden = this.hidden.map((h) => ({ ...h, at: this.snaps.owner(h.derivation) }));
    return { shown, hidden, snapshots: this.snaps, beyond: this.beyond };
  }
}

/** Library conclusions inherit only the premises of their actual matches. */
function theorem(f: FoundFact): FoundFact {
  const s = f.standard;
  if (!s) return f;
  const d: Derivation = {
    rule: 'library',
    cost: 1,
    parents: s.parents,
    steps: [
      {
        rule: s.name,
        inputs: s.parents,
        output: f.key,
      },
    ],
  };
  return { ...f, tier: 4, derivation: d };
}

/** All inputs are checked facts. Identification and library slots are reserved at confirmation. */
export function* rankFacts(
  facts: readonly FoundFact[],
  env: RankEnv,
  k0: Knowledge,
  stopped: () => boolean = () => false,
): Ticking<Ranked> {
  const units = new Map<string, FoundFact>();
  for (const f of facts) {
    if (!units.has(f.key) || f.identification || f.standard) units.set(f.key, f);
  }
  const checked = [...units.values()];
  const positions = positionsForTriples(checked, env.doc);
  const pre = preliminary(checked, env.kinds, env.order, k0.closure, new Set(positions.values()));
  const d = new Display(env, k0, stopped, positions);
  for (const f of pre) if (f.identification) yield* d.show({ ...f, tier: 3 });
  const standards = pre.filter((f) => f.standard).sort((a, b) => Number(!a.tag) - Number(!b.tag));
  for (const f of standards) yield* d.show(theorem(f));
  const long: FoundFact[] = [];
  for (const f of pre) {
    if (f.standard || f.identification) continue;
    yield* d.consider(f, long);
    if (!stopped()) yield undefined;
  }
  for (const f of long) {
    yield* d.consider(f);
    if (!stopped()) yield undefined;
  }
  return d.finish();
}
