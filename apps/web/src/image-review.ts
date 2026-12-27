import { applyEdit, type Edit } from '@geomira/editor/edit';
import { findLayer, findObject, type Document } from '@geomira/kernel/document';
import { audienceChange, type AudienceChange } from './layer-audience';
import type { EditorStore } from './store';

export interface ImageReview {
  readonly title: string;
  readonly action: string;
  readonly objects: readonly string[];
  readonly images: readonly string[];
  readonly claims: number;
  readonly assumptions: number;
  readonly rules: number;
  readonly emptyViews: readonly string[];
  readonly audience: AudienceChange | undefined;
  readonly accept: () => void;
}

function heading(doc: Document, edit: Edit) {
  if (edit.kind === 'liveStyle' && edit.style.noimage === true) {
    const name = findObject(doc, edit.id)?.name ?? 'this object';
    return { title: `Remove images of ${name}?`, action: 'Remove images' };
  }
  if (edit.kind === 'removeLayer') {
    const name = findLayer(doc, edit.id)?.name ?? '';
    return { title: `Remove layer ${name}?`, action: 'Remove layer' };
  }
  if (edit.kind === 'batch' && edit.edits.some((e) => e.kind === 'setLayers'))
    return { title: 'Move selected objects?', action: 'Move objects' };
  return null;
}

function emptiedViews(before: Document, after: Document, id: string) {
  return before.views
    .filter((v) => v.layerVisibility[id] && !after.layers.some((l) => v.layerVisibility[l.id]))
    .map((v) => v.name);
}

/**
 * Preview through the same immutable editor operation that will commit the change. A
 * user can close a review without an edit, a history entry or an autosave. Ordinary
 * style controls, harmless layer changes and refusals keep their immediate behaviour.
 */
export function requestImageEdit(
  store: EditorStore,
  edit: Edit,
  after?: () => void,
): ImageReview | null {
  const before = store.current();
  const { handout, openCount } = store.getSnapshot();
  const info = heading(before.doc, edit);
  if (info === null) {
    if (store.apply(edit).ok) after?.();
    return null;
  }
  const preview = applyEdit(before, edit, store.env);
  if (preview.ok) {
    const { objects, claims, assumptions, clearedRules } = preview.removed;
    const audience =
      edit.kind === 'liveStyle'
        ? undefined
        : audienceChange(before.doc, preview.state.doc, handout);
    const emptyViews =
      edit.kind === 'removeLayer' ? emptiedViews(before.doc, preview.state.doc, edit.id) : [];
    const losses =
      objects.length + claims.length + assumptions.length + clearedRules.length + emptyViews.length;
    if (losses || audience) {
      const ids = new Set(objects);
      const lost = before.doc.objects.filter((o) => ids.has(o.id));
      return {
        ...info,
        objects: lost.filter((o) => o.managedBy === undefined).map((o) => o.name),
        images: lost.filter((o) => o.managedBy !== undefined).map((o) => o.name),
        claims: claims.length,
        assumptions: assumptions.length,
        rules: clearedRules.length,
        emptyViews,
        audience,
        accept: () => {
          const current = store.getSnapshot();
          if (
            store.current().doc !== before.doc ||
            current.handout !== handout ||
            current.openCount !== openCount
          ) {
            store.setNotice({
              tone: 'refusal',
              text: 'The drawing or handout changed. Review this edit again.',
            });
            return;
          }
          // Apply against the current selection and viewport, never an old snapshot.
          if (store.apply(edit).ok) after?.();
        },
      };
    }
  }
  // Still in the originating event. Publish the already evaluated result once.
  if (store.run(() => preview).ok) after?.();
  return null;
}
