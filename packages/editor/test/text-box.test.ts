/**
 * Text boxes (ADR-0085): Add Text opens a box that typing fills at once; the creation and the
 * typing are ONE undo; finishing an empty box leaves nothing; the box is dragged by its
 * anchor (its top-left corner), styled, and kept by save and reopen; old texts are unchanged.
 */
import { describe, expect, it } from 'vitest';
import { print } from '@geomira/lang/print';
import { applyEdit } from '../src/edit';
import { toolInput } from '../src/machine';
import { textOf } from '../src/text-box';
import { toolUI } from '../src/tools';
import { toolGroup } from '../src/tool-groups';
import { keyAction } from '../src/keymap';
import { click, docOf, edit, editorOf, env, idOf, useTool, valueOf } from './helpers/editor';

const FIG = 'A = (0, 0)\nB = (4, 0)';
const PROSE = 'Area = $$\\pi r^2$$\nwhere r = AB';

function typed(text: string) {
  let s = edit(editorOf(FIG), {
    kind: 'addTextBox',
    at: { x: 1.23456, y: 2.5 },
    text: text[0] ?? '',
  });
  const id = s.doc.objects[s.doc.objects.length - 1]?.id ?? -1;
  for (let i = 2; i <= text.length; i += 1)
    s = edit(s, { kind: 'liveText', id, text: text.slice(0, i), session: 'continue' });
  return { s, id };
}

describe('Add Text: a box typed at once', () => {
  it('is a tool of the marks group with its key; a click or a build only points to the box', () => {
    expect(toolUI('text_box')?.label).toBe('Add Text');
    expect(toolGroup('text_box')).toBe('marks');
    expect(keyAction({ key: '_', ctrl: false, shift: true, alt: false })).toEqual({
      kind: 'tool',
      tool: 'text_box',
    });
    const s = useTool(editorOf(FIG), 'text_box');
    const r = toolInput(s, { kind: 'finish' }, env);
    expect(r.ok).toBe(false);
    const c = toolInput(s, click(s, 0, 0), env);
    expect(!c.ok && c.reason).toBe('type in the text box');
  });

  it('the first character adds text(point, "…") styled box; the typing follows in place', () => {
    const { s, id } = typed(PROSE);
    const o = s.doc.objects.find((x) => x.id === id);
    expect(o?.style.box).toBe(true);
    expect(textOf(s, id)).toBe(PROSE);
    expect(print(s.doc)).toContain(
      `${o?.name ?? ''} = text((1.2346, 2.5), "Area = $$\\\\pi r^2$$\\nwhere r = AB") [box]`,
    );
    const v = valueOf(s, o?.name ?? '');
    expect(v.kind === 'text' && v.text).toBe(PROSE);
  });

  it('creation and typing are one undo; redo brings the whole text back', () => {
    const before = editorOf(FIG);
    const { s } = typed('Hello');
    expect(s.history.past.length).toBe(before.history.past.length + 1);
    const undone = edit(s, { kind: 'undo' });
    expect(print(undone.doc)).toBe(print(before.doc));
    const redone = edit(undone, { kind: 'redo' });
    expect(print(redone.doc)).toBe(print(s.doc));
  });

  it('finishing an empty box leaves no object and no history entry', () => {
    const before = editorOf(FIG);
    const { s, id } = typed('Hi');
    let t = edit(s, { kind: 'liveText', id, text: 'H', session: 'continue' });
    t = edit(t, { kind: 'liveText', id, text: '', session: 'continue' });
    t = edit(t, { kind: 'finishText', id });
    expect(t.doc.objects.some((o) => o.id === id)).toBe(false);
    expect(t.history.past.length).toBe(before.history.past.length);
  });

  it('a non-empty box finishes unchanged; reopened and cleared it is one undo away', () => {
    const { s, id } = typed('Keep');
    const f = applyEdit(s, { kind: 'finishText', id }, env);
    expect(f.ok && f.state.doc).toBe(s.doc);
    expect(f.ok && f.state.history).toBe(s.history);
    let t = edit(s, { kind: 'select', ids: [], mode: 'replace' });
    t = edit(t, { kind: 'liveText', id, text: 'Kee', session: 'start' });
    t = edit(t, { kind: 'liveText', id, text: '', session: 'continue' });
    t = edit(t, { kind: 'finishText', id });
    expect(t.doc.objects.some((o) => o.id === id)).toBe(false);
    const back = edit(t, { kind: 'undo' });
    expect(textOf(back, id)).toBe('Keep');
  });

  it('an incomplete formula is kept character for character', () => {
    const { s, id } = typed('x = $$\\frac{1}{');
    expect(textOf(s, id)).toBe('x = $$\\frac{1}{');
  });

  it('liveText is refused for an object that is not a text, with the reason', () => {
    const s = editorOf(FIG);
    const r = applyEdit(
      s,
      { kind: 'liveText', id: idOf(s, 'A'), text: 'x', session: 'start' },
      env,
    );
    expect(r.ok).toBe(false);
    expect(!r.ok && r.reason).toMatch(/A is not a text/u);
  });
});

describe('a text box is dragged, styled and saved', () => {
  it('dragging moves its corner by the drag and keeps its string and style', () => {
    const { s, id } = typed(PROSE);
    const name = s.doc.objects.find((o) => o.id === id)?.name ?? '';
    let t = edit(s, { kind: 'dragStart', id });
    t = edit(t, { kind: 'dragMove', to: { x: 3, y: -1 } });
    t = edit(t, { kind: 'dragEnd' });
    const v = valueOf(t, name);
    expect(v.kind === 'text' && [v.at.x, v.at.y]).toEqual([3, -1]);
    expect(textOf(t, id)).toBe(PROSE);
    expect(t.doc.objects.find((o) => o.id === id)?.style.box).toBe(true);
    expect(print(edit(t, { kind: 'undo' }).doc)).toBe(print(s.doc));
  });

  it('font, size, colour, fill and width are a style edit, printed and read back', () => {
    const { s, id } = typed(PROSE);
    const style = {
      box: true,
      font: 'serif',
      size: 20,
      color: 'blue',
      fill: '#ffffcc',
      boxWidth: 180,
    } as const;
    const t = edit(s, { kind: 'style', id, style });
    const text = print(t.doc);
    expect(text).toMatch(
      /\[[^\]]*box[^\]]*font=serif[^\]]*size=20[^\]]*fill="#ffffcc"[^\]]*box_width=180/u,
    );
    const back = docOf(text);
    expect(back.objects.find((x) => x.id === id)?.style).toEqual({ ...style });
    expect(print(back)).toBe(text);
  });

  it('a size or width out of range is refused with the reason', () => {
    const { s, id } = typed('x');
    for (const style of [
      { box: true, size: 2 },
      { box: true, boxWidth: 5000 },
    ]) {
      const r = applyEdit(s, { kind: 'style', id, style }, env);
      expect(r.ok).toBe(false);
    }
  });

  it('an older text without the box style prints and reads as before', () => {
    const old = `${FIG}\nt = text(A, "M_a")`;
    const s = editorOf(old);
    expect(s.doc.objects.find((o) => o.name === 't')?.style).toEqual({});
    expect(print(s.doc)).not.toMatch(/box/u);
  });
});
