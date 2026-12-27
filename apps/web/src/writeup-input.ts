import type { EditorStore, Snapshot } from './store';

/** A replacement in a contenteditable can arrive as deletion followed by
 * insertion. Save every intermediate value for recovery, but reconcile
 * handout references against the start of this editing session. An external
 * change, a different document or loss of focus ends the session. */
export class WriteUpInput {
  private start: Snapshot | undefined;
  private last: Snapshot | undefined;

  constructor(private readonly store: EditorStore) {}

  change(source: string) {
    const current = this.store.getSnapshot();
    if (
      this.last?.openCount !== current.openCount ||
      this.last.writeUpRevision !== current.writeUpRevision ||
      this.last.handout !== current.handout
    )
      this.start = current;
    this.store.setWriteUp(source, this.start);
    this.last = this.store.getSnapshot();
  }

  end() {
    this.start = undefined;
    this.last = undefined;
  }
}
