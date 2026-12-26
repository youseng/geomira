import { expect } from 'vitest';
import { moved } from './contest-branches';
import { check } from './regional-geometry';

type Diagram = ReturnType<typeof moved>['d'];

function scalene(d: Diagram) {
  const ab = d.length('A', 'B');
  const bc = d.length('B', 'C');
  const ca = d.length('C', 'A');
  expect(ab).not.toBeCloseTo(bc, 7);
  expect(bc).not.toBeCloseTo(ca, 7);
  expect(ca).not.toBeCloseTo(ab, 7);
}

function throughM(d: Diagram) {
  d.acute('A', 'B', 'C');
  expect(d.length('A', 'B')).toBeLessThan(d.length('A', 'C'));
  d.ordered('B', 'D', 'C');
  d.perpendicular('A', 'D', 'B', 'C');
  d.ordered('B', 'M', 'C');
  expect(d.length('M', 'D')).toBeGreaterThan(0);
  d.ordered('A', 'J', 'C');
  d.ordered('B', 'A', 'K');
  d.ordered('K', 'J', 'M');
  d.perpendicular('K', 'M', 'B', 'C');
  d.onCircle('u', 'A', 'B', 'J', 'O');
  d.onCircle('v', 'A', 'C', 'K', 'O');
}

check('jom-2023-p3', (d) => {
  throughM(d);
  d.midpoint('M', 'B', 'C');
  d.collinear('J', 'O', 'M');
  for (const x of [-0.5, 1]) {
    const trial = moved('jom-2023-p3', ['M', x, 1]).d;
    throughM(trial);
    expect(trial.length('B', 'M')).not.toBeCloseTo(trial.length('C', 'M'), 7);
    expect(trial.side('J', 'M', 'O')).not.toBeCloseTo(0, 7);
  }
});

check('jom-2024-p1', (d) => {
  d.perpendicular('M', 'A', 'A', 'B');
  d.cyclicOrder('ω', 'A', 'C', 'B', 'D', 'M');
  d.perpendicular('C', 'D', 'A', 'B');
  d.collinear('A', 'C', 'E');
  d.collinear('M', 'D', 'E');
  d.equidistant('O', 'E', 'M', 'C');
  d.onCircle('u', 'E', 'M', 'C');
  d.collinear('B', 'C', 'J');
  d.collinear('O', 'M', 'J');
  d.equal('J', 'B', 'J', 'M');
});

check('jom-2025-p1', (d) => {
  d.smaller('A', 'B', 'A', 'C');
  d.tangentSides(d.circle('w'), ['A', 'B', 'C']);
  d.onCircle('w', 'M', 'J');
  d.ordered('A', 'M', 'B', 'D');
  d.ordered('B', 'J', 'C');
  d.equal('A', 'D', 'A', 'C');
  d.midpoint('O', 'C', 'D');
  d.collinear('J', 'O', 'M');
});

check('jom-2025-p5', (d) => {
  scalene(d);
  d.incenter('I', 'A', 'B', 'C');
  d.tangentSides(d.circle('ω'), ['A', 'B', 'C']);
  d.ordered('B', 'D', 'C');
  d.onCircle('ω', 'D', 'N');
  d.midpoint('I', 'N', 'D');
  d.collinear('A', 'C', 'X');
  d.collinear('A', 'B', 'Y');
  d.degrees('B', 'I', 'X', 90);
  d.degrees('C', 'I', 'Y', 90);
  d.collinear('X', 'V', 'Y');
  d.perpendicular('I', 'V', 'X', 'Y');
  d.cyclic('I', 'V', 'A', 'N');
});

check('jom-2026-p2', (d) => {
  d.acute('A', 'B', 'C');
  d.onCircle('Γ', 'A', 'B', 'C', "B'", "C'");
  // The acute angle at A subtends the minor arc BC.
  for (const p of ["B'", "C'"]) expect(d.sameSide('B', 'C', 'A', p)).toBe(false);
  d.parallel('B', "B'", 'A', 'C');
  d.parallel('C', "C'", 'A', 'B');
  d.ordered('A', 'E', 'C');
  d.ordered('A', 'F', 'B');
  d.perpendicular('B', 'E', 'A', 'C');
  d.perpendicular('C', 'F', 'A', 'B');
  d.collinear('E', 'F', 'X');
  d.collinear('E', 'F', 'Y');
  d.ordered('A', 'X', "C'");
  d.ordered('A', 'Y', "B'");
  d.onCircle('u', 'A', 'E', 'X', 'T');
  d.onCircle('v', 'A', 'F', 'Y', 'T');
  d.midpoint('M', 'B', 'C');
  d.collinear('A', 'T', 'M');
});

check('jom-2026-p5', (d) => {
  d.acute('A', 'B', 'C');
  scalene(d);
  d.orthocenter('H', 'A', 'B', 'C');
  d.equidistant('O', 'A', 'B', 'C');
  d.midpoint('M', 'B', 'C');
  d.midpoint('N', 'A', 'H');
  d.collinear('M', 'N', 'L');
  d.collinear('A', 'C', 'L');
  d.midpoint('M_c', 'A', 'B');
  d.midpoint('M_b', 'A', 'C');
  d.onLine('l', 'O');
  const { x, y } = d.line('l').d;
  const bc = d.vector('B', 'C');
  expect(x * bc.y - y * bc.x).toBeCloseTo(0, 8);
});

check('jom-2026-p8', (d) => {
  d.acute('A', 'B', 'C');
  d.midpoint('D', 'B', 'C');
  d.midpoint('E', 'C', 'A');
  d.midpoint('F', 'A', 'B');
  d.ordered('B', 'K', 'C');
  d.onCircle('u', 'A', 'E', 'F', 'P');
  d.tangent('u', 'K', 'E');
  d.onCircle('v', 'C', 'E', 'K', 'Q');
  d.ordered('B', 'P', 'Q', 'E');
  d.midpoint('R', 'A', 'Q');
  d.equal('A', 'P', 'R', 'D');
});
