import {
  defaultKeymap,
  history,
  historyKeymap,
  invertedEffects,
  isolateHistory,
  redo,
} from '@codemirror/commands';
import { Annotation, EditorState, StateEffect, Transaction } from '@codemirror/state';
import {
  EditorView,
  keymap,
  highlightActiveLine,
  placeholder,
  type ViewUpdate,
} from '@codemirror/view';
import type { EditorStore } from './store';
import {
  editAdjacent,
  formatted,
  liveMode,
  presentation,
  writingFocus,
} from './writeup-decorations';
import { createWriteUpFormatter } from './writeup-layout';
import type { WriteUpInput, WritingCheckpoint } from './writeup-input';

// When CodeMirror combines consecutive keystrokes it maps the later inverses
// over the earlier change. Retain only the layout from before the group.
const layoutBefore = StateEffect.define<WritingCheckpoint>({ map: () => undefined });
const initialLayout = Annotation.define<WritingCheckpoint>();

const mathKeys = [
  { key: 'ArrowLeft', run: (view: EditorView) => editAdjacent(view, false) },
  { key: 'ArrowRight', run: (view: EditorView) => editAdjacent(view, true) },
  { key: 'Backspace', run: (view: EditorView) => editAdjacent(view, false) },
  { key: 'Delete', run: (view: EditorView) => editAdjacent(view, true) },
];

/** One editor state for both modes. The document store owns the source and the
 * browser editor owns selection, Undo, clipboard, composition and text navigation. */
export class WriteUpLive {
  private readonly view: EditorView;
  private readonly format = createWriteUpFormatter();
  private visible = false;
  private queued = false;
  private destroyed = false;

  constructor(
    parent: HTMLElement,
    private store: EditorStore,
    private report: (message: string) => void,
    private readonly input: WriteUpInput,
  ) {
    const source = store.getSnapshot().writeUp;
    const pending = input.takePending();
    const initial = this.initialState(pending?.source ?? source);
    // Build the history before attaching the view. The draft is already
    // saved, so replaying it must not publish another document change.
    const state = pending
      ? initial.update({
          changes: { from: 0, to: initial.doc.length, insert: source },
          annotations: [initialLayout.of(pending.layout), isolateHistory.of('full')],
        }).state
      : initial;
    this.view = new EditorView({ parent, state });
  }

  private initialState(doc: string) {
    return EditorState.create({
      doc,
      extensions: [
        EditorState.lineSeparator.of('\n'),
        history(),
        invertedEffects.of((tr) =>
          tr.docChanged
            ? [layoutBefore.of(tr.annotation(initialLayout) ?? this.input.checkpoint())]
            : [],
        ),
        highlightActiveLine(),
        EditorView.lineWrapping,
        presentation,
        keymap.of([
          ...mathKeys,
          ...historyKeymap,
          // CodeMirror supplies Ctrl+Y on Windows. Also accept the geometry editor's redo key.
          { win: 'Ctrl-Shift-z', run: redo, preventDefault: true },
          ...defaultKeymap,
        ]),
        placeholder('Write your solution…'),
        EditorView.updateListener.of((update) => {
          this.changed(update);
        }),
        EditorView.domEventObservers({
          compositionstart: () => {
            this.store.writeUpComposing = true;
          },
          compositionend: () => {
            this.store.writeUpComposing = false;
            this.schedule();
          },
        }),
      ],
    });
  }

  private changed(update: ViewUpdate) {
    if (update.docChanged) {
      const change = update.transactions.find((tr) => tr.docChanged);
      const record = change?.effects.find((e) => e.is(layoutBefore));
      this.input.change(
        update.state.sliceDoc(),
        record?.is(layoutBefore) ? record.value : undefined,
      );
    }
    if (update.focusChanged && !update.view.hasFocus) this.input.end();
    if (update.docChanged || update.focusChanged) this.schedule();
  }

  private schedule() {
    if (this.queued || this.destroyed || !this.visible) return;
    this.queued = true;
    queueMicrotask(() => {
      this.queued = false;
      if (this.destroyed || !this.visible || this.store.writeUpComposing) return;
      const { state, hasFocus } = this.view;
      const current = state.field(presentation);
      if (!current.live) return;
      const effects = [];
      if (current.focused !== hasFocus) effects.push(writingFocus.of(hasFocus));
      if (current.doc !== state.doc) {
        try {
          effects.push(formatted.of(this.format(state.sliceDoc())));
          this.report('');
        } catch (error) {
          effects.push(formatted.of(null));
          this.report(error instanceof Error ? error.message : 'Live formatting is unavailable.');
        }
      }
      if (effects.length) this.view.dispatch({ effects });
    });
  }

  update(visible: boolean, live: boolean) {
    if (!visible) this.input.end();
    if (visible && !this.visible) this.view.requestMeasure();
    this.visible = visible;
    const source = this.store.getSnapshot().writeUp;
    const state = this.view.state;
    const modeChanged = live !== state.field(presentation).live;
    if (source !== state.sliceDoc()) {
      this.view.dispatch({
        changes: { from: 0, to: state.doc.length, insert: source },
        effects: liveMode.of(live),
        annotations: Transaction.addToHistory.of(false),
      });
    } else if (modeChanged) this.view.dispatch({ effects: liveMode.of(live) });
    this.schedule();
  }

  focus() {
    this.view.focus();
  }
  destroy() {
    this.input.end();
    this.destroyed = true;
    this.store.writeUpComposing = false;
    this.view.destroy();
  }
}
