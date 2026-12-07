/**
 * Text boxes (ADR-0085): the edits behind the app's Add Text box. A text box is a text object
 * `text(point(x, y), "…")` with the `box` style; its anchor is its top-left corner.
 *
 * - `addTextBox` adds one at `at` (world, rounded as a new point is: rounding.ts) with the
 *   string typed so far, and opens a live session on it (ADR-0063), so the typing that
 *   follows is the SAME history entry as the creation: one undo removes the box.
 * - `liveText` sets the string of a text object (its definition's second argument), coalesced
 *   like the style card's controls: `start` records an entry, `continue` extends it.
 * - `finishText` ends the editing: an empty text is removed, in the open session when there is
 *   one (so a box created and emptied leaves no entry at all); a non-empty one is kept as is.
 *
 * Degenerate: an object that is not a text, or whose definition is not `text(anchor, string)`
 * → refused with the reason; a string the language cannot hold is impossible (every string
 * prints quoted, lexString reads it back).
 */
import type { DocEdit } from '@geomira/kernel/doc-edit';
import type { Style } from '@geomira/kernel/document';
import { findObject } from '@geomira/kernel/document';
import { call, type Expr } from '@geomira/kernel/expr';
import type { Vec } from '@geomira/kernel/value';
import { assertNever } from '@geomira/num/assert';
import { freePoint, gridOf } from './create';
import { freshName } from './names';
import type { EditorState } from './state';

export type TextBoxEdit =
  | {
      readonly kind: 'addTextBox';
      readonly at: Vec<number>;
      readonly text: string;
      /** More text box fields (font, size, …); `box` is always set. */
      readonly style?: Style;
    }
  | {
      readonly kind: 'liveText';
      readonly id: number;
      readonly text: string;
      readonly session: 'start' | 'continue';
    }
  | { readonly kind: 'finishText'; readonly id: number };

/** The document edit a text box edit makes, how it coalesces, and the object it is about. */
export interface TextBoxStep {
  readonly edit: DocEdit;
  readonly session: 'start' | 'continue';
  /** The object; undefined for a new box (the step's id). */
  readonly id: number | undefined;
}

/** A text's definition with `text` as its string, or why it has none. */
function withString(def: Expr, text: string, name: string): Expr | string {
  if (def.kind !== 'call' || def.tool !== 'text') return `${name} is not a text`;
  const [anchor, str] = def.args;
  if (anchor === undefined || str?.kind !== 'str') return `${name} has no string of its own`;
  return call('text', [anchor, { kind: 'str', value: text }, ...def.args.slice(2)]);
}

/** The string of a text object, or undefined when it has none of its own. */
export function textOf(state: EditorState, id: number): string | undefined {
  const d = findObject(state.doc, id)?.def;
  const s = d?.kind === 'call' && d.tool === 'text' ? d.args[1] : undefined;
  return s?.kind === 'str' ? s.value : undefined;
}

/**
 * The step of a text box edit: the edit to apply and its session; null when there is
 * nothing to do (a non-empty text finished); a string when it is refused.
 */
export function textBoxStep(state: EditorState, e: TextBoxEdit): TextBoxStep | string | null {
  switch (e.kind) {
    case 'addTextBox': {
      const def = call('text', [freePoint(e.at, gridOf(state)), { kind: 'str', value: e.text }]);
      const object = {
        name: freshName(state.doc, 'text'),
        def,
        style: { ...e.style, box: true },
        layers: [state.activeLayer],
      };
      return { edit: { kind: 'add', object }, session: 'start', id: undefined };
    }
    case 'liveText': {
      const o = findObject(state.doc, e.id);
      if (o === undefined) return 'the text is gone';
      const def = withString(o.def, e.text, o.name);
      if (typeof def === 'string') return def;
      return { edit: { kind: 'redefine', id: e.id, def }, session: e.session, id: e.id };
    }
    case 'finishText': {
      const text = textOf(state, e.id);
      if (text === undefined) return findObject(state.doc, e.id) ? null : 'the text is gone';
      if (text.trim() !== '') return null;
      return { edit: { kind: 'remove', id: e.id }, session: 'continue', id: e.id };
    }
    default:
      return assertNever(e, 'text box edit');
  }
}
