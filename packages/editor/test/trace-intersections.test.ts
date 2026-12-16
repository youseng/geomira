import { expect, it } from 'vitest';
import { print } from '@geomira/lang/print';
import { runCommand } from '../src/command';
import { addTraceFit } from '../src/trace';
import {
  addedNames,
  editorOf,
  env,
  idOf,
  input,
  ok,
  useTool,
  valueOf,
  xyOf,
} from './helpers/editor';

const figure = [
  'A=(-3,2)',
  'B=(3,2)',
  'D=on(segment(A,B),1/4)',
  'X=midpoint(A,D)',
  'k=trace(X,D)',
  'U=(1,4)',
  'V=(1,0)',
  'h=line(U,V)',
].join('\n');

function drawnLine() {
  const state = editorOf(figure);
  return ok(addTraceFit(state, idOf(state, 'k'), env));
}

it('intersects a fitted line past the attained stroke using the ordinary Intersection tool', () => {
  const start = useTool(drawnLine(), 'intersection');
  const picked = input(start, { kind: 'object', id: idOf(start, 'h') });
  const built = input(picked, { kind: 'object', id: idOf(picked, 'l') });
  const [name] = addedNames(start, built);
  if (!name) throw new Error('missing intersection');
  const source = print(built.doc);
  expect(source).toContain('intersect(h, l)');
  expect(xyOf(editorOf(source), name)).toEqual([1, 2]);
});

it('the command form also intersects without a branch selector and survives reopening', () => {
  const s = drawnLine();
  const result = runCommand(s, 'Q=intersect(h,l)', env);
  if (result.kind === 'error') throw new Error(result.reason);
  expect(xyOf(editorOf(print(result.result.state.doc)), 'Q')).toEqual([1, 2]);
});

it('a requested shape never silently turns into another kind after an edit', () => {
  const source = print(drawnLine().doc);
  const changed = editorOf(source.replace('segment(A, B)', 'circle(A, B)'));
  expect(valueOf(changed, 'k')).toMatchObject({ kind: 'trace', fit: { kind: 'circle' } });
  expect(valueOf(changed, 'l')).toMatchObject({ kind: 'undefined' });
});

it('the general fit stays dynamic and still needs a selector when the kind is ambiguous', () => {
  const general = editorOf(figure + '\nl=trace_fit(k)');
  const bare = runCommand(general, 'Q=intersect(h,l)', env);
  expect(bare.kind).toBe('error');
  const selected = runCommand(general, 'Q=intersect(h,l,near(A))', env);
  if (selected.kind === 'error') throw new Error(selected.reason);
  expect(xyOf(selected.result.state, 'Q')).toEqual([1, 2]);
});

it('Draw line leaves a separate general fit untouched and reuses only the requested shape', () => {
  const start = editorOf(figure + '\nflexible=trace_fit(k)');
  const id = idOf(start, 'k');
  const drawn = ok(addTraceFit(start, id, env));
  expect(addedNames(start, drawn)).toEqual(['l']);
  expect(print(drawn.doc)).toContain('flexible = trace_fit(k)');
  const again = ok(addTraceFit(drawn, id, env));
  expect(again.doc).toEqual(drawn.doc);
});

it('drawn circles support the ordinary two-branch intersection syntax', () => {
  const state = editorOf(
    figure
      .replace('segment(A,B)', 'circle(A,B)')
      .replace('U=(1,4)', 'U=(-2,4)')
      .replace('V=(1,0)', 'V=(-2,0)'),
  );
  const drawn = ok(addTraceFit(state, idOf(state, 'k'), env));
  const [name] = addedNames(state, drawn);
  if (!name) throw new Error('missing fitted circle');
  const result = runCommand(drawn, 'P,Q=intersect(h,' + name + ')', env);
  if (result.kind === 'error') throw new Error(result.reason);
  const restored = editorOf(print(result.result.state.doc));
  const [px, py] = xyOf(restored, 'P');
  const [qx, qy] = xyOf(restored, 'Q');
  expect(px).toBeCloseTo(-2, 10);
  expect(qx).toBeCloseTo(-2, 10);
  expect(Math.abs(py - qy)).toBeCloseTo(2 * Math.sqrt(8), 10);
});
