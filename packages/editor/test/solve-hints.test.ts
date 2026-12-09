/**
 * Stored hints of solve(…) during a drag (ADR-0087 decision 5): each move rewrites every
 * solution's hint to its root's parameter, in the drag's one history entry, so each name follows
 * its own root; without that, a root moving past another solution's hint would take its name.
 */
import { describe, expect, it } from 'vitest';
import { findObject } from '@geomira/kernel/document';
import { edit, editorOf, idOf } from './helpers/editor';
import type { EditorState } from '../src/state';
import { hintText } from '../src/solve-hints';
import { formatRational } from '@geomira/num/rational';

const TEXT = [
  'A = (0, 3)',
  'O = (0, 0)',
  'X = (1, 0)',
  'P_1 = solve(line(O, X), -4, dist(unknown(), A), 5)',
  'P_2 = solve(line(O, X), 4, dist(unknown(), A), 5)',
].join('\n');

function at(s: EditorState, name: string): [number, number] {
  const v = s.values.values.get(idOf(s, name));
  if (v?.kind !== 'point') throw new Error(`${name} is ${v?.kind ?? 'missing'}`);
  return [v.x, v.y];
}

function hint(s: EditorState, name: string): string {
  const def = findObject(s.doc, idOf(s, name))?.def;
  const h = def?.kind === 'call' ? def.args[1] : undefined;
  return h?.kind === 'lit' ? (h.text ?? formatRational(h.value)) : '';
}

describe('solve hints follow their roots while dragging', () => {
  it('P_1 stays the left root and P_2 the right one as A moves far right', () => {
    const s0 = editorOf(TEXT);
    expect(at(s0, 'P_1')[0]).toBeCloseTo(-4, 9);
    expect(at(s0, 'P_2')[0]).toBeCloseTo(4, 9);
    let s = edit(s0, { kind: 'dragStart', id: idOf(s0, 'A') });
    for (let x = 1; x <= 8; x += 1) s = edit(s, { kind: 'dragMove', to: { x, y: 3 } });
    expect(at(s, 'P_1')[0]).toBeCloseTo(4, 6);
    expect(at(s, 'P_2')[0]).toBeCloseTo(12, 6);
    expect(hint(s, 'P_1')).toBe('4');
    expect(hint(s, 'P_2')).toBe('12');
    s = edit(s, { kind: 'dragEnd' });
    expect(at(s, 'P_2')[0]).toBeCloseTo(12, 6);
    // One history entry: undo restores the figure and the hints.
    const u = edit(s, { kind: 'undo' });
    expect(hint(u, 'P_2')).toBe('4');
    expect(at(u, 'P_2')[0]).toBeCloseTo(4, 9);
  });

  it('a hint is a short exact decimal', () => {
    expect(hintText(4)).toBe('4');
    expect(hintText(-0.5)).toBe('-0.5');
    expect(hintText(1 / 3)).toBe('0.333333');
    expect(hintText(-0.0000001)).toBe('0');
  });
});
