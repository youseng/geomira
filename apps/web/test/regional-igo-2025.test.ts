import { expect } from 'vitest';
import { check } from './regional-geometry';

check('igo-2025-e2', (d) => {
  d.equal('A', 'B', 'B', 'C');
  d.equal('A', 'C', 'B', 'C');
  d.ordered('A', 'O_1', 'B');
  d.ordered('A', 'O_2', 'C');
  d.convex(['A', 'B', 'C'], 'P');
  d.onCircle('ω_1', 'B', 'P');
  d.onCircle('ω_2', 'C', 'P');
  d.ordered('O_1', 'P', 'O_2');
  d.contacts('ω_1', 'ω_2');
  for (const [circle, o] of [
    ['ω_1', 'O_1'],
    ['ω_2', 'O_2'],
  ] as const) {
    expect(d.circle(circle).center.x).toBeCloseTo(d.point(o).x, 8);
    expect(d.circle(circle).center.y).toBeCloseTo(d.point(o).y, 8);
  }
  d.degrees('B', 'P', 'C', 120);
});

check('igo-2025-e4', (d) => {
  d.convex(['A', 'B', 'C', 'D']);
  const sides = [d.length('A', 'B'), d.length('B', 'C'), d.length('C', 'D'), d.length('D', 'A')];
  for (const diagonal of [d.length('A', 'C'), d.length('B', 'D')]) {
    expect(diagonal).toBeGreaterThan(Math.max(...sides));
    expect(diagonal).toBeLessThan(Math.sqrt(3) * Math.max(...sides));
  }
});

check('igo-2025-e5', (d) => {
  d.degrees('C', 'A', 'B', 15);
  d.degrees('C', 'B', 'A', 30);
  d.degrees('B', 'C', 'X', 45);
  d.degrees('A', 'C', 'Y', 45);
  expect(d.sameSide('C', 'B', 'X', 'A')).toBe(true);
  expect(d.sameSide('C', 'A', 'X', 'B')).toBe(true);
  expect(d.sameSide('C', 'B', 'Y', 'A')).toBe(true);
  expect(d.sameSide('C', 'A', 'Y', 'B')).toBe(true);
  d.equal('B', 'C', 'C', 'Y');
  d.equal('A', 'C', 'C', 'X');
  d.collinear('X', 'Y', 'Z');
  d.ordered('A', 'Z', 'B');
  d.equal('A', 'Z', 'B', 'C');
});

check('igo-2025-i1', (d) => {
  d.convex(['P', 'Y', 'X', 'Q']);
  d.perpendicular('P', 'Y', 'P', 'Q');
  d.perpendicular('P', 'Q', 'Q', 'X');
  d.collinear('A', 'P', 'Q');
  d.collinear('B', 'P', 'Q');
  d.perpendicular('A', 'Y', 'Y', 'Q');
  d.perpendicular('B', 'X', 'X', 'P');
  d.ordered('P', 'S', 'X');
  d.ordered('Y', 'S', 'Q');
  d.equalAngles('A', 'Y', 'S', 'B', 'X', 'S');
  d.equalAngles('Y', 'A', 'S', 'X', 'B', 'S');
});

check('igo-2025-i2', (d) => {
  d.convex(['A', 'B', 'C', 'D'], 'G');
  d.equal('A', 'B', 'B', 'C');
  d.equal('B', 'C', 'C', 'D');
  d.equal('C', 'D', 'D', 'A');
  d.perpendicular('A', 'B', 'B', 'C');
  d.midpoint('E', 'B', 'C');
  d.ordered('A', 'F', 'B');
  d.perpendicular('D', 'E', 'E', 'F');
  d.equal('G', 'F', 'E', 'F');
  d.perpendicular('G', 'F', 'E', 'F');
  d.ordered('A', 'X', 'C');
  d.ordered('D', 'X', 'E');
  d.cyclic('G', 'B', 'E', 'X');
});

check('igo-2025-i3', (d) => {
  d.onCircle('ω', 'A', 'B', 'C', 'T');
  d.equidistant('T', 'B', 'C');
  expect(d.sameSide('B', 'C', 'A', 'T')).toBe(false);
  d.collinear('B', 'T', 'P');
  expect(d.sameSide('A', 'P', 'B', 'C')).toBe(true);
  expect(d.angle('B', 'A', 'P') + d.angle('P', 'A', 'C')).toBeCloseTo(180, 8);
  d.tangent('ω', 'T', 'H');
  d.perpendicular('A', 'H', 'T', 'H');
  d.midpoint('M', 'A', 'P');
  d.equalAngles('A', 'H', 'M', 'A', 'C', 'P');
});

check('igo-2025-i4', (d) => {
  d.convex(['A', 'B', 'C', 'Y', 'X', 'D']);
  d.perpendicular('A', 'C', 'C', 'Y');
  d.perpendicular('B', 'D', 'D', 'X');
  expect(d.angle('B', 'A', 'C')).toBeCloseTo(2 * d.angle('C', 'A', 'Y'), 8);
  expect(d.angle('A', 'B', 'D')).toBeCloseTo(2 * d.angle('D', 'B', 'X'), 8);
  expect(d.length('X', 'Y')).toBeCloseTo(d.length('D', 'X') + d.length('C', 'Y'), 8);
  const cd = d.length('C', 'D');
  expect(Math.sqrt((cd - d.length('D', 'X')) * (cd - d.length('C', 'Y')))).toBeLessThanOrEqual(
    (d.length('A', 'C') + d.length('B', 'D') - d.length('A', 'B')) / 2,
  );
});

check('igo-2025-i5', (d) => {
  d.smaller('A', 'B', 'A', 'C');
  d.onCircle('ω', 'B', 'C', 'F', 'E');
  d.ordered('A', 'F', 'B');
  d.ordered('A', 'E', 'C');
  d.ordered('B', 'M', 'C');
  d.ordered('B', 'N', 'C');
  d.equidistant('M', 'B', 'F');
  d.equidistant('N', 'C', 'E');
  d.equidistant('P', 'M', 'N');
  d.collinear('E', 'F', 'P');
});

check('igo-2025-a1', (d) => {
  d.equal('A', 'B', 'A', 'C');
  d.ordered('B', 'X', 'Y', 'C');
  d.onCircle('ω_1', 'A', 'Y', 'B', 'M', 'N');
  d.onCircle('ω_2', 'C', 'X', 'M', 'N');
  d.tangent('ω_2', 'A', 'C');
  d.equalAngles('A', 'M', 'X', 'B', 'N', 'X');
});

check('igo-2025-a2', (d) => {
  d.cyclicOrder('ω', 'A', 'B', 'C', 'D');
  d.collinear('D', 'B', 'X');
  d.collinear('C', 'A', 'Y');
  d.equal('D', 'A', 'D', 'X');
  d.equal('C', 'B', 'C', 'Y');
  d.degrees('B', 'D', 'X', 0);
  d.degrees('A', 'C', 'Y', 0);
  expect(d.length('X', 'Y')).toBeGreaterThan(0);
  d.ordered('C', 'P', 'D');
  d.ordered('C', 'Q', 'D');
  d.collinear('A', 'X', 'P');
  d.collinear('B', 'Y', 'Q');
  d.onCircle('u', 'A', 'P', 'C');
  d.onCircle('v', 'B', 'Q', 'D');
  d.equidistant('T', 'A', 'B');
  d.onCircle('ω', 'T');
  const power = (name: string) => {
    const { center, radius } = d.circle(name);
    const { x, y } = d.point('T');
    return (x - center.x) ** 2 + (y - center.y) ** 2 - radius ** 2;
  };
  expect(power('u')).toBeCloseTo(power('v'), 8);
});

check('igo-2025-a3', (d) => {
  expect(Math.abs(d.length('A', 'B') - d.length('A', 'C'))).toBeGreaterThan(0);
  d.midpoint('M', 'B', 'C');
  d.ordered('A', 'X', 'M');
  d.onCircle('ω', 'A', 'B', 'C', "A'");
  d.parallel('A', "A'", 'B', 'C');
  d.onCircle('u', 'A', 'X', "A'", 'F', 'E');
  d.ordered('A', 'F', 'B');
  d.ordered('A', 'E', 'C');
  d.collinear('B', 'C', 'P');
  d.collinear("A'", 'X', 'P');
  d.cyclic('P', 'M', 'E', 'F');
});

check('igo-2025-a4', (d) => {
  d.equal('A', 'B', 'A', 'C');
  d.ordered('B', 'M', 'N', 'C');
  expect(d.angle('M', 'A', 'N')).toBeCloseTo(d.angle('B', 'A', 'C') / 2, 8);
  d.equidistant('P', 'A', 'M', 'N');
  d.equidistant('R', 'A', 'M');
  d.equidistant('Q', 'A', 'N');
  d.ordered('B', 'R', 'C');
  d.ordered('B', 'Q', 'C');
  d.ordered('P', 'S', 'R');
  d.ordered('P', 'T', 'Q');
  d.perpendicular('S', 'T', 'P', 'A');
  d.reflection('K', 'A', 'Q', 'S');
  d.reflection('L', 'A', 'R', 'T');
  d.onCircle('u', 'C', 'M', 'K');
  d.onCircle('v', 'B', 'N', 'L');
});

check('igo-2025-a5', (d) => {
  d.ordered('A', 'E', 'C');
  d.ordered('A', 'F', 'B');
  d.onCircle('u', 'E', 'F');
  d.tangentSides(d.circle('u'), ['A', 'B', 'C']);
  d.onCircle('v', 'A', 'B', 'C');
  d.contacts('ω_1', 'v', true);
  d.contacts('ω_2', 'v', true);
  for (const [name, a, b] of [
    ['ω_1', 'B', 'E'],
    ['ω_1', 'C', 'E'],
    ['ω_2', 'C', 'F'],
    ['ω_2', 'B', 'F'],
  ] as const) {
    d.tangent(name, a, b);
    const { center } = d.circle(name);
    const p = d.point(a);
    const w = d.vector(a, b);
    const projection = (center.x - p.x) * w.x + (center.y - p.y) * w.y;
    expect(projection).toBeGreaterThan(0);
    expect(projection).toBeLessThan(d.length(a, b) ** 2);
  }
  for (const tangent of ['t_1', 't_2']) {
    d.touches('ω_1', tangent);
    d.touches('ω_2', tangent);
    d.onLine(tangent, 'X');
    const { p, d: direction } = d.line(tangent);
    const side = (name: string) => {
      const { center } = d.circle(name);
      return (center.x - p.x) * direction.y - (center.y - p.y) * direction.x;
    };
    expect(side('ω_1') * side('ω_2')).toBeGreaterThan(0);
  }
  const power = (name: string) => {
    const { center, radius } = d.circle(name);
    const { x, y } = d.point('X');
    return (x - center.x) ** 2 + (y - center.y) ** 2 - radius ** 2;
  };
  expect(power('u')).toBeCloseTo(power('v'), 8);
});
