import { findObject, type Document } from '@geomira/kernel/document';
import { AT_POLE } from '@geomira/kernel/transform/mobius';
import { buildScene } from '@geomira/scene/build';
import type { Primitive, Scene } from '@geomira/scene/types';
import type { EditorState } from '../state';

export function stepCount(doc: Document): number {
  return Math.max(1, doc.views.length);
}

/** This is a function of the destination alone. An empty string stops the search. */
export function questionAt(doc: Document, step: number): string {
  if (!Number.isInteger(step) || step >= doc.views.length) return '';
  for (let i = step; i >= 0; i -= 1) {
    const question = doc.views[i]?.ask;
    if (question !== undefined) return question;
  }
  return '';
}

/** The union is used for stable label placement. Unframed views also share one fit. */
export type Projection = number | 'all' | 'unframed';

/**
 * Layer visibility for a drawing only. Keep definitions, including hidden dependencies,
 * so derived objects still evaluate. Do not apply an authoring edit or disclose metadata.
 * Invalid indices in a lesson fail closed. With no views use the drawing as it stands.
 */
export function presentDocument(doc: Document, target: Projection, showSaved = false): Document {
  const views =
    typeof target === 'number'
      ? [doc.views[target]]
      : target === 'all'
        ? doc.views
        : doc.views.filter((v) => v.viewport === undefined);
  const layers =
    doc.views.length === 0
      ? doc.layers
      : doc.layers.map((layer) => {
          const visible = views.some((v) => v?.layerVisibility[layer.id] === true);
          return visible === layer.visible ? layer : { ...layer, visible };
        });
  const { strokes, ...rest } = doc;
  return {
    ...rest,
    layers,
    views: [],
    claims: [],
    assumptions: [],
    meta: {},
    ...(showSaved && strokes ? { strokes } : {}),
  };
}

/** A transparent drawing layer in the union can mask an object that a later
 * view actually draws. Use the same layer rules as each destination. Only
 * multi-layer objects can gain opacity when a layer is switched off. */
function revealed(
  state: EditorState,
  target: 'all' | 'unframed',
  scene: Scene,
): Map<number, Primitive> {
  const result = new Map<number, Primitive>();
  const masked = new Set(scene.primitives.filter((p) => p.style.opacity === 0).map((p) => p.id));
  if (!masked.size) return result;
  const pending = new Set(
    state.doc.objects.filter((o) => o.layers.length > 1 && masked.has(o.id)).map((o) => o.id),
  );
  for (const [i, view] of state.doc.views.entries()) {
    if (!pending.size) break;
    if (target === 'unframed' && view.viewport) continue;
    for (const p of presentScene(state, i).primitives) {
      if (pending.delete(p.id)) result.set(p.id, p);
    }
  }
  return result;
}

/** Examine unavailable objects before producing the public display. */
function projection(state: EditorState, target: Projection, showSaved = false) {
  const doc = presentDocument(state.doc, target, showSaved);
  const scene = buildScene(doc, state.values.values);
  // Pick the drawing layer first. Removing a transparent layer earlier would
  // unmask a multi-layer answer. Unions reserve space for later reveals only.
  const alternatives = typeof target === 'number' ? undefined : revealed(state, target, scene);
  const primitives = scene.primitives
    .map((p) => alternatives?.get(p.id) ?? p)
    .filter((p) => p.style.opacity > 0);
  return {
    scene: { ...scene, primitives, unavailable: [], coincident: [] },
    missing: scene.unavailable,
  };
}

/** Keep the board free of claim marks and diagnostics, including unavailable-object reasons. */
export function presentScene(state: EditorState, target: Projection, showSaved = false): Scene {
  return projection(state, target, showSaved).scene;
}

/** Never put these diagnostics into a projected frame. */
export function privatePreview(state: EditorState, step: number) {
  const { scene, missing: unavailable } = projection(state, step);
  // Image layers automatically include the inversion center. Its exact inverse
  // is always at infinity. Explicit constructions and near-pole failures still warn.
  const missing = unavailable.filter(
    (o) => o.reason !== AT_POLE || findObject(state.doc, o.id)?.managedBy === undefined,
  );
  const first = missing[0];
  const names =
    missing
      .slice(0, 5)
      .map((o) => o.name)
      .join(', ') + (missing.length > 5 ? '…' : '');
  const warning = first
    ? String(missing.length) +
      ' unavailable (' +
      names +
      '). ' +
      first.name +
      ' — ' +
      first.reason +
      '.'
    : '';
  return { scene, warning };
}

export function privateWarning(state: EditorState, step: number) {
  return privatePreview(state, step).warning;
}
