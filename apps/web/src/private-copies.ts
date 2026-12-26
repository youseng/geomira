import type { Document } from '@geomira/kernel/document';
import { hasEdits } from '@geomira/editor/text-draft';
import type { EditorStore } from './store';

export function hasPrivateNotes(doc: Document): boolean {
  return doc.views.some((view) => !!view.note);
}

/** Save may apply a pending draft before the debounce timer runs. Backups keep the old figure. */
export function fileMayIncludeNotes(store: EditorStore): boolean {
  const draft = store.textDraft;
  return (
    hasPrivateNotes(store.current().doc) ||
    (hasEdits(draft.getSnapshot()) && hasPrivateNotes(draft.parse().result.doc))
  );
}
