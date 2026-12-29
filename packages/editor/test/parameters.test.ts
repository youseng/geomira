import { expect, it } from 'vitest';
import { print } from '@geomira/lang/print';
import { applyEdit } from '../src/edit';
import { parameterRows, sliderText } from '../src/parameters';
import { boardParameters, presentAction, presentScene, startPresent } from '../src/present';
import { viewPreviews } from '../src/views';
import { edit, editorOf, env, idOf, xyOf } from './helpers/editor';

const source = 't = param(-1/3, 2/3, 0.125)\nA=(t,0)';
const state = editorOf(source);
const id = idOf(state, 't');
const change = (value: string, session: 'start' | 'continue' = 'start') =>
  ({ kind: 'liveParameter', id, value, session }) as const;

it('moves a dependent object and retains exact endpoints, typed fractions and one undo per gesture', () => {
  const [row] = parameterRows(state);
  if (!row) throw new Error('missing parameter');
  expect(sliderText(row, 0)).toBe('-1/3');
  expect(sliderText(row, 1000)).toBe('2/3');
  expect(sliderText(row, 500)).toBe('1/6');
  const first = edit(state, change('0.1'));
  const after = edit(first, change('1/3', 'continue'));
  expect(xyOf(after, 'A')).toEqual([1 / 3, 0]);
  expect(print(after.doc)).toContain('param(-1/3, 2/3, 1/3)');
  expect(parameterRows(after)[0]?.initial).toBe('0.125');
  expect(after.history.past).toHaveLength(1);
  expect(edit(after, { kind: 'undo' }).doc).toBe(state.doc);
  const next = edit(after, change('-0.12'));
  expect(next.history.past).toHaveLength(2);
  expect(edit(next, { kind: 'undo' }).doc).toBe(after.doc);
  expect(edit(first, change('0.125', 'continue')).history.past).toEqual([]);
});

it('rejects malformed values and exact out-of-range numbers even when floats round them in', () => {
  for (const value of [
    '',
    '1/0',
    '1e10',
    '0.66666666666666667',
    '-2',
    'A',
    '-0.33333333333333334',
  ]) {
    const r = applyEdit(state, change(value), env);
    expect(r.ok, value).toBe(false);
    expect(r.state).toBe(state);
  }
});

it('protects locked, dependent and non-parameter definitions and retains calculated bounds', () => {
  const s = editorOf(
    '@layer fixed [locked]\na=param(0,1,0.2) [layers=fixed]\nb=param(0,1,a)\nc=param(a,sqrt(2),0.5)\nA=(0,0)',
  );
  expect(parameterRows(s).map((p) => p.name)).toEqual(['c']);
  for (const name of ['a', 'b', 'A']) {
    expect(applyEdit(s, { ...change('0.7'), id: idOf(s, name) }, env).ok).toBe(false);
  }
  const changed = edit(s, { ...change('0.7'), id: idOf(s, 'c') });
  expect(print(changed.doc)).toContain('param(a, sqrt(2), 0.7)');
});

it('restricts the disposable board to controls on the current view and resets to the actual entry value', () => {
  const s = editorOf(
    '@layer later [visible=false]\n@view first [layers=main,-later]\n@view last [layers=main,later]\n' +
      source +
      '\nk=param(0,1,0) [layers=later]\nh=param(0,1,0) [hidden]\nz=param(0,1,0) [opacity=0]',
  );
  const baseline = edit(s, { ...change('0.4'), id: idOf(s, 't') });
  const board = startPresent(baseline, 0);
  expect(boardParameters(board).map((p) => p.name)).toEqual(['t']);
  const move = { kind: 'parameter', id: idOf(s, 't'), value: '1/5' } as const;
  expect(presentAction(board, { ...move, id: idOf(s, 'k') }, env)).toBe(board);
  expect(presentAction(board, { ...move, value: '99' }, env)).toBe(board);
  const moved = presentAction(board, move, env);
  expect(xyOf(moved.live, 'A')).toEqual([0.2, 0]);
  expect(boardParameters(moved)[0]?.initial).toBe('0.4');
  expect(moved.live.history.past).toEqual([]);
  expect(moved.live.log).toEqual([]);
  const next = presentAction(moved, { kind: 'next' }, env);
  expect(xyOf(next.live, 'A')).toEqual([0.2, 0]);
  expect(boardParameters(next).map((p) => p.name)).toEqual(['t', 'k']);
  const reset = presentAction(next, { kind: 'reset' }, env);
  expect(reset.live.doc).toBe(baseline.doc);
  expect(reset.step).toBe(1);
  expect(baseline.history.past).toHaveLength(1);
});

it('warns an author about unavailable objects on the affected step while the board stays clean', () => {
  const s = editorOf('@view first [layers=main]\nA=(0,0)\nl=line(A,A)');
  expect(viewPreviews(s)[0]?.warnings.join(' ')).toMatch(/l.*coincident/iu);
  expect(presentScene(s, 0).unavailable).toEqual([]);
});
