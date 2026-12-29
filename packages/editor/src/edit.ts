/**
 * applyEdit (SPEC §12): EVERY change of the editor's state is an Edit applied here. It is
 * TOTAL: it never throws, and an edit that cannot apply returns a refusal with the reason
 * and the state unchanged (the very same object). Document edits are the kernel's DocEdits
 * (applyDocEdit: invariants and derived-layer sync kept, law L7, L13), claims and
 * assumptions (packages/claims' checks), the whole text (lang's parseInto: ids kept, styles
 * exactly the text's, ADR-0009 decision 22), the document's @viewport, drags (drag.ts) and
 * batches; each is ONE history entry, a drag gesture included (coalesced). Undo and redo
 * restore documents exactly (law L6). UI edits (selection, hover, viewport, active layer,
 * tool) change no document and are outside history.
 */
import { strokeProblem, type InkStroke } from '@geomira/kernel/ink';
import type { Document } from '@geomira/kernel/document';
import { findObject } from '@geomira/kernel/document';
import { applyDocEdit, type DocEdit } from '@geomira/kernel/doc-edit';
import { NO_REMOVAL, mergeRemovals } from '@geomira/kernel/derived-edit';
import type { Removal } from '@geomira/kernel/edit';
import type { Diagnostic } from '@geomira/lang/diagnostic';
import { assertNever } from '@geomira/num/assert';
import { addAssumption, addClaim, removeAssumption, removeClaim, renameClaim } from './claim-edit';
import { dependentsProblem } from './checks';
import { textProblem, type DocumentEdit } from './document-edit';
import { dragEdit, type DragEdit } from './drag-edit';
import { record, redo, undo } from './history';
import { textStep, typingCommit, type ReplaceText } from './text-edit';
import { textComments } from './comments';
import { textBoxStep, type TextBoxEdit } from './text-box';
import { dropCreated, liveCommit, type LiveStyle, type LiveView } from './live-style';
import { parameterChange, type LiveParameter } from './parameters';
import { lockedChange } from './locked';
import { textOrder } from './order';
import { appendLog, isUiEntry } from './log';
import { envFor, withDocument, type EditorEnv, type EditorState } from './state';
import { refuse, viewportProblem, type EditResult } from './result';
import { uiEdit, type UiEdit } from './ui-edit';

export type { EditResult } from './result';

export type { DocumentEdit } from './document-edit';

export type Edit =
  | DocumentEdit
  | { readonly kind: 'batch'; readonly label: string; readonly edits: readonly DocumentEdit[] }
  | DragEdit
  | { readonly kind: 'undo' }
  | { readonly kind: 'redo' }
  /** The style card's live edit: applied at once, coalesced per control (ADR-0063). */
  | LiveStyle
  | LiveView
  | LiveParameter
  /** The text box's creation and typing, coalesced like LiveStyle (ADR-0085). */
  | TextBoxEdit
  | UiEdit;

/** One document step: the new document and what it removed and added. */
type Step =
  | {
      readonly ok: true;
      readonly doc: Document;
      readonly removed: Removal;
      readonly added: readonly number[];
      readonly id?: number;
      readonly layerId?: string;
    }
  | { readonly ok: false; readonly error: string; readonly diagnostics?: readonly Diagnostic[] };

function plain(r: { ok: true; doc: Document; id?: number } | Extract<Step, { ok: false }>): Step {
  if (!r.ok) return r;
  return r.id === undefined
    ? { ok: true, doc: r.doc, removed: NO_REMOVAL, added: [] }
    : { ok: true, doc: r.doc, removed: NO_REMOVAL, added: [], id: r.id };
}

/** A kernel DocEdit through applyDocEdit (invariants and derived layers kept). */
function kernelStep(doc: Document, e: DocEdit, env: EditorEnv): Step {
  const r = applyDocEdit(doc, env.registry, e);
  if (!r.ok) return r;
  const extra = {
    ...(r.id === undefined ? {} : { id: r.id }),
    ...(r.layerId === undefined ? {} : { layerId: r.layerId }),
  };
  return { ok: true, doc: r.doc, removed: r.removed, added: r.added, ...extra };
}

function addStroke(doc: Document, stroke: InkStroke): Step {
  const strokes = doc.strokes ?? [];
  const error = strokeProblem(stroke, strokes);
  return error
    ? { ok: false, error }
    : plain({ ok: true, doc: { ...doc, strokes: [...strokes, stroke] } });
}

/** The step of one document edit (no state, no history). */
function docStep(doc: Document, e: DocumentEdit, env: EditorEnv): Step {
  const problem = textProblem(doc, e, env.registry);
  if (problem !== undefined) return { ok: false, error: problem };
  switch (e.kind) {
    case 'redefine': {
      const r = kernelStep(doc, e, env);
      const p = r.ok ? dependentsProblem(r.doc, [e.id], env.registry) : undefined;
      return p === undefined ? r : { ok: false, error: p };
    }
    case 'add':
    case 'remove':
    case 'rename':
    case 'style':
    case 'setLayers':
    case 'move':
    case 'addLayer':
    case 'updateLayer':
    case 'removeLayer':
    case 'addDerivedLayer':
    case 'updateRule':
    case 'removeRule':
    case 'updateView':
    case 'moveView':
    case 'duplicateView':
    case 'addView':
    case 'applyView':
    case 'removeView':
    case 'renameView':
    case 'setCommand':
    case 'removeCommand':
    case 'expandCommand':
      return kernelStep(doc, e, env);
    case 'addClaim':
      return plain(addClaim(doc, e.claim));
    case 'removeClaim':
      return plain(removeClaim(doc, e.id));
    case 'renameClaim':
      return plain(renameClaim(doc, e.id, e.name));
    case 'addAssumption':
      return plain(addAssumption(doc, e.assumption));
    case 'removeAssumption':
      return plain(removeAssumption(doc, e.id));
    case 'replaceText': {
      const r = textStep(doc, e, env);
      return r.ok ? { ok: true, doc: r.doc, removed: NO_REMOVAL, added: [] } : r;
    }
    case 'addStroke':
      return addStroke(doc, e.stroke);
    case 'docViewport': {
      const p = e.viewport === null ? undefined : viewportProblem(e.viewport);
      if (p !== undefined) return { ok: false, error: p };
      return { ok: true, doc: { ...doc, viewport: e.viewport }, removed: NO_REMOVAL, added: [] };
    }
    default:
      return assertNever(e, 'document edit');
  }
}

/** A batch: every edit applies, in order, or none (the first refusal is the batch's). */
function batchStep(doc: Document, edits: readonly DocumentEdit[], env: EditorEnv): Step {
  let cur: Extract<Step, { ok: true }> = { ok: true, doc, removed: NO_REMOVAL, added: [] };
  for (const e of edits) {
    const r = docStep(cur.doc, e, env);
    if (!r.ok) return r;
    const id: number | undefined = r.id ?? cur.id;
    const layerId: string | undefined = r.layerId ?? cur.layerId;
    cur = {
      ok: true,
      doc: r.doc,
      removed: mergeRemovals(cur.removed, r.removed),
      added: [...cur.added.filter((x) => r.doc.objects.some((o) => o.id === x)), ...r.added],
      ...(id === undefined ? {} : { id }),
      ...(layerId === undefined ? {} : { layerId }),
    };
  }
  return cur;
}

/** A short label of an edit for history and the log. */
function labelOf(state: EditorState, e: DocumentEdit | { kind: 'batch'; label: string }): string {
  if (e.kind === 'batch') return e.label;
  if (e.kind === 'setCommand') return `${e.kind} ${e.def.name}`;
  const name =
    'id' in e && typeof e.id === 'number' ? findObject(state.doc, e.id)?.name : undefined;
  return name === undefined ? e.kind : `${e.kind} ${name}`;
}

/**
 * A GUI edit's step, refused when it touches a locked layer (ADR-0020). The text
 * (replaceText, commitText) is exempt: it is how a locked figure is still edited.
 */
function guarded(doc: Document, step: Step): Step {
  if (!step.ok) return step;
  const locked = lockedChange(doc, step.doc);
  return locked === undefined ? step : { ok: false, error: locked };
}

/** Commits a document step, in text form (order.ts, comments.ts), as one history entry. */
function commit(state: EditorState, step: Step, label: string, env: EditorEnv): EditResult {
  if (!step.ok) return refuse(state, step.error, step.diagnostics);
  const doc = textComments(textOrder(step.doc));
  const next = withDocument(state, doc, env);
  const history = record(state.history, label, state.doc, next.doc);
  const extra = {
    ...(step.id === undefined ? {} : { id: step.id }),
    ...(step.layerId === undefined ? {} : { layerId: step.layerId }),
  };
  return {
    ok: true,
    state: { ...next, history },
    removed: step.removed,
    added: step.added,
    ...extra,
  };
}

/**
 * A whole text as one edit: an entry of its own, or the text panel's typing session
 * (text-edit.ts, ADR-0047). The text is exempt from the locked-layer guard (ADR-0020).
 */
function commitText(state: EditorState, e: ReplaceText, env: EditorEnv): EditResult {
  const step = textStep(state.doc, e, env);
  if (!step.ok) return refuse(state, step.error, step.diagnostics);
  const doc = textComments(textOrder(step.doc));
  const applied = withDocument(state, doc, env);
  const c = typingCommit(state.history, labelOf(state, e), state.doc, applied.doc, e.typing);
  const next = c.doc === applied.doc ? applied : withDocument(state, c.doc, env);
  return { ok: true, state: { ...next, history: c.history }, removed: NO_REMOVAL, added: [] };
}

/** A live style edit (live-style.ts, ADR-0063): the style edit, then its coalesced history. */
function commitLive(
  state: EditorState,
  edit: DocumentEdit,
  id: number | string | undefined,
  session: LiveStyle['session'],
  env: EditorEnv,
): EditResult {
  const step = guarded(state.doc, docStep(state.doc, edit, env));
  if (!step.ok) return refuse(state, step.error, step.diagnostics);
  const live = id ?? step.id;
  if (live === undefined) return refuse(state, 'nothing was made');
  const doc = textComments(textOrder(step.doc));
  const c = liveCommit(state.history, labelOf(state, edit), state.doc, doc, live, session);
  const next = withDocument(state, c.doc, env);
  const history = c.history;
  const made = step.id === undefined ? {} : { id: step.id };
  return {
    ok: true,
    state: { ...next, history },
    removed: step.removed,
    added: step.added,
    ...made,
  };
}

/**
 * A live edit: the style card's (ADR-0063), or a text box's (text-box.ts, ADR-0085), one
 * session from its creation to the last keystroke.
 */
function live(
  state: EditorState,
  e: LiveStyle | TextBoxEdit | LiveView | LiveParameter,
  env: EditorEnv,
): EditResult {
  if (e.kind === 'liveParameter') {
    const edit = parameterChange(state, e);
    if (typeof edit === 'string') return refuse(state, edit);
    return commitLive(state, edit, `parameter:${String(e.id)}`, e.session, env);
  }
  if (e.kind === 'liveView') {
    const patch = e.field === 'ask' ? { ask: e.value } : { note: e.value };
    const change: DocumentEdit = { kind: 'updateView', name: e.name, patch };
    return commitLive(state, change, `${e.field}:${e.name}`, e.session, env);
  }
  if (e.kind === 'liveStyle')
    return commitLive(state, { kind: 'style', id: e.id, style: e.style }, e.id, e.session, env);
  const t = textBoxStep(state, e);
  if (t === null) return { ok: true, state, removed: NO_REMOVAL, added: [] };
  if (typeof t === 'string') return refuse(state, t);
  const gone =
    t.edit.kind === 'remove' ? dropCreated(state.history, state.doc, t.edit.id) : undefined;
  if (gone === undefined) return commitLive(state, t.edit, t.id, t.session, env);
  const next = withDocument(state, gone.doc, env);
  return { ok: true, state: { ...next, history: gone.history }, removed: NO_REMOVAL, added: [] };
}

function historyStep(state: EditorState, which: 'undo' | 'redo', env: EditorEnv): EditResult {
  const r = which === 'undo' ? undo(state.history) : redo(state.history);
  if (r === undefined) return refuse(state, `nothing to ${which}`);
  const next = withDocument(state, r.doc, env);
  return { ok: true, state: { ...next, history: r.history }, removed: NO_REMOVAL, added: [] };
}

/**
 * Logs an applied edit (the debug report's last edits; log.ts: UI edits leave first). A text's
 * parse is not logged: the text says it all.
 */
function logged(r: EditResult, e: Edit): EditResult {
  if (!r.ok) return r;
  const entry = e.kind === 'replaceText' && e.parsed !== undefined ? withoutParse(e) : e;
  return { ...r, state: { ...r.state, log: appendLog(r.state.log, entry) } };
}

function withoutParse(e: ReplaceText): ReplaceText {
  return {
    kind: e.kind,
    text: e.text,
    ...(e.keepInk ? { keepInk: true } : {}),
    ...(e.typing === undefined ? {} : { typing: e.typing }),
  };
}

/** Applies one edit (see the module comment). Never throws; a refusal leaves the state as it was. */
export function applyEdit(state: EditorState, e: Edit, env: EditorEnv): EditResult {
  return logged(apply(state, e, envFor(state.doc, env)), e);
}

const DRAGGING = 'a drag is in progress: finish or cancel it first';

function batch(
  state: EditorState,
  e: Extract<Edit, { kind: 'batch' }>,
  env: EditorEnv,
): EditResult {
  if (state.drag !== null) return refuse(state, DRAGGING);
  const step = guarded(state.doc, batchStep(state.doc, e.edits, env));
  return commit(state, step, labelOf(state, e), env);
}

function documentEdit(state: EditorState, e: DocumentEdit, env: EditorEnv): EditResult {
  return state.drag === null
    ? commit(state, guarded(state.doc, docStep(state.doc, e, env)), labelOf(state, e), env)
    : refuse(state, DRAGGING);
}

/** Use the same exhaustive UI-kind list for dispatch and log retention. */
function isUiEdit(e: Edit): e is UiEdit {
  return isUiEntry(e);
}

function apply(state: EditorState, e: Edit, env: EditorEnv): EditResult {
  if (isUiEdit(e)) return uiEdit(state, e);
  switch (e.kind) {
    case 'dragStart':
    case 'dragMove':
    case 'dragLabel':
    case 'dragEnd':
    case 'dragCancel':
      return dragEdit(state, e, env);
    case 'undo':
    case 'redo':
      return state.drag === null ? historyStep(state, e.kind, env) : refuse(state, DRAGGING);
    case 'batch':
      return batch(state, e, env);
    case 'add':
    case 'remove':
    case 'rename':
    case 'redefine':
    case 'style':
    case 'setLayers':
    case 'move':
    case 'addLayer':
    case 'updateLayer':
    case 'removeLayer':
    case 'addDerivedLayer':
    case 'updateRule':
    case 'removeRule':
    case 'updateView':
    case 'moveView':
    case 'duplicateView':
    case 'addView':
    case 'applyView':
    case 'removeView':
    case 'renameView':
    case 'setCommand':
    case 'removeCommand':
    case 'expandCommand':
    case 'addClaim':
    case 'removeClaim':
    case 'renameClaim':
    case 'addAssumption':
    case 'removeAssumption':
    case 'addStroke':
    case 'docViewport':
      return documentEdit(state, e, env);
    case 'replaceText':
      return state.drag === null ? commitText(state, e, env) : refuse(state, DRAGGING);
    case 'liveParameter':
    case 'liveView':
    case 'liveStyle':
    case 'addTextBox':
    case 'liveText':
    case 'finishText':
      return state.drag === null ? live(state, e, env) : refuse(state, DRAGGING);
    default:
      return assertNever(e, 'edit');
  }
}
