import type { Document } from '@geomira/kernel/document';
import { buildScene } from '@geomira/scene/build';
import type { Scene } from '@geomira/scene/types';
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

/** Keep the board free of claim marks and diagnostics, including unavailable-object reasons. */
export function presentScene(state: EditorState, target: Projection, showSaved = false): Scene {
  const doc = presentDocument(state.doc, target, showSaved);
  const scene = buildScene(doc, state.values.values);
  // Pick the drawing layer first. Removing a transparent layer earlier would
  // unmask a multi-layer answer. Unions reserve space for later reveals only.
  const primitives =
    typeof target === 'number'
      ? scene.primitives.filter((p) => p.style.opacity > 0)
      : scene.primitives;
  return { ...scene, primitives, unavailable: [], coincident: [] };
}
