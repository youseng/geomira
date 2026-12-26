import { expect } from 'vitest';
import { check } from './regional-geometry';

check('imo-1987-p2', (d) => {
  d.acute('A', 'B', 'C');
  d.ordered('B', 'L', 'C');
  d.ordered('A', 'L', 'N');
  d.onCircle('w', 'A', 'B', 'C', 'N');
  d.equalAngles('B', 'A', 'L', 'L', 'A', 'C');
  d.ordered('A', 'K', 'B');
  d.ordered('A', 'M', 'C');
  d.perpendicular('L', 'K', 'A', 'B');
  d.perpendicular('L', 'M', 'A', 'C');
  const quad = d.side('A', 'K', 'N') + d.side('A', 'N', 'M');
  expect(Math.abs(quad)).toBeCloseTo(Math.abs(d.side('A', 'B', 'C')), 8);
});

check('imo-1988-p1', (d) => {
  d.onCircle('u', 'B', 'C');
  d.onCircle('v', 'P', 'A');
  d.equidistant('O', 'B', 'C');
  d.equidistant('O', 'P', 'A');
  d.smaller('O', 'P', 'O', 'B');
  for (const name of ['u', 'v']) {
    expect(d.circle(name).center.x).toBeCloseTo(d.point('O').x, 8);
    expect(d.circle(name).center.y).toBeCloseTo(d.point('O').y, 8);
  }
  d.ordered('B', 'P', 'C');
  d.onLine('l', 'A');
  d.onLine('l', 'P');
  d.perpendicular('A', 'P', 'B', 'C');
  d.midpoint('M', 'B', 'C');
});

check('imo-1988-p5', (d) => {
  d.perpendicular('A', 'B', 'A', 'C');
  d.ordered('B', 'D', 'C');
  d.perpendicular('A', 'D', 'B', 'C');
  d.incenter('I', 'A', 'B', 'D');
  d.incenter('J', 'A', 'C', 'D');
  d.tangentSides(d.circle('u'), ['A', 'B', 'D']);
  d.tangentSides(d.circle('v'), ['A', 'C', 'D']);
  d.ordered('A', 'K', 'B');
  d.ordered('A', 'L', 'C');
  d.ordered('K', 'I', 'J', 'L');
  expect(2 * Math.abs(d.side('A', 'K', 'L'))).toBeLessThan(Math.abs(d.side('A', 'B', 'C')) + 1e-9);
});

check('imo-1989-p2', (d) => {
  d.acute('A', 'B', 'C');
  d.cyclicOrder('w', 'A', 'C_1', 'B', 'A_1', 'C', 'B_1');
  d.ordered('A', 'A_1', 'A_0');
  d.ordered('B', 'B_1', 'B_0');
  d.ordered('C', 'C_1', 'C_0');
  d.equalAngles('B', 'A', 'A_1', 'A_1', 'A', 'C');
  d.equalAngles('C', 'B', 'B_1', 'B_1', 'B', 'A');
  d.equalAngles('A', 'C', 'C_1', 'C_1', 'C', 'B');
  d.ordered('A_0', 'C', 'B_0');
  d.ordered('B_0', 'A', 'C_0');
  d.ordered('C_0', 'B', 'A_0');
  d.perpendicular('A', 'A_0', 'B_0', 'C_0');
  d.perpendicular('B', 'B_0', 'A_0', 'C_0');
  d.perpendicular('C', 'C_0', 'A_0', 'B_0');
  const six =
    d.side('A', 'C_1', 'B') +
    d.side('A', 'B', 'A_1') +
    d.side('A', 'A_1', 'C') +
    d.side('A', 'C', 'B_1');
  const outer = Math.abs(d.side('A_0', 'B_0', 'C_0'));
  expect(outer).toBeCloseTo(2 * Math.abs(six), 8);
  expect(outer + 1e-9).toBeGreaterThan(4 * Math.abs(d.side('A', 'B', 'C')));
});

check('imo-1989-p4', (d) => {
  d.convex(['A', 'B', 'C', 'D'], 'P');
  d.collinear('C', 'H', 'D');
  d.perpendicular('P', 'H', 'C', 'D');
  const h = d.segmentDistance('P', 'C', 'D');
  expect(h).toBeCloseTo(d.length('P', 'H'), 8);
  expect(d.length('A', 'B')).toBeCloseTo(d.length('A', 'D') + d.length('B', 'C'), 8);
  expect(d.length('A', 'P')).toBeCloseTo(h + d.length('A', 'D'), 8);
  expect(d.length('B', 'P')).toBeCloseTo(h + d.length('B', 'C'), 8);
});

check('imo-1990-p1', (d) => {
  d.onCircle('w', 'A', 'B', 'C', 'D');
  d.ordered('A', 'E', 'M', 'B');
  d.ordered('C', 'E', 'D');
  d.onCircle('v', 'D', 'E', 'M');
  d.onLine('l', 'E');
  d.onLine('l', 'F');
  d.onLine('l', 'G');
  d.touches('v', 'l');
  d.collinear('B', 'C', 'F');
  d.collinear('A', 'C', 'G');
});

check('imo-1991-p1', (d) => {
  d.tangentSides(d.circle('w'), ['A', 'B', 'C']);
  d.incenter('I', 'A', 'B', 'C');
  d.ordered('B', "A'", 'C');
  d.ordered('C', "B'", 'A');
  d.ordered('A', "C'", 'B');
  d.ordered('A', 'I', "A'");
  d.ordered('B', 'I', "B'");
  d.ordered('C', 'I', "C'");
  d.equalAngles('B', 'A', "A'", "A'", 'A', 'C');
  d.equalAngles('C', 'B', "B'", "B'", 'B', 'A');
  d.equalAngles('A', 'C', "C'", "C'", 'C', 'B');
});

check('imo-1991-p5', (d) => {
  d.convex(['A', 'B', 'C'], 'P');
  const angles = [d.angle('P', 'A', 'B'), d.angle('P', 'B', 'C'), d.angle('P', 'C', 'A')];
  expect(Math.min(...angles)).toBeLessThan(30 + 1e-9);
});

check('imo-1992-p4', (d) => {
  d.touches('C', 'L');
  d.onLine('L', 'Q');
  d.onLine('L', 'M');
  d.onLine('L', 'R');
  d.midpoint('M', 'Q', 'R');
  d.incenter('O', 'P', 'Q', 'R');
  d.tangentSides(d.circle('C'), ['P', 'Q', 'R']);
  d.ordered('Q', 'T', 'R');
  d.ordered('Q', 'U', 'P');
  d.ordered('R', 'V', 'P');
  d.onCircle('C', 'T', 'U', 'V');
  d.equidistant('O', 'T', 'U', 'V');
});
