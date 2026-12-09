/**
 * The maintainer's request after Run 13 (ADR-0033): a Symmedian point GUI tool on a free Shift
 * letter (⇧D), building K = symmedian_point(A, B, C); in the Centers group, right after the
 * Excenter, since ADR-0089 (ADR-0033 put it after Symmedian in the Lines group).
 */
import { describe, expect, it } from 'vitest';
import { KEYMAP } from '../src/keymap';
import type { ToolInput } from '../src/machine';
import { TOOL_GROUPS } from '../src/tool-groups';
import type { EditorState } from '../src/state';
import { defText, editorOf, idOf, input, useTool, valueOf } from './helpers/editor';

const pick = (s: EditorState, name: string): ToolInput => ({ kind: 'object', id: idOf(s, name) });

describe('the Symmedian point tool', () => {
  it('builds symmedian_point(A, B, C), a point', () => {
    let s = useTool(
      editorOf(['A = (0, 0)', 'B = (4, 0)', 'C = (1, 3)'].join('\n')),
      'symmedian_point',
    );
    for (const n of ['A', 'B', 'C']) s = input(s, pick(s, n));
    expect(defText(s, 'D')).toBe('symmedian_point(A, B, C)');
    expect(valueOf(s, 'D').kind).toBe('point');
  });

  it('sits right before the Symmedian in the Triangle group (ADR-0091), on ⇧D, bound once', () => {
    const centers = TOOL_GROUPS.find((g) => g.id === 'triangle')?.tools.map((t) => t.id) ?? [];
    expect(centers[centers.indexOf('symmedian_point') + 1]).toBe('symmedian');
    expect(KEYMAP.filter((k) => k.key === 'D')).toHaveLength(1);
    const keys = KEYMAP.map((k) => `${k.ctrl === true ? 'C-' : ''}${k.key}`);
    expect(new Set(keys).size).toBe(keys.length);
  });
});
