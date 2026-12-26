import { EMPTY_HISTORY } from '@geomira/editor/history';
import { presentDocument } from '@geomira/editor/present';
import type { EditorState } from '@geomira/editor/state';
import { viewPreviews } from '@geomira/editor/views';
import type { Document } from '@geomira/kernel/document';
import { withoutNotes } from '@geomira/kernel/views';
import type { Size } from '@geomira/scene/viewport';
import { savedCamera, sharedFraming } from '../present/camera';
import type { Snapshot } from '../store';
import { newDiagram, type Diagram } from './model';

export type HandoutSnapshot = Pick<Snapshot, 'state' | 'openCount' | 'writeUp'>;

// Memoize by immutable source identity. Reopening a preview of the same document
// must find the same export-only edits even when withoutNotes returns a copy.
const copies = new WeakMap<Document, Document>();

export function handoutSnapshot({ state, openCount, writeUp }: HandoutSnapshot): HandoutSnapshot {
  const doc = copies.get(state.doc) ?? withoutNotes(state.doc);
  if (doc !== state.doc) copies.set(state.doc, doc);
  return {
    openCount,
    writeUp,
    // History, a drag and the log can contain *earlier* versions of private text.
    state: { ...state, doc, log: [], history: EMPTY_HISTORY, drag: null },
  };
}

/** A static copy of each distinct consecutive drawing. A later return to an earlier
 * diagram stays in sequence. Questions between two reveals share the same caption. */
export function viewDiagrams(state: EditorState, size: Size, firstId: number): Diagram[] {
  const shared = sharedFraming(state, size);
  const groups: { block: Diagram; questions: Set<string> }[] = [];
  for (const [i, preview] of viewPreviews(state).entries()) {
    if (!preview.repeatsDrawing) {
      const prepared = savedCamera(state.doc.views[i], size, shared);
      const doc = presentDocument(state.doc, i);
      const block = {
        ...newDiagram(firstId + groups.length, doc, prepared),
        prepared,
        ink: false,
        marks: false,
      };
      groups.push({ block, questions: new Set() });
    }
    if (preview.question) groups.at(-1)?.questions.add(preview.question);
  }
  return groups.map(({ block, questions }) => ({ ...block, caption: [...questions].join('\n') }));
}
