/** A reverse lookup is one edit, while a sweep uses the existing coalesced drag protocol. */
import { positionLiteral } from '@geomira/kernel/condition';
import { findObject } from '@geomira/kernel/document';
import { call, type Expr } from '@geomira/kernel/expr';
import { tracePlan, type TracePlan } from '@geomira/kernel/trace';
import type { Vec } from '@geomira/kernel/value';
import { toNumber, tryToNumber } from '@geomira/num/rational';
import { dragDefinition } from './drag';
import { applyEdit } from './edit';
import { refuse, type EditResult } from './result';
import type { EditorEnv, EditorState } from './state';
import type { TraceView } from './tool-state';

/** Starting slider position for existing gliders, including stereo parameters and clipped arcs. */
export function traceFraction(state: EditorState, plan: TracePlan, preferred?: number): number {
  // The stored parameter identifies the visit even after undo, inside a gap,
  // or when two different visits coincide in the current configuration.
  if (plan.parameterDriver) {
    const def = findObject(state.doc, plan.driver)?.def;
    const t = def?.kind === 'call' ? def.args[1] : undefined;
    const saved = t?.kind === 'lit' ? tryToNumber(t.value) : undefined;
    if (saved !== undefined) return Math.max(0, Math.min(1, saved));
  }
  const d = state.values.values.get(plan.driver);
  if (d?.kind !== 'point') return 0;
  let min = Infinity,
    best = 0;
  const score = (t: number) => {
    const p = plan.position(t);
    if (!p) return Infinity;
    const gap = Math.hypot(d.x - p.x, d.y - p.y);
    if (gap < min) {
      min = gap;
      best = t;
    }
    return gap;
  };
  if (preferred !== undefined && score(preferred) * state.viewport.zoom <= 0.001) return preferred;
  for (let i = 0; i <= 64; i++) score(i / 64);
  let lo = Math.max(0, best - 1 / 64),
    hi = Math.min(1, best + 1 / 64);
  for (let i = 0; i < 23; i++) {
    const u = (2 * lo + hi) / 3,
      v = (lo + 2 * hi) / 3;
    if (score(u) < score(v)) hi = v;
    else lo = u;
  }
  return best;
}

function readable(def: Expr): Expr {
  if (def.kind !== 'call' || def.tool === 'condition_member') return def;
  return call(
    def.tool,
    def.args.map((a) => (a.kind === 'lit' ? positionLiteral(toNumber(a.value)) : a)),
    def.selectors,
  );
}

function placeDriver(
  state: EditorState,
  env: EditorEnv,
  id: number,
  to: Vec<number>,
  t: number,
): EditResult {
  if (state.drag) return applyEdit(state, { kind: 'dragMove', to, traceParameter: t }, env);
  const def = dragDefinition(state.doc, id, id, to, state.values, t);
  return typeof def === 'string'
    ? refuse(state, def)
    : applyEdit(state, { kind: 'redefine', id, def: readable(def) }, env);
}

/** Write just the moving point. Never replace the dependent target by a free point.
 * During playback an unavailable driver position is a gap, not a new definition. */
export function moveTrace(
  state: EditorState,
  env: EditorEnv,
  view: TraceView,
  t: number,
): EditResult {
  if (state.tool !== 'trace' || !Number.isFinite(t) || t < 0 || t > 1)
    return refuse(state, 'Select a position on the trace.');
  const plan = tracePlan(state.doc, state.values, view.id);
  if (typeof plan === 'string') return refuse(state, plan);
  const to = plan.position(t);
  if (!to || !Number.isFinite(to.x) || !Number.isFinite(to.y))
    return refuse(state, 'The moving point is undefined here.');
  const id = plan.driver;
  if (state.drag && (state.drag.id !== id || state.drag.part === 'label'))
    return refuse(state, 'Finish the other drag first.');
  const result = placeDriver(state, env, id, to, t);
  if (!result.ok) return result;
  const v = result.state.values.values.get(id);
  const name = findObject(state.doc, id)?.name ?? 'the moving point';
  if (v?.kind !== 'point' || Math.hypot(v.x - to.x, v.y - to.y) * state.viewport.zoom > 0.25)
    return refuse(state, 'Could not place ' + name + ' accurately at this position.');
  const toolState = { ...result.state.toolState, trace: { ...view, fraction: t } };
  return { ...result, state: { ...result.state, toolState } };
}
