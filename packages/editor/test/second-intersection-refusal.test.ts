import { expect, it } from 'vitest';
import { toolInput } from '../src/machine';
import {
  addedNames,
  click,
  defText,
  edit,
  editorOf,
  env,
  idOf,
  input,
  useTool,
  valueOf,
  xyOf,
} from './helpers/editor';

const example = 'A=(0,0)\nB=(4,0)\nC=(0,4)\nl=bisector(B,A,C)\nw=circle(A,B,C)';

function pickCurves(text: string, names: string[]) {
  let s = useTool(editorOf(text), 'second_intersection');
  for (const name of names) s = input(s, { kind: 'object', id: idOf(s, name) });
  return s;
}

it('retains both curves on the wrong common point and accepts A without reselecting', () => {
  for (const curves of [
    ['l', 'w'],
    ['w', 'l'],
  ]) {
    const s = pickCurves(example, curves);
    for (const wrong of [
      click(s, 4, 0),
      click(s, 1, -1),
      { kind: 'object' as const, id: idOf(s, 'C') },
    ]) {
      const result = toolInput(s, wrong, env);
      expect(result.ok).toBe(false);
      if (!result.ok) expect(result.reason).toContain('Choose a point on both curves');
      expect(result.state).toBe(s);
      expect(result.state.toolState.picks).toEqual(curves.map((n) => idOf(s, n)));
    }
    const done = input(s, click(s, 0, 0));
    expect(addedNames(s, done)).toEqual(['D']);
    expect(defText(done, 'D')).toBe('other(' + curves.join(', ') + ', A)');
    expect(xyOf(done, 'D')[0]).toBeCloseTo(4);
    expect(xyOf(done, 'D')[1]).toBeCloseTo(4);
    expect(edit(done, { kind: 'undo' }).doc).toEqual(s.doc);
  }
});

it('preserves the double point at tangency and explicit undefined text constructions', () => {
  const s = pickCurves('A=(0,0)\nB=(0,2)\nw=circle(B,A)\nl=tangent(A,w)', ['w', 'l']);
  const t = input(s, click(s, 0, 0));
  expect(xyOf(t, 'C')).toEqual([0, 0]);
  expect(valueOf(editorOf(example + '\nD=other(l,w,B)'), 'D').kind).toBe('undefined');
});

it('declines unsupported pairs and second intersections outside a segment', () => {
  const text = example + '\nm=segment(A,midpoint(B,C))';
  for (const pair of [
    ['l', 'm'],
    ['m', 'w'],
  ]) {
    const s = pickCurves(text, pair);
    const r = toolInput(s, click(s, 0, 0), env);
    expect(r.ok).toBe(false);
    expect(r.state).toBe(s);
  }
});
