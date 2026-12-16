/** Trace is a tool with two modes, preparing a set of targets and exploring a stored locus.
 * Configuration never mutates the geometry. Drawing several paths is one ordinary batch. */
import { sameConstruction } from '@geomira/kernel/construction-key';
import { findObject, type DocObject } from '@geomira/kernel/document';
import { call, ref } from '@geomira/kernel/expr';
import { driverKind, reverseTrace, tracePlan } from '@geomira/kernel/trace';
import type { Vec } from '@geomira/kernel/value';
import { applyEdit, type DocumentEdit } from './edit';
import { freshName } from './names';
import { selectionEdit } from './selection-actions';
import { done, refuse, type EditResult } from './result';
import type { EditorState, EditorEnv } from './state';
import { traceColour } from './trace-command';
import type { TraceSetup, TraceView } from './tool-state';
import { moveTrace } from './trace-position';
export { moveTrace, traceFraction } from './trace-position';
export { traceHints } from './trace-hints';

export const EMPTY_TRACE: TraceSetup = Object.freeze({
  targets: Object.freeze([]),
  driver: null,
  path: null,
  adding: false,
});

/** A completed or cancelled preview is observational. Preserve the redo stack too,
 * including when the user started the sweep immediately after undoing an edit. */
export function restoreTrace(state: EditorState, env: EditorEnv, original: TraceView): EditResult {
  const history = state.drag?.history;
  const v = state.toolState.trace;
  if (!history || state.tool !== 'trace' || !v || !('id' in v) || v.id !== original.id)
    return refuse(state, 'There is no active trace preview.');
  const result = applyEdit(state, { kind: 'dragCancel' }, env);
  if (!result.ok) return result;
  const toolState = { ...result.state.toolState, trace: original };
  return { ...result, state: { ...result.state, history, toolState } };
}

function canTarget(state: EditorState, id: number) {
  const v = state.values.values.get(id);
  return v?.kind === 'point' || v?.kind === 'line';
}
function canDrive(state: EditorState, id: number) {
  return driverKind(findObject(state.doc, id)) !== undefined;
}
function canCarry(state: EditorState, id: number) {
  const v = state.values.values.get(id);
  return v?.kind === 'line' || v?.kind === 'circle' || v?.kind === 'conic';
}
function isTrace(o: DocObject): boolean {
  return o.def.kind === 'call' && o.def.tool === 'trace';
}
export function traceOptions(state: EditorState) {
  // The condition solver's hidden path is an implementation detail. The named
  // point (and any explicit visible locus) remains available in the picker.
  const obs = state.doc.objects.filter(
    (o) => !(o.style.hidden && o.def.kind === 'call' && o.def.tool === 'condition_path'),
  );
  return {
    targets: obs.filter((o) => canTarget(state, o.id)),
    drivers: obs.filter((o) => driverKind(o) !== undefined),
    paths: obs.filter((o) => canCarry(state, o.id)),
    traces: obs.filter(isTrace),
  };
}

function configured(state: EditorState, trace: TraceSetup | TraceView): EditorState {
  return { ...state, selection: [], toolState: { ...state.toolState, trace } };
}

/** A single route for changing a field, selecting an existing trace and resetting the panel. */
export function configureTrace(state: EditorState, trace: TraceSetup | TraceView): EditResult {
  if (state.tool !== 'trace') return refuse(state, 'Select Trace first.');
  if ('id' in trace) {
    const obj = findObject(state.doc, trace.id);
    if (!obj || !isTrace(obj)) return refuse(state, 'Choose a saved trace.');
  } else {
    if (new Set(trace.targets).size !== trace.targets.length)
      return refuse(state, 'Choose each target only once.');
    if (!trace.targets.every((id) => canTarget(state, id)))
      return refuse(state, 'Choose a point or a line to trace.');
    if (trace.driver !== null && !canDrive(state, trace.driver))
      return refuse(state, 'Choose a glider or a free point.');
    if (trace.path !== null && !canCarry(state, trace.path))
      return refuse(state, 'Choose a line, circle, arc or conic as the path.');
  }
  return done(configured(state, trace));
}

/** Select points or lines first in Move. A final glider supplies the motion when present. */
export function traceSelection(state: EditorState): EditResult {
  const ids = state.selection;
  const first = ids[0],
    last = ids.at(-1);
  if (first === undefined) return done(state);
  const o = findObject(state.doc, first);
  if (o && isTrace(o)) return configureTrace(state, { id: first });
  const driver = ids.length > 1 && last !== undefined && canDrive(state, last) ? last : null;
  const targets = ids.filter((id) => id !== driver && canTarget(state, id));
  return configureTrace(state, { ...EMPTY_TRACE, targets, driver });
}

function needPath(s: EditorState, setup: TraceSetup): boolean {
  return setup.driver !== null && driverKind(findObject(s.doc, setup.driver)) === 'free';
}

/** Reuse the exact construction when present. Refuse the whole batch if any result fails. */
export function drawTraces(state: EditorState, env: EditorEnv): EditResult {
  const trace = state.toolState.trace;
  if (state.tool !== 'trace' || !trace || 'id' in trace || !trace.targets.length)
    return refuse(state, 'Choose a point or a line to trace.');
  const { targets, driver, path } = trace;
  if (driver === null) return refuse(state, 'Choose the moving point.');
  if (needPath(state, trace) && path === null)
    return refuse(state, 'Choose a path for the free point.');
  const edits: DocumentEdit[] = [];
  const names: string[] = [];
  const count = state.doc.objects.filter(isTrace).length;
  for (const id of targets) {
    const def = call('trace', [ref(id), ref(driver), ...(path === null ? [] : [ref(path)])]);
    const same = sameConstruction(state.doc, def, env.registry);
    if (same) {
      const reveal = selectionEdit(state, { kind: 'show' }, [same.id]);
      if (reveal.ok && reveal.edit.kind === 'batch') edits.push(...reveal.edit.edits);
      names.push(same.name);
      continue;
    }
    const name = freshName(state.doc, 'trace', names);
    const style = { color: traceColour(count + edits.length), width: 2.5 };
    edits.push({ kind: 'add', object: { name, def, style, layers: [state.activeLayer] } });
    names.push(name);
  }
  const result = edits.length
    ? applyEdit(state, { kind: 'batch', label: 'Draw traces', edits }, env)
    : done(state);
  if (!result.ok) return result;
  const objects = names.map((name) => result.state.doc.objects.find((o) => o.name === name));
  for (const o of objects) {
    const v = o && result.state.values.values.get(o.id);
    if (v?.kind !== 'trace')
      return refuse(
        state,
        v?.kind === 'undefined' || v?.kind === 'inexact' ? v.reason : 'This trace is unavailable.',
      );
  }
  const id = objects[0]?.id;
  if (id === undefined) return refuse(state, 'Choose a point or a line.');
  const next = { ...result, id, state: configured(result.state, { id }) };
  return edits.length
    ? next
    : { ...next, notice: 'This trace already exists. Opened the existing object.' };
}

/** Create an independent, styleable supporting figure linked to the live numerical fit. */
export function addTraceFit(state: EditorState, id: number, env: EditorEnv): EditResult {
  const v = state.values.values.get(id);
  if (v?.kind !== 'trace' || v.fit.kind === 'unclassified')
    return refuse(state, 'There is no reliable fit for this trace.');
  const k = v.fit.kind;
  const def = call('trace_fit', [ref(id), { kind: 'str', value: k }]);
  const same = sameConstruction(state.doc, def, env.registry);
  if (same) {
    const reveal = selectionEdit(state, { kind: 'show' }, [same.id]);
    if (reveal.ok) return applyEdit(state, reveal.edit, env);
    const result = done(state);
    return result.ok
      ? { ...result, notice: 'The fit is already drawn as ' + same.name + '.' }
      : result;
  }
  const name = freshName(state.doc, k === 'point' || k === 'line' || k === 'circle' ? k : 'conic');
  const style = { color: '#707784', dash: 'dashed' as const, width: 1.5, label: name };
  return applyEdit(
    state,
    { kind: 'add', object: { name, def, style, layers: [state.activeLayer] } },
    env,
  );
}

function reverse(state: EditorState, env: EditorEnv, id: number, at: Vec<number>): EditResult {
  const v = state.values.values.get(id);
  if (v?.kind !== 'trace') return refuse(state, 'Choose a visible trace.');
  if (v.fit.kind === 'point')
    return refuse(state, 'The trace appears fixed. Sweep the moving point to explore it.');
  const plan = tracePlan(state.doc, state.values, id);
  if (typeof plan === 'string') return refuse(state, plan);
  const choices = reverseTrace(plan, v, at, 12 / state.viewport.zoom, state.values.ctx.scale);
  const first = choices[0];
  if (!first)
    return refuse(state, 'No nearby configuration was found. Try another part of the trace.');
  return moveTrace(state, env, { id, solutions: choices.map((c) => c.t) }, first.t);
}

/** Picks from the drawing or Objects. While exploring, a click near the stroke reverses it. */
export function traceInput(
  state: EditorState,
  env: EditorEnv,
  ids: readonly number[],
  at?: Vec<number>,
  extend = false,
): EditResult {
  const trace = state.toolState.trace ?? EMPTY_TRACE;
  const selected = ids.find((id) => state.values.values.get(id)?.kind === 'trace');
  if ('id' in trace) {
    if (at && ids.includes(trace.id)) return reverse(state, env, trace.id, at);
    if (selected !== undefined) return configureTrace(state, { id: selected });
    return refuse(state, 'Click the trace, or choose New to trace another object.');
  }
  if (selected !== undefined && !trace.targets.length)
    return configureTrace(state, { id: selected });
  if (!trace.targets.length || trace.adding || extend) {
    const id = ids.find((x) => canTarget(state, x));
    if (id === undefined) return refuse(state, 'Choose a point or a line to trace.');
    return configureTrace(state, { ...trace, targets: [...trace.targets, id], adding: false });
  }
  if (needPath(state, trace) && trace.path === null) {
    const id = ids.find((x) => canCarry(state, x));
    if (id === undefined) return refuse(state, 'Choose a path for the free point.');
    return configureTrace(state, { ...trace, path: id });
  }
  const driver = ids.find((x) => canDrive(state, x));
  if (driver === undefined)
    return refuse(state, 'Choose a moving point. Use + to add another target.');
  return configureTrace(state, { ...trace, driver, path: null });
}
