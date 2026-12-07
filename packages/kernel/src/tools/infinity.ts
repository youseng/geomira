/**
 * The line at infinity as an object (ADR-0086): the tool `line_at_infinity()`, and what the
 * line at infinity ℓ∞ does in `intersect`, `polar` and `pole`.
 *   - ℓ∞ ∩ a full line → the line's point at infinity (its direction and flag); ℓ∞ ∩ a segment or
 *     ray → Undefined (no point at infinity is on them); ℓ∞ ∩ ℓ∞ → Undefined (the same line).
 *   - ℓ∞ ∩ a circle → Undefined: a circle meets ℓ∞ only at the two circular points, which are
 *     not real.
 *   - ℓ∞ ∩ a conic → the conic's real points at infinity, the directions d with
 *     q(d) = a·dx² + 2b·dx·dy + c·dy² = 0: an ellipse has none (Undefined); a parabola one, its
 *     axis direction (ℓ∞ is tangent there: the double point, no selector needed); a hyperbola
 *     two, its asymptotic directions, told apart by `orient(±)` or `other(X∞)`. With Δ = b² − ac
 *     and t = √Δ, the directions are (c, −b ± t) (or (−b ± t, a) when |a| > |c|); `orient(+)` is
 *     the direction u with cross(u, v)·uᵀA·v > 0 (v the other, A the quadratic part): this is
 *     (c, −b + t), and (−b − t, a) (both computed, so the label never depends on the formula).
 *     The label is invariant under rotations and translations and flips under a reflection, as
 *     every `orient(±)` does (SPEC §7). Square roots: the candidates are radical (Inexact over Q
 *     unless Δ is a square; mod p: Inexact).
 * Degenerate cases are in INFINITY_DEGENERATE (each a test).
 */
import type { Field } from '@geomira/num/field';
import { parabolaSign } from '../conic-type';
import { coeffsOf, conicProblem } from '../conic';
import { isZeroNormalized, isZeroVec, vCross, vDot, vRot90, vScale } from '../geom';
import type { EvaluatedSelector } from '../selector';
import type { BranchShape, EvalContext, ToolSpec } from '../tool';
import { undef, type Conic, type IdealPoint, type Line, type Value, type Vec } from '../value';
import { badArgs, degenerateCircle, degenerateLine } from './args';
import { conicCentre } from './conic-lines';
import { isFull } from './parallel-lines';

/** The branch shape of ℓ∞ ∩ conic: two asymptotic directions, orient(±) or other(X∞). */
export const INFINITY_CONIC: BranchShape = {
  candidates: 2,
  low: 'orient',
  other: true,
  describe: 'the line at infinity ∩ conic',
};

/** ℓ∞ ∩ a line, a circle or ℓ∞: at most one candidate. */
export const INFINITY_CURVE: BranchShape = {
  candidates: 1,
  low: 'none',
  other: false,
  describe: 'the line at infinity ∩ line',
};

/** line_at_infinity(): the line at infinity. Degenerate: none. */
function lineAtInfinity<T>(_F: Field<T>, args: readonly Value<T>[]): Value<T> {
  return args.length === 0 ? { kind: 'ideal_line' } : badArgs('line_at_infinity');
}

function ideal<T>(d: Vec<T>, chiral: boolean): IdealPoint<T> {
  return { kind: 'ideal_point', d, chiral };
}

/** The real points at infinity of a conic, with orient(+) first; or the reason there are none. */
export function conicAtInfinity<T>(
  F: Field<T>,
  k: Conic<T>,
  ctx: EvalContext,
): readonly IdealPoint<T>[] | Value<T> {
  const bad = conicProblem(F, k, ctx);
  if (bad !== undefined) return bad;
  const q = coeffsOf(k);
  const [a, b, c] = [q[0], q[1], q[2]];
  const s = parabolaSign(F, q, ctx);
  if (s === 'ambiguous') return undef('ambiguous: the conic is within the band of a parabola');
  if (s === 1) return undef('no intersection: an ellipse has no real points at infinity');
  if (s === 0 || (s === 'none' && F.eq(F.sub(F.mul(b, b), F.mul(a, c)), F.zero))) {
    // A parabola: the null direction of the quadratic part, its axis.
    const d = longer(F, { x: b, y: F.neg(a) }, { x: c, y: F.neg(b) });
    return [ideal(d, false)];
  }
  const t = F.sqrt(F.sub(F.mul(b, b), F.mul(a, c)));
  if (typeof t === 'object' && t !== null && 'kind' in t) return t;
  // Each root has two parallel forms, (−b ∓ t, a) and (c, −b ± t); one of them can vanish
  // (xy = 1: a = c = 0), so the longer is kept.
  const [nb, m] = [F.neg(b), F.neg(t)];
  const plus = longer(F, { x: F.add(nb, m), y: a }, { x: c, y: F.add(nb, t) });
  const minus = longer(F, { x: F.add(nb, t), y: a }, { x: c, y: F.add(nb, m) });
  return [ideal(plus, false), ideal(minus, false)];
}

/** The longer of two parallel vectors (exact fields: the first unless it is zero). */
function longer<T>(F: Field<T>, u: Vec<T>, v: Vec<T>): Vec<T> {
  if (F.kind === 'float') return F.toNumber(vDot(F, u, u)) >= F.toNumber(vDot(F, v, v)) ? u : v;
  return F.eq(u.x, F.zero) && F.eq(u.y, F.zero) ? v : u;
}

/** Whether two ideal points are the same (their directions parallel within EPS), or ambiguous. */
function sameIdeal<T>(F: Field<T>, u: Vec<T>, v: Vec<T>, ctx: EvalContext): boolean | 'ambiguous' {
  const nn = F.mul(vDot(F, u, u), vDot(F, v, v));
  const x = vCross(F, u, v);
  if (F.kind === 'modp') return F.eq(x, F.zero);
  if (isZeroNormalized(F, x, nn, 'dimensionless', ctx)) return true;
  const s = F.sign(x, 'dimensionless', ctx);
  return s === 'ambiguous' ? 'ambiguous' : false;
}

/** The selection among the points at infinity of a conic (see the module comment). */
function chooseIdeal<T>(
  F: Field<T>,
  cands: readonly IdealPoint<T>[],
  selectors: readonly EvaluatedSelector<T>[],
  ctx: EvalContext,
): Value<T> {
  let left: readonly IdealPoint<T>[] = cands;
  for (const s of selectors) {
    const sel = s.selector;
    if (sel.kind === 'orient') {
      const want = cands.length === 1 ? cands[0] : cands[sel.sign === 1 ? 0 : 1];
      left = left.filter((p) => p === want);
    } else if (sel.kind === 'other') {
      const P = s.args[0];
      if (P?.kind !== 'ideal_point')
        return undef(`${s.text}: on the line at infinity, other(·) names a point at infinity`);
      const at = cands.map((c) => sameIdeal(F, c.d, P.d, ctx));
      if (at.includes('ambiguous')) return undef(`ambiguous: ${s.text} within the band`);
      if (!at.includes(true)) return undef(`${s.text}: the point is not on both objects`);
      const keep = cands.length === 1 ? cands : cands.filter((_, i) => at[i] !== true);
      left = left.filter((p) => keep.includes(p));
    } else {
      return undef(`${s.text} does not apply to points at infinity: use orient(±) or other(X)`);
    }
  }
  const [first] = left;
  if (first === undefined) return undef('no intersection satisfies the selectors');
  return left.length === 1 ? first : undef('ambiguous: add a selector, orient(+) or orient(−)');
}

/** What ℓ∞ meets in the other argument, or undefined when no argument is ℓ∞. */
export function infinityMeet<T>(
  F: Field<T>,
  args: readonly Value<T>[],
  ctx: EvalContext,
  selectors: readonly EvaluatedSelector<T>[],
): Value<T> | undefined {
  if (args.length !== 2) return undefined;
  const [x, y] = args;
  const other = x?.kind === 'ideal_line' ? y : y?.kind === 'ideal_line' ? x : undefined;
  if (other === undefined) return undefined;
  if (other.kind === 'ideal_line') return undef('coincident lines: both are the line at infinity');
  if (other.kind === 'line') return lineAtInfinityMeet(F, other, selectors, ctx);
  if (other.kind === 'circle')
    return (
      degenerateCircle(F, other, ctx) ??
      undef('no intersection: a circle meets the line at infinity only at two non-real points')
    );
  if (other.kind !== 'conic') return undefined;
  const c = conicAtInfinity(F, other, ctx);
  return 'kind' in c ? c : chooseIdeal(F, c, selectors, ctx);
}

function lineAtInfinityMeet<T>(
  F: Field<T>,
  l: Line<T>,
  selectors: readonly EvaluatedSelector<T>[],
  ctx: EvalContext,
): Value<T> {
  const bad = degenerateLine(F, l, ctx);
  if (bad !== undefined) return bad;
  if (selectors.length > 0) return undef('the line at infinity ∩ a line takes no selector');
  return isFull(l) ? ideal(l.d, l.chiral) : undef('a segment or ray contains no point at infinity');
}

/** The candidates of intersect with ℓ∞ (empty when there are none or no argument is ℓ∞). */
export function infinityCandidates<T>(
  F: Field<T>,
  args: readonly Value<T>[],
  ctx: EvalContext,
): readonly Value<T>[] | undefined {
  const [x, y] = args;
  if (args.length !== 2 || (x?.kind !== 'ideal_line' && y?.kind !== 'ideal_line')) return undefined;
  const k = x?.kind === 'conic' ? x : y?.kind === 'conic' ? y : undefined;
  if (k === undefined) {
    const v = infinityMeet(F, args, ctx, []);
    return v === undefined || v.kind === 'undefined' || v.kind === 'inexact' ? [] : [v];
  }
  const c = conicAtInfinity(F, k, ctx);
  return 'kind' in c ? [] : c;
}

/**
 * polar(X∞, c) of a point at infinity of direction d: for a circle, the diameter perpendicular
 * to d (through the centre with direction rot90(d), d's flag toggled); for a conic, the line with
 * covector M·(d, 0) = (A·d, (d, e)·d), the diameter conjugate to d. Degenerate: A·d zero (a
 * parabola's axis direction: X∞ is on the conic and its polar, the tangent there, is the line at
 * infinity) → the line at infinity.
 */
export function idealPolar<T>(
  F: Field<T>,
  X: IdealPoint<T>,
  curve: Value<T>,
  ctx: EvalContext,
): Value<T> {
  if (curve.kind === 'circle') {
    const bad = degenerateCircle(F, curve, ctx);
    if (bad !== undefined) return bad;
    return { kind: 'line', p: curve.c, d: vRot90(F, X.d), lo: null, hi: null, chiral: !X.chiral };
  }
  if (curve.kind !== 'conic') return undef('polar(X, c) needs a circle or a conic');
  const bad = conicProblem(F, curve, ctx);
  if (bad !== undefined) return bad;
  const q = coeffsOf(curve);
  const [a, b, c, dd, e] = [q[0], q[1], q[2], q[3], q[4]];
  const g = {
    x: F.add(F.mul(a, X.d.x), F.mul(b, X.d.y)),
    y: F.add(F.mul(b, X.d.x), F.mul(c, X.d.y)),
  };
  const h = F.add(F.mul(dd, X.d.x), F.mul(e, X.d.y));
  const norm = F.mul(
    F.add(F.add(F.mul(a, a), F.mul(F.add(b, b), b)), F.mul(c, c)),
    vDot(F, X.d, X.d),
  );
  if (
    F.kind === 'modp'
      ? isZeroVec(F, g, ctx)
      : isZeroNormalized(F, vDot(F, g, g), F.mul(norm, norm), 'dimensionless', ctx)
  )
    return { kind: 'ideal_line' };
  const p = vScale(F, g, F.div(F.neg(h), vDot(F, g, g)));
  return { kind: 'line', p, d: vRot90(F, g), lo: null, hi: null, chiral: !X.chiral };
}

/** pole(ℓ∞, c): the centre of a circle (a point); of a conic, conic_center's value. */
export function infinityPole<T>(F: Field<T>, curve: Value<T>, ctx: EvalContext): Value<T> {
  if (curve.kind === 'conic') return conicCentre(F, curve, ctx);
  if (curve.kind !== 'circle') return undef('pole(l, c) needs a circle or a conic');
  return degenerateCircle(F, curve, ctx) ?? { kind: 'point', x: curve.c.x, y: curve.c.y };
}

export const INFINITY_DEGENERATE: readonly string[] = [
  'the line at infinity ∩ a segment or ray → Undefined (no point at infinity is on them)',
  'the line at infinity ∩ the line at infinity → Undefined (the same line)',
  'the line at infinity ∩ a circle → Undefined (the circular points are not real)',
  'the line at infinity ∩ an ellipse → Undefined (no real points at infinity)',
  'the line at infinity ∩ a parabola → the point at infinity of its axis (the double point)',
  'the line at infinity ∩ a hyperbola → its two asymptotic directions, orient(±) or other(X)',
  'the line at infinity ∩ a conic within the band of a parabola → Undefined (ambiguous)',
  'the line at infinity ∩ a conic: near, far_from and the filters → Undefined (they judge positions)',
];

export const INFINITY_TOOLS: readonly ToolSpec[] = [
  {
    id: 'line_at_infinity',
    name: 'line_at_infinity',
    family: 'lines',
    signatures: [{ params: [], output: ['ideal_line'] }],
    outputKinds: ['ideal_line'],
    compute: lineAtInfinity,
    degenerate: [],
    export: 'numeric',
    doc: 'line_at_infinity(): the line at infinity, which holds every point at infinity. It is never drawn; it is listed in Objects and can be picked there, joined, intersected and mapped (ADR-0086).',
    examples: [{ args: [] }],
  },
];
