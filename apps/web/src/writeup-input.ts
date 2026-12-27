import type { HandoutState } from './session-document';
import type { EditorStore, Snapshot } from './store';

/** Only the layout belongs in the text editor's undo record. Geometry, notes
 * and document text stay outside it. A layout edit invalidates older records. */
export type WritingCheckpoint = HandoutState & { readonly session: symbol };

/** A replacement in a contenteditable can arrive as deletion followed by
 * insertion. Reconcile against the start of the edit until blur, saving each
 * intermediate value. Native text undo/redo can cross the blur boundary. */
export class WriteUpInput {
  private start: Snapshot | undefined;
  private last: Pick<Snapshot, 'openCount' | 'writeUpRevision' | 'handout'> | undefined;
  private session = Symbol();

  constructor(private readonly store: EditorStore) {}

  private current() {
    const current = this.store.getSnapshot();
    if (
      this.last?.openCount !== current.openCount ||
      this.last.writeUpRevision !== current.writeUpRevision ||
      this.last.handout !== current.handout
    ) {
      this.session = Symbol();
      this.start = undefined;
      this.track(current);
    }
    return current;
  }

  private track({ openCount, writeUpRevision, handout }: Snapshot) {
    this.last = { openCount, writeUpRevision, handout };
  }

  checkpoint(): WritingCheckpoint {
    const { handout, handoutNotice } = this.current();
    return { session: this.session, handout, handoutNotice };
  }

  /** The temporary textarea's native undo stack disappears when CodeMirror
   * replaces it. Transfer that draft as one edit in the same document. */
  takePending() {
    const current = this.current();
    const before = this.start;
    this.end();
    if (!before || before.writeUp === current.writeUp) return undefined;
    const { handout, handoutNotice, writeUp } = before;
    return { source: writeUp, layout: { session: this.session, handout, handoutNotice } };
  }

  change(source: string, restore?: WritingCheckpoint) {
    const current = this.current();
    if (restore?.session === this.session) {
      const { handout, handoutNotice } = restore;
      this.start = { ...current, writeUp: source, handout, handoutNotice };
    } else this.start ??= current;
    this.store.setWriteUp(source, this.start);
    this.track(this.store.getSnapshot());
  }

  end() {
    this.start = undefined;
  }
}
