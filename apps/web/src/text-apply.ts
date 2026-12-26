/**
 * The text panel's applies (ADR-0047: the text applies as you type). Host code around
 * packages/editor's pure draft rules (text-draft.ts); the timer and the clock are injected, so
 * the races are tested without a browser.
 *
 * - Typing restarts a pause of TEXT_APPLY_PAUSE_MS; when it ends, a text without errors about
 *   the figure shown is applied (one replaceText; applies at most TEXT_MERGE_MS apart are one
 *   history entry). The field keeps the text as typed.
 * - At the end of the pause the decision is taken against the editor's state AT THAT MOMENT: a
 *   drag in progress, or any document change since the text was typed (a drag, a tool, undo,
 *   redo, the style card, the claim bar, the command bar, an example or a link), wins:
 *   the pending apply is dropped, never applied over the newer figure, and the typed text stays
 *   with a note (stale) until Apply text or Revert text.
 * - Apply text and Ctrl+Enter apply now and format the source. Leaving the field applies
 *   like the end of a pause and preserves source (ADR-0075). Each ends the typing session.
 * - The text is parsed once per text: the diagnostics' parse is handed on to the apply.
 */
import type { Edit } from '@geomira/editor/edit';
import type { EditResult } from '@geomira/editor/result';
import { onlyInkChanged, scriptDocument, withScriptInk } from '@geomira/editor/script-ink';
import type { EditorEnv, EditorState } from '@geomira/editor/state';
import {
  applied,
  atPause,
  draftOf,
  follow,
  hasEdits,
  onApplyNow,
  settled,
  typedInto,
  type DraftDecision,
  type DraftFacts,
  type TextDraft,
} from '@geomira/editor/text-draft';
import type { Document } from '@geomira/kernel/document';
import { parseText, type ParsedText } from '@geomira/lang/parse-text';
import { printShort } from '@geomira/lang/print-short';
import type { Schedule } from './schedule';

/** The pause after the last keystroke before the text applies. */
export const TEXT_APPLY_PAUSE_MS = 500;

/** Automatic applies at most this far apart are one typing session (one undo). */
export const TEXT_MERGE_MS = 3000;

/** What the text panel needs of the page's editor (EditorStore). */
export interface TextHost {
  readonly env: EditorEnv;
  current(): EditorState;
  apply(e: Edit): EditResult;
}

export class TextApplier {
  private presentations = 0;
  private draft: TextDraft;
  private parsed: ParsedText | null = null;
  private checkedInk: { doc: Document; source: ParsedText; checked: ParsedText } | null = null;
  private composition: string | null = null;
  private sourceMessage: string | null = null;
  private followedDoc: Document;
  private shownDoc: Document | null = null;
  private shownText = '';
  private cancel: (() => void) | null = null;
  private readonly listeners = new Set<() => void>();

  constructor(
    private readonly host: TextHost,
    private readonly schedule: Schedule,
    private readonly now: () => number,
  ) {
    const doc = host.current().doc;
    this.followedDoc = doc;
    this.draft = draftOf(doc, this.shown(doc));
  }

  /**
   * The figure as the panel shows it: construction commands in the short notation (ADR-0061).
   */
  private shown(doc: Document): string {
    if (this.shownDoc !== doc) {
      this.shownDoc = doc;
      this.shownText = printShort(scriptDocument(doc), this.host.env.registry);
    }
    return this.shownText;
  }

  readonly subscribe = (listener: () => void): (() => void) => {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  };

  readonly getSnapshot = (): TextDraft => this.draft;

  /** The parse of the field's text: one per text, shared by the diagnostics and the apply. */
  private sourceParse(): ParsedText {
    const text = this.draft.text;
    if (this.parsed?.text !== text) this.parsed = parseText(text, this.host.env.registry);
    return this.parsed;
  }

  parse(): ParsedText {
    const source = this.sourceParse();
    const doc = this.host.current().doc;
    if (!source.result.doc.strokes?.length || !doc.strokes?.length) return source;
    if (this.checkedInk?.source !== source || this.checkedInk.doc !== doc)
      this.checkedInk = {
        doc,
        source,
        checked: { ...source, result: withScriptInk(doc, source.result) },
      };
    return this.checkedInk.checked;
  }

  /** Registry and editor environment used by source assistance; never a second registry. */
  get env(): EditorEnv {
    return this.host.env;
  }

  hasErrors(): boolean {
    return this.parse().result.diagnostics.some((d) => d.severity === 'error');
  }

  /** Transient IME source is user work even before compositionend commits it to the draft. */
  compose(text: string | null): void {
    this.composition = text;
  }

  /** Exact uncommitted source, including an active IME transaction. */
  unappliedText(): string | null {
    return this.composition ?? (hasEdits(this.draft) ? this.draft.text : null);
  }

  /** Whether a pause is running (an apply may follow). */
  pending(): boolean {
    return this.cancel !== null;
  }

  /** The field's text changed: the pause starts again. */
  type(text: string): void {
    this.sourceMessage = null;
    this.set(typedInto(this.draft, text));
    this.stop();
    if (this.presenting) return;
    this.cancel = this.schedule(() => {
      this.cancel = null;
      this.run(atPause(this.draft, this.facts(), this.now(), TEXT_MERGE_MS));
    }, TEXT_APPLY_PAUSE_MS);
  }

  /** Apply text, Ctrl+Enter: apply now (a stale text too: the note said so); settle. */
  applyNow(): void {
    this.stop();
    this.run(onApplyNow(this.draft, this.facts(), this.now(), TEXT_MERGE_MS));
    this.settle();
  }

  /** Blur applies valid current text and ends coalescing, preserving source (ADR-0075). */
  leave(): void {
    if (this.presenting) return;
    this.stop();
    this.run(atPause(this.draft, this.facts(), this.now(), TEXT_MERGE_MS));
    this.set({ ...this.draft, session: null });
  }

  /** Revert text: the figure's text, the typed edits dropped. */
  revert(): void {
    this.stop();
    const doc = this.host.current().doc;
    this.set(draftOf(doc, this.shown(doc)));
  }

  /**
   * The figure shown is `doc`: a draft without edits of its own follows it; a pause on an older
   * figure is dropped (its text stays, stale).
   */
  sourceNotice(): string | null {
    return this.sourceMessage;
  }

  follow(doc: Document, replacement = false): void {
    const current = this.host.current();
    // Settled panels (ADR-0014): the canvas/document stay live, but clean source is
    // published once at drag end/cancel. A late effect cannot follow an older figure.
    if (doc !== current.doc) return;
    if (current.drag !== null) {
      this.stop();
      return;
    }
    const previous = this.followedDoc;
    this.followedDoc = doc;
    if (!replacement && previous === this.draft.doc && onlyInkChanged(previous, doc)) {
      this.set({ ...this.draft, doc, session: null });
      return;
    }
    if (replacement) this.sourceMessage = null;
    else if (
      doc !== this.draft.doc &&
      !hasEdits(this.draft) &&
      this.draft.text !== this.shown(this.draft.doc)
    )
      this.sourceMessage = 'Figure edit reformatted your source.';
    if (doc !== this.draft.doc) this.stop();
    this.set(follow(this.draft, doc, () => this.shown(doc)));
  }

  get presenting(): boolean {
    return this.presentations > 0;
  }

  /**
   * A picker temporarily pauses the timer. Present also holds blur and composition-end
   * applies. Return leaves the draft pending until the author edits it or chooses Apply.
   */
  hold(reason: 'dialog' | 'present' = 'dialog'): () => void {
    if (reason === 'present') this.presentations++;
    let released = false;
    const pending = this.pending();
    this.stop();
    return () => {
      if (released) return;
      released = true;
      if (reason === 'present') {
        this.presentations--;
        return;
      }
      if (!pending || this.cancel !== null || this.presenting) return;
      this.cancel = this.schedule(() => {
        this.cancel = null;
        this.run(atPause(this.draft, this.facts(), this.now(), TEXT_MERGE_MS));
      }, TEXT_APPLY_PAUSE_MS);
    };
  }

  private stop(): void {
    this.cancel?.();
    this.cancel = null;
  }

  private facts(): DraftFacts {
    const s = this.host.current();
    return { doc: s.doc, dragging: s.drag !== null, errors: this.hasErrors() };
  }

  private run(d: DraftDecision): void {
    if (d.kind === 'none') return;
    const text = this.draft.text;
    const typing = d.typing === undefined ? {} : { typing: d.typing };
    const parsed = this.sourceParse();
    const r = this.host.apply({ kind: 'replaceText', text, parsed, keepInk: true, ...typing });
    if (r.ok) {
      const shown = parsed.result.doc.strokes?.length ? this.shown(r.state.doc) : text;
      const draft = this.draft.text === text ? typedInto(this.draft, shown) : this.draft;
      this.set(applied(draft, shown, r.state.doc, this.now()));
    }
  }

  private settle(): void {
    const doc = this.host.current().doc;
    this.set(settled(this.draft, doc, () => this.shown(doc)));
  }

  private set(d: TextDraft): void {
    if (d === this.draft) return;
    this.draft = d;
    for (const l of this.listeners) l();
  }
}
