/**
 * What follows from what is known (ADR-0039): the closure of the construction facts with the
 * maps' facts and the shown facts (closure.ts), the angle lattice of the same (angles.ts), and
 * transport through a map: a fact about images is the corresponding fact about their preimages
 * (a similarity keeps every kind; an inversion or another Möbius map keeps equal points,
 * incidence, tangency, clines and cross ratios of points; a projective map keeps equal points,
 * the incidence of points and lines and ratios on a line or a pencil, ADR-0159), so when the preimages' fact
 * follows, the image fact does.
 * `derives` names the rule a fact follows by; every rule is sound, so a fact it does not name
 * is never hidden.
 */
import { keeps } from './map-invariants';
import type { Document } from '@geomira/kernel/document';
import type { Registry } from '@geomira/kernel/registry';
import type { Value } from '@geomira/kernel/value';
import type { ClaimKinds } from '@geomira/claims/kind-registry';
import { closureSteps, termArgs, type Closure, type FactData } from './closure';
import type { Precision } from './precision';
import type { TermArg } from './closure-view';
import { fixedBy, fixedInputs, imagesOf } from './closure-maps';
import { harmonicByDiameter } from './harmonic-diameter';
import { harmonicByInversion } from './harmonic-maps';
import { crossRatioBySection } from './harmonic-sections';
import { angleWitness, anglesFollow, latticeSteps } from './angle-lattice';
import { AngleVars } from './angles';
import type { Lattice } from './lattice';
import { drain, type Ticking } from './ticking';
import type { MapRecord, Terms } from './terms';
import type { Derivation, DeriveRule } from './types';
import { closureWitness } from './closure-witness';
import { RotatedSums } from './rotated-sums';
import { AffineIncidence } from './affine';
import { reflectedContact } from './tangent-bisector';
import { contactWitness } from './contact-witness';
import { Symmetry } from './symmetry-witness';
import { ratioKind, Ratios } from './ratio';
import { aliases, mapSource, onInputs } from './closure-reasons';
import { beforeLast, extendsSnapshot, freshPrefix, type Snapshot } from './provenance-prefix';
import { expand, givenKey, goalKey, step, type Input, type Witness } from './provenance';
import { formatRational } from '@geomira/num/rational';

type Route = { readonly rule: Derivation['rule']; readonly root: Witness };

export class Knowledge {
  private prior: Knowledge | undefined;
  private readonly symmetry: Symmetry;
  private rotations: RotatedSums | undefined;
  private affine: AffineIncidence | undefined;
  private ratios: Ratios | undefined;
  private readonly standaloneLimit: number | undefined;
  constructor(
    readonly closure: Closure,
    readonly vars: AngleVars,
    readonly lattice: Lattice,
    private readonly snapshot: Snapshot,
    previous?: Knowledge,
  ) {
    this.symmetry = new Symmetry(closure);
    // Jumping over a displayed group can skip a cheaper intermediate witness.
    // Rebuild the ordinary bounded prefixes if the supplied one is not adjacent.
    if (
      previous !== undefined &&
      extendsSnapshot(snapshot, previous.snapshot) &&
      previous.snapshot.extra.length === beforeLast(snapshot)
    )
      this.prior = previous;
    else {
      const limit = freshPrefix(snapshot);
      if (limit < snapshot.extra.length) this.standaloneLimit = limit;
    }
  }

  /** Formal identities have no displayed premises. Share the index across
   * comparable snapshots of the same (possibly augmented) construction. */
  private shortest(fact: FactData, key: string, base?: Derivation): Derivation | undefined {
    if (base && base.cost <= 1) return base;
    if (fact.kind === 'length' || fact.kind === 'angle_eq' || fact.kind === 'dangle') {
      this.rotations ??= this.prior?.rotations ?? new RotatedSums(this.closure);
      const turned = this.rotations.explain(fact, key);
      if (turned) return turned;
    }
    if (!['length', 'collinear', 'parallel', 'equal', 'concurrent', 'on'].includes(fact.kind))
      return base;
    const values = this.closure.terms.checked?.values;
    if (!values) return base;
    this.affine ??=
      this.prior?.affine ?? new AffineIncidence(this.snapshot.doc, values, this.closure.band);
    return this.affine.explain({ ...fact, key }) ?? base;
  }

  /** Affine identities cost at most one. Ratio witnesses also consult earlier
   * displays, so a changed basis cannot make a previous explanation more expensive. */
  private *algebra(
    fact: FactData,
    key: string,
    base?: Derivation,
    earlier = false,
  ): Ticking<Derivation | undefined> {
    let chosen = this.shortest(fact, key, base);
    if (chosen?.cost === 0 || chosen?.cost === 1 || !ratioKind(fact.kind)) return chosen;
    const args = termArgs(fact.args);
    let visited = 0;
    for (const k of earlier ? this.prefixes() : [this]) {
      if (++visited % 4 === 0) yield undefined;
      k.ratios ??= new Ratios(k.closure, k.vars, k.lattice);
      const d = k.ratios.explain(fact.kind, args, key);
      if (d && (!chosen || d.cost < chosen.cost)) chosen = d;
      if (chosen?.cost === 1) break;
    }
    return chosen;
  }

  /** Prior to formal vector and ratio expansion. A named theorem with an equivalent
   * algebraic computation is still useful inside its standard group. */
  geometric(fact: FactData, vectors = false): Derivation | undefined {
    if (!this.closure.admits(fact)) return undefined;
    const goal = givenKey(this.closure.kinds, fact);
    const route = this.route(fact.kind, termArgs(fact.args), goal, true);
    const base = route && expand(route.rule, route.root);
    return vectors ? drain(this.algebra(fact, goal, base)) : base;
  }

  /** One complete witness in this snapshot only. Never visits or rebuilds an earlier prefix. */
  explainCurrent(fact: FactData): Derivation | undefined {
    return this.geometric(fact, true);
  }

  /** The cheapest replayable route found, including all previously shown prefixes. */
  explain(fact: FactData): Derivation | undefined {
    return drain(this.explainSteps(fact));
  }

  /** ADR-0170. A single result can require every earlier angle or ratio basis. */
  *explainSteps(fact: FactData): Ticking<Derivation | undefined> {
    if (!this.closure.admits(fact)) return undefined;
    const args = termArgs(fact.args);
    const goal = givenKey(this.closure.kinds, fact);
    let chosen: Derivation | undefined;
    let visited = 0;
    for (const k of this.prefixes()) {
      if (++visited % 4 === 0) yield undefined;
      const route = k.route(fact.kind, args, goal, true);
      if (route === undefined || (chosen !== undefined && chosen.cost < route.root.cost)) continue;
      const d = expand(route.rule, route.root);
      if (d !== undefined) chosen = d;
      if (chosen?.cost === 0) break;
    }
    return yield* this.algebra(fact, goal, chosen, true);
  }

  /** Include the same comparable prefixes for rules that consume inline terms. */
  *prefixes(): Generator<Knowledge> {
    if (this.standaloneLimit === undefined) yield this;
    for (let k = this.earlier(); k !== undefined; k = k.earlier())
      if (k.standaloneLimit === undefined) yield k;
  }

  /** The finder passes each prior snapshot. Standalone callers may ask for one fresh prefix. */
  private earlier(): Knowledge | undefined {
    const s = this.snapshot;
    if (this.prior !== undefined || s.extra.length === 0) return this.prior;
    const n = this.standaloneLimit ?? beforeLast(s);
    this.prior = drain(
      knowledgeSteps(s.doc, s.registry, s.kinds, {
        terms: this.closure.terms,
        extra: s.extra.slice(0, n),
        ...(s.values === undefined ? {} : { values: s.values }),
      }),
    );
    return this.prior;
  }

  private route(
    kind: string,
    args: readonly TermArg[],
    goal: string,
    transport: boolean,
  ): Route | undefined {
    const c = this.closure;
    let chosen: Route | undefined;
    const offer = (rule: Route['rule'], root: Witness | undefined) => {
      if (root !== undefined && (chosen === undefined || root.cost < chosen.root.cost))
        chosen = { rule, root };
    };
    const known = closureWitness(c, kind, args, goal);
    const rule = known?.external?.rule ?? 'incidence';
    if (known?.cost === 0) return { rule, root: known };
    offer(rule, known);
    if (transport && kind === 'collinear') offer('transport', this.invertedLine(args, goal));
    if (kind === 'length') offer('incidence', this.symmetry.equalLengths(args, goal));
    offer('incidence', contactWitness(c, kind, args, goal));
    if (kind === 'tangent')
      offer('angles', reflectedContact(c, this.vars, this.lattice, args, goal));
    offer('angles', angleWitness(c, this.vars, this.lattice, kind, args, goal));
    if (transport) {
      for (const m of c.terms.maps.values()) {
        if (!keeps(m.type, kind) || (m.type === 'anti-similarity' && kind === 'dangle_lines'))
          continue;
        const inputs: Input[] = [mapSource(c, m.key)];
        const pre = this.preimages(m, kind, args, inputs);
        if (pre === undefined || pre.every((a, i) => sameArg(a, args[i]))) continue;
        const trySource = (source: string) => {
          const route = this.route(source, pre, goalKey(c.kinds, source, pre), false);
          if (route !== undefined)
            offer('transport', step(goal, `Image under ${m.type}`, [route.root, ...inputs]));
        };
        trySource(kind);
        if ((m.type === 'inversion' || m.type === 'moebius') && kind === 'concyclic')
          trySource('collinear');
      }
    }
    harmonicByDiameter(c, kind, args, (inputs) => {
      offer('incidence', step(goal, 'Harmonic division by a perpendicular diameter', inputs));
    });
    harmonicByInversion(c, kind, args, (inputs) => {
      offer('transport', step(goal, 'Harmonic inverse points', inputs));
    });
    crossRatioBySection(c, kind, args, (inputs) => {
      offer('incidence', step(goal, 'Cross ratio of a pencil', inputs));
    });
    return chosen;
  }

  /** The rule `fact` follows by, or undefined (it is not known to follow). */
  derives(fact: FactData): Exclude<DeriveRule, 'part'> | undefined {
    const rule = this.derivesTerms(fact.kind, termArgs(fact.args), true);
    if (!this.closure.admits(fact)) return undefined;
    if (rule) return rule;
    return drain(this.algebra(fact, givenKey(this.closure.kinds, fact))) ? 'incidence' : undefined;
  }

  private derivesTerms(
    kind: string,
    args: readonly TermArg[],
    transport: boolean,
  ): Exclude<DeriveRule, 'part'> | undefined {
    if (this.closure.holds(kind, args)) return 'incidence';
    if (
      kind === 'length' &&
      this.symmetry.equalLengths(args, goalKey(this.closure.kinds, kind, args))
    )
      return 'incidence';
    if (contactWitness(this.closure, kind, args, goalKey(this.closure.kinds, kind, args)))
      return 'incidence';
    if (
      kind === 'tangent' &&
      reflectedContact(
        this.closure,
        this.vars,
        this.lattice,
        args,
        goalKey(this.closure.kinds, kind, args),
      )
    )
      return 'angles';
    if (anglesFollow(this.closure, this.vars, this.lattice, kind, args)) return 'angles';
    if (transport && this.transported(kind, args)) return 'transport';
    if (
      transport &&
      kind === 'collinear' &&
      this.invertedLine(args, goalKey(this.closure.kinds, kind, args))
    )
      return 'transport';
    if (harmonicByInversion(this.closure, kind, args)) return 'transport';
    if (harmonicByDiameter(this.closure, kind, args)) return 'incidence';
    if (crossRatioBySection(this.closure, kind, args)) return 'incidence';
    return undefined;
  }

  /** Whether the preimages' fact follows under some map whose images (or fixed objects) these are. */
  private transported(kind: string, args: readonly TermArg[]): boolean {
    for (const m of this.closure.terms.maps.values()) {
      if (!keeps(m.type, kind)) continue;
      // An anti-similarity reverses ∡(l, m): its literal would change sign.
      if (m.type === 'anti-similarity' && kind === 'dangle_lines') continue;
      const pre = this.preimages(m, kind, args);
      if (pre === undefined || pre.every((a, i) => sameArg(a, args[i]))) continue;
      if (this.derivesTerms(kind, pre, false) !== undefined) return true;
      // A Möbius map takes a circle or a line to a circle or a line.
      if (
        (m.type === 'inversion' || m.type === 'moebius') &&
        kind === 'concyclic' &&
        this.derivesTerms('collinear', pre, false) !== undefined
      )
        return true;
    }
    return false;
  }

  /** ADR-0213. Three finite images of distinct points on a circle through the center. */
  private invertedLine(args: readonly TermArg[], goal: string): Witness | undefined {
    const c = this.closure;
    if (args.length !== 3) return undefined;
    for (const m of c.terms.maps.values()) {
      if (m.type !== 'inversion' || !m.center) continue;
      const inputs: Input[] = [mapSource(c, m.key)];
      const pre = this.preimages(m, 'collinear', args, inputs);
      if (!pre) continue;
      const keys = [m.center, ...pre.flatMap((a) => ('key' in a ? [a.key] : []))];
      if (keys.length !== 4 || !keys.every((p, i) => keys.slice(0, i).every((q) => c.apart(p, q))))
        continue;
      for (const [circle, points] of c.circleSets) {
        if (!keys.every((p) => points.has(c.points.find(p)))) continue;
        const result = step(goal, 'Invert a circle through the center', [
          ...inputs,
          ...keys.flatMap((p) => onInputs(c, p, circle)),
        ]);
        if (result) return result;
      }
    }
    return undefined;
  }

  /** The arguments under the map's inverse: images to their sources, fixed objects to themselves. */
  private preimages(
    m: MapRecord,
    kind: string,
    args: readonly TermArg[],
    inputs?: Input[],
  ): TermArg[] | undefined {
    const c = this.closure;
    const images = imagesOf(c, m);
    const ranged = c.ranges.required(kind, args);
    const out: TermArg[] = [];
    for (const a of args) {
      if ('lit' in a) {
        out.push(a);
        continue;
      }
      const hit =
        images.find((x) => x.img === a.key) ??
        (a.key === ranged ? undefined : images.find((x) => c.classOf(x.img) === c.classOf(a.key)));
      if (hit !== undefined) {
        out.push({ key: hit.pre });
        if (hit.pre === a.key && fixedBy(c, m, a.key)) inputs?.push(...fixedInputs(c, m, a.key));
        else if (hit.img !== a.key) inputs?.push(...aliases(c, [a.key, hit.img]));
      } else if (a.key !== ranged && fixedBy(c, m, a.key)) {
        out.push(a);
        inputs?.push(...fixedInputs(c, m, a.key));
      } else return undefined;
    }
    // The point predicate is also real on a circle. Only the collinear case
    // gives the cross ratio of a projective line (ADR-0159).
    if (m.type === 'projective' && (kind === 'cross_ratio' || kind === 'harmonic')) {
      const points = out.slice(0, 4);
      const line = closureWitness(c, 'collinear', points, goalKey(c.kinds, 'collinear', points));
      if (!line) return undefined;
      inputs?.push(line);
    }
    return out;
  }
}

function sameArg(a: TermArg, b: TermArg | undefined): boolean {
  if (b === undefined) return false;
  return 'key' in a && 'key' in b ? a.key === b.key : a === b;
}

export interface KnowledgeOptions {
  /** Facts taken as known besides the construction (the shown facts above). */
  readonly extra?: readonly FactData[];
  readonly values?: ReadonlyMap<number, Value<number>>;
  readonly terms?: Terms;
  readonly precision?: Precision;
  /** A prior displayed prefix, retained by the ranking. */
  readonly previous?: Knowledge;
}

/** The knowledge of a document and the facts given, in bounded steps. */
export function* knowledgeSteps(
  doc: Document,
  registry: Registry,
  kinds: ClaimKinds,
  options: KnowledgeOptions = {},
): Ticking<Knowledge> {
  const closure = yield* closureSteps(doc, registry, kinds, { ...options, trace: true });
  yield undefined;
  const vars = new AngleVars();
  const extra = closure.premises;
  const given = extra.map((f) => {
    const args = termArgs(f.args);
    const source = closure.reasons?.instance({
      claim: f.kind,
      args: args.map((a) => ('key' in a ? a.key : `q${formatRational(a.lit)}`)),
    });
    return { kind: f.kind, args, source };
  });
  const lattice = yield* latticeSteps(closure, vars, given);
  return new Knowledge(
    closure,
    vars,
    lattice,
    { doc, registry, kinds, extra, values: options.values },
    options.previous,
  );
}
