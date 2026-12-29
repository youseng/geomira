import { expect, it } from 'vitest';
import { clipCircle } from '../src/clip';
import { gap, strokeUnder } from '../src/label-curves';
import type { Path } from '../src/types';

it('agrees with clipping on both sides of a ring, including corners and partial arcs', () => {
  for (const r of [1, 5, 10, 20, 50, 1000])
    for (const to of [Math.PI / 2, 2 * Math.PI]) {
      const path: Path = { kind: 'arc', c: { x: 0, y: 0 }, r, from: 0, to };
      const box = { minX: -r - 3, minY: -r - 3, maxX: r + 3, maxY: r + 3 };
      for (const x of [-r - 7, -r, -r / 2, 0, r / 2, r, r + 7])
        for (const y of [-r, 0, r]) {
          const label = { minX: x - 6, minY: y - 6, maxX: x + 6, maxY: y + 6 };
          const up = { minX: x - 4, minY: -y - 4, maxX: x + 4, maxY: -y + 4 };
          const hit = clipCircle(path.c, r, path, up).kind !== 'none';
          expect(strokeUnder(label, [{ id: 1, path, box }], 0)).toBe(hit);
        }
    }
});

it('preserves direction ranks exactly at half-degree thresholds and across the seam', () => {
  const turn = 2 * Math.PI;
  for (let i = 0; i < 8; i++)
    for (let j = -1440; j <= 1440; j++) {
      const a = (i * Math.PI) / 4;
      const b = (j * Math.PI) / 360;
      const delta = (((a - b) % turn) + turn) % turn;
      if (gap(a, b) !== Math.min(delta, turn - delta))
        throw new Error('direction changed at ' + String(j));
    }
  expect(gap(0, turn)).toBe(0);
});
