/**
 * The construction facts of a document as data (ADR-0035 decision 7, first half): every
 * definition and every subterm gets a KEY (its construction key, ADR-0029; a reference is
 * `#id`, a call holding a free input a key of its own place), an object's id is identified
 * with its definition's key, and every instance of a tool's declared guarantees
 * (`Signature.guarantees`) is recorded over keys, its nested terms registered with their own
 * guarantees in turn. In a closure, omit unavailable calls and guarantees with undefined terms.
 * The registry and nested construction patterns supply facts. Evaluation can veto their use.
 */
import { assertNever } from '@geomira/num/assert';
import { abs, formatRational, parseRational, type Rational } from '@geomira/num/rational';
import { constructionKey } from '@geomira/kernel/construction-key';
import { exprKinds, objectKinds, type KindTable } from '@geomira/kernel/derived';
import type { Document } from '@geomira/kernel/document';
import { call, lit, ref, type CallExpr, type Expr } from '@geomira/kernel/expr';
import { FOOT_LINE, REFLECT_IN_LINE, guaranteesFor } from '@geomira/kernel/guarantees';
import { imageOfFor, mapFactsFor } from '@geomira/kernel/map-facts';
import type { Registry } from '@geomira/kernel/registry';
import type { GuaranteeTerm, MapFacts, MapType } from '@geomira/kernel/tool';
import type { ValueKind } from '@geomira/kernel/value';
import type { DefinedTerms } from './closure-defined';
import { omitSharedInputs } from './term-occurrences';
import { radiusContacts } from './radius-contact';
import { conditionFacts } from './condition-facts';
import { drain, type Ticking } from './ticking';

import type { Instance } from './closure-data';
export type { Instance } from './closure-data';

/** A map of the document with its declared facts over term keys (ADR-0039). */
export interface MapRecord {
  readonly key: string;
  readonly type: MapType;
  readonly involution: boolean;
  /** The translate(A,B) map. A unit ratio and a zero line turn also fit a half-turn. */
  readonly translation?: true;
  /** Only a rotation specifies a signed turn about its center modulo 360°. */
  readonly rotation?: true;
  /** ADR-0153. Only the specified conic normalization is known to be central. */
  readonly central?: true;
  /** |X*Y*| / |XY| (a similarity with an exact ratio). */
  readonly ratio?: Rational;
  /** The turn of every direction, in degrees (a direct similarity with an exact turn). */
  readonly turn?: Rational;
  /** A homothety's signed ratio about its first fixed point (an exact literal). */
  readonly factor?: Rational;
  readonly fixedPoints: readonly string[];
  readonly fixedCurve?: string;
  readonly invariant: readonly string[];
  readonly center?: string;
  /** A projective map's image of the line at infinity (the images of points at infinity are on it). */
  readonly infinityImage?: string;
  /** A conic whose image under the map is a circle (ADR-0042: conic_to_circle(k)). */
  readonly circleImage?: string;
  readonly sends: readonly (readonly [string, string])[];
}

/** `img` is the image of `pre` under the map `map` (term keys). */
export interface ImageRecord {
  readonly map: string;
  readonly pre: string;
  readonly img: string;
}

export interface Term {
  readonly key: string;
  readonly expr: Expr;
  /** The static kinds of the term (undefined: unknown). */
  readonly kinds: readonly ValueKind[] | undefined;
}

export interface Terms {
  readonly checked: DefinedTerms | undefined;
  readonly terms: ReadonlyMap<string, Term>;
  readonly instances: readonly Instance[];
  /** Pairs of keys that name one object (an object's id and its definition's key). */
  readonly same: readonly (readonly [string, string])[];
  /** Circle key → the key of its `center(…)` term (the closure's link from circles to centres). */
  readonly centers: ReadonlyMap<string, string>;
  /** Expression identity identifies a slot only when unambiguous (ADR-0244). */
  readonly exprKeys: ReadonlyMap<Expr, string>;
  /** The maps of the document by key, and every image of a term under one (ADR-0039). */
  readonly maps: ReadonlyMap<string, MapRecord>;
  readonly images: readonly ImageRecord[];
}

/** The key of an object of the document. */
export function objectKey(id: number): string {
  return `#${String(id)}`;
}

/** Guarantees nest at most this deep (registered terms are memoised, so this only bounds work). */
const MAX_DEPTH = 6;

/** The tool whose calls name a circle's centre (registry tool `center(c)`). */
const CENTER_TOOL = 'center';

class Builder {
  readonly terms = new Map<string, Term>();
  readonly instances: Instance[] = [];
  private readonly rotationNames = new Map<string, string>();
  private readonly parameters = new WeakMap<Expr, string>();
  private readonly radial = new Map<string, readonly [string, string]>();
  readonly same: [string, string][] = [];
  readonly centers = new Map<string, string>();
  readonly exprKeys = new Map<Expr, string>();
  readonly maps = new Map<string, MapRecord>();
  readonly images: ImageRecord[] = [];
  constructor(
    readonly registry: Registry,
    readonly kinds: KindTable,
    readonly checked?: DefinedTerms,
  ) {}

  keyOf(e: Expr, place: string): string {
    switch (e.kind) {
      case 'ref':
        return objectKey(e.id);
      case 'lit':
        return `q${formatRational(e.value)}`;
      case 'str':
        return `s${JSON.stringify(e.value)}`;
      case 'call':
        return (
          this.parameters.get(e) ?? constructionKey(e, this.registry, this.kinds) ?? `@${place}`
        );
      default:
        return assertNever(e, 'expression');
    }
  }

  /** Registers `e` (and, unless registered separately for object `own`, the guarantees of its call); returns its key. */
  term(e: Expr, place: string, depth: number, own?: number): string | undefined {
    const key = this.keyOf(e, place);
    if (!this.terms.has(key) && this.checked?.register(key, e, own) === false) return undefined;
    this.exprKeys.set(e, key);
    if (this.terms.has(key)) return key;
    this.terms.set(key, { key, expr: e, kinds: exprKinds(e, this.kinds, this.registry) });
    if (e.kind === 'call' && depth < MAX_DEPTH && own === undefined)
      this.call(e, key, e, place, depth);
    return key;
  }

  /** A distance or a foot uses the whole line, even for rays and segments.
   * A circle of that radius is tangent to the carrier only for the same center.
   * All operands and the positive circle must be registered as defined. */
  private contact(c: CallExpr, self: string, keys: readonly (string | undefined)[]): void {
    const [o, a] = keys;
    if (!this.checked || !o || !a) return;
    const [, u, v] = c.args;
    const x =
      c.tool === 'foot' && keys.length === 3 && u && v
        ? constructionKey(call('line', [u, v]), this.registry, this.kinds)
        : keys.length === 2
          ? a
          : undefined;
    if (!x) return;
    if (c.tool === 'foot' || c.tool === 'dist') {
      const kinds = this.terms.get(x)?.kinds;
      if (kinds?.length && kinds.every((k) => k === 'line')) {
        this.radial.set(self, [o, x]);
        const definition = this.exprKeys.get(c);
        if (definition) this.radial.set(definition, [o, x]);
      }
      return;
    }
    if (c.tool !== 'circle') return;
    const radius = this.radial.get(x);
    if (radius && radius[0] === o)
      this.instances.push({
        claim: 'tangent',
        args: [self, radius[1]],
        origin: 'radius from the perpendicular distance',
      });
  }

  /** The guarantees of `c` (whose value is the term `self`, written as `selfExpr`). */
  call(c: CallExpr, self: string, selfExpr: Expr, place: string, depth: number): void {
    const argKeys = c.args.map((a, i) => this.term(a, `${place}.${String(i)}`, depth + 1));
    if (c.tool === CENTER_TOOL && argKeys[0] !== undefined) this.centers.set(argKeys[0], self);
    const spec = this.registry.get(c.tool);
    const kinds = c.args.map((a) => exprKinds(a, this.kinds, this.registry));
    const where = { c, self: selfExpr, key: self, argKeys, place, depth };
    const facts = guaranteesFor(spec, kinds);
    facts.forEach((g, gi) => {
      const args = g.args.map((t, ti) => this.termKey(t, where, `g${String(gi)}.${String(ti)}`));
      if (
        args.every((a): a is string => a !== undefined) &&
        this.checked?.proper(g.claim, args) !== false
      )
        this.instances.push({
          claim: g.claim,
          args,
          origin: c.tool,
          ...(g.claim === 'on' && (FOOT_LINE.includes(g) || REFLECT_IN_LINE.includes(g))
            ? { carrierOnly: true }
            : {}),
        });
    });
    this.contact(c, self, argKeys);
    const map = mapFactsFor(spec, kinds);
    if (map !== undefined) {
      const record = this.mapRecord(map, self, where);
      this.maps.set(self, record);
      // Naming a rotation first registers its definition without emitting
      // a second map. An identical embedded rotation still uses that map.
      const definition = this.exprKeys.get(c);
      if (record.rotation && definition && !this.rotationNames.has(definition))
        this.rotationNames.set(definition, self);
    }
    const image = imageOfFor(spec, kinds);
    const pre = image === undefined ? undefined : argKeys[image.of];
    const of = image === undefined ? undefined : this.termKey(image.map, where, 'm');
    if (pre !== undefined && of !== undefined)
      this.images.push({ map: this.rotationNames.get(of) ?? of, pre, img: self });
  }

  /** The key of a term of a map's data over the call (registered with its own guarantees). */
  termKey(x: GuaranteeTerm, w: Where, tag: string): string | undefined {
    if (x === 'result') return w.key;
    if (typeof x === 'number') return w.argKeys[x];
    const e = instantiate(x, w, this.parameters);
    return e === undefined ? undefined : this.term(e, `${w.place}:${tag}`, w.depth + 1);
  }

  mapRecord(m: MapFacts, key: string, w: Where): MapRecord {
    const keys = (xs: readonly GuaranteeTerm[], tag: string) =>
      xs.flatMap((x, i) => this.termKey(x, w, `${tag}${String(i)}`) ?? []);
    const center = m.center === undefined ? undefined : this.termKey(m.center, w, 'c');
    const curve = m.fixedCurve === undefined ? undefined : this.termKey(m.fixedCurve, w, 'f');
    const inf = m.infinityImage === undefined ? undefined : this.termKey(m.infinityImage, w, 'v');
    const round = m.circleImage === undefined ? undefined : this.termKey(m.circleImage, w, 'o');
    const ratio = m.ratio === undefined ? undefined : literalOf(m.ratio, w.c);
    const turn = m.turn === undefined ? undefined : literalOf(m.turn, w.c);
    const factor = m.factor === undefined ? undefined : literalOf(m.factor, w.c);
    return {
      key,
      type: m.type,
      involution: m.involution === true,
      ...(m.type === 'projective' && w.c.tool === 'conic_to_circle' ? { central: true } : {}),
      ...(m.type === 'similarity' && w.c.tool === 'rotate' ? { rotation: true } : {}),
      ...(m.type === 'similarity' && w.c.tool === 'translate' ? { translation: true } : {}),
      ...(ratio === undefined ? {} : { ratio: abs(ratio) }),
      ...(turn === undefined ? {} : { turn }),
      ...(factor === undefined ? {} : { factor }),
      fixedPoints: keys(m.fixedPoints ?? [], 'p'),
      ...(curve === undefined ? {} : { fixedCurve: curve }),
      invariant: keys(m.invariantCurves ?? [], 'i'),
      ...(center === undefined ? {} : { center }),
      ...(inf === undefined ? {} : { infinityImage: inf }),
      ...(round === undefined ? {} : { circleImage: round }),
      sends: (m.sends ?? []).flatMap(([a, b], i) => {
        const [x, y] = [this.termKey(a, w, `s${String(i)}a`), this.termKey(b, w, `s${String(i)}b`)];
        return x === undefined || y === undefined ? [] : [[x, y] as const];
      }),
    };
  }
}

/** Where a call's map data is instantiated (the call, its value's expression, its place). */
interface Where {
  readonly c: CallExpr;
  readonly self: Expr;
  readonly key: string;
  readonly argKeys: readonly (string | undefined)[];
  readonly place: string;
  readonly depth: number;
}

/** An exact number a term stands for: a literal, or a literal argument of the call. */
function literalOf(x: GuaranteeTerm, c: CallExpr): Rational | undefined {
  if (typeof x === 'object' && 'lit' in x) {
    const r = parseRational(x.lit);
    return r.ok ? r.value : undefined;
  }
  const e = typeof x === 'number' ? c.args[x] : undefined;
  return e?.kind === 'lit' ? e.value : undefined;
}

/** A guarantee term as an expression over the call (the result is `self`). */
function instantiate(
  t: GuaranteeTerm,
  w: Where,
  parameters: WeakMap<Expr, string>,
): Expr | undefined {
  // ADR-0197. A nested template references the original argument slot.
  // Mark a private copy of its root so shared user expressions in two
  // free positions never overwrite one another's binding.
  if (t === 'result' || typeof t === 'number') {
    const e = t === 'result' ? w.self : w.c.args[t];
    const key = t === 'result' ? w.key : w.argKeys[t];
    if (!e || key === undefined) return undefined;
    if (e.kind !== 'call') return e;
    const copy = { ...e };
    parameters.set(copy, key);
    return copy;
  }
  if ('lit' in t) {
    const r = parseRational(t.lit);
    return r.ok ? lit(r.value) : undefined;
  }
  const args = t.args.map((a) => instantiate(a, w, parameters));
  if (!args.every((a): a is Expr => a !== undefined)) return undefined;
  const result = call(t.tool, args);
  // ADR-0132. A registry-defined parameter is fixed. A user glider is
  // independently movable, and reordering a conic can change its anchor.
  const [k, u, v] = args;
  if (
    t.tool === 'on' &&
    args.length === 3 &&
    k?.kind === 'ref' &&
    u?.kind === 'lit' &&
    v?.kind === 'lit'
  ) {
    parameters.set(
      result,
      '@fixed(' +
        objectKey(k.id) +
        ',' +
        formatRational(u.value) +
        ',' +
        formatRational(v.value) +
        ')',
    );
  }
  return result;
}

/** The construction facts of every object of `doc` (managed images included). */
export function collectTerms(doc: Document, registry: Registry): Terms {
  return drain(termSteps(doc, registry));
}

/** Objects whose terms are collected between two yields of termSteps. */
const TERM_BATCH = 8;

/** collectTerms in bounded steps (TERM_BATCH objects each). */
export function* termSteps(
  doc: Document,
  registry: Registry,
  checked?: DefinedTerms,
): Ticking<Terms> {
  const b = new Builder(registry, objectKinds(doc, registry), checked);
  for (const [i, o] of doc.objects.entries()) {
    if (i % TERM_BATCH === TERM_BATCH - 1) yield undefined;
    const own = objectKey(o.id);
    if (checked?.register(own, o.def, o.id) === false) continue;
    b.terms.set(own, { key: own, expr: ref(o.id), kinds: b.kinds.get(o.id) });
    // The definition's guarantees are recorded once, over the object's own key.
    const k = b.term(o.def, String(o.id), 0, o.id);
    if (k === undefined) continue;
    b.same.push([own, k]);
    if (o.def.kind === 'call') b.call(o.def, own, ref(o.id), String(o.id), 0);
  }
  yield* omitSharedInputs(doc, b.exprKeys);
  if (checked) {
    b.instances.push(...(yield* conditionFacts(doc, b.terms, b.exprKeys, objectKey, checked)));
    b.instances.push(...(yield* radiusContacts(doc, checked, objectKey)));
  }
  return {
    checked,
    terms: b.terms,
    instances: b.instances,
    same: b.same,
    centers: b.centers,
    exprKeys: b.exprKeys,
    maps: b.maps,
    images: b.images,
  };
}
