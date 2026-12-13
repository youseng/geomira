import { expect, it } from 'vitest';
import { pathData } from '../src/move-path';

const view = { size: { width: 100, height: 100 }, viewport: { cx: 0, cy: 0, zoom: 1 } };
const a = { x: 0, y: 0 },
  b = { x: 1, y: 1 },
  c = { x: 2, y: 2 },
  d = { x: 3, y: 3 },
  e = { x: 4, y: 2 };

it('continues each dash pattern across reversed samples and leaves disconnected loci apart', () => {
  const dashes = pathData(
    [
      [c, b],
      [a, b],
      [b, c],
      [d, e],
    ],
    view,
  );
  expect(dashes.match(/M/gu)).toHaveLength(2);
  expect(dashes.match(/L/gu)).toHaveLength(3);
  expect(dashes).not.toMatch(/52.00 48.00L53.00 47.00|53.00 47.00L52.00 48.00/u);
});

it('traces closed contours once and discards samples smaller than the rendered precision', () => {
  const loop = pathData(
    [
      [a, b],
      [e, b],
      [e, a],
      [a, { x: 0.001, y: 0 }],
    ],
    view,
  );
  expect(loop.match(/M/gu)).toHaveLength(1);
  expect(loop.match(/L/gu)).toHaveLength(3);
  expect(loop.endsWith('50.00 50.00')).toBe(true);
  expect(pathData([], view)).toBe('');
});
