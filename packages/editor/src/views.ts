/**
 * The views UI's actions (SPEC §8.3, §15: views UI in v1.1, Run 13). A view is a named set of
 * layer visibilities and a viewport (the data model, language and kernel edits exist since
 * Run 4). Every action here is ONE document edit through applyEdit: it is in the text
 * (`@view …`, and `@viewport` after a switch), it is one history entry, and undo restores
 * the document exactly (L6). The web app only wires these to its controls and keys.
 *
 * The canvas: the editor's viewport is outside history (ADR-0012 decision 4). Switching to a
 * view that has a viewport makes it the document's `@viewport` (the kernel's applyView) AND
 * moves the canvas there (a UI viewport edit after the document edit), so the canvas shows
 * the view. Undo restores the document's layers and `@viewport`, not the canvas (as undo
 * never moves the canvas). Saving a view records the canvas's viewport, which is what the
 * user sees.
 */
import type { DocObject, Document, View } from '@geomira/kernel/document';
import { addLayer } from '@geomira/kernel/layers';
import type { Size } from '@geomira/scene/viewport';
import { nextLayerName, selectionEdit } from './selection-actions';
import { applyEdit, type DocumentEdit } from './edit';
import { done, refuse, type EditResult } from './result';
import type { EditorEnv, EditorState } from './state';

/** The view the current state would save: every layer's visibility and the canvas's viewport. */
export function viewOf(state: EditorState, name: string, frame?: View['frame']): View {
  return {
    name,
    layerVisibility: Object.fromEntries(state.doc.layers.map((l) => [l.id, l.visible])),
    viewport: { ...state.viewport },
    ...(frame ? { frame } : {}),
  };
}

/** Whether the document shows `view`: its layers have its visibilities, and its viewport. */
export function viewShown(doc: Document, view: View): boolean {
  const layers = Object.entries(view.layerVisibility).every(
    ([id, visible]) => doc.layers.find((l) => l.id === id)?.visible === visible,
  );
  if (!layers) return false;
  const v = view.viewport;
  if (v === undefined) return true;
  const d = doc.viewport;
  return d !== null && d.cx === v.cx && d.cy === v.cy && d.zoom === v.zoom;
}

/** The first view the document shows (viewShown), or undefined. */
export function currentView(doc: Document): string | undefined {
  return doc.views.find((v) => viewShown(doc, v))?.name;
}

/** Distinguish adjacent rows with the same drawing without editing the document. */
export function selectedView(state: EditorState): string | undefined {
  const selected = state.doc.views.find((v) => v.name === state.activeView);
  return selected &&
    (viewShown(state.doc, selected) ||
      viewShown({ ...state.doc, viewport: state.viewport }, selected))
    ? selected.name
    : currentView(state.doc);
}

/** A preview hides unlisted layers. Do not let the editor's wildcard matching
 * choose a later question whose projected drawing differs from the canvas. */
export function selectedPreview(state: EditorState): string | undefined {
  const { doc } = state;
  const views = doc.views.filter((view) =>
    doc.layers.every((l) => l.visible === (view.layerVisibility[l.id] === true)),
  );
  return selectedView({ ...state, doc: { ...doc, views } });
}

function choose(r: EditResult, activeView: string): EditResult {
  return r.ok ? { ...r, state: { ...r.state, activeView } } : r;
}

/** A free view name: view1, view2, … (the first not used by a view). */
export function suggestedViewName(doc: Document): string {
  for (let i = 1; ; i += 1) {
    const name = `view${String(i)}`;
    if (!doc.views.some((v) => v.name === name)) return name;
  }
}

/** Saves the current layers and canvas as the view `name` (one addView edit). */
export function saveView(
  state: EditorState,
  name: string,
  env: EditorEnv,
  frame?: View['frame'],
): EditResult {
  return applyEdit(state, { kind: 'addView', view: viewOf(state, name.trim(), frame) }, env);
}

/**
 * Switches to the view `name`: one applyView edit, then the canvas moves to the view's
 * viewport when it has one. A view the document already shows needs no document edit (no
 * history entry): only the canvas moves. Degenerate: no such view → refused, state unchanged.
 */
export function switchView(state: EditorState, name: string, env: EditorEnv): EditResult {
  const view = state.doc.views.find((v) => v.name === name);
  if (view === undefined) return refuse(state, `there is no view "${name}"`);
  const r = viewShown(state.doc, view)
    ? done(state)
    : applyEdit(state, { kind: 'applyView', name }, env);
  return position(state, r, view, env);
}

function position(state: EditorState, r: EditResult, view: View, env: EditorEnv): EditResult {
  if (!r.ok || view.viewport === undefined) return choose(r, view.name);
  const moved = applyEdit(r.state, { kind: 'viewport', viewport: view.viewport }, env);
  return moved.ok ? choose({ ...r, state: moved.state }, view.name) : refuse(state, moved.reason);
}

/**
 * Switches to the next (step 1) or previous (step −1) view in the document's order, after
 * the one the document shows (the first or last view when it shows none). Degenerate: no
 * views → refused with how to make one.
 */
export function cycleView(state: EditorState, step: 1 | -1, env: EditorEnv): EditResult {
  const views = state.doc.views;
  const n = views.length;
  if (n === 0) return refuse(state, 'there are no views: save one in the Layers panel');
  const chosen = selectedView(state);
  const at = views.findIndex((v) => v.name === chosen);
  const i = at === -1 ? (step === 1 ? 0 : n - 1) : (at + step + n) % n;
  const view = views[i];
  return view === undefined ? refuse(state, 'no such view') : switchView(state, view.name, env);
}

/** Renames a view (one renameView edit). */
export function renameView(
  state: EditorState,
  from: string,
  to: string,
  env: EditorEnv,
): EditResult {
  const name = to.trim();
  if (name === from) return done(state);
  const result = applyEdit(state, { kind: 'renameView', from, to: name }, env);
  return selectedView(state) === from ? choose(result, name) : result;
}

/** Deletes a view (one removeView edit; the layers are untouched). */
export function deleteView(state: EditorState, name: string, env: EditorEnv): EditResult {
  return applyEdit(state, { kind: 'removeView', name }, env);
}

/**
 * Explicitly opening a row previews Present's layer choices (ADR-0284). applyView and
 * the old shortcuts still leave unlisted layers alone. Any additional visibility
 * changes belong to the same history entry as the action that opened the row.
 */
function preview(
  s: EditorState,
  view: View,
  edits: DocumentEdit[],
  label: string,
  env: EditorEnv,
): EditResult {
  if (!viewShown(s.doc, view)) edits.push({ kind: 'applyView', name: view.name });
  for (const layer of s.doc.layers) {
    if (layer.visible && view.layerVisibility[layer.id] === undefined)
      edits.push({ kind: 'updateLayer', id: layer.id, patch: { visible: false } });
  }
  const r = edits.length ? applyEdit(s, { kind: 'batch', label, edits }, env) : done(s);
  return position(s, r, view, env);
}

export function openView(s: EditorState, name: string, env: EditorEnv): EditResult {
  const view = s.doc.views.find((v) => v.name === name);
  return view ? preview(s, view, [], 'show view', env) : refuse(s, `there is no view "${name}"`);
}

/** Insert after the original. Even identical figures have separate questions. */
export function duplicateOpenedView(s: EditorState, name: string, env: EditorEnv): EditResult {
  const view = s.doc.views.find((v) => v.name === name);
  if (!view) return refuse(s, `there is no view "${name}"`);
  const to = suggestedViewName(s.doc);
  return preview(
    s,
    { ...view, name: to },
    [{ kind: 'duplicateView', name, to }],
    'duplicate view',
    env,
  );
}

/** Move this view's own question to a new copy of the preceding drawing. Notes stay put. */
export function askFirst(s: EditorState, name: string, env: EditorEnv): EditResult {
  const i = s.doc.views.findIndex((v) => v.name === name);
  const before = s.doc.views[i - 1];
  const answer = s.doc.views[i];
  if (!before || !answer) return refuse(s, 'Choose a view with a drawing before it.');
  if (!answer.ask?.trim()) return refuse(s, 'Write a question for this view first.');
  const to = suggestedViewName(s.doc);
  const question: View = {
    name: to,
    layerVisibility: before.layerVisibility,
    ask: answer.ask,
    ...(before.viewport ? { viewport: before.viewport } : {}),
    ...(before.frame ? { frame: before.frame } : {}),
  };
  return preview(
    s,
    question,
    [
      { kind: 'addView', view: question },
      { kind: 'moveView', name: to, index: i },
      { kind: 'updateView', name, patch: { ask: null } },
    ],
    'ask first',
    env,
  );
}

/** Change just one switch in the view and in the drawing. Keep any unsaved zoom. */
export function setViewLayer(
  s: EditorState,
  name: string,
  id: string,
  visible: boolean,
  env: EditorEnv,
): EditResult {
  const view = s.doc.views.find((v) => v.name === name);
  if (!view) return refuse(s, `there is no view "${name}"`);
  if (view.layerVisibility[id] === visible) return done(s);
  const edits: DocumentEdit[] = [
    { kind: 'updateView', name, patch: { layerVisibility: { [id]: visible } } },
    { kind: 'updateLayer', id, patch: { visible } },
  ];
  return choose(applyEdit(s, { kind: 'batch', label: 'change view layer', edits }, env), name);
}

/** The opened view and the document now share the canvas's saved framing. */
export function useViewFraming(
  s: EditorState,
  name: string,
  frame: Size,
  env: EditorEnv,
): EditResult {
  const v = s.doc.views.find((x) => x.name === name);
  if (!v) return refuse(s, `there is no view "${name}"`);
  const { viewport } = s;
  if (
    v.viewport?.cx === viewport.cx &&
    v.viewport.cy === viewport.cy &&
    v.viewport.zoom === viewport.zoom &&
    v.frame?.width === frame.width &&
    v.frame.height === frame.height
  )
    return done(s);
  const edits: DocumentEdit[] = [
    { kind: 'updateView', name, patch: { viewport, frame } },
    { kind: 'docViewport', viewport },
  ];
  return choose(applyEdit(s, { kind: 'batch', label: 'use this framing', edits }, env), name);
}

/** No object enters or leaves the membership of an image rule, including ordinary
 * objects on derived layers. A multi-layer object must pass on every layer. */
function movementProblem(doc: Document, objects: readonly DocObject[]): string | undefined {
  for (const o of objects) {
    for (const id of o.layers) {
      const layer = doc.layers.find((l) => l.id === id);
      if (layer?.rule)
        return `${o.name} belongs to the derived layer ${layer.name} and cannot be moved.`;
      const image = doc.layers.find((l) => l.rule?.source === id);
      if (image)
        return `${o.name} belongs to the source layer for ${image.name}. Moving it could remove its image.`;
    }
  }
  return undefined;
}

/** A layer can be reused only if every view explicitly records the requested pattern. */
function revealLayer(
  doc: Document,
  first: number,
  current: number,
  edits: DocumentEdit[],
): string | undefined {
  const visible = (index: number) => index >= first;
  const existing = doc.layers.find(
    (l) =>
      !l.locked &&
      l.opacity > 0 &&
      !l.rule &&
      !doc.layers.some((x) => x.rule?.source === l.id) &&
      doc.views.every((v, i) => v.layerVisibility[l.id] === visible(i)),
  );
  if (existing) return existing.id;
  const name = nextLayerName(doc);
  // Ask the kernel for the id it will allocate in the first edit. Never guess an id.
  const added = addLayer(doc, name);
  if (!added.ok) return undefined;
  const id = added.layerId;
  edits.push({ kind: 'addLayer', name, options: { visible: current < 0 || visible(current) } });
  doc.views.forEach((v, i) => {
    edits.push({
      kind: 'updateView',
      name: v.name,
      patch: { layerVisibility: { [id]: visible(i) } },
    });
  });
  return id;
}

/** Assign the whole selection a common first appearance. The batch keeps the ordinary
 * locks, hidden-style inheritance, document validation and one-step undo. */
export function showFromView(s: EditorState, name: string, env: EditorEnv): EditResult {
  const { doc, selection } = s;
  const first = doc.views.findIndex((v) => v.name === name);
  if (first < 0) return refuse(s, `there is no view "${name}"`);
  const ids = new Set(selection);
  const objects = doc.objects.filter((o) => ids.has(o.id));
  if (!objects.length || objects.length !== ids.size)
    return refuse(s, 'Select objects in this drawing first.');
  const reason = movementProblem(doc, objects);
  if (reason) return refuse(s, reason);
  const shown = selectedView(s);
  const edits: DocumentEdit[] = [];
  const id = revealLayer(
    doc,
    first,
    doc.views.findIndex((v) => v.name === shown),
    edits,
  );
  if (!id) return refuse(s, 'Cannot make a layer for the selection.');
  for (const o of objects) {
    if (o.layers.length !== 1 || o.layers[0] !== id)
      edits.push({ kind: 'setLayers', id: o.id, layers: [id] });
  }
  const show = selectionEdit(s, { kind: 'show' });
  if (show.ok && show.edit.kind === 'batch') edits.push(...show.edit.edits);
  if (!edits.length) return refuse(s, `The selection already appears from ${name} on.`);
  return applyEdit(s, { kind: 'batch', label: 'show from view', edits }, env);
}

export { viewPreviews, type ViewPreview } from './view-previews';
