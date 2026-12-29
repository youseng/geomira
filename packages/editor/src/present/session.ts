import type { Viewport } from '@geomira/kernel/document';
import { strokeProblem, type InkStroke } from '@geomira/kernel/ink';
import { sceneBounds } from '@geomira/scene/bounds';
import type { Rect } from '@geomira/scene/viewport';
import { assertNever } from '@geomira/num/assert';
import { applyEdit, type Edit } from '../edit';
import { parameterRows } from '../parameters';
import { EMPTY_HISTORY } from '../history';
import { viewportProblem } from '../result';
import type { EditorEnv, EditorState } from '../state';
import { idleTool } from '../tool-state';
import { selectedPreview, selectedView } from '../views';
import { presentDocument, presentScene, stepCount } from './projection';

export type PresentTool = 'move' | 'pen' | 'laser' | 'focus';

export interface PresentSession {
  readonly baseline: EditorState;
  readonly live: EditorState;
  readonly step: number;
  /** Null follows the step. Fit holds world bounds at the time of the press so
   * each screen can frame them independently without following the next drag. */
  readonly camera: {
    readonly bounds?: Rect | null;
    readonly manual?: { readonly cx: number; readonly cy: number; readonly ratio: number };
  } | null;
  readonly ink: readonly InkStroke[];
  readonly tool: PresentTool;
  readonly focus: readonly number[];
  readonly blank: boolean;
  readonly showSaved: boolean;
  readonly showGhost: boolean;
  /** The drawing immediately before the last drag. Always projected against the current view. */
  readonly ghost: EditorState | null;
  /** Only retained while dragging, so cancellation restores the previous comparison. */
  readonly ghostBeforeDrag: EditorState | null;
}

export type PresentAction =
  | { readonly kind: 'next' }
  | { readonly kind: 'back' }
  | { readonly kind: 'step'; readonly step: number }
  | { readonly kind: 'reset' }
  | { readonly kind: 'parameter'; readonly id: number; readonly value: string }
  | { readonly kind: 'edit'; readonly edit: Edit }
  | { readonly kind: 'tool'; readonly tool: PresentTool }
  | { readonly kind: 'ink'; readonly stroke: InkStroke }
  | { readonly kind: 'undoInk' }
  | { readonly kind: 'clearInk' }
  | { readonly kind: 'focus'; readonly id: number }
  | { readonly kind: 'clearFocus' }
  | { readonly kind: 'blank' }
  | { readonly kind: 'showSaved'; readonly value: boolean }
  | { readonly kind: 'showGhost'; readonly value: boolean }
  | { readonly kind: 'fit' }
  | { readonly kind: 'homeCamera' }
  | { readonly kind: 'framing'; readonly viewport: Viewport };

function fresh(baseline: EditorState, step: number): EditorState {
  return {
    ...baseline,
    history: EMPTY_HISTORY,
    log: [],
    selection: [],
    hover: null,
    drag: null,
    tool: 'move',
    toolState: idleTool(),
    viewport: baseline.doc.views[step]?.viewport ?? baseline.viewport,
  };
}

export function startPresent(baseline: EditorState, index?: number): PresentSession {
  // Pan and zoom live outside document history. Match what is on the canvas on entry.
  const current = { ...baseline, doc: { ...baseline.doc, viewport: baseline.viewport } };
  // Legacy view shortcuts can intentionally leave extra layers visible. Keep an
  // explicit choice in that case, but never infer a question from a partial match.
  const name =
    selectedPreview(current) ??
    (current.activeView === selectedView(current) ? current.activeView : undefined);
  const i = index ?? baseline.doc.views.findIndex((v) => v.name === name);
  const step = Number.isInteger(i) && i >= 0 && i < stepCount(baseline.doc) ? i : 0;
  return {
    baseline,
    live: fresh(baseline, step),
    step,
    camera: null,
    ink: [],
    tool: 'move',
    focus: [],
    blank: false,
    showSaved: false,
    showGhost: false,
    ghost: null,
    ghostBeforeDrag: null,
  };
}

export function canReset(s: PresentSession): boolean {
  return (
    s.live.doc !== s.baseline.doc ||
    s.camera !== null ||
    s.ink.length > 0 ||
    s.focus.length > 0 ||
    s.live.drag !== null ||
    s.ghost !== null
  );
}

function visible(s: PresentSession, id: number): boolean {
  return presentScene(s.live, s.step).primitives.some((p) => p.id === id);
}

/** Only controls on the current drawing are available in the board menu. */
export function boardParameters(s: PresentSession) {
  const doc = presentDocument(s.live.doc, s.step);
  return parameterRows(s.live, s.baseline.doc).filter((row) => {
    const o = doc.objects.find((item) => item.id === row.id);
    if (!o || o.style.hidden || o.style.opacity === 0) return false;
    const layer = doc.layers
      .filter((l) => l.visible && o.layers.includes(l.id))
      .sort((a, b) => a.order - b.order)
      .at(-1);
    return layer !== undefined && layer.opacity > 0;
  });
}

/** Keep the board edit whitelist closed to arbitrary redefinitions. */
function changeParameter(s: PresentSession, id: number, value: string, env: EditorEnv) {
  if (s.live.drag || !boardParameters(s).some((p) => p.id === id)) return s;
  const result = applyEdit(s.live, { kind: 'liveParameter', id, value, session: 'start' }, env);
  if (!result.ok || result.state.doc === s.live.doc) return s;
  return { ...s, live: { ...result.state, log: [], history: EMPTY_HISTORY } };
}

/** The sole path from shared canvas gestures to applyEdit. Unknown edits fail closed. */
function applyBoardEdit(s: PresentSession, e: Edit, env: EditorEnv): PresentSession {
  if (
    e.kind !== 'dragStart' &&
    e.kind !== 'dragMove' &&
    e.kind !== 'dragEnd' &&
    e.kind !== 'dragCancel' &&
    e.kind !== 'viewport' &&
    e.kind !== 'hover'
  )
    return s;
  if (e.kind === 'dragStart' && (s.tool !== 'move' || e.part === 'label' || !visible(s, e.id)))
    return s;
  if (e.kind === 'dragMove' && (!Number.isFinite(e.to.x) || !Number.isFinite(e.to.y))) return s;
  const result = applyEdit(s.live, e, env);
  if (!result.ok) return s;
  // Keep only the current drag's temporary history. Never feed editor diagnostics or undo.
  const live = {
    ...result.state,
    log: [],
    history: result.state.drag ? result.state.history : EMPTY_HISTORY,
  };
  if (e.kind === 'viewport') {
    // Share a world centre and relative zoom. Each surface has a different
    // logical size, so copying the teacher's pixels per unit can invert a zoom.
    const { cx, cy, zoom } = live.viewport;
    const ratio = (s.camera?.manual?.ratio ?? 1) * (zoom / s.live.viewport.zoom);
    return { ...s, live, camera: { ...s.camera, manual: { cx, cy, ratio } } };
  }
  if (e.kind === 'dragMove' && !s.live.drag?.moved && live.drag?.moved)
    return {
      ...s,
      live,
      ghost: { ...s.live, drag: null, history: EMPTY_HISTORY },
      ghostBeforeDrag: s.ghost,
    };
  if (e.kind === 'dragCancel' && s.live.drag?.moved)
    return { ...s, live, ghost: s.ghostBeforeDrag, ghostBeforeDrag: null };
  if (e.kind === 'dragEnd') return { ...s, live, ghostBeforeDrag: null };
  return { ...s, live };
}

function finish(s: PresentSession, env: EditorEnv): PresentSession {
  return s.live.drag ? applyBoardEdit(s, { kind: 'dragEnd' }, env) : s;
}

function go(s: PresentSession, step: number, env: EditorEnv): PresentSession {
  if (!Number.isInteger(step) || step < 0 || step >= stepCount(s.baseline.doc) || step === s.step)
    return s;
  const done = finish(s, env);
  const viewport = s.baseline.doc.views[step]?.viewport ?? s.baseline.viewport;
  return {
    ...done,
    step,
    live: { ...done.live, hover: null, viewport },
    camera: null,
    ink: [],
    focus: [],
  };
}

function toggleFocus(s: PresentSession, id: number): PresentSession {
  if (s.tool !== 'focus' || !visible(s, id)) return s;
  const focus = s.focus.includes(id) ? s.focus.filter((i) => i !== id) : [...s.focus, id];
  return { ...s, focus };
}

const ACTIONS = Object.freeze({
  next: true,
  back: true,
  step: true,
  reset: true,
  edit: true,
  parameter: true,
  tool: true,
  ink: true,
  undoInk: true,
  clearInk: true,
  focus: true,
  clearFocus: true,
  blank: true,
  showSaved: true,
  showGhost: true,
  fit: true,
  homeCamera: true,
  framing: true,
} satisfies Record<PresentAction['kind'], true>);

/** A refusal, a repeated boundary action or an unknown command keeps session identity. */
export function presentAction(s: PresentSession, a: PresentAction, env: EditorEnv): PresentSession {
  if (!Object.hasOwn(ACTIONS, a.kind) || (s.blank && a.kind !== 'blank')) return s;
  switch (a.kind) {
    case 'parameter':
      return changeParameter(s, a.id, a.value, env);
    case 'edit':
      return applyBoardEdit(s, a.edit, env);
    case 'next':
      return go(s, s.step + 1, env);
    case 'back':
      return go(s, s.step - 1, env);
    case 'step':
      return go(s, a.step, env);
    case 'reset':
      return canReset(s)
        ? {
            ...s,
            live: fresh(s.baseline, s.step),
            camera: null,
            ink: [],
            focus: [],
            ghost: null,
            ghostBeforeDrag: null,
          }
        : s;
    case 'tool':
      return s.tool === a.tool || !['move', 'pen', 'laser', 'focus'].includes(a.tool)
        ? s
        : { ...finish(s, env), tool: a.tool };
    case 'blank':
      return { ...finish(s, env), blank: !s.blank };
    case 'ink':
      return strokeProblem(a.stroke, s.ink) ? s : { ...s, ink: [...s.ink, a.stroke] };
    case 'undoInk':
      return s.ink.length ? { ...s, ink: s.ink.slice(0, -1) } : s;
    case 'clearInk':
      return s.ink.length ? { ...s, ink: [] } : s;
    case 'focus':
      return toggleFocus(s, a.id);
    case 'clearFocus':
      return s.focus.length ? { ...s, focus: [] } : s;
    case 'showSaved':
      return s.showSaved === a.value ? s : { ...s, showSaved: a.value };
    case 'showGhost':
      return s.showGhost === a.value ? s : { ...s, showGhost: a.value };
    case 'fit':
      return { ...s, camera: { bounds: sceneBounds(presentScene(s.live, s.step, s.showSaved)) } };
    case 'homeCamera':
      return s.camera ? { ...s, camera: null } : s;
    case 'framing':
      return framing(s, a.viewport);
    default:
      return assertNever(a, 'presentation action');
  }
}

/** Publish a measured step frame for gestures without turning it into a manual override. */
function framing(s: PresentSession, v: Viewport): PresentSession {
  if (viewportProblem(v)) return s;
  const { cx, cy, zoom } = s.live.viewport;
  if (v.cx === cx && v.cy === cy && v.zoom === zoom) return s;
  return { ...s, live: { ...s.live, viewport: v } };
}
