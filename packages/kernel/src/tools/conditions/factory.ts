/**
 * Condition tools (ADR-0087) from their loci. A family gives its locus (loci-*.ts) and its
 * parameters; the factory makes ONE tool with, per parameter list ps:
 *   - name(carrier, ps…, selectors): the point of the carrier (a line, segment, ray, circle or
 *     arc) that satisfies the condition, branchable (solutions.ts): every candidate has a
 *     structural label (orient(±) the piece of a two-piece locus, along(±) / orient(±) the
 *     position on it), so a label keeps naming the same solution while the figure moves;
 *   - name(ps…, orient(±)): the locus itself (a line, ray, circle or arc), orient(±) naming the
 *     piece of a two-piece locus.
 * The branch shapes follow the pieces: one line on a carrier line meets once; a circle, or two
 * pieces, meet twice or four times.
 */
import type { Field } from '@geomira/num/field';
import { isInexact } from '@geomira/num/field';
import type { EvaluatedSelector } from '../../selector';
import type { BranchShape, EvalContext, Signature, ToolExample, ToolSpec } from '../../tool';
import {
  pointOf,
  undef,
  type Capability,
  type Undefined,
  type Value,
  type ValueKind,
  type Vec,
} from '../../value';
import { badArgs, degenerateCircle, degenerateLine } from '../args';
import { chooseSolution, slotsOf, type Curve, type Labels, type Locus } from './solutions';
import type { Inexact } from '@geomira/num/field';

/** The pieces of a family's locus: one line, one circle, two lines, two circles (or arcs). */
export type Pieces = 'line' | 'circle' | 'lines' | 'circles';

type LocusOut<T> = Locus<T> | Undefined | Inexact | 'bad';

export interface Family {
  readonly id: string;
  /** The parameter lists after the carrier (each one overload). */
  readonly params: readonly (readonly Capability[])[];
  readonly pieces: Pieces;
  locus<T>(F: Field<T>, args: readonly Value<T>[], ctx: EvalContext): LocusOut<T>;
  /** The condition, as in the docs: "PA = PB". */
  readonly condition: string;
  readonly doc: string;
  readonly degenerate: readonly string[];
  readonly examples: readonly ToolExample[];
  /** Positions (in a call with a carrier) of number arguments that are absolute sizes. */
  readonly absolute?: readonly number[];
  /**
   * Which overloads' values need square roots or trigonometry: 'all' (unit normals), or
   * 'number' (those with a number of degrees: cos θ, sin θ; an angle of points stays exact).
   */
  readonly radical?: 'all' | 'number';
}

const two = (pieces: Pieces): boolean => pieces === 'lines' || pieces === 'circles';

/** The branch shape of a call with a carrier of kind `on`. */
export function shapeOf(f: Family, on: 'linear' | 'round'): BranchShape {
  const describe = `${f.id} on a ${on === 'linear' ? 'line' : 'circle'}`;
  const base = { other: false, describe } as const;
  if (f.pieces === 'line' && on === 'linear') return { ...base, candidates: 1, low: 'none' };
  if (f.pieces === 'lines' && on === 'linear') return { ...base, candidates: 2, low: 'orient' };
  if (two(f.pieces)) return { ...base, candidates: 4, low: 'orient', alsoLow: 'along' };
  const low = f.pieces === 'line' || on === 'linear' ? 'along' : 'orient';
  return { ...base, candidates: 2, low };
}

/** How the candidates of a call with a carrier of kind `on` are labelled. */
export function labelsOf(f: Family, on: 'linear' | 'round'): Labels {
  if (!two(f.pieces)) return 'position';
  return f.pieces === 'lines' && on === 'linear' ? 'piece' : 'both';
}

const LOCUS_SHAPE = (f: Family): BranchShape => ({
  candidates: 2,
  low: 'orient',
  other: false,
  describe: `the two pieces of the locus of ${f.id}`,
});

function signaturesOf(f: Family): Signature[] {
  const out: Signature[] = [];
  const kind: ValueKind = f.pieces === 'line' || f.pieces === 'lines' ? 'line' : 'circle';
  for (const ps of f.params) {
    const radical = f.radical === 'all' || (f.radical === 'number' && ps.includes('number'));
    const extra = {
      ...(radical ? { radical: true } : {}),
      ...(f.absolute === undefined ? {} : { absolute: f.absolute }),
    };
    for (const on of ['linear', 'round'] as const)
      out.push({ params: [on, ...ps], branch: shapeOf(f, on), output: ['point'], ...extra });
    const absolute = f.absolute?.map((i) => i - 1);
    out.push({
      params: ps,
      ...(two(f.pieces) ? { branch: LOCUS_SHAPE(f) } : {}),
      output: [kind],
      ...(radical ? { radical: true } : {}),
      ...(absolute === undefined ? {} : { absolute }),
    });
  }
  return out;
}

type Mode<T> =
  | { readonly kind: 'solution'; readonly carrier: Curve<T>; readonly locus: LocusOut<T> }
  | { readonly kind: 'locus'; readonly locus: LocusOut<T> };

const vec = <T>(v: Vec<T>): Vec<T> => ({ x: v.x, y: v.y });

/**
 * A piece's curve with plain vectors: a point VALUE (kind 'point') as a centre, an anchor or an
 * arc end would read as a value where a vector is expected ('kind' in v marks an Undefined).
 */
function plainCurve<T>(c: Curve<T>): Curve<T> {
  if (c.kind === 'line') return { ...c, p: vec(c.p), d: vec(c.d) };
  const arc = c.arc === null ? null : { from: vec(c.arc.from), to: vec(c.arc.to) };
  const base = { kind: 'circle', c: vec(c.c), r2: c.r2, arc } as const;
  return c.anchor === undefined ? base : { ...base, anchor: vec(c.anchor) };
}

function plainLocus<T>(l: LocusOut<T>): LocusOut<T> {
  if (l === 'bad' || !('pieces' in l)) return l;
  return { ...l, pieces: l.pieces.map((p) => ({ ...p, curve: plainCurve(p.curve) })) };
}

function modeOf<T>(f: Family, F: Field<T>, args: readonly Value<T>[], ctx: EvalContext): Mode<T> {
  const [first] = args;
  if (first !== undefined && (first.kind === 'line' || first.kind === 'circle')) {
    const locus = plainLocus(f.locus(F, args.slice(1), ctx));
    if (locus !== 'bad') return { kind: 'solution', carrier: first, locus };
  }
  return { kind: 'locus', locus: plainLocus(f.locus(F, args, ctx)) };
}

/** Degenerate: a carrier with no direction or no positive radius. */
function carrierProblem<T>(F: Field<T>, c: Curve<T>, ctx: EvalContext): Undefined | undefined {
  return c.kind === 'line' ? degenerateLine(F, c, ctx) : degenerateCircle(F, c, ctx);
}

/** The piece a locus call names: the only one, or the one orient(±) names. */
function pieceOf<T>(f: Family, locus: Locus<T>, sels: readonly EvaluatedSelector<T>[]): Value<T> {
  const orient = sels.filter((s) => s.selector.kind === 'orient');
  const other = sels.find((s) => s.selector.kind !== 'orient');
  if (other !== undefined) return undef(`${other.text} does not apply to the locus of ${f.id}`);
  const [o, second] = orient;
  if (second !== undefined) return undef('orient(±) may appear only once');
  const sign = o?.selector.kind === 'orient' ? o.selector.sign : undefined;
  const [lone, more] = locus.pieces;
  if (lone === undefined) return undef(`the locus of ${f.id} is empty`);
  if (more === undefined && sign === undefined) return lone.curve;
  if (sign === undefined)
    return undef(`ambiguous: add a selector: the locus of ${f.id} has two pieces (orient(±))`);
  const piece = locus.pieces.find((p) => p.label === sign);
  return piece === undefined ? undef(`${o?.text ?? ''} names no piece of this locus`) : piece.curve;
}

function compute(f: Family): ToolSpec['compute'] {
  return <T>(
    F: Field<T>,
    args: readonly Value<T>[],
    ctx: EvalContext,
    selectors: readonly EvaluatedSelector<T>[] = [],
  ): Value<T> => {
    const m = modeOf(f, F, args, ctx);
    if (m.locus === 'bad') return badArgs(f.id);
    if ('kind' in m.locus) return m.locus;
    if (m.kind === 'locus') return pieceOf(f, m.locus, selectors);
    const bad = carrierProblem(F, m.carrier, ctx);
    if (bad !== undefined) return bad;
    const on = m.carrier.kind === 'line' ? 'linear' : 'round';
    return chooseSolution(F, shapeOf(f, on), m.carrier, m.locus, labelsOf(f, on), selectors, ctx);
  };
}

function candidates(f: Family): NonNullable<ToolSpec['candidates']> {
  return <T>(F: Field<T>, args: readonly Value<T>[], ctx: EvalContext): readonly Value<T>[] => {
    const m = modeOf(f, F, args, ctx);
    if (m.locus === 'bad' || 'kind' in m.locus) return [];
    if (m.kind === 'locus') return m.locus.pieces.map((p) => p.curve);
    if (carrierProblem(F, m.carrier, ctx) !== undefined) return [];
    const on = m.carrier.kind === 'line' ? 'linear' : 'round';
    const all = slotsOf(F, m.carrier, m.locus, labelsOf(f, on), ctx);
    if (isInexact(all)) return [all];
    if (all.infinite.length > 0) return [];
    return all.slots
      .filter((s) => s.bad === undefined)
      .map((s) => pointOf(s.cand.at.x, s.cand.at.y));
  };
}

export function conditionTool(f: Family): ToolSpec {
  const kind: ValueKind = f.pieces === 'line' || f.pieces === 'lines' ? 'line' : 'circle';
  return {
    id: f.id,
    name: f.id,
    family: 'points',
    signatures: signaturesOf(f),
    outputKinds: ['point', kind],
    compute: compute(f),
    candidates: candidates(f),
    degenerate: f.degenerate,
    export: 'numeric',
    doc: f.doc,
    examples: f.examples,
  };
}
