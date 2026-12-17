import { expect } from 'vitest';
import { check } from './shortlist-geometry';

check('ISL 2015 G1', (d) => {
  d.acute('A', 'B', 'C');
  d.orthocenter('H', 'A', 'B', 'C');
  d.parallel('A', 'B', 'H', 'G');
  d.parallel('A', 'H', 'B', 'G');
  d.collinear('G', 'H', 'I');
  d.collinear('A', 'C', 'M');
  d.collinear('A', 'C', 'J');
  d.midpoint('M', 'H', 'I');
  d.onCircle('w', 'J');
});

check('ISL 2015 G3', (d) => {
  d.perpendicular('A', 'C', 'B', 'C');
  d.perpendicular('C', 'H', 'A', 'B');
  d.convex(['C', 'B', 'H'], 'D');
  d.collinear('B', 'D', 'P');
  d.collinear('C', 'H', 'P');
  d.onCircle('ω', 'B', 'D', 'Q', 'U');
  d.ordered('C', 'U', 'B');
  d.tangent('ω', 'Q', 'P');
  d.onCircle('ω', 'Q');
});

check('ISL 2015 G4', (d) => {
  d.acute('A', 'B', 'C');
  d.midpoint('M', 'A', 'C');
  d.onCircle('ω', 'B', 'M', 'P', 'Q');
  d.ordered('A', 'P', 'B');
  d.ordered('B', 'Q', 'C');
  d.parallel('B', 'P', 'Q', 'T');
  d.parallel('B', 'Q', 'P', 'T');
  d.onCircle('g', 'T');
});

check('ISL 2015 G5', (d) => {
  d.midpoint('D', 'A', 'B');
  d.midpoint('F', 'A', 'C');
  d.midpoint('G', 'B', 'C');
  d.tangent('Γ', 'D', 'A');
  d.onCircle('Γ', 'D');
  d.onCircle('Γ', 'C', 'H', 'I', 'P');
  d.ordered('A', 'H', 'F');
  d.ordered('B', 'I', 'G');
  d.midpoint('F', 'H', "H'");
  d.midpoint('G', 'I', "I'");
  d.collinear("H'", "I'", 'Q');
  d.collinear('C', 'D', 'Q');
  d.collinear("H'", "I'", 'M');
  d.collinear('F', 'G', 'M');
  d.collinear('C', 'M', 'P');
});

check('ISL 2015 G7', (d) => {
  d.convex(['A', 'B', 'C', 'D']);
  d.convex(['A', 'P', 'O', 'S']);
  d.convex(['B', 'Q', 'O', 'P']);
  d.convex(['C', 'R', 'O', 'Q']);
  d.convex(['D', 'S', 'O', 'R']);
  d.ordered('A', 'P', 'B');
  d.ordered('B', 'Q', 'C');
  d.ordered('C', 'R', 'D');
  d.ordered('D', 'S', 'A');
  d.ordered('P', 'O', 'R');
  d.ordered('Q', 'O', 'S');
  d.tangent('u', 'A', 'P');
  d.tangent('u', 'P', 'O');
  d.tangent('u', 'O', 'S');
  d.tangent('u', 'S', 'A');
  d.tangent('v', 'B', 'Q');
  d.tangent('v', 'Q', 'O');
  d.tangent('v', 'O', 'P');
  d.tangent('v', 'P', 'B');
  d.tangent('w', 'C', 'R');
  d.tangent('w', 'R', 'O');
  d.tangent('w', 'O', 'Q');
  d.tangent('w', 'Q', 'C');
  d.tangent('z', 'D', 'S');
  d.tangent('z', 'S', 'O');
  d.tangent('z', 'O', 'R');
  d.tangent('z', 'R', 'D');
  d.tangentSides(d.circle('u'), ['A', 'P', 'O', 'S']);
  d.tangentSides(d.circle('v'), ['B', 'Q', 'O', 'P']);
  d.tangentSides(d.circle('w'), ['C', 'R', 'O', 'Q']);
  d.tangentSides(d.circle('z'), ['D', 'S', 'O', 'R']);
});

check('ISL 2015 G8', (d) => {
  d.convex(['A', 'B', 'C', 'D', 'E']);
  d.parallel('A', 'B', 'C', 'E');
  d.parallel('A', 'E', 'B', 'C');
  expect(d.length('A', 'B')).toBeCloseTo(d.length('C', 'E'), 7);
  expect(d.length('A', 'E')).toBeCloseTo(d.length('B', 'C'), 7);
  for (const [a, b, c] of [
    ['A', 'B', 'C'],
    ['A', 'C', 'E'],
    ['A', 'B', 'E'],
    ['B', 'C', 'E'],
  ] as const)
    expect(Math.abs(d.side(a, b, c))).toBeCloseTo(Math.abs(d.side('C', 'D', 'E')), 8);
});
