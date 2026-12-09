import { readFileSync } from 'node:fs';
import { expect, it } from 'vitest';
import { applyMove, prepareMove, scanMove } from '../src/move-such-that';
import { editorOf, env, idOf, xyOf } from './helpers/editor';
it('snaps the tangent-circle construction with the selected H and both second intersections', () => {
  const text = readFileSync(
    new URL('./fixtures/move-tangent-circles.geo', import.meta.url),
    'utf8',
  );
  const s = editorOf(text);
  const p = prepareMove(s, env, idOf(s, 'A'), ['3MJ = KJ', 'L lies on circle TAD']);
  if (typeof p === 'string') throw new Error(p);
  const scan = scanMove(p.sample, { minX: 0.1, maxX: 0.22, minY: 0.82, maxY: 0.93 }, p.start, 2);
  let next = scan.next();
  while (!next.done) next = scan.next();
  expect(next.value.segments.every((s) => s.length > 0)).toBe(true);
  const q = next.value.roots.find((candidate) => Math.abs(candidate.x - 0.16179105462443) < 1e-8);
  if (!q) throw new Error('No valid triangle');
  const a = applyMove(s, env, p, q);
  if (!a.ok) throw new Error(a.reason);
  const length = (u: string, v: string) => {
    const [x, y] = xyOf(a.state, u),
      [z, w] = xyOf(a.state, v);
    return Math.hypot(x - z, y - w);
  };
  expect(q.x).toBeCloseTo(0.16179105462443, 9);
  expect(q.y).toBeCloseTo(0.8729170436285, 9);
  expect(length('F', 'G')).toBeCloseTo(length('F', 'H'), 10);
  expect(3 * length('M', 'J')).toBeCloseTo(length('K', 'J'), 10);
  const displayed = a.state.values.values.get(idOf(a.state, 'ik_squared'));
  expect(displayed?.kind === 'number' && displayed.v).toBeCloseTo(1440, 6);
  expect(900 * (length('I', 'K') / length('L', 'J')) ** 2).toBeCloseTo(1440, 6);
});
