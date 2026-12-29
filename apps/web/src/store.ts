import { followRecipe, keepRecipe } from './recipe-progress';
import { TextApplier } from './text-apply';
import { timeout } from './schedule';
import type { RecoveryObservation } from '@geomira/editor/persistence';
import { CLAIM_TESTING, CLAIMS_UNAVAILABLE, DISCOVERY } from './features';
/**
 * The page's editor: one packages/editor EditorState, changed ONLY through applyEdit,
 * toolInput and runCommand (note A of Run 8b: the UI is a thin layer; no geometry,
 * selector, verdict or autosave logic here). An external store (useSyncExternalStore): the
 * latest state is available between renders, so pointer handlers build on it. A refusal is
 * shown as a notice; an exception (a bug) is reported as an internal error with the debug
 * report at hand (note D).
 */
import { useSyncExternalStore } from 'react';
import type { Origin } from '@geomira/editor/autosave';
import { runCommand, type CommandResult } from '@geomira/editor/command';
import type { Size } from '@geomira/scene/viewport';
import { runClaimText } from '@geomira/editor/claim-bar';
import { applyEdit, type Edit } from '@geomira/editor/edit';
import { toolInput, type ToolInput } from '@geomira/editor/machine';
import type { EditResult } from '@geomira/editor/result';
import { createEditor, envFor, type EditorEnv, type EditorState } from '@geomira/editor/state';
import { emptyDocument } from '@geomira/kernel/document';
import { parsePortable, printPortable, type PortableDocument } from '@geomira/lang/portable';
import {
  HandoutLayers,
  type Notice,
  type Snapshot,
  portable,
  unpack,
  writingChange,
  type HandoutState,
} from './session-document';
import { partialNotice } from './recovery-open';
import { Autosave } from './persist';
import type { RevisionStorage } from './revision-storage';

export type { Notice, Snapshot } from './session-document';

function errorText(e: unknown): string {
  return e instanceof Error ? `${e.name}: ${e.message}` : String(e);
}

export class EditorStore {
  private snap: Snapshot;
  private readonly handoutLayers = new HandoutLayers();
  private readonly listeners = new Set<() => void>();
  readonly autosave: Autosave;
  readonly textDraft: TextApplier;

  constructor(
    private readonly base: EditorEnv,
    private readonly onInternal: (message: string) => void,
    storage?: RevisionStorage,
  ) {
    this.autosave = new Autosave({
      registry: base.registry,
      ...(storage === undefined ? {} : { storage }),
    });
    this.snap = {
      state: createEditor(emptyDocument(), base),
      notice: null,
      openCount: 0,
      writeUp: '',
      writeUpRevision: 0,
      fits: 0,
    };
    this.textDraft = new TextApplier(this, timeout, () => performance.now());
  }

  /** Geomira's own tools, without the figure's. */
  get registry(): EditorEnv['registry'] {
    return this.base.registry;
  }

  /** The tools of the figure: Geomira's, and the commands the figure defines (ADR-0279). */
  get env(): EditorEnv {
    return envFor(this.current().doc, this.base);
  }

  readonly subscribe = (listener: () => void): (() => void) => {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  };

  readonly getSnapshot = (): Snapshot => this.snap;

  current(): EditorState {
    return this.snap.state;
  }

  writeUpComposing = false;
  private switchIntent = 0;

  document(geometry = this.current().doc): PortableDocument {
    return portable(geometry, this.snap);
  }

  /** Invalidate pending switches before detaching the authoring surface (ADR-0283). */
  holdForPresent(): () => void {
    this.switchIntent++;
    return this.textDraft.hold('present');
  }

  canReplace(before: Snapshot): boolean {
    return (
      !this.textDraft.presenting &&
      !this.writeUpComposing &&
      before.state.doc === this.current().doc &&
      before.openCount === this.snap.openCount &&
      before.writeUpRevision === this.snap.writeUpRevision
    );
  }

  setWriteUp(source: string, start = this.snap): void {
    if (this.textDraft.presenting || source === this.snap.writeUp) return;
    const base = start.openCount === this.snap.openCount ? start : this.snap;
    this.saveWriting({ writeUp: source, ...writingChange(base, source) });
  }

  setHandout(handout: HandoutState['handout']): void {
    if (this.textDraft.presenting || (!handout && !this.snap.handout && !this.snap.handoutNotice))
      return;
    this.saveWriting({ handout, handoutNotice: '' });
  }

  private saveWriting(patch: HandoutState & { writeUp?: string }): void {
    this.autosave.edited();
    this.publish({ ...patch, writeUpRevision: this.snap.writeUpRevision + 1 });
    // Register before returning from native input, including a pagehide before React effects.
    this.autosave.schedule(() => {
      this.saveSettled();
    }, 200);
  }

  saveSettled(): void {
    const doc = this.document(this.beforeDrag ?? this.current().doc);
    void this.autosave.save(() => printPortable(doc));
  }

  /** Examples and incoming links preserve the current write-up before replacing it. */
  beforeBrowse(open: () => void): void {
    if (this.textDraft.presenting) return;
    const intent = ++this.switchIntent;
    const before = this.getSnapshot();
    const hasWriting = !!before.writeUp || !!before.handout || before.writeUpRevision > 0;
    if (this.writeUpComposing || (hasWriting && this.textDraft.unappliedText() !== null)) {
      this.setNotice({
        tone: 'info',
        text: 'Finish the current text edit before switching documents.',
      });
      return;
    }
    if (!hasWriting) {
      open();
      return;
    }
    void this.retrySaving()
      .then((saved) => {
        if (intent !== this.switchIntent) return;
        if (
          saved &&
          this.canReplace(before) &&
          this.textDraft.unappliedText() === null &&
          this.autosave.getStatus().phase !== 'conflict'
        )
          open();
        else
          this.setNotice({
            tone: 'info',
            text: 'Your document remains open. Check its save status and retry the switch.',
          });
      })
      .catch(() => {
        this.setNotice({ tone: 'error', text: 'Saving failed. Your document remains open.' });
      });
  }

  private publish(patch: Partial<Snapshot>): void {
    this.snap = this.handoutLayers.merge(this.snap, patch);
    if (patch.state !== undefined)
      this.textDraft.follow(this.snap.state.doc, patch.openCount !== undefined);
    for (const l of this.listeners) l();
  }

  setNotice(notice: Notice | null): void {
    if (notice !== this.snap.notice) this.publish({ notice });
  }

  /** The document when the current drag started (a drag is one edit, or none if canceled). */
  private beforeDrag: EditorState['doc'] | null = null;

  /**
   * Marks the session edited (autosave, share links) when a document change is committed: an
   * edit, or a drag at its end if it moved anything. A canceled drag restores the document and
   * is no edit (Run 10 audit: each dragMove marked a link session edited, so a canceled drag
   * saved the link and removed its hash).
   */
  private noteEdit(after: EditorState, before: EditorState): void {
    if (after.drag !== null) {
      if (before.drag === null) this.beforeDrag = before.doc;
      return;
    }
    const from = this.beforeDrag ?? before.doc;
    this.beforeDrag = null;
    if (after.doc === from) return;
    this.autosave.edited();
    // Register before returning to the browser so pagehide can flush in this turn.
    // Coalesce synchronous commands and never enqueue intermediate drag frames.
    this.autosave.schedule(() => {
      this.saveSettled();
    }, 0);
  }

  private commit(edit: EditResult, before: EditorState): EditResult {
    const { result: r, handout } = this.handoutLayers.plan(this.snap, edit);
    if (!r.ok) {
      const d = r.diagnostics === undefined ? {} : { diagnostics: r.diagnostics };
      const refusal: Notice = { tone: 'refusal', text: r.reason, ...d };
      this.setNotice(keepRecipe(this.snap.notice, refusal));
      return r;
    }
    if (!CLAIM_TESTING && r.state.tool === 'claim') {
      this.setNotice({ tone: 'info', text: CLAIMS_UNAVAILABLE });
      return { ok: false, state: before, reason: CLAIMS_UNAVAILABLE };
    }
    this.noteEdit(r.state, before);
    // Only a document edit or tool action answers a refusal (ADR-0028).
    const s = r.state;
    const acted =
      s.doc !== before.doc || s.tool !== before.tool || s.toolState !== before.toolState;
    const old = this.snap.notice;
    const answered = acted && (old?.tone === 'refusal' || old?.transient === true);
    const notice: Notice | null =
      old?.recipeRun && acted
        ? followRecipe(old, r)
        : r.notice === undefined
          ? answered
            ? null
            : old
          : { tone: 'info', text: r.notice, transient: true };
    this.publish({ state: r.state, notice, handout });
    return r;
  }

  private guarded(f: () => EditResult): EditResult {
    const s = this.current();
    if (this.textDraft.presenting) return { ok: false, state: s, reason: 'Present is open.' };
    try {
      return this.commit(f(), s);
    } catch (e) {
      this.onInternal(errorText(e));
      return { ok: false, state: s, reason: 'internal error' };
    }
  }

  apply(e: Edit): EditResult {
    return this.guarded(() => applyEdit(this.current(), e, this.env));
  }

  /** An editor action built of edits (the views actions of @geomira/editor/views). */
  run(action: (s: EditorState, env: EditorEnv) => EditResult): EditResult {
    return this.guarded(() => action(this.current(), this.env));
  }

  input(i: ToolInput): EditResult {
    return this.guarded(() => toolInput(this.current(), i, this.env));
  }

  /** Runs a command-bar line; its errors are returned (shown under the bar), not noticed. */
  command(line: string, size?: Size): CommandResult | undefined {
    if (this.textDraft.presenting) return undefined;
    const s = this.current();
    if (
      (!CLAIM_TESTING &&
        /^(?:(?:tool\s+)?claim|test(?:\s+(?:local|global))?|branchFix)$/iu.test(line.trim())) ||
      (!DISCOVERY && /^(?:find|hunt|discover)$/iu.test(line.trim()))
    )
      return { kind: 'error', reason: CLAIMS_UNAVAILABLE, diagnostics: [] };
    try {
      const r = runCommand(s, line, this.env, size);
      if (r.kind === 'error') return r;
      const result = this.commit(r.result, s);
      return result.ok
        ? r
        : { kind: 'error', reason: result.reason, diagnostics: result.diagnostics ?? [] };
    } catch (e) {
      this.onInternal(errorText(e));
      return undefined;
    }
  }

  /** Runs the claim box's text (ADR-0051); its errors are returned, with columns of the box. */
  claim(text: string): CommandResult | undefined {
    if (this.textDraft.presenting) return undefined;
    if (!CLAIM_TESTING) return { kind: 'error', reason: CLAIMS_UNAVAILABLE, diagnostics: [] };
    const s = this.current();
    try {
      const r = runClaimText(s, text, this.env);
      if (r.kind === 'edit') this.commit(r.result, s);
      return r;
    } catch (e) {
      this.onInternal(errorText(e));
      return undefined;
    }
  }

  open(
    doc: PortableDocument,
    origin: Origin,
    notice: Notice | null = null,
    preserveCurrent = true,
    recoveredSource: string | null = null,
  ): void {
    if (this.textDraft.presenting) return;
    // Capture the settled document before changing the saving session.
    const before = this.current();
    const prior = this.document(this.beforeDrag ?? before.doc);
    if (
      preserveCurrent &&
      (before.drag === null || this.snap.writeUpRevision > 0) &&
      (this.snap.openCount > 0 || this.autosave.wasEdited())
    )
      this.autosave.schedule(() => {
        void this.autosave.save(() => printPortable(prior));
      }, 0);
    void this.autosave.flush();
    this.autosave.opened(origin, printPortable(doc), recoveredSource);
    this.switchIntent++;
    this.writeUpComposing = false;
    this.beforeDrag = null;
    const { geometry, writeUp, handout, handoutNotice } = unpack(doc);
    const state = createEditor(geometry, this.env);
    this.publish({
      state,
      notice: notice ?? (handoutNotice ? { tone: 'info', text: handoutNotice } : null),
      openCount: this.snap.openCount + 1,
      writeUp,
      handout,
      handoutNotice,
      writeUpRevision: 0,
      fits: this.snap.fits + 1,
    });
  }

  /** Capture the latest settled document before a deliberate retry or reload. */
  retrySaving(): Promise<boolean> {
    const state = this.current();
    if (state.drag !== null) return Promise.resolve(false);
    this.autosave.schedule(() => {
      this.saveSettled();
    }, 0);
    return this.autosave.retry();
  }

  /** Await a recoverable restore; an edit during its transaction must not be replaced. */
  async restoreRevision(
    id?: string,
    resolve = false,
    observation?: RecoveryObservation,
  ): Promise<boolean> {
    if (this.textDraft.presenting || this.writeUpComposing) return false;
    const before = this.snap;
    const intent = this.switchIntent;
    const text = await this.autosave.restore(
      printPortable(this.document()),
      id,
      resolve,
      observation,
    );
    if (text === undefined) return false;
    if (intent !== this.switchIntent || !this.canReplace(before)) {
      this.setNotice({
        tone: 'info',
        text: 'Recovery was saved, but the figure changed while restoring. Choose the recovery version again to open it.',
      });
      return false;
    }
    this.openText(text, 'autosave', false);
    return true;
  }

  /** Asks for the view to fit the figure once it is drawn (useFitOnOpen). */
  requestFit(): void {
    if (this.textDraft.presenting) return;
    this.publish({ fits: this.snap.fits + 1 });
  }

  /** Opens a text (parse is total: lines with errors are left out and listed). */
  openText(text: string, origin: Origin, preserveCurrent = true): void {
    const r = parsePortable(text, this.env.registry);
    const notice = partialNotice(text, r.diagnostics);
    this.open(r.doc, origin, notice, preserveCurrent, notice === null ? text : null);
  }
}

/** The store's snapshot in a component. */
export function useSnapshot(store: EditorStore): Snapshot {
  return useSyncExternalStore(store.subscribe, store.getSnapshot, store.getSnapshot);
}
