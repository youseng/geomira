/**
 * The solutions of a condition tool (ADR-0087): the points of a CARRIER (a line, segment, ray,
 * circle or arc) that satisfy a condition whose locus is a few PIECES (lines, rays, circles,
 * arcs). Each piece is met by the FULL carrier with the pair geometry of intersect (pairs.ts),
 * so every candidate has a STRUCTURAL label computed before any range check:
 *   - its piece: orient(±) when the locus has two mirror-image pieces (label 0: a lone piece);
 *   - its position on the piece: along(±) on a carrier line (further along its direction), on a
 *     carrier circle along(±) the piece line's direction or orient(±) as circle ∩ circle (the
 *     side of the line from the carrier's centre to the piece's centre); a double point is 0.
 * Then a candidate is NOT a solution (Undefined, with the reason, never another candidate):
 *   - at an EXCLUDED point, where the condition is undefined (A or B of ∠APB): when one lies on
 *     the carrier, the other common point comes from Vieta (exact, no square root) and is
 *     labelled by its position from the excluded point;
 *   - off its piece's range (the wrong side of AB for an arc of ∠APB = θ);
 *   - off the carrier's range (outside the segment, ray or arc).
 * A band decision within the band → that candidate is Undefined (ambiguous). Selection is
 * select.ts's choose over the solutions: labels name branches, so a removed branch makes its
 * selection Undefined with the branch's own reason.
 * Degenerate cases: the carrier is a piece (coincident lines, equal circles) → Undefined
 * ("infinitely many"); no candidate at all → Undefined ("no point of the … satisfies …").
 */
import { isInexact, type Field, type Inexact } from '@geomira/num/field';
import { isZeroVec, signNormalized, vCross, vDot, vSub } from '../../geom';
import { requireOnCircle, requireOnLine } from '../../incidence';
import { choose } from '../../select';
import type { EvaluatedSelector } from '../../selector';
import type { BranchShape, EvalContext } from '../../tool';
import {
  pointOf,
  undef,
  type Circle,
  type Line,
  type Undefined,
  type Value,
  type Vec,
} from '../../value';
import { arcStatus } from '../arc-range';
import { parallelism } from '../parallel-lines';
import {
  circleCirclePair,
  lineCirclePair,
  paramOn,
  type Cand,
  type Count,
  type Pair,
  type Side,
} from '../pairs';
import { rangeName, rangeStatus } from '../range';
import { shareStretch } from './overlap';

export type Curve<T> = Line<T> | Circle<T>;

/** A piece of a locus: a line, ray, circle or arc, and its label (0 for a lone piece). */
export interface Piece<T> {
  readonly curve: Curve<T>;
  readonly label: Side;
}

/** The locus of a condition: its pieces, and the points where the condition is undefined. */
export interface Locus<T> {
  readonly pieces: readonly Piece<T>[];
  readonly excluded: readonly Vec<T>[];
  /** The condition in words: "∠APB = θ". */
  readonly what: string;
  /** Why an excluded point is not a solution: "∠APB is undefined at P = A or P = B". */
  readonly excludedWhy: string;
}

/** A candidate, and why it is not a solution (undefined: it is one). */
export interface Slot<T> {
  readonly cand: Cand<T>;
  readonly bad?: Undefined;
}

/**
 * The labelled candidates of every piece that meets the carrier in points, and the labels of
 * the pieces the carrier coincides with (0: a one-piece locus, or labels by position).
 */
export interface Slots<T> {
  readonly slots: readonly Slot<T>[];
  readonly infinite: readonly (1 | -1 | 0)[];
}

/** The full curve of a ranged one (a segment's line, an arc's circle). */
export function fullCurve<T>(c: Curve<T>): Curve<T> {
  return c.kind === 'line'
    ? { kind: 'line', p: c.p, d: c.d, lo: null, hi: null, chiral: c.chiral }
    : { kind: 'circle', c: c.c, r2: c.r2, arc: null };
}

/** The carrier's name in messages: "segment", "ray", "line", "arc", "circle". */
export function curveName<T>(c: Curve<T>): string {
  if (c.kind === 'circle') return c.arc === null ? 'circle' : 'arc';
  return c.lo === null && c.hi === null ? 'line' : rangeName(c);
}

/** 'in', 'out', or the band / order problem of X against a ranged curve. */
function within<T>(
  F: Field<T>,
  c: Curve<T>,
  X: Vec<T>,
  ctx: EvalContext,
): 'in' | 'out' | Undefined | Inexact {
  return c.kind === 'line'
    ? rangeStatus(F, c, paramOn(F, c, X), ctx, 'solution')
    : arcStatus(F, c, X, ctx, 'solution');
}

function onCurve<T>(F: Field<T>, X: Vec<T>, c: Curve<T>, ctx: EvalContext): boolean {
  const what = 'the excluded point';
  return c.kind === 'line'
    ? requireOnLine(F, X, c, ctx, what) === undefined
    : requireOnCircle(F, X, c, ctx, what) === undefined;
}

/** Whether X and P coincide as a decision (|X − P| zero or within the band). */
export function sameVec<T>(F: Field<T>, X: Vec<T>, P: Vec<T>, ctx: EvalContext): boolean {
  return isZeroVec(F, vSub(F, X, P), ctx);
}

type Raw<T> = readonly Cand<T>[] | 'infinite' | Undefined | Inexact;

/** The pair of two full curves, or 'infinite' when they coincide, or [] when they never meet. */
function pairOf<T>(
  F: Field<T>,
  carrier: Curve<T>,
  piece: Curve<T>,
  ctx: EvalContext,
): Pair<T> | 'infinite' | 'apart' | Undefined {
  if (carrier.kind === 'line' && piece.kind === 'line') return 'apart';
  if (carrier.kind === 'line' && piece.kind === 'circle')
    return lineCirclePair(F, carrier, piece, ctx, true);
  if (carrier.kind === 'circle' && piece.kind === 'line')
    return lineCirclePair(F, piece, carrier, ctx, false);
  if (carrier.kind === 'circle' && piece.kind === 'circle') {
    if (isZeroVec(F, vSub(F, carrier.c, piece.c), ctx))
      return F.isZero(F.sub(carrier.r2, piece.r2), 'area', ctx) ? 'infinite' : 'apart';
    return circleCirclePair(F, carrier, piece, ctx);
  }
  return 'apart';
}

/** Line ∩ line of two full lines: the point, 'infinite' (coincident) or [] (parallel). */
function lineLine<T>(F: Field<T>, a: Line<T>, b: Line<T>, ctx: EvalContext): Raw<T> {
  const meets = parallelism(F, a, b, ctx);
  if (meets === 'coincident') return 'infinite';
  if (meets === 'parallel') return [];
  const t = F.div(vCross(F, vSub(F, b.p, a.p), b.d), vCross(F, a.d, b.d));
  return [{ at: { x: F.add(a.p.x, F.mul(a.d.x, t)), y: F.add(a.p.y, F.mul(a.d.y, t)) }, side: 0 }];
}

/** The position label of X measured from E with the pair's low-level reference. */
function labelFrom<T>(F: Field<T>, pair: Pair<T>, E: Vec<T>, X: Vec<T>, ctx: EvalContext): Side {
  const low = pair.low;
  let s;
  if (low.kind === 'along') {
    s = signNormalized(F, vDot(F, vSub(F, X, E), low.d), vDot(F, low.d, low.d), 'length', ctx);
  } else if (low.kind === 'orient') {
    const w = vSub(F, low.to, low.from);
    s = signNormalized(F, vCross(F, w, vSub(F, X, low.from)), vDot(F, w, w), 'length', ctx);
  } else return 0;
  return s === 1 || s === -1 ? s : 0;
}

/** The candidates of one piece on the full carrier (labels: position only). */
function rawOf<T>(
  F: Field<T>,
  carrier: Curve<T>,
  piece: Curve<T>,
  excluded: readonly Vec<T>[],
  ctx: EvalContext,
): Raw<T> {
  const [a, b] = [fullCurve(carrier), fullCurve(piece)];
  // One full curve: infinitely many only where the two ranges share a stretch (overlap.ts).
  const same = (): Raw<T> => {
    const s = shareStretch(F, carrier, piece, ctx);
    return s === true ? 'infinite' : s === false ? [] : s;
  };
  if (a.kind === 'line' && b.kind === 'line') {
    const r = lineLine(F, a, b, ctx);
    return r === 'infinite' ? same() : r;
  }
  const pair = pairOf(F, a, b, ctx);
  if (pair === 'infinite' || pair === 'apart') return pair === 'apart' ? [] : same();
  if ('kind' in pair) return pair;
  const E = excluded.find((X) => onCurve(F, X, a, ctx) && onCurve(F, X, b, ctx));
  if (E !== undefined && pair.other !== undefined) {
    const X = pair.other.point(E);
    if ('kind' in X) return X.kind === 'inexact' ? X : [];
    // E stays a candidate (its verdict: excluded), labelled opposite to the other point.
    if (sameVec(F, X, E, ctx)) return [{ at: E, side: 0 }];
    const side = labelFrom(F, pair, E, X, ctx);
    return [
      { at: X, side },
      { at: E, side: side === 1 ? -1 : side === -1 ? 1 : 0 },
    ];
  }
  const n = pair.count();
  if (typeof n !== 'number') return n.kind === 'inexact' ? n : [];
  return pair.list(n);
}

/** Why the candidate X is not a solution, or undefined; Inexact when a check needs an order. */
function verdict<T>(
  F: Field<T>,
  carrier: Curve<T>,
  piece: Curve<T>,
  locus: Locus<T>,
  X: Vec<T>,
  ctx: EvalContext,
): Undefined | Inexact | undefined {
  if (locus.excluded.some((E) => sameVec(F, X, E, ctx))) return undef(locus.excludedWhy);
  const p = within(F, piece, X, ctx);
  if (p === 'out') return undef(`not a solution: this branch of ${locus.what} has left its side`);
  if (p !== 'in') return p;
  const c = within(F, carrier, X, ctx);
  if (c === 'out') return undef(`no solution: this branch lies outside the ${curveName(carrier)}`);
  return c === 'in' ? undefined : c;
}

/**
 * How candidates are labelled: by their position (a one-piece locus), by their piece (two pieces
 * that each meet the carrier once: lines on a carrier line), or both (piece in side, position in
 * side2: the shape's alsoLow).
 */
export type Labels = 'position' | 'piece' | 'both';

/**
 * Every candidate of the locus on the carrier, labelled, with its verdict; 'infinite' when the
 * carrier is a piece; Inexact from any root or check that needs one.
 */
export function slotsOf<T>(
  F: Field<T>,
  carrier: Curve<T>,
  locus: Locus<T>,
  labels: Labels,
  ctx: EvalContext,
): Slots<T> | Inexact {
  const out: Slot<T>[] = [];
  const infinite: (1 | -1 | 0)[] = [];
  for (const piece of locus.pieces) {
    const raw = rawOf(F, carrier, piece.curve, locus.excluded, ctx);
    if (raw === 'infinite') {
      infinite.push(labels === 'position' ? 0 : piece.label);
      continue;
    }
    if (isInexact(raw)) return raw;
    if ('kind' in raw) continue;
    for (const c of raw) {
      const pos = c.side === 'measure' ? 0 : c.side;
      const cand: Cand<T> =
        labels === 'position'
          ? { at: c.at, side: pos }
          : labels === 'piece' || pos === 0
            ? { at: c.at, side: piece.label }
            : { at: c.at, side: piece.label, side2: pos };
      const bad = verdict(F, carrier, piece.curve, locus, c.at, ctx);
      if (isInexact(bad)) return bad;
      out.push(bad === undefined ? { cand } : { cand, bad });
    }
  }
  return { slots: out, infinite };
}

/**
 * Whether the call names a piece the carrier coincides with: a one-piece locus, or no low-level
 * selector naming a piece (near(B) among infinitely many), or the piece selector's sign.
 */
function namesInfinite<T>(
  shape: BranchShape,
  infinite: readonly (1 | -1 | 0)[],
  sels: readonly EvaluatedSelector<T>[],
): boolean {
  if (infinite.length === 0) return false;
  if (infinite.includes(0)) return true;
  const piece = sels.find((e) => {
    const k = e.selector.kind;
    return (
      (k === 'along' || k === 'orient') && !(shape.alsoLow !== undefined && k === shape.alsoLow)
    );
  });
  if (piece === undefined) return true;
  const sign =
    piece.selector.kind === 'along' || piece.selector.kind === 'orient' ? piece.selector.sign : 0;
  return infinite.includes(sign);
}

const COUNTS: readonly Count[] = [1, 2, 3, 4];

/** Whether a slot carries the labels the call's low-level selectors ask for. */
function matches<T>(shape: BranchShape, s: Slot<T>, sels: readonly EvaluatedSelector<T>[]) {
  return sels.every((e) => {
    const k = e.selector.kind;
    if (k !== 'along' && k !== 'orient') return true;
    const second = shape.alsoLow !== undefined && k === shape.alsoLow;
    const c = s.cand;
    const side = c.side === 'measure' ? 0 : second ? (c.side2 ?? 0) : c.side;
    return side === 0 || side === e.selector.sign;
  });
}

/**
 * The solution a call selects. Degenerate cases: the carrier is a piece → Undefined (infinitely
 * many); no solution → Undefined with the reason of the branch the low-level selectors name,
 * else "no point of the … satisfies …"; two solutions left → Undefined (ambiguous: add a
 * selector, from choose).
 */
export function chooseSolution<T>(
  F: Field<T>,
  shape: BranchShape,
  carrier: Curve<T>,
  locus: Locus<T>,
  labels: Labels,
  sels: readonly EvaluatedSelector<T>[],
  ctx: EvalContext,
): Value<T> {
  const all = slotsOf(F, carrier, locus, labels, ctx);
  if (isInexact(all)) return all;
  if (namesInfinite(shape, all.infinite, sels)) {
    // A piece that is an arc covers only part of a circle carrier: "on this branch".
    const part = all.infinite.includes(0) ? '' : ' on this branch';
    return undef(
      `infinitely many: every point of the ${curveName(carrier)}${part} satisfies ${locus.what}`,
    );
  }
  const slots = all.slots;
  const valid = slots.filter((s) => s.bad === undefined).map((s) => s.cand);
  const none = `no solution: no point of the ${curveName(carrier)} satisfies ${locus.what}`;
  const pair: Pair<T> = {
    shape,
    noun: 'solution',
    low: { kind: 'none' },
    ranged: true,
    count: () => COUNTS[Math.min(valid.length, 4) - 1] ?? undef(none),
    list: () => valid,
    output: (X) => pointOf(X.x, X.y),
  };
  const r = choose(F, pair, sels, ctx);
  if (r.kind !== 'undefined' || r.reason.startsWith('ambiguous')) return r;
  const lows = sels.some((e) => e.selector.kind === 'along' || e.selector.kind === 'orient');
  const named = lows ? slots.filter((s) => matches(shape, s, sels)) : slots;
  // A named branch is a solution that another selector removed: choose's reason stands.
  if (named.some((s) => s.bad === undefined)) return r;
  const reasons = named.flatMap((s) => (s.bad === undefined ? [] : [s.bad]));
  const ambiguous = reasons.find((b) => b.reason.startsWith('ambiguous'));
  if (ambiguous !== undefined) return ambiguous;
  const [first] = reasons;
  if (lows) return first ?? undef(`${none}: this branch does not meet the ${curveName(carrier)}`);
  return reasons.length === 1 && first !== undefined ? first : undef(none);
}
