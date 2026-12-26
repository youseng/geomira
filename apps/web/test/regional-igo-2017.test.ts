import { expect } from 'vitest';
import { check } from './regional-geometry';

check('igo-2017-e2', (d) => {
  // D, E, F and G are the four unlabelled vertices in the printed figure.
  d.ordered('B', 'D', 'E', 'C');
  d.ordered('B', 'F', 'A');
  d.ordered('A', 'G', 'C');
  d.equal('B', 'F', 'F', 'D');
  d.equal('B', 'F', 'F', 'G');
  d.equal('B', 'F', 'A', 'G');
  d.equal('B', 'F', 'G', 'E');
  d.equal('B', 'F', 'D', 'E');
  d.equal('B', 'F', 'E', 'C');
});

check('igo-2017-e3', (d) => {
  d.convex(['A', 'B', 'C', 'D', 'E']);
  d.equal('A', 'B', 'B', 'C');
  d.equal('A', 'B', 'C', 'D');
  d.equal('A', 'B', 'D', 'E');
  d.equal('A', 'B', 'E', 'A');
  d.degrees('A', 'B', 'C', 108);
  d.degrees('B', 'C', 'D', 108);
  d.degrees('C', 'D', 'E', 108);
  d.degrees('D', 'E', 'A', 108);
  d.degrees('E', 'A', 'B', 108);
  d.ordered('A', 'F', 'B');
  d.perpendicular('C', 'F', 'C', 'D');
  expect(d.length('A', 'E') + d.length('A', 'F')).toBeCloseTo(d.length('B', 'E'), 8);
});

check('igo-2017-e5', (d) => {
  d.equal('A', 'B', 'A', 'C');
  d.onLine('l', 'A');
  d.onLine('l', 'D');
  d.parallel('A', 'D', 'B', 'C');
  d.ordered('B', 'E', 'D');
  d.ordered('C', 'F', 'D');
  d.perpendicular('A', 'E', 'B', 'D');
  d.perpendicular('A', 'F', 'C', 'D');
  d.onLine('l', 'P');
  d.onLine('l', 'Q');
  d.perpendicular('E', 'P', 'A', 'D');
  d.perpendicular('F', 'Q', 'A', 'D');
  expect(d.length('A', 'P') + d.length('A', 'Q')).toBeLessThanOrEqual(d.length('A', 'B'));
});

check('igo-2017-i1', (d) => {
  d.acute('A', 'B', 'C');
  d.degrees('B', 'A', 'C', 60);
  d.ordered('A', 'E', 'C');
  d.ordered('A', 'F', 'B');
  d.perpendicular('B', 'E', 'A', 'C');
  d.perpendicular('C', 'F', 'A', 'B');
  const difference = d.length('C', 'E') - d.length('B', 'F');
  expect(difference).toBeCloseTo(1.5 * (d.length('A', 'C') - d.length('A', 'B')), 8);
});

check('igo-2017-i2', (d) => {
  d.onCircle('ω_1', 'A', 'B', 'C', 'E', 'P');
  d.onCircle('ω_2', 'A', 'B', 'D', 'F', 'Q');
  d.ordered('C', 'B', 'D');
  d.equal('C', 'E', 'C', 'B');
  d.equal('B', 'D', 'D', 'F');
  d.collinear('B', 'F', 'P');
  d.collinear('B', 'E', 'Q');
  d.collinear('A', 'P', 'Q');
});

check('igo-2017-i4', (d) => {
  d.equal('A', 'B', 'A', 'C');
  d.onLine('l', 'A');
  d.onLine('l', 'D');
  d.parallel('A', 'D', 'B', 'C');
  d.ordered('B', 'E', 'D');
  d.ordered('C', 'F', 'D');
  d.perpendicular('A', 'E', 'B', 'D');
  d.perpendicular('A', 'F', 'C', 'D');
  d.onLine('l', 'P');
  d.onLine('l', 'Q');
  d.perpendicular('E', 'P', 'A', 'D');
  d.perpendicular('F', 'Q', 'A', 'D');
  expect(d.length('A', 'P') + d.length('A', 'Q')).toBeLessThanOrEqual(d.length('A', 'B'));
});

check('igo-2017-i5', (d) => {
  d.ordered('B', 'X', 'Y', 'C');
  expect(2 * d.length('X', 'Y')).toBeCloseTo(d.length('B', 'C'), 8);
  d.onCircle('u', 'A', 'X', 'Y', "A'");
  d.degrees('A', 'X', "A'", 90);
  d.degrees('A', 'Y', "A'", 90);
  d.ordered('A', 'X', 'P');
  d.ordered('A', 'Y', 'Q');
  d.perpendicular('B', 'P', 'B', 'C');
  d.perpendicular('C', 'Q', 'B', 'C');
  d.onLine('t', "A'");
  d.touches('u', 't');
  d.equidistant('O', 'A', 'P', 'Q');
  d.onLine('t', 'O');
});

check('igo-2017-a1', (d) => {
  d.incenter('I', 'A', 'B', 'C');
  d.ordered('B', 'D', 'C');
  d.perpendicular('I', 'D', 'B', 'C');
  d.onCircle('u', 'D');
  d.tangentSides(d.circle('u'), ['A', 'B', 'C']);
  d.ordered('D', 'I', 'X');
  d.ordered('A', 'X', 'C');
  d.ordered('A', 'Y', 'B');
  d.tangent('u', 'X', 'Y');
  d.tangent('u', 'A', 'C');
  expect(Math.abs(d.side('A', 'C', 'Y'))).toBeGreaterThan(0);
  d.ordered('Y', 'I', 'Z');
  d.ordered('B', 'Z', 'C');
  d.equal('A', 'B', 'B', 'Z');
});

check('igo-2017-a2', (d) => {
  const circles = ['c_1', 'c_2', 'c_3', 'c_4', 'c_5', 'c_6'].map(d.circle);
  const seventh = d.circle('k');
  for (const [index, a] of circles.entries()) {
    expect(a.radius).toBeGreaterThanOrEqual(1);
    for (const b of circles.slice(index + 1)) {
      const gap = Math.hypot(a.center.x - b.center.x, a.center.y - b.center.y);
      expect(gap).toBeGreaterThan(a.radius + b.radius);
    }
    const dist = Math.hypot(a.center.x - seventh.center.x, a.center.y - seventh.center.y);
    expect(dist).toBeGreaterThan(Math.abs(a.radius - seventh.radius));
    expect(dist).toBeLessThan(a.radius + seventh.radius);
  }
  expect(seventh.radius).toBeGreaterThanOrEqual(1);
});

check('igo-2017-a3', (d) => {
  d.equidistant('O', 'A', 'B', 'C');
  d.ordered('C', 'K', 'O');
  d.perpendicular('A', 'K', 'B', 'C');
  d.midpoint('P', 'A', 'K');
  d.midpoint('M', 'A', 'C');
  d.ordered('P', 'O', 'Y');
  d.ordered('B', 'Y', 'C');
  d.onCircle('u', 'B', 'C', 'M', 'X');
  d.ordered('A', 'X', 'B');
  d.cyclic('B', 'X', 'O', 'Y');
});

check('igo-2017-a4', (d) => {
  d.ordered('A', 'B', 'C');
  d.onLine('l', 'A');
  d.onLine('l', 'C');
  d.onCircle('ω_1', 'A');
  d.onCircle('ω_2', 'B', 'X', 'Y', 'Z');
  d.onCircle('ω_3', 'C');
  for (const circle of ['ω_1', 'ω_2', 'ω_3']) {
    d.touches(circle, 'l');
  }
  d.contacts('ω_1', 'ω_2');
  d.contacts('ω_2', 'ω_3');
  d.onLine('t', 'X');
  d.onLine('t', 'Y');
  d.touches('ω_1', 't');
  d.touches('ω_3', 't');
  expect(d.sameSide('X', 'Y', 'O_1', 'O_3')).toBe(true);
  expect(d.lineDistance('t', 'A')).toBeGreaterThan(0.1);
  d.perpendicular('B', 'Z', 'A', 'C');
  d.onCircle('u', 'A', 'C');
  expect(2 * d.circle('u').radius).toBeCloseTo(d.length('A', 'C'), 8);
  d.tangent('u', 'Z', 'X');
  d.tangent('u', 'Z', 'Y');
});
