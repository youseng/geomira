/**
 * Build from the selection (ADR-0089): the tools offered for the Move tool's selection build
 * exactly what choosing the tool would, keep the Move tool and the selection, and offer
 * nothing that exists already or is Undefined.
 */
import { describe, expect, it } from 'vitest';
import { applyEdit } from '../src/edit';
import { buildFromSelection, selectionPreview, selectionSuggestions } from '../src/selection-build';
import { chooseTool } from '../src/selection-tool';
import type { EditorState } from '../src/state';
import { TOOLS } from '../src/tools';
import { defText, editorOf, env, idOf, ok, useTool } from './helpers/editor';

const TRIANGLE = ['A = (0, 0)', 'B = (4, 0)', 'C = (1, 3)'].join('\n');

function selected(text: string, names: readonly string[]): EditorState {
  const s = editorOf(text);
  const ids = names.map((n) => idOf(s, n));
  return ok(applyEdit(s, { kind: 'select', ids, mode: 'replace' }, env));
}
const offered = (s: EditorState) => selectionSuggestions(s, TOOLS, env).map((x) => x.tool);

describe('suggestions for a selection', () => {
  it('three points: the centers, the triangle circles and the bisectors', () => {
    const tools = offered(selected(TRIANGLE, ['A', 'B', 'C']));
    for (const id of [
      'circumcenter',
      'orthocenter',
      'incenter',
      'centroid',
      'symmedian_point',
      'circumcircle',
      'incircle',
      'ninepoint_circle',
      'circle3',
      'bisector',
      'measure_area',
    ] as const)
      expect(tools, id).toContain(id);
    // Two points' tools, tools that ask for a number or text, and Move never.
    for (const id of [
      'midpoint',
      'segment',
      'rotate',
      'kimberling',
      'text',
      'move',
      'claim',
    ] as const)
      expect(tools, id).not.toContain(id);
  });

  it('names what each suggestion would build', () => {
    const s = selected(TRIANGLE, ['A', 'B', 'C']);
    const o = selectionSuggestions(s, TOOLS, env).find((x) => x.tool === 'circumcenter');
    expect(o?.names).toEqual(['O']);
  });

  it('two points and two circles', () => {
    expect(offered(selected(TRIANGLE, ['A', 'B']))).toEqual(
      expect.arrayContaining(['midpoint', 'segment', 'line', 'perp_bisector', 'diameter_circle']),
    );
    const circles = `${TRIANGLE}\nD = (9, 1)\nc = circle(A, B)\nd = circle(D, C)`;
    expect(offered(selected(circles, ['c', 'd']))).toEqual(
      expect.arrayContaining(['radical_axis', 'exsimilicenter', 'insimilicenter', 'tangent']),
    );
  });

  it('nothing Undefined: collinear points give no circumcenter', () => {
    const line = ['A = (0, 0)', 'B = (1, 0)', 'C = (2, 0)'].join('\n');
    const tools = offered(selected(line, ['A', 'B', 'C']));
    expect(tools).not.toContain('circumcenter');
    expect(tools).not.toContain('circumcircle');
  });

  it('nothing that exists already', () => {
    const s = selected(`${TRIANGLE}\nO = circumcenter(A, B, C)`, ['A', 'B', 'C']);
    expect(offered(s)).not.toContain('circumcenter');
    expect(offered(s)).toContain('orthocenter');
  });

  it('none outside the Move tool or with nothing selected', () => {
    expect(offered(editorOf(TRIANGLE))).toEqual([]);
    const s = selected(TRIANGLE, ['A', 'B', 'C']);
    expect(offered(useTool(s, 'midpoint'))).toEqual([]);
  });
});

describe('building a suggestion', () => {
  it('builds what choosing the tool builds, keeps Move and the selection, one undo', () => {
    const s = selected(TRIANGLE, ['A', 'B', 'C']);
    for (const { tool } of selectionSuggestions(s, TOOLS, env)) {
      const built = ok(buildFromSelection(s, tool, env));
      const chosen = ok(chooseTool(s, tool, env));
      const text = (x: EditorState) => x.doc.objects.map((o) => `${o.name}=${defText(x, o.name)}`);
      expect(text(built), tool).toEqual(text(chosen));
      expect(built.tool).toBe('move');
      expect(built.selection).toEqual(s.selection);
      expect(built.history.past.length, tool).toBe(s.history.past.length + 1);
    }
  });

  it('several in turn from one selection', () => {
    let s = selected(TRIANGLE, ['A', 'B', 'C']);
    for (const tool of ['circumcenter', 'orthocenter', 'ninepoint_circle'] as const)
      s = ok(buildFromSelection(s, tool, env));
    expect(defText(s, 'O')).toBe('circumcenter(A, B, C)');
    expect(defText(s, 'H')).toBe('orthocenter(A, B, C)');
    expect(s.selection).toEqual(['A', 'B', 'C'].map((n) => idOf(s, n)));
  });

  it('refused, with the reason, when the selection does not build it', () => {
    const s = selected(TRIANGLE, ['A', 'B']);
    const r = buildFromSelection(s, 'circumcenter', env);
    expect(r.ok).toBe(false);
    expect(!r.ok && r.reason).toBe('Circumcenter does not build from this selection');
    const none = buildFromSelection(editorOf(TRIANGLE), 'midpoint', env);
    expect(!none.ok && none.reason).toBe('select objects with the Move tool first');
  });
});

describe('the preview of a suggestion', () => {
  it('draws what it would build, and nothing for a number or a refused tool', () => {
    const s = selected(TRIANGLE, ['A', 'B', 'C']);
    expect(selectionPreview(s, 'circumcircle', env)?.primitives.length).toBeGreaterThan(0);
    expect(selectionPreview(s, 'measure_area', env)).toBeNull();
    expect(selectionPreview(s, 'midpoint', env)).toBeNull();
    // A preview is never an edit.
    expect(s.doc.objects).toHaveLength(3);
  });
});
