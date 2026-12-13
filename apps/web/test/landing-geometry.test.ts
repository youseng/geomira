import { describe, expect, it } from 'vitest';
import {
  a,
  b,
  c,
  center,
  distance,
  h,
  simson,
  simsonLine,
  type Point,
} from '../src/landing/geometry';

function dot([x, y]: Point, [u, v]: Point) {
  return x * u + y * v;
}
function delta(u: Point, v: Point): Point {
  return [u[0] - v[0], u[1] - v[1]];
}

describe('About page Simson construction', () => {
  it('keeps all three projections on their sidelines and the midpoint of PH on the Simson line', () => {
    // Includes the three vertices, where two of the three projections coincide.
    for (let degree = 0; degree < 360; degree++) {
      const figure = simson(degree);
      const { p, d, e, f, end } = figure;
      expect(distance(p, center)).toBeCloseTo(190, 10);
      expect(distance(d, end)).toBeGreaterThan(0);
      expect(simsonLine(figure)).not.toMatch(/NaN|Infinity/u);
      const [dx, dy] = delta(end, d);
      for (const [u, v, q, opposite] of [
        [b, c, d, a],
        [c, a, e, b],
        [a, b, f, c],
      ] as const) {
        const [x, y] = delta(u, v);
        expect(dot(delta(p, q), [x, y])).toBeCloseTo(0, 8);
        expect(dot(delta(u, q), [y, -x])).toBeCloseTo(0, 8);
        expect(dot(delta(h, opposite), [x, y])).toBeCloseTo(0, 8);
        expect(dot(delta(q, d), [dy, -dx])).toBeCloseTo(0, 8);
      }
      const middle: Point = [(h[0] + p[0]) / 2, (h[1] + p[1]) / 2];
      expect(dot(delta(middle, d), [dy, -dx])).toBeCloseTo(0, 8);
    }
  });
});
