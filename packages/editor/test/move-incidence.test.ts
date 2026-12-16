import { expect, it } from 'vitest';
import { applyMove, prepareMove, refineMove, scanMove } from '../src/move-such-that';
import { withinMoveTolerance } from '../src/move-refine';
import { editorOf, env, idOf, ok, valueOf } from './helpers/editor';

const base = 'A=(2,2)\nB=(-1,0)\nC=(1,0)\nD=(0,0)\nE=(3,0)\nw=circle(A,B,C)\nt=tangent(D,w)';
const bounds = { minX: -4, minY: -3, maxX: 4, maxY: 3 };
function problem(text: string, conditions: string[]) {
  const state = editorOf(text);
  const p = prepareMove(state, env, idOf(state, 'A'), conditions);
  if (typeof p === 'string') throw new Error(p);
  return { state, p };
}

it('rejects the apparent crossing as ABC approaches the line through B, C and D', () => {
  const { p } = problem(base, ['AC=AE', 'D lies on circle ABC']);
  const search = scanMove(p.sample, bounds, p.start, 2);
  let next = search.next();
  while (!next.done) next = search.next();
  expect(next.value.roots).toEqual([]);
});

it('rejects collinear points even when D is close to B and the radius dwarfs the figure', () => {
  const text = base.replace('D=(0,0)', 'D=(-0.98,0)');
  for (const circle of ['ABC', 'BCA', 'CBA', 'w']) {
    const { state, p } = problem(text, ['AC=AE', 'D lies on circle ' + circle]);
    const at = { x: 2, y: 2e-9 };
    expect(withinMoveTolerance(p.sample(at))).toBe(false);
    expect(applyMove(state, env, p, at).ok).toBe(false);
  }
});

it.each(['ABC', 'CBA', 'BAC', 'w'])(
  'rejects a singular limit even when squared radii round to the same number for %s',
  (circle) => {
    const { state, p } = problem(base, ['AC=AE', 'D lies on circle ' + circle]);
    for (const y of [-0.0000049805760538035315, 1e-8, -1e-8, 0]) {
      const q = { x: 2, y };
      expect(withinMoveTolerance(p.sample(q))).toBe(false);
      expect(applyMove(state, env, p, q).ok).toBe(false);
      expect(refineMove(p.sample, bounds, q)).toBeUndefined();
    }
  },
);

it('still accepts a finite circle of radius 500,000, including a genuine point close to its anchor', () => {
  const text = 'A=(0,1)\nB=(-1,0)\nC=(1,0)\nD=(0,0.000001)\nw=circumcircle(B,C,D)\nt=tangent(A,w)';
  const { state, p } = problem(text, ['A on circle w']);
  for (const q of [
    { x: 1, y: 0 },
    { x: 0, y: 0.000001 },
  ]) {
    const next = ok(applyMove(state, env, p, q));
    expect(withinMoveTolerance(p.current(next.values, next.doc))).toBe(true);
    expect(valueOf(next, 't').kind).toBe('line');
  }
});

it('keeps a circle without a known point and accepts an ordinary hit', () => {
  const { state, p } = problem('A=(1,1)\nO=(0,0)\nw=circle(O,5)', ['A on circle w']);
  expect(p.sample({ x: 3, y: 4 })).toEqual([0]);
  expect(applyMove(state, env, p, { x: 3, y: 4 }).ok).toBe(true);
});

it('allows cancellation in the signed power of a tilted, translated large circle', () => {
  const text =
    'A=(0,1)\nB=(1.4,2.2)\nC=(2.6,3.8)\nD=(1.9999992,3.0000006)\nw=circumcircle(B,C,D)\nt=tangent(A,w)';
  const { state, p } = problem(text, ['A on circle w']);
  for (const name of ['B', 'C', 'D']) {
    const q = valueOf(state, name);
    if (q.kind !== 'point') throw new Error('missing vertex');
    expect(valueOf(ok(applyMove(state, env, p, q)), 't').kind).toBe('line');
  }
});
