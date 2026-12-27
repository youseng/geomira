import { expect, it } from 'vitest';
import { applyMove, prepareMove, refineMove } from '../src/move-such-that';
import { editorOf, env, idOf, ok, xyOf } from './helpers/editor';

const bounds = { minX: -6, minY: -6, maxX: 6, maxY: 6 };
const s = editorOf('A=(-1,0)\nB=(1,0)\nP=(0.3,0.5)');
function prepare(...rules: string[]) {
  const p = prepareMove(s, env, idOf(s, 'P'), rules);
  if (typeof p === 'string') throw new Error(p);
  return p;
}

it.each(['angle APB = 180', '180 = angle APB'])(
  'finds the midpoint by crossing the straight angle from either side of AB with %s',
  (rule) => {
    const p = prepare('PA = PB', rule);
    expect(p.sample({ x: 0, y: 1 })[1]).toBe(-Number(p.sample({ x: 0, y: -1 })[1]));
    for (const y of [0.35, -0.35]) {
      const q = refineMove(p.sample, bounds, { x: 0, y });
      if (!q) throw new Error('Missed midpoint');
      const after = ok(applyMove(s, env, p, q));
      expect(xyOf(after, 'P')).toEqual([0, 0]);
    }
    expect(applyMove(s, env, p, { x: 3, y: 0 }).ok).toBe(false);
    expect(p.sample({ x: 1, y: 0 })[1]).toBeNull();
  },
);

it('distinguishes the extension from the segment at an angle of zero', () => {
  const p = prepare('angle APB = 0');
  const side = Number(p.sample({ x: 3, y: 1 })[0]);
  expect(Math.abs(side)).toBeGreaterThan(0);
  expect(p.sample({ x: 3, y: -1 })[0]).toBe(-side);
  expect(applyMove(s, env, p, { x: 3, y: 0 }).ok).toBe(true);
  expect(applyMove(s, env, p, { x: 0, y: 0 }).ok).toBe(false);
});

it('keeps both branches of a 90 degree angle unsigned', () => {
  const p = prepare('angle APB = 90');
  expect(p.sample({ x: 0, y: 2 })).toEqual(p.sample({ x: 0, y: -2 }));
  expect(applyMove(s, env, p, { x: 0, y: -1 }).ok).toBe(true);
  expect(applyMove(s, env, p, { x: 0, y: 1 }).ok).toBe(true);
});

it('takes the extra small correction onto a representable perpendicular bisector', () => {
  const p = prepare('PA = PB');
  const q = refineMove(p.sample, { minX: -4, maxX: 4, minY: -4, maxY: 4 }, { x: 1, y: 1 });
  expect(q?.x).toBe(0);
  if (!q) throw new Error('Missed bisector');
  expect(p.sample(q)).toEqual([0]);
});
