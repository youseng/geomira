/**
 * The selection bar's colour, line style and "Use in…" (ADR-0275), and the Objects panel's
 * marks and search.
 */
import { print } from '@geomira/lang/print';
import { describe, expect, it } from 'vitest';
import { objectsByLayer, searchObjects } from '../src/panels';
import { selectionEdit, selectionSummary, type SelectionAction } from '../src/selection-actions';
import { selectionStarts, selectionSuggestions } from '../src/selection-build';
import { chooseTool } from '../src/selection-tool';
import type { EditorState } from '../src/state';
import { TOOLS } from '../src/tools';
import { edit, editorOf, env, idOf, ok } from './helpers/editor';

const FIGURE = [
  'A = (0, 0)',
  'B = (4, 0)',
  'l = line(A, B)',
  'c = circle(A, B)',
  'M = midpoint(A, B)',
].join('\n');

function select(s: EditorState, ...ns: string[]): EditorState {
  return edit(s, { kind: 'select', ids: ns.map((n) => idOf(s, n)), mode: 'replace' });
}
function act(s: EditorState, action: SelectionAction): EditorState {
  const r = selectionEdit(s, action);
  if (!r.ok) throw new Error(r.reason);
  return edit(s, r.edit);
}
const styleOf = (s: EditorState, name: string) =>
  s.doc.objects.find((o) => o.name === name)?.style ?? {};

describe('colour and line style of the selection', () => {
  it('colours every selected object in one history entry', () => {
    const s = select(editorOf(FIGURE), 'A', 'l');
    const red = act(s, { kind: 'colour', colour: 'red' });
    expect([styleOf(red, 'A').color, styleOf(red, 'l').color]).toEqual(['red', 'red']);
    expect(styleOf(red, 'B').color).toBeUndefined();
    expect(selectionSummary(red)).toMatchObject({ colour: 'red' });
    expect(print(edit(red, { kind: 'undo' }).doc)).toBe(print(s.doc));
  });

  it('says when the colours differ, and refuses a colour they all have', () => {
    const red = act(select(editorOf(FIGURE), 'A'), { kind: 'colour', colour: 'red' });
    expect(selectionSummary(select(red, 'A', 'B')).colour).toBeUndefined();
    expect(selectionSummary(select(red, 'B', 'l')).colour).toBeNull();
    const again = selectionEdit(select(red, 'A'), { kind: 'colour', colour: 'red' });
    expect(again.ok).toBe(false);
  });

  it('a line style goes to the strokes and leaves the points', () => {
    const s = select(editorOf(FIGURE), 'A', 'l', 'c');
    expect(selectionSummary(s).dash).toBe('solid');
    const dashed = act(s, { kind: 'dash', dash: 'dashed' });
    expect([styleOf(dashed, 'l').dash, styleOf(dashed, 'c').dash]).toEqual(['dashed', 'dashed']);
    expect(styleOf(dashed, 'A').dash).toBeUndefined();
    const mixed = act(select(dashed, 'l'), { kind: 'dash', dash: 'solid' });
    expect(selectionSummary(select(mixed, 'l', 'c')).dash).toBe('mixed');
  });

  it('points alone have no line style', () => {
    const s = select(editorOf(FIGURE), 'A', 'B');
    expect(selectionSummary(s).dash).toBe('none');
    expect(selectionEdit(s, { kind: 'dash', dash: 'dotted' }).ok).toBe(false);
  });

  it('keeps the rest of an object’s style', () => {
    const s = select(editorOf('A = (0, 0)\nB = (1, 0)\nl = line(A, B) [width=3]'), 'l');
    const done = act(act(s, { kind: 'colour', colour: 'blue' }), { kind: 'dash', dash: 'dotted' });
    expect(styleOf(done, 'l')).toMatchObject({ width: 3, color: 'blue', dash: 'dotted' });
  });
});

describe('the tools a selection starts', () => {
  const starts = (s: EditorState) => selectionStarts(s, TOOLS, env);

  it('one point starts a line, a midpoint and a triangle’s circle; one line a parallel', () => {
    const point = starts(select(editorOf(FIGURE), 'A'));
    for (const id of ['line', 'midpoint', 'circle3'] as const) expect(point).toContain(id);
    expect(point).not.toContain('move');
    expect(starts(select(editorOf(FIGURE), 'l'))).toContain('intersection');
  });

  it('never offers what the selection already builds, and starts what choosing starts', () => {
    for (const names of [['A'], ['A', 'B'], ['l'], ['l', 'c']]) {
      const s = select(editorOf(FIGURE), ...names);
      const now = selectionSuggestions(s, TOOLS, env).map((x) => x.tool);
      for (const id of starts(s)) {
        expect(now, id).not.toContain(id);
        const chosen = ok(chooseTool(s, id, env));
        expect(chosen.tool, id).toBe(id);
        expect(chosen.toolState.picks, id).toEqual(s.selection);
        expect(chosen.doc, id).toBe(s.doc);
      }
    }
  });

  it('nothing without a selection or in another tool', () => {
    const s = editorOf(FIGURE);
    expect(starts(s)).toEqual([]);
    expect(starts(edit(select(s, 'A'), { kind: 'tool', tool: 'line' }))).toEqual([]);
  });
});

describe('the rows of the Objects panel', () => {
  const rows = (s: EditorState) => objectsByLayer(s).flatMap((g) => g.rows);

  it('have the drawn colour, whether they drag, and the objects they name', () => {
    const s = act(select(editorOf(`${FIGURE}\nP = on(l, 0.3)`), 'l'), {
      kind: 'colour',
      colour: 'red',
    });
    const row = (n: string) => rows(s).find((r) => r.name === n);
    expect(row('l')).toMatchObject({ colour: 'red', movable: false });
    expect(row('l')?.parents).toEqual([idOf(s, 'A'), idOf(s, 'B')]);
    expect(row('A')).toMatchObject({ colour: null, movable: true, parents: [] });
    expect(row('P')?.movable).toBe(true);
    expect(row('M')?.movable).toBe(false);
  });

  it('are found by name, definition and kind; every word counts', () => {
    const groups = objectsByLayer(editorOf(FIGURE));
    const found = (q: string) => searchObjects(groups, q).flatMap((g) => g.rows.map((r) => r.name));
    expect(found('midpoint')).toEqual(['M']);
    expect(found('CIRCLE')).toEqual(['c']);
    expect(found('point a')).toContain('M');
    expect(found('line nothing')).toEqual([]);
    expect(found('  ')).toEqual(rows(editorOf(FIGURE)).map((r) => r.name));
  });
});
