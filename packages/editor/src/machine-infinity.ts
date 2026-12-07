/**
 * The Intersection tool at infinity: two parallel lines meet at their point at infinity
 * (ADR-0042, added and selected, as it is not drawn), and the line at infinity picked in the
 * objects panel (ADR-0086) meets a line at its point at infinity, a parabola at the point at
 * infinity of its axis and a hyperbola at its two asymptotic directions, written
 * intersect(ℓ∞, k, orient(+)) and intersect(ℓ∞, k, orient(−)) in ONE batch. Degenerate cases:
 * a circle, an ellipse, a segment or ray, the line at infinity twice → refused with the
 * kernel's reason; points that exist already are reused (add's construction check).
 */
import { call, ref, type Expr } from '@geomira/kernel/expr';
import type { Value } from '@geomira/kernel/value';
import { FloatField } from '@geomira/num/float-field';
import { applyEdit } from './edit';
import { refuse, type EditResult } from './result';
import type { EditorEnv, EditorState } from './state';

type Put = (state: EditorState, defs: readonly Expr[]) => EditResult;

/** The result with the made point selected and the notice in front. */
function selected(r: EditResult, notice: string, env: EditorEnv): EditResult {
  if (!r.ok || r.id === undefined) return r;
  const sel = applyEdit(r.state, { kind: 'select', ids: [r.id], mode: 'replace' }, env);
  if (!sel.ok) return r;
  return {
    ...r,
    state: sel.state,
    notice: r.notice === undefined ? notice : `${notice}; ${r.notice}`,
  };
}

/**
 * The common point at infinity of two parallel lines: added, selected (the Objects panel shows
 * it, as it is not drawn), with the notice "point at infinity, direction of l".
 */
export function atInfinity(
  state: EditorState,
  a: number,
  b: number,
  env: EditorEnv,
  put: Put,
): EditResult {
  const r = put(state, [call('intersect', [ref(a), ref(b)])]);
  const l = state.doc.objects.find((o) => o.id === a)?.name ?? 'the lines';
  return selected(r, `point at infinity, direction of ${l}`, env);
}

/**
 * The intersections of the line at infinity with the other pick (module comment), or
 * undefined when neither pick is the line at infinity.
 */
export function infinityIntersections(
  state: EditorState,
  a: number,
  b: number,
  vals: readonly [Value<number>, Value<number>],
  env: EditorEnv,
  put: Put,
): EditResult | undefined {
  if (vals[0].kind !== 'ideal_line' && vals[1].kind !== 'ideal_line') return undefined;
  const spec = env.registry.get('intersect');
  if (spec === undefined) return refuse(state, 'there is no intersect tool');
  const cands = spec.candidates?.(FloatField, vals, state.values.ctx) ?? [];
  const ideal = cands.filter((v) => v.kind === 'ideal_point');
  if (ideal.length === 0) {
    const why = spec.compute(FloatField, vals, state.values.ctx);
    const reason = why.kind === 'undefined' || why.kind === 'inexact' ? why.reason : undefined;
    return refuse(state, reason ?? 'the curves do not meet here');
  }
  const args = [ref(a), ref(b)];
  const defs =
    ideal.length === 1
      ? [call('intersect', args)]
      : ([1, -1] as const).map((sign) => call('intersect', args, [{ kind: 'orient', sign }]));
  const r = put(state, defs);
  const names = defs.length === 1 ? 'a point' : 'two points';
  return r.ok ? { ...r, notice: r.notice ?? `${names} at infinity (in the objects panel)` } : r;
}
