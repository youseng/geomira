/**
 * Pick guidance (ADR-0089): the objects the active tool's next non-point pick takes, ringed on
 * the canvas; nothing when that would say nothing.
 */
import { describe, expect, it } from 'vitest';
import { pickTargets } from '../src/pick-targets';
import type { EditorState } from '../src/state';
import type { ToolId } from '../src/tool-state';
import { editorOf, idOf, input, useTool } from './helpers/editor';

const FIGURE = [
  'A = (0, 0)',
  'B = (4, 0)',
  'C = (1, 3)',
  'l = line(A, B)',
  'c = circle(A, B)',
  'p = polygon(A, B, C)',
].join('\n');

const names = (s: EditorState, ids: ReadonlySet<number>) =>
  s.doc.objects.filter((o) => ids.has(o.id)).map((o) => o.name);
const targets = (tool: ToolId, text = FIGURE) => {
  const s = useTool(editorOf(text), tool);
  return names(s, pickTargets(s));
};

describe('pick guidance', () => {
  it('rings what the open non-point steps take', () => {
    expect(targets('tangent')).toEqual(['c']);
    expect(targets('radical_axis')).toEqual(['c']);
    // A line step takes a line, or a polygon's side.
    expect(targets('perpendicular')).toEqual(['l', 'p']);
    expect(targets('foot')).toEqual(['l', 'p']);
  });

  it('rings nothing for point steps, Move, Draw, or steps that take everything', () => {
    expect(targets('midpoint')).toEqual([]);
    expect(targets('circumcenter')).toEqual([]);
    expect(targets('move')).toEqual([]);
    expect(targets('draw')).toEqual([]);
    expect(targets('reflect')).toEqual([]);
    // Two lines and nothing else: Intersection takes every curve.
    expect(
      targets('intersection', 'A = (0, 0)\nB = (1, 1)\nl = line(A, B)\nm = line(B, (2, 0))'),
    ).toEqual([]);
  });

  it('rings nothing when nothing fits: the wrong tool shows at once', () => {
    expect(targets('tangent', 'A = (0, 0)\nB = (4, 0)\nl = line(A, B)')).toEqual([]);
  });

  it('a picked object is not ringed again', () => {
    const text = `${FIGURE}\nd = circle(C, B)\nm = line(A, C)`;
    let s = useTool(editorOf(text), 'radical_axis');
    expect(names(s, pickTargets(s))).toEqual(['c', 'd']);
    s = input(s, { kind: 'object', id: idOf(s, 'c') });
    expect(names(s, pickTargets(s))).toEqual(['d']);
  });
});
