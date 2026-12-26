/**
 * Text boxes on the board (ADR-0085), drawn over the canvas as DOM so formulas are typeset
 * (KaTeX, MathML output) and the text can be selected:
 *
 * - a box shows its prose (line breaks kept, wrapped at its width) and its `$$…$$` formulas;
 *   a formula KaTeX refuses shows its source, never nothing;
 * - its handle (the grip on its top edge) drags it: the editor's drag edits, so a drag is one
 *   undo and the corner is rounded as a dragged point's; the text itself stays selectable;
 * - a double-click opens it for editing in place: a text area with its source, every change
 *   applied at once (`liveText`, one undo per opening); leaving it (a click elsewhere, Escape)
 *   finishes it, and an emptied box is removed;
 * - Add Text opens a draft box at once, focused (at the centre of the view, or where the
 *   canvas is clicked): its first character makes the object (`addTextBox`), the rest of the
 *   typing is the same undo; leaving it empty makes nothing.
 */
import {
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
  type RefObject,
} from 'react';
import katex from 'katex';
import type { Style } from '@geomira/kernel/document';
import { textOf } from '@geomira/editor/text-box';
import type { DisplayList } from '@geomira/scene/display';
import { paletteColour } from '@geomira/scene/palette';
import { boxPadding, boxSegments, lineHeight, textBoxStyle } from '@geomira/scene/text-box';
import type { TextBoxStyle } from '@geomira/scene/text-box';
import type { PlacedLabel } from '@geomira/scene/types';
import { toScreen, toWorld, type Vec2 } from '@geomira/scene/viewport';
import { around, type Box } from './card-place';
import { boxFamily, boxInk } from './render-box';
import { LIGHT_THEME, type Theme } from './render';
import { useTheme } from './theme';
import type { BoardHost } from './board-host';
import { logicalPoint } from './surface-coordinates';

/** What is being typed: a draft (no object yet) at a screen point, or an object. */
export type Typing =
  | { readonly kind: 'draft'; readonly at: Vec2 }
  | { readonly kind: 'object'; readonly id: number; readonly created: boolean };

export interface TextBoxesProps {
  readonly store: BoardHost;
  readonly display: DisplayList | null;
  readonly canvas: HTMLCanvasElement | null;
  readonly selection: readonly number[];
  readonly typing: Typing | null;
  readonly onTyping: (t: Typing | null) => void;
  readonly onStyle: (id: number, anchor: Box) => void;
}

const MAX_FORMULA = 2000;

/** A formula as MathML, or the reason KaTeX refuses it. */
function typeset(tex: string): { readonly html: string } | { readonly error: string } {
  try {
    if (tex.length > MAX_FORMULA) throw new Error('Formula too long');
    const html = katex.renderToString(tex, {
      output: 'mathml',
      trust: false,
      throwOnError: true,
      strict: 'ignore',
      maxSize: 25,
      maxExpand: 200,
    });
    return { html };
  } catch (e) {
    return { error: e instanceof Error ? e.message : 'invalid formula' };
  }
}

function Formula({ tex }: { readonly tex: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const out = useMemo(() => typeset(tex), [tex]);
  useLayoutEffect(() => {
    // KaTeX's MathML of a trusted-off formula (no links, no HTML): set as markup.
    if (ref.current !== null && 'html' in out) ref.current.innerHTML = out.html;
  }, [out]);
  if ('error' in out)
    return (
      <span className="tb-math-error" title={out.error}>
        {`$$${tex}$$`}
      </span>
    );
  return <span ref={ref} className="tb-math" />;
}

/** The box's content: prose and typeset formulas, in order. */
export function BoxContent({ text }: { readonly text: string }) {
  const parts = useMemo(() => boxSegments(text), [text]);
  return (
    <>
      {parts.map((p, i) =>
        p.kind === 'prose' ? <span key={i}>{p.text}</span> : <Formula key={i} tex={p.tex} />,
      )}
    </>
  );
}

/** The CSS of a box: corner, font, colours, width (CSS px of the overlay). */
export function boxCss(
  at: Vec2,
  s: TextBoxStyle,
  color: string | null,
  k: number,
  theme: Theme = LIGHT_THEME,
): CSSProperties {
  const fill = paletteColour(s.fill);
  return {
    left: at.x * k,
    top: at.y * k,
    fontFamily: boxFamily(s.font),
    fontSize: s.size * k,
    lineHeight: `${String(lineHeight(s) * k)}px`,
    padding: boxPadding(s) * k,
    color: boxInk(color, fill !== null, theme),
    ...(fill === null ? {} : { background: fill }),
    ...(s.width === null ? {} : { width: (s.width + 2 * boxPadding(s)) * k }),
  };
}

/** CSS px of the overlay per logical px of the display. */
function scaleOf(canvas: HTMLCanvasElement | null, display: DisplayList): number {
  const w = canvas?.getBoundingClientRect().width ?? 0;
  return w > 0 ? w / display.view.size.width : 1;
}

/** The drag of a box by its handle: the editor's drag, with the grip's offset kept. */
function useHandleDrag(p: TextBoxesProps, l: PlacedLabel) {
  const grab = useRef<Vec2 | null>(null);
  const { store, display, canvas } = p;
  const local = (e: { clientX: number; clientY: number }) => {
    const r = canvas?.getBoundingClientRect();
    if (r === undefined || display === null) return null;
    return logicalPoint({ x: e.clientX, y: e.clientY }, r, display.view.size);
  };
  return {
    onPointerDown: (e: React.PointerEvent<HTMLElement>) => {
      const at = local(e);
      if (at === null || e.button !== 0) return;
      e.preventDefault();
      e.stopPropagation();
      if (!store.apply({ kind: 'dragStart', id: l.id }).ok) return;
      store.apply({ kind: 'select', ids: [l.id], mode: 'replace' });
      grab.current = { x: l.at.x - at.x, y: l.at.y - at.y };
      e.currentTarget.setPointerCapture(e.pointerId);
    },
    onPointerMove: (e: React.PointerEvent<HTMLElement>) => {
      const at = local(e);
      const g = grab.current;
      if (at === null || g === null || display === null) return;
      store.apply({
        kind: 'dragMove',
        to: toWorld(display.view, { x: at.x + g.x, y: at.y + g.y }),
      });
    },
    onPointerUp: () => {
      if (grab.current === null) return;
      grab.current = null;
      store.apply({ kind: 'dragEnd' });
    },
    onPointerCancel: () => {
      if (grab.current === null) return;
      grab.current = null;
      store.apply({ kind: 'dragCancel' });
    },
  };
}

function ShownBox(p: TextBoxesProps & { readonly l: PlacedLabel; readonly k: number }) {
  const theme = useTheme();
  const { l, k, store } = p;
  const drag = useHandleDrag(p, l);
  if (l.box === undefined) return null;
  const selected = p.selection.includes(l.id);
  const name = store.current().doc.objects.find((o) => o.id === l.id)?.name ?? '';
  return (
    <div
      className={selected ? 'text-box tb-selected' : 'text-box'}
      style={{ ...boxCss(l.at, l.box.style, l.color, k, theme), opacity: l.opacity }}
      data-name={name}
      onDoubleClick={() => {
        p.onTyping({ kind: 'object', id: l.id, created: false });
      }}
      onClick={(e) => {
        store.apply({ kind: 'select', ids: [l.id], mode: e.shiftKey ? 'toggle' : 'replace' });
      }}
      onContextMenu={(e) => {
        e.preventDefault();
        p.onStyle(l.id, around(e.clientX, e.clientY, 10));
      }}
    >
      <span
        className="tb-handle"
        role="button"
        tabIndex={-1}
        aria-label={`Drag the text ${name}`}
        title="Drag the text box (double-click the text to edit it)"
        {...drag}
      />
      <div className="tb-body">
        <BoxContent text={l.text} />
      </div>
    </div>
  );
}

/** Where a box being typed is (screen) and its style: the object's, or a draft's defaults. */
function typingPlace(
  p: TextBoxesProps,
  t: Typing,
  last: { current: Vec2 | null },
): { at: Vec2; style: Style } | null {
  const { display } = p;
  if (display === null) return null;
  if (t.kind === 'draft') return { at: t.at, style: { box: true } };
  const s = p.store.current();
  const o = s.doc.objects.find((x) => x.id === t.id);
  const v = s.values.values.get(t.id);
  // An emptied text has no value: the box stays where it last was.
  if (v?.kind === 'text') last.current = { x: v.at.x, y: v.at.y };
  if (o === undefined || last.current === null) return null;
  return { at: toScreen(display.view, last.current), style: o.style };
}

function TypingBox(p: TextBoxesProps & { readonly t: Typing; readonly k: number }) {
  const theme = useTheme();
  const { store, t, k, onTyping } = p;
  const ref = useRef<HTMLTextAreaElement>(null);
  const last = useRef<Vec2 | null>(null);
  const started = useRef(t.kind === 'object' && t.created);
  const [text, setText] = useState(() =>
    t.kind === 'object' ? (textOf(store.current(), t.id) ?? '') : '',
  );
  useLayoutEffect(() => {
    const el = ref.current;
    if (el === null || document.activeElement === el) return;
    el.focus();
    el.setSelectionRange(el.value.length, el.value.length);
  }, [t]);
  const place = typingPlace(p, t, last);
  const style = place === null ? null : textBoxStyle({ ...place.style, box: true });
  if (place === null || style === null || p.display === null) return null;
  const view = p.display.view;
  const finish = () => {
    if (t.kind === 'object') store.apply({ kind: 'finishText', id: t.id });
    onTyping(null);
    if (store.current().tool === 'text_box') store.apply({ kind: 'tool', tool: 'move' });
  };
  const change = (value: string) => {
    setText(value);
    if (t.kind === 'draft') {
      const r = store.apply({ kind: 'addTextBox', at: toWorld(view, t.at), text: value });
      if (!r.ok || r.id === undefined) return;
      started.current = true;
      onTyping({ kind: 'object', id: r.id, created: true });
      return;
    }
    const session = started.current ? 'continue' : 'start';
    if (store.apply({ kind: 'liveText', id: t.id, text: value, session }).ok)
      started.current = true;
  };
  const colour = paletteColour(place.style.color ?? null);
  return (
    <div className="text-box tb-typing" style={boxCss(place.at, style, colour, k, theme)}>
      <TextArea
        ref={ref}
        text={text}
        wide={style.width !== null}
        onChange={change}
        onFinish={finish}
      />
    </div>
  );
}

/** The text area of a box being typed; Escape leaves it (which finishes the box). */
function TextArea(p: {
  readonly ref: RefObject<HTMLTextAreaElement | null>;
  readonly text: string;
  readonly wide: boolean;
  readonly onChange: (text: string) => void;
  readonly onFinish: () => void;
}) {
  return (
    <textarea
      ref={p.ref}
      className="tb-input"
      style={p.wide ? { width: '100%' } : undefined}
      aria-label="Text box"
      value={p.text}
      rows={Math.max(1, p.text.split('\n').length)}
      spellCheck={false}
      placeholder="Text, $$formula$$"
      onChange={(e) => {
        p.onChange(e.target.value);
      }}
      onBlur={p.onFinish}
      onKeyDown={(e) => {
        if (e.key === 'Escape') {
          e.preventDefault();
          e.currentTarget.blur();
        }
      }}
    />
  );
}

/** The board's text boxes (see the module comment). */
export function TextBoxes(p: TextBoxesProps) {
  const { display, typing } = p;
  if (display === null || display.problem !== null) return null;
  const k = scaleOf(p.canvas, display);
  const editing = typing?.kind === 'object' ? typing.id : null;
  return (
    <div className="text-boxes">
      {display.labels
        .filter((l) => l.box !== undefined && l.id !== editing)
        .map((l) => (
          <ShownBox key={l.id} {...p} l={l} k={k} />
        ))}
      {typing !== null && (
        // A draft and the box it makes are one text area (its focus and caret are kept).
        <TypingBox
          key={typing.kind === 'object' && !typing.created ? typing.id : 'new'}
          {...p}
          t={typing}
          k={k}
        />
      )}
    </div>
  );
}
