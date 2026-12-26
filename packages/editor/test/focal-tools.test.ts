/** The palette, search, and the click machine use the same constructions (ADR-0307). */
import { expect, it } from 'vitest';
import { searchTools } from '../src/tool-search';
import { TOOL_GROUPS, toolGroup } from '../src/tool-groups';
import { keyAction } from '../src/keymap';
import { toolInput } from '../src/machine';
import type { EditorState } from '../src/state';
import type { ToolId } from '../src/tool-state';
import {
  addedNames,
  defText,
  editorOf,
  env,
  idOf,
  input,
  useTool,
  valueOf,
  edit,
} from './helpers/editor';

const tools = TOOL_GROUPS.flatMap((g) => g.tools);
const GIVEN = [
  'F = (-4,0)',
  'G = (4,0)',
  'P = (0,3)',
  'X = (2,0)',
  'A = (5,0)',
  'B = (-5,0)',
  'C = (0,-3)',
  'D = (3,12/5)',
  'l = line(B,A)',
  'k = conic(A,B,P,C,D)',
  'c = circle((0,0),A)',
  'a = arc(A,(0,-5),B)',
].join('\n');

function build(s: EditorState, tool: ToolId, ...picks: string[]) {
  return picks.reduce((v, n) => input(v, { kind: 'object', id: idOf(v, n) }), useTool(s, tool));
}

function single(a: EditorState, b: EditorState) {
  const names = addedNames(a, b);
  expect(names).toHaveLength(1);
  return names[0] ?? '?';
}

it('ranks the five commands, focus and foci, and the familiar arc midpoint wording first', () => {
  for (const [id, names] of [
    ['ellipse', ['ellipse', 'ellipse with foci']],
    ['hyperbola', ['hyperbola']],
    ['parabola', ['parabola', 'directrix']],
    ['foci', ['focus', 'foci']],
    ['arc_midpoint', ['arc_midpoint', 'arc midpoint', 'midpoint of an arc']],
  ] as const) {
    expect(toolGroup(id)).toBe('circles');
    for (const name of names)
      expect(searchTools(tools, name)[0], name).toMatchObject({ kind: 'tool', tool: { id } });
    const t = tools.find((tool) => tool.id === id);
    expect(keyAction({ key: t?.key ?? '', ctrl: false, alt: false, shift: true })).toEqual({
      kind: 'tool',
      tool: id,
    });
  }
});

it('focal conics use their exact clicked inputs, including directrix first', () => {
  for (const [id, picks, definition] of [
    ['ellipse', ['F', 'G', 'P'], 'ellipse(F, G, P)'],
    ['hyperbola', ['F', 'G', 'X'], 'hyperbola(F, G, X)'],
    ['parabola', ['l', 'P'], 'parabola(P, l)'],
    ['parabola', ['P', 'l'], 'parabola(P, l)'],
  ] as const) {
    const base = editorOf(GIVEN),
      s = build(base, id, ...picks),
      n = single(base, s);
    expect(defText(s, n)).toBe(definition);
    expect(valueOf(s, n).kind).toBe('conic');
  }
});

it('Focus selects both original defining points, without placing more labels over them', () => {
  const base = editorOf(GIVEN + '\ne = ellipse(F,G,P)');
  const s = build(base, 'foci', 'e');
  expect(addedNames(base, s)).toEqual([]);
  expect(s.selection).toEqual([idOf(s, 'F'), idOf(s, 'G')]);
});

it('Focus reuses a named circle center but does not treat a circumcircle vertex as a focus', () => {
  const base = editorOf(GIVEN + '\nO=(0,0)\ns=circle(O,A)\nr=circle(O,5)\nw=circle(A,B,P)');
  for (const curve of ['s', 'r']) {
    const selected = build(base, 'foci', curve);
    expect(addedNames(base, selected)).toEqual([]);
    expect(selected.selection).toEqual([idOf(base, 'O')]);
  }
  const through = build(base, 'foci', 'w');
  expect(defText(through, single(base, through))).toBe('foci(w)');
});

it('Focus fills a missing second focus and keeps the previously selected branch', () => {
  const base = editorOf(GIVEN + '\nU=foci(k,near(A))');
  const s = build(base, 'foci', 'k');
  expect(defText(s, single(base, s))).toBe('foci(k, other(U))');
  expect(edit(s, { kind: 'undo' }).doc.objects).toEqual(base.doc.objects);
});

it('a five-point ellipse gives two live foci in one undo step', () => {
  const base = editorOf(GIVEN),
    s = build(base, 'foci', 'k');
  const names = addedNames(base, s);
  expect(names).toHaveLength(2);
  const xs = names
    .map((n) => {
      expect(defText(s, n)).toMatch(/^foci\(k, /u);
      const v = valueOf(s, n);
      if (v.kind !== 'point') throw new Error('missing focus');
      expect(v.y).toBeCloseTo(0, 8);
      return v.x;
    })
    .sort((a, b) => a - b);
  expect(xs[0]).toBeCloseTo(-4, 8);
  expect(xs[1]).toBeCloseTo(4, 8);
  expect(edit(s, { kind: 'undo' }).doc.objects).toEqual(base.doc.objects);
  const again = build(s, 'foci', 'k');
  expect(addedNames(s, again)).toEqual([]);
  expect(again.selection).toEqual(names.map((n) => idOf(s, n)));
});

it('a circle and a parabola with an inline focus each produce a single point', () => {
  const base = editorOf(GIVEN + '\nq = parabola((0,2),l)');
  for (const k of ['c', 'q']) {
    const s = build(base, 'foci', k),
      n = single(base, s);
    if (k === 'c') expect(defText(s, n)).toBe('foci(c)');
    else expect(defText(s, n)).toMatch(/^foci\(q, near\(/u);
    expect(valueOf(s, n).kind).toBe('point');
  }
});

it('one click on a circular arc respects its direction, while a whole circle needs endpoints', () => {
  const base = editorOf(GIVEN + '\nU = (3,-4)\nV = (3,4)');
  const s = build(base, 'arc_midpoint', 'a'),
    M = single(base, s);
  expect(defText(s, M)).toBe('arc_midpoint(a)');
  expect(valueOf(s, M)).toMatchObject({ kind: 'point', x: 0, y: -5 });
  for (const picks of [
    ['c', 'U', 'V'],
    ['U', 'V', 'c'],
  ]) {
    const t = build(base, 'arc_midpoint', ...picks),
      N = single(base, t);
    expect(defText(t, N)).toBe('arc_midpoint(c, U, V)');
    expect(valueOf(t, N)).toMatchObject({ kind: 'point', x: 5, y: 0 });
  }
  const r = toolInput(useTool(base, 'arc_midpoint'), { kind: 'object', id: idOf(base, 'k') }, env);
  expect(r.ok).toBe(false);
});
