import { expect, it } from 'vitest';
import { applyMove, prepareMove, refineMove, scanMove } from '../src/move-such-that';
import { editorOf, env, idOf, ok, xyOf } from './helpers/editor';

const bounds = { minX: -5, maxX: 5, minY: -4, maxY: 4 };
const input = 'A=(-2,1)\nB=(2,1)\nP=(1,3)\nl=line(A,B)';

function problem(lines: string[], source = input) {
  const state = editorOf(source);
  const request = prepareMove(state, env, idOf(state, 'P'), lines);
  if (typeof request === 'string') throw new Error(request);
  return { state, request };
}

it.each(['dist(P, line(A, B)) = 0', '0 = dist(P, l)'])(
  'finds and checks a crossing from either side of %s',
  (condition) => {
    const { state, request } = problem([condition, 'PA = PB']);
    const { sample } = request;
    const below = sample({ x: 0, y: 0 })[0];
    const above = sample({ x: 0, y: 2 })[0];
    expect(Math.abs(Number(below))).toBe(1);
    expect(above).toBe(-Number(below));
    for (const y of [0.91, 1.11]) {
      const p = refineMove(sample, bounds, { x: 0.17, y });
      if (!p) throw new Error('Missed the midpoint');
      expect(p.x).toBeCloseTo(0, 8);
      expect(p.y).toBeCloseTo(1, 8);
      const edited = ok(applyMove(state, env, request, p));
      expect(xyOf(edited, 'P')[1]).toBeCloseTo(1, 8);
    }
    expect(applyMove(state, env, request, { x: 0, y: 1.001 }).ok).toBe(false);
  },
);

it('plots a moving line through a fixed point and rejects a line with no direction', () => {
  const { request, state } = problem(['dist(A, line(P, B)) = 0']);
  expect(request.sample({ x: 2, y: 1 })).toEqual([null]);
  expect(applyMove(state, env, request, { x: 2, y: 1 }).ok).toBe(false);
  const scan = scanMove(request.sample, bounds, request.start, 1);
  let next = scan.next();
  while (!next.done) next = scan.next();
  expect(next.value.segments[0]?.length).toBeGreaterThan(5);
  for (const segment of next.value.segments[0] ?? [])
    for (const p of segment) expect(p.y).toBeCloseTo(1, 5);
});

it('keeps both nonzero offsets, point distances and comparisons with other lengths unsigned', () => {
  const { request } = problem(['dist(P, l) = 2', 'PA = 0', 'PB = dist(P, l)']);
  for (const y of [-1, 3]) {
    const [offset, pa, difference] = request.sample({ x: 0, y });
    expect(offset).toBe(0);
    expect(pa).toBeCloseTo(Math.sqrt(8), 9);
    expect(difference).toBeCloseTo(Math.SQRT2 - 1, 9);
  }
});
