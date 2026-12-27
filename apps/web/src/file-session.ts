/** Coordinates file actions without acknowledging downloads as durable local saves. */
import { type PortableDocument, printPortable } from '@geomira/lang/portable';
import { emptyDocument } from '@geomira/kernel/document';
import { LARGE_FILE_BYTES, readDocumentFile, namedDocument } from './document-file';
import type { GeoGebraImport } from './geogebra/import';
import {
  applyValidDraft,
  blankFigure,
  draftIssue,
  downloadFigure,
  replaceDocument,
  duplicateDocument,
} from './file-actions';
import type { EditorStore } from './store';

export type FilePickerKind = 'open' | 'geogebra';
export const GEOGEBRA_MIME = 'application/vnd.geogebra.file';

type ImportPreview = {
  kind: 'geogebra';
  fileName: string;
  phase: 'preview';
  result: GeoGebraImport;
  assertCurrent: () => void;
};

export type FileChoice =
  | { kind: 'new' | 'save-as' | 'save' }
  | { kind: 'open'; doc?: PortableDocument; file?: File }
  | { kind: 'geogebra'; fileName: string; phase: 'reading' | 'failed' }
  | ImportPreview;
export interface FileState {
  readonly busy: boolean;
  readonly menu: boolean;
  readonly choice: FileChoice | null;
  readonly name: string;
  readonly error: string | null;
  readonly downloaded: string | null;
  readonly failedRecovery: boolean;
}

/** Ordinary .geo files never need the GeoGebra converter. */
async function loadGeoGebra() {
  try {
    return await import('./geogebra/import');
  } catch {
    throw new Error('The GeoGebra importer could not load. Close and reopen the file to retry.');
  }
}

/** Approval is for the document and draft visible when this archive was selected. */
function importGuard(store: EditorStore) {
  const before = store.getSnapshot();
  const draft = store.textDraft.unappliedText();
  return () => {
    if (!store.canReplace(before) || store.textDraft.unappliedText() !== draft)
      throw new Error('The figure or draft changed. Review your work and select the file again.');
    if (store.current().drag || (draft !== null && draft !== store.textDraft.getSnapshot().text))
      throw new Error('Finish the current edit and select the file again.');
  };
}

export class FileSession {
  private state: FileState = {
    busy: false,
    menu: false,
    choice: null,
    name: '',
    error: null,
    downloaded: null,
    failedRecovery: false,
  };
  private operation = 0;
  private release: (() => void) | null = null;
  private readonly listeners = new Set<() => void>();
  constructor(readonly store: EditorStore) {}
  readonly snapshot = (): FileState => this.state;
  readonly subscribe = (listener: () => void): (() => void) => {
    this.listeners.add(listener);
    return () => {
      this.listeners.delete(listener);
    };
  };
  patch(patch: Partial<FileState>): void {
    this.state = { ...this.state, ...patch };
    for (const listener of this.listeners) listener();
  }
  readonly finish = (): void => {
    if (this.state.busy) return;
    this.operation++;
    this.patch({ choice: null, menu: false, error: null, failedRecovery: false });
    this.release?.();
    this.release = null;
  };
  toggle(): void {
    if (this.state.busy) return;
    this.operation++;
    if (this.state.menu) {
      this.finish();
      return;
    }
    this.release ??= this.store.textDraft.hold();
    this.patch({ menu: true });
  }
  start(choice: FileChoice): void {
    if (this.state.busy) return;
    this.operation++;
    this.patch({
      choice,
      menu: false,
      error: null,
      failedRecovery: false,
      name:
        choice.kind === 'new'
          ? 'Untitled'
          : `${this.store.current().doc.meta.title ?? 'Untitled'} copy`,
    });
  }
  async read(file: File, picker: FilePickerKind = 'open'): Promise<void> {
    if (this.state.busy) return;
    if (picker === 'geogebra' || /\.ggb$/iu.test(file.name) || file.type === GEOGEBRA_MIME)
      return this.readImport(file);
    if (file.size > LARGE_FILE_BYTES) {
      this.start({ kind: 'open', file });
      return;
    }
    const operation = ++this.operation;
    const before = this.store.getSnapshot();
    try {
      const doc = await readDocumentFile(file, this.store.env.registry);
      if (operation !== this.operation) return;
      if (this.store.canReplace(before) && blankFigure(this.store)) {
        // Nothing to recover. Keep the previous saved figure out of a blank revision.
        this.store.open(doc, 'file', null, false);
        this.finish();
        return;
      }
      this.start({ kind: 'open', doc });
    } catch (e) {
      if (operation !== this.operation) return;
      this.start({ kind: 'open' });
      this.patch({ error: String(e) });
    }
  }
  /** Conversion is cancellable. Only confirmation can start a recovery transaction. */
  private async readImport(file: File): Promise<void> {
    this.release ??= this.store.textDraft.hold();
    const fileName = file.name;
    this.start({ kind: 'geogebra', phase: 'reading', fileName });
    const operation = this.operation;
    const assertCurrent = importGuard(this.store);
    try {
      const { importGeoGebra, MAX_GGB_BYTES } = await loadGeoGebra();
      if (operation !== this.operation) return;
      assertCurrent();
      if (file.size > MAX_GGB_BYTES)
        throw new Error(
          `GeoGebra files must fit the ${String(MAX_GGB_BYTES / (1024 * 1024))} MiB limit.`,
        );
      const result = await importGeoGebra(file, this.store.registry);
      if (operation !== this.operation) return;
      assertCurrent();
      this.patch({
        choice: { kind: 'geogebra', phase: 'preview', fileName, result, assertCurrent },
      });
    } catch (error) {
      if (operation !== this.operation) return;
      this.patch({
        choice: { kind: 'geogebra', phase: 'failed', fileName },
        error: error instanceof Error ? error.message : String(error),
      });
    }
  }
  applyDraft(): void {
    const { choice, busy } = this.state;
    if (busy || choice === null) return;
    try {
      if (choice.kind === 'geogebra') {
        if (choice.phase !== 'preview') return;
        choice.assertCurrent();
        this.store.textDraft.applyNow();
        this.patch({
          choice: { ...choice, assertCurrent: importGuard(this.store) },
          failedRecovery: false,
          error: null,
        });
      } else {
        this.store.textDraft.applyNow();
        this.patch({ error: null });
      }
    } catch (error) {
      this.patch({ error: String(error) });
    }
  }
  save(): void {
    if (this.state.busy) return;
    try {
      applyValidDraft(this.store);
      if (this.backup()) this.finish();
      else this.patch({ choice: { kind: 'save' }, menu: false });
    } catch (e) {
      this.start({ kind: 'save' });
      this.patch({ error: String(e) });
    }
  }
  backup(): boolean {
    try {
      this.patch({ downloaded: downloadFigure(this.store) });
      return true;
    } catch (e) {
      this.patch({ error: String(e) });
      return false;
    }
  }
  private async replace(
    choice: FileChoice,
    discard: boolean,
    active: () => boolean,
  ): Promise<boolean> {
    if (choice.kind === 'geogebra') {
      if (choice.phase !== 'preview') return false;
      choice.assertCurrent();
      const doc = choice.result.doc;
      if (blankFigure(this.store)) {
        // As with Open, don't turn an empty canvas into a recovery revision.
        this.store.open(doc, 'file', null, false);
        this.store.textDraft.revert();
        return true;
      }
      return replaceDocument(this.store, doc, discard, () => {
        if (!active()) return false;
        choice.assertCurrent();
        return true;
      });
    }
    if (choice.kind === 'save-as') {
      namedDocument(this.store.current().doc, this.state.name);
      if (draftIssue(this.store) === null) applyValidDraft(this.store);
      return duplicateDocument(this.store, this.state.name, discard, active);
    }
    const doc =
      choice.kind === 'open' ? choice.doc : namedDocument(emptyDocument(), this.state.name);
    return doc !== undefined && replaceDocument(this.store, doc, discard, active);
  }
  async confirm(discard = false): Promise<void> {
    let choice = this.state.choice;
    if (choice === null || this.state.busy) return;
    if (choice.kind === 'geogebra' && choice.phase !== 'preview') return;
    const operation = this.operation;
    const active = () => this.state.choice === choice && operation === this.operation;
    try {
      if (choice.kind === 'save') {
        if (this.backup()) this.finish();
        return;
      }
      this.patch({ busy: true });
      if (choice.kind === 'open' && choice.file) {
        const before = this.store.getSnapshot();
        const doc = await readDocumentFile(choice.file, this.store.env.registry);
        if (!active()) return;
        choice = { kind: 'open', doc };
        this.patch({ choice });
        if (!this.store.canReplace(before))
          throw new Error('The figure changed. Review it before replacing it.');
      }
      if (choice.kind === 'open' && !choice.doc) return;
      const ok = await this.replace(choice, discard, active);
      if (!active()) return;
      if (!ok) {
        this.patch({ busy: false, failedRecovery: true });
        return;
      }
      this.patch({
        busy: false,
        downloaded: choice.kind === 'save-as' ? printPortable(this.store.document()) : null,
      });
      this.finish();
    } catch (e) {
      if (!active()) return;
      this.patch({
        busy: false,
        error: String(e),
        choice:
          choice.kind === 'geogebra'
            ? { kind: 'geogebra', phase: 'failed', fileName: choice.fileName }
            : choice.kind === 'open' && choice.file
              ? { kind: 'open' }
              : choice,
      });
    } finally {
      this.patch({ busy: false });
    }
  }
  dispose(): void {
    this.operation++;
    this.release?.();
    this.release = null;
  }
}
