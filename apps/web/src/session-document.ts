import type { Document } from '@geomira/kernel/document';
import {
  validateHandout,
  type PortableDocument,
  type PortableHandout,
} from '@geomira/lang/portable';
import { checkReferences, revise, syncLayers } from './handout/reconcile';
import type { EditorStore, Snapshot } from './store';

export interface HandoutState {
  readonly handout?: PortableHandout | undefined;
  readonly handoutNotice?: string | undefined;
}

export function portable(
  geometry: Document,
  snap: Pick<Snapshot, 'writeUp' | 'handout'>,
): PortableDocument {
  const { writeUp, handout } = snap;
  if (handout) return { ...geometry, writeUp, handout: syncLayers(handout, geometry) };
  return writeUp ? { ...geometry, writeUp } : geometry;
}

const invalid =
  'The saved handout layout is invalid. The figure and write-up are available with the default layout.';

/** Keep private portable fields completely outside the geometry and its Undo log. */
export function unpack(doc: PortableDocument) {
  const { writeUp, handout, handoutIssue, ...geometry } = doc;
  const source = writeUp ?? '';
  const drawing = writeUp === undefined && !handout && !handoutIssue ? doc : geometry;
  const clean = handout && validateHandout(handout);
  const layout = clean && checkReferences(clean, source) ? syncLayers(clean, drawing) : undefined;
  return {
    geometry: drawing,
    writeUp: source,
    handout: layout,
    handoutNotice: handoutIssue || (handout && !layout ? invalid : ''),
  };
}

export function writingChange(snap: Snapshot, source: string): HandoutState {
  if (!snap.handout) return {};
  try {
    const { handout, notice } = revise(snap.handout, snap.writeUp, source);
    const checked = validateHandout(handout);
    if (checked && checkReferences(checked, source))
      return { handout: checked, handoutNotice: notice || snap.handoutNotice };
  } catch {
    // Formatting a secondary layout must never prevent saving the Markdown.
  }
  return {
    handout: undefined,
    handoutNotice:
      'This write-up exceeds the saved layout limits. The handout will use its default layout.',
  };
}

/** A pending browse may finish only if this document and intent are still current. */
export function beforeSwitch(store: EditorStore, open: () => void, current: () => boolean) {
  const before = store.getSnapshot();
  const hasWriting = !!before.writeUp || !!before.handout || before.writeUpRevision > 0;
  if (store.writeUpComposing || (hasWriting && store.textDraft.unappliedText() !== null)) {
    store.setNotice({
      tone: 'info',
      text: 'Finish the current text edit before switching documents.',
    });
    return;
  }
  if (!hasWriting) {
    open();
    return;
  }
  void store
    .retrySaving()
    .then((saved) => {
      if (!current()) return;
      if (
        saved &&
        store.canReplace(before) &&
        store.textDraft.unappliedText() === null &&
        store.autosave.getStatus().phase !== 'conflict'
      )
        open();
      else
        store.setNotice({
          tone: 'info',
          text: 'Your document remains open. Check its save status and retry the switch.',
        });
    })
    .catch(() => {
      store.setNotice({ tone: 'error', text: 'Saving failed. Your document remains open.' });
    });
}
