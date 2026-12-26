import { expect } from 'vitest';
import { check } from './regional-geometry';

check('chinatst-2024-p2', (d) => {
  d.acute('A', 'B', 'C');
  d.smaller('A', 'B', 'A', 'C');
  d.smaller('A', 'C', 'B', 'C');
  d.equal('A', 'C_1', 'C_1', 'B');
  d.equal('C', 'B_1', 'B_1', 'A');
  d.equalAngles('A', 'C_1', 'B', 'C', 'B_1', 'A');
  d.equalAngles('C_1', 'A', 'B', 'B_1', 'C', 'A');
  expect(d.side('A', 'C_1', 'B') * d.side('C', 'B_1', 'A')).toBeGreaterThan(0);
  d.collinear('B', 'B_1', 'T');
  d.collinear('C', 'C_1', 'T');
  const names = ['A', 'B', 'C', 'B_1', 'C_1', 'T'];
  for (const [i, u] of names.entries()) {
    for (const v of names.slice(i + 1)) {
      expect(d.length(u, v)).toBeGreaterThan(0.01);
    }
  }
  expect(Math.abs(d.angle('A', 'T', 'C') - 90)).toBeGreaterThan(0.01);
});

check('chinatst-2024-p6', (d) => {
  const hexagon = ['A', 'B', 'C', 'D', 'E', 'F'];
  const unit = ['P', 'Q', 'R', 'U'];
  const other = ['X', 'Y', 'Z', 'W'];
  for (const p of unit) d.convex(hexagon, p);
  d.convex(unit);
  d.convex(other);
  for (const vertices of [hexagon, unit, other]) {
    const n = vertices.length;
    const side =
      vertices === hexagon ? d.length('A', 'B') : vertices === unit ? 1 : Math.cos(Math.PI / 12);
    for (const [i, p] of vertices.entries()) {
      const next = vertices[(i + 1) % n] ?? '',
        last = vertices[(i + 2) % n] ?? '';
      d.lengthIs(p, next, side);
      d.degrees(p, next, last, 180 - 360 / n);
    }
  }
});

check('chinatst-2024-p8', (d) => {
  d.convex(['A', 'B', 'C']);
  d.equidistant('O', 'A', 'B', 'C', 'P');
  d.onCircle('ω', 'A', 'B', 'C', 'P');
  d.perpendicular('B', 'X', 'B', 'O');
  d.perpendicular('C', 'X', 'C', 'O');
  d.perpendicular('A', 'Y', 'A', 'O');
  d.perpendicular('B', 'Y', 'B', 'O');
  d.collinear('A', 'X', 'D');
  d.ordered('B', 'D', 'C');
  d.collinear('C', 'Y', 'F');
  d.ordered('A', 'F', 'B');
  d.ordered('D', 'F', 'P');
  expect(d.sameSide('A', 'B', 'P', 'C')).toBe(false);
  d.ordered('A', 'Q', 'B');
  d.ordered('A', 'R', 'C');
  d.collinear('P', 'Q', 'R');
  d.parallel('Q', 'R', 'B', 'O');
  expect(d.length('P', 'Q') ** 2).toBeCloseTo(d.length('P', 'R') * d.length('Q', 'R'), 7);
});

check('chinatst-2024-p17', (d) => {
  d.convex(['A', 'B', 'C', 'D', 'E']);
  d.cyclicOrder('ω', 'B', 'C', 'D', 'E');
  d.equal('B', 'D', 'C', 'D');
  d.equal('C', 'D', 'A', 'C');
  expect(d.angle('B', 'A', 'C') + d.angle('A', 'E', 'D')).toBeCloseTo(180, 7);
  d.equalAngles('D', 'C', 'A', 'B', 'D', 'E');
  expect(d.length('A', 'B')).toBeCloseTo(2 * d.length('A', 'E'), 7);
  d.convex(['A', 'B_2', 'C', 'D', 'E_2']);
  d.cyclicOrder('γ', 'B_2', 'C', 'D', 'E_2');
  d.equal('B_2', 'D', 'C', 'D');
  expect(d.angle('B_2', 'A', 'C') + d.angle('A', 'E_2', 'D')).toBeCloseTo(180, 7);
  d.equalAngles('D', 'C', 'A', 'B_2', 'D', 'E_2');
  d.equal('A', 'B_2', 'D', 'E_2');
});

check('chinatst-2024-p22', (d) => {
  d.convex(['A', 'B', 'C']);
  d.equal('A', 'B', 'A', 'C');
  d.parallel('A', 'D', 'B', 'C');
  d.smaller('C', 'D', 'B', 'D');
  d.onCircle('ω', 'A', 'B', 'C', 'E');
  expect(d.sameSide('B', 'C', 'A', 'E')).toBe(false);
  d.smaller('E', 'B', 'E', 'C');
  d.ordered('B', 'C', 'F');
  d.equalAngles('A', 'D', 'E', 'D', 'F', 'E');
  d.ordered('F', 'D', 'X', 'Y');
  d.ordered('B', 'A', 'X');
  d.ordered('C', 'A', 'Y');
});
