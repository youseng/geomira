/** ADR-0110. Establish the tested library first. Present unexplained findings before
 * longer derivations, identifications and the folded standard entries, in that order.
 * Only facts actually kept for display can become premises or own consequences. */
import { attribute, displayOrder } from './standard-attribution';
import { AffineIncidence } from './affine';
import { orderOf } from './priority';
import { claimsOf, explain, LONG_DERIVATION_COST, type ArgumentsByKey } from './explain';
import type { Derivation } from './types';
import type { Document } from '@geomira/kernel/document';
import type { Registry } from '@geomira/kernel/registry';
import type { Value } from '@geomira/kernel/value';
import type { ClaimKinds } from '@geomira/claims/kind-registry';
import type { FactData, Closure } from './closure';
import type { Ticking } from './candidates';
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
): FoundFact[] {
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
      cmp(orderOf(a.kind, a, closure), orderOf(b.kind, b, closure)) ||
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
  private affine: AffineIncidence | undefined;
  constructor(
    initial: Knowledge,
    private readonly env: RankEnv,
  ) {
    this.list = [initial];
  }

  get last(): Knowledge {
    const last = this.list.at(-1);
    if (last === undefined) throw new Error('Missing construction');
    return last;
  }

  derive(f: Chained, currentOnly = false): Derivation | undefined {
    const current = explain(this.last, f, this.env.arguments, currentOnly);
    const args = f.expressions ? this.env.arguments?.get(f.key) : undefined;
    if (args && (current?.cost ?? Infinity) > 1) {
      const k = this.last.closure;
      const data = { kind: f.kind, key: f.key, args };
      if (k.admits(data)) {
        this.affine ??= new AffineIncidence(this.env.doc, this.env.values, k.band);
        const d = this.affine.explain(data);
        if (d) return d;
      }
    }
    const k = this.env.construction;
    // Resolving an inline term may change the chosen carrier or the integer basis.
    if (currentOnly || !k || k === this.list[0] || f.expressions || current?.cost === 0)
      return current;
    const base = explain(k, f);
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
  ) {
    this.snaps = new Snapshots(initial, env);
  }

  /** Never grant a premise when a result limit prevents it from being displayed. */
  *show(f: FoundFact): Ticking<void> {
    if (this.shown.length >= (this.env.limit ?? Infinity)) {
      this.beyond++;
      return;
    }
    this.shown.push(f);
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

  /** Show a long fact only after exhausting shortcuts through the unexplained ones. */
  *consider(f: FoundFact, long?: FoundFact[]): Ticking<void> {
    const d = this.stopped() ? f.derivation : this.snaps.derive(f);
    if (d === undefined) yield* this.show({ ...f, tier: 1 });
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
  const pre = preliminary([...units.values()], env.kinds, env.order, k0.closure);
  const d = new Display(env, k0, stopped);
  for (const f of pre) if (f.identification) yield* d.show({ ...f, tier: 3 });
  const standards = pre.filter((f) => f.standard).sort((a, b) => Number(!a.tag) - Number(!b.tag));
  for (const f of standards) yield* d.show(theorem(f));
  const long: FoundFact[] = [];
  for (const f of pre) {
    if (f.standard || f.identification) continue;
    yield* d.consider(f, long);
    if (!stopped()) yield undefined;
  }
  for (const f of long) yield* d.consider(f);
  return d.finish();
}
