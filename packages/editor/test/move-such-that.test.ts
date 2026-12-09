import { expect, it } from 'vitest';
import { print } from '@geomira/lang/print';
import { applyMove, prepareMove, refineMove, scanMove } from '../src/move-such-that';
import { edit, editorOf, env, idOf, xyOf } from './helpers/editor';

const bounds = { minX: -4, maxX: 4, minY: -3, maxY: 3 };
const figure = 'A=(1,2)\nB=(-1,0)\nC=(1,0)\nM=midpoint(A,B)';
function problem(lines: string[], source = figure) {
  const state = editorOf(source);
  const p = prepareMove(state, env, idOf(state, 'A'), lines);
  if (typeof p === 'string') throw new Error(p);
  return { state, p };
}
it('excludes points outside a declared triangle hypothesis from the plot and the edit', () => {
  const { state, p } = problem(['AB=AC'], figure + '\nassume acute(A,B,C)');
  expect(p.sample({ x: 0, y: 0.5 })).toEqual([null]);
  expect(applyMove(state, env, p, { x: 0, y: 0.5 }).ok).toBe(false);
  expect(p.sample({ x: 0, y: 2 })).toEqual([0]);
});
it('plots both loci, discovers both intersections, and commits only the selected free point', () => {
  const { state, p } = problem(['AB = AC', '2AM = 2']);
  const scan = scanMove(p.sample, bounds, p.start, 2);
  let step = scan.next();
  while (!step.done) step = scan.next();
  const { segments, roots } = step.value;
  expect(segments.map((s) => s.length > 0)).toEqual([true, true]);
  for (const y of [-Math.sqrt(3), Math.sqrt(3)])
    expect(roots.some((q) => Math.hypot(q.x, q.y - y) < 1e-7)).toBe(true);
  const q = refineMove(p.sample, bounds, { x: 0.1, y: -1.5 });
  if (!q) throw new Error('No candidate');
  const applied = applyMove(state, env, p, q);
  if (!applied.ok) throw new Error(applied.reason);
  expect(xyOf(applied.state, 'M')[1]).toBeCloseTo(-Math.sqrt(3) / 2, 9);
  expect(xyOf(editorOf(print(applied.state.doc)), 'A')).toEqual(xyOf(applied.state, 'A'));
  expect(print(edit(applied.state, { kind: 'undo' }).doc)).toBe(print(state.doc));
  expect(applyMove(state, env, p, { x: 1, y: 0 }).ok).toBe(false);
});
it('reads circle incidence, ratio notation, angle sums and areas with ordinary geometry names', () => {
  for (const line of [
    'A lies on circle(B,C,D)',
    'A on circle w',
    'AB:AC = 1:3',
    'sqrt(AB + AC) = 2',
    'AB + AC = AD',
    'angle ABC + ∠BCA = 135°',
    'Area(ABM) = Area(MCD)',
  ]) {
    const { p } = problem([line], figure + '\nD=(0,1)\nw=circle(B,C,D)');
    expect(p.sample({ x: 0.3, y: 1.1 })[0]).toEqual(expect.any(Number));
  }
});
it('rejects non-free points, undefined ratios, stale previews and unrelated conditions', () => {
  const { state, p } = problem(['AB/AC = 1']);
  expect(p.sample({ x: 1, y: 0 })[0]).toBeNull();
  expect(typeof prepareMove(state, env, idOf(state, 'M'), ['AB=AC'])).toBe('string');
  expect(typeof prepareMove(state, env, idOf(state, 'A'), ['BC=2'])).toBe('string');
  const newer = editorOf(figure.replace('B=(-1,0)', 'B=(-2,0)'));
  expect(applyMove(newer, env, p, { x: 0, y: 1 }).ok).toBe(false);
});
it('does not snap a sign change across an undefined pole or a positive minimum', () => {
  for (const sample of [
    ({ x }: { x: number }) => [x === 0 ? null : 1 / x],
    ({ x }: { x: number }) => [x * x + 0.001],
  ])
    expect(refineMove(sample, bounds, { x: 0.5, y: 0 })).toBeUndefined();
});
it('leaves the preview empty across a pole and keeps a partially defined second curve separate', () => {
  const sample = ({ x, y }: { x: number; y: number }) => [1 / (x - 0.17), x < 0 ? null : y];
  const work = scanMove(sample, bounds, { x: 1, y: 1 }, 2);
  let step = work.next();
  while (!step.done) step = work.next();
  expect(step.value.segments[0]).toHaveLength(0);
  expect(step.value.segments[1]?.length).toBeGreaterThan(0);
  expect(step.value.roots).toHaveLength(0);
});
it('locates the crossing of two nearly parallel regular loci', () => {
  const sample = ({ x, y }: { x: number; y: number }) => [x, x + 1e-6 * (y - 1)];
  const q = refineMove(sample, bounds, { x: 0.4, y: -1 });
  expect(q?.x).toBeCloseTo(0, 9);
  expect(q?.y).toBeCloseTo(1, 7);
});
