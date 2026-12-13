/** Only the givens are checked here. None of the requested conclusions drive a diagram. */
import { expect, it } from 'vitest';
import { diagram, reopen } from './imo-geometry';
import { registry } from './helpers';
import { movePoint, type Figure } from '../src/figure';

it('2015 P3 · right angles, feet and the specified order on the circle', () => {
  const f = diagram('IMO 2015 P3');
  f.acute('A', 'B', 'C');
  expect(f.length('A', 'B')).toBeGreaterThan(f.length('A', 'C'));
  f.cyclicOrder('Γ', 'A', 'B', 'C', 'K', 'Q');
  f.orthocenter('H', 'A', 'B', 'C');
  f.ordered('B', 'F', 'C');
  f.perpendicular('A', 'F', 'B', 'C');
  f.midpoint('M', 'B', 'C');
  expect(f.angle('H', 'Q', 'A')).toBeCloseTo(90, 8);
  expect(f.angle('H', 'K', 'Q')).toBeCloseTo(90, 8);
  f.onCircle('u', 'K', 'Q', 'H');
  f.onCircle('v', 'F', 'K', 'M');
});

it('2015 P4 · both secants and both second intersections on the sides', () => {
  const f = diagram('IMO 2015 P4');
  f.cyclicOrder('Ω', 'A', 'F', 'B', 'C', 'G');
  f.equidistant('O', 'A', 'B', 'C');
  f.equidistant('A', 'D', 'E', 'F', 'G');
  f.onCircle('Γ', 'D', 'E', 'F', 'G');
  f.ordered('B', 'D', 'E', 'C');
  f.ordered('A', 'K', 'B');
  f.ordered('C', 'L', 'A');
  f.onCircle('s', 'B', 'D', 'F', 'K');
  f.onCircle('t', 'C', 'G', 'E', 'L');
  f.collinear('F', 'K', 'X');
  f.collinear('G', 'L', 'X');
  expect(Math.abs(f.side('F', 'K', 'G'))).toBeGreaterThan(0.01);
});

it('2016 P1 · the internal bisectors and the parallelogram in the right order', () => {
  const f = diagram('IMO 2016 P1');
  expect(f.angle('C', 'B', 'F')).toBeCloseTo(90, 8);
  f.ordered('A', 'F', 'C');
  f.equidistant('F', 'A', 'B');
  f.equidistant('D', 'A', 'C');
  f.equidistant('E', 'A', 'D');
  for (const [u, v, w] of [
    ['D', 'C', 'B'],
    ['E', 'D', 'C'],
  ] as const) {
    const half = f.angle(u, 'A', v);
    expect(half).toBeCloseTo(f.angle(v, 'A', w), 8);
    expect(2 * half).toBeCloseTo(f.angle(u, 'A', w), 8);
  }
  f.midpoint('M', 'C', 'F');
  f.parallel('A', 'M', 'E', 'X');
  f.parallel('A', 'E', 'M', 'X');
  f.convex(['A', 'M', 'X', 'E']);
});

it('2017 P4 · minor arc, tangent and nearer of two distinct intersections', () => {
  const f = diagram('IMO 2017 P4');
  f.onCircle('Ω', 'R', 'S', 'J', 'K');
  expect(f.angle('R', 'O', 'S')).toBeLessThan(180);
  expect(f.angle('R', 'O', 'J') + f.angle('J', 'O', 'S')).toBeCloseTo(f.angle('R', 'O', 'S'), 8);
  f.midpoint('S', 'R', 'T');
  f.onCircle('Γ', 'J', 'S', 'T', 'A');
  f.perpendicular('O', 'R', 'R', 'A');
  f.collinear('A', 'J', 'K');
  const a = f.vector('R', 'A');
  const r = f.point('R');
  const { center } = f.circle('Γ');
  const projection = ((center.x - r.x) * a.x + (center.y - r.y) * a.y) / f.length('R', 'A');
  expect(f.length('R', 'A')).toBeLessThan(Math.abs(2 * projection - f.length('R', 'A')));
});

it('2018 P1 · the two perpendicular bisectors meet the short arcs', () => {
  const f = diagram('IMO 2018 P1');
  f.acute('A', 'B', 'C');
  f.ordered('A', 'D', 'B');
  f.ordered('A', 'E', 'C');
  f.equidistant('A', 'D', 'E');
  f.equidistant('F', 'B', 'D');
  f.equidistant('G', 'C', 'E');
  f.cyclicOrder('Γ', 'A', 'F', 'B', 'C', 'G');
});

it('2018 P6 · the product condition and both angle pairs hold for the saved interior X', () => {
  const f = diagram('IMO 2018 P6');
  f.convex(['A', 'B', 'C', 'D'], 'X');
  expect(f.length('A', 'B') * f.length('C', 'D')).toBeCloseTo(
    f.length('B', 'C') * f.length('D', 'A'),
    8,
  );
  expect(f.angle('X', 'A', 'B')).toBeCloseTo(f.angle('X', 'C', 'D'), 8);
  expect(f.angle('X', 'B', 'C')).toBeCloseTo(f.angle('X', 'D', 'A'), 8);
});

it('2019 P2 · the strict extensions and prescribed angles', () => {
  const f = diagram('IMO 2019 P2');
  f.ordered('B', 'A_1', 'C');
  f.ordered('A', 'B_1', 'C');
  f.ordered('A', 'P', 'A_1');
  f.ordered('B', 'Q', 'B_1');
  f.parallel('P', 'Q', 'A', 'B');
  f.ordered('P', 'B_1', 'P_1');
  f.ordered('Q', 'A_1', 'Q_1');
  expect(f.angle('P', 'P_1', 'C')).toBeCloseTo(f.angle('B', 'A', 'C'), 8);
  expect(f.angle('C', 'Q_1', 'Q')).toBeCloseTo(f.angle('C', 'B', 'A'), 8);
});

it('2019 P6 · three incircle contacts and the other intersections', () => {
  const f = diagram('IMO 2019 P6');
  f.acute('A', 'B', 'C');
  expect(f.length('A', 'B')).not.toBeCloseTo(f.length('A', 'C'));
  f.tangentSides(f.circle('ω'), ['A', 'B', 'C']);
  f.onCircle('ω', 'D', 'E', 'F', 'R', 'P');
  f.equidistant('I', 'D', 'E', 'F');
  f.ordered('B', 'D', 'C');
  f.ordered('C', 'E', 'A');
  f.ordered('A', 'F', 'B');
  f.perpendicular('D', 'R', 'E', 'F');
  f.collinear('A', 'R', 'P');
  f.onCircle('u', 'P', 'C', 'E', 'Q');
  f.onCircle('v', 'P', 'B', 'F', 'Q');
});

it('2020 P1 · both 1 to 2 to 3 ratios in a convex quadrilateral', () => {
  const f = diagram('IMO 2020 P1');
  f.convex(['A', 'B', 'C', 'D'], 'P');
  const a = f.angle('P', 'A', 'D'),
    b = f.angle('C', 'B', 'P');
  expect(f.angle('P', 'B', 'A')).toBeCloseTo(2 * a, 8);
  expect(f.angle('D', 'P', 'A')).toBeCloseTo(3 * a, 8);
  expect(f.angle('B', 'A', 'P')).toBeCloseTo(2 * b, 8);
  expect(f.angle('B', 'P', 'C')).toBeCloseTo(3 * b, 8);
});

it('2021 P3 · angle choices, X and both circumcentres', () => {
  const f = diagram('IMO 2021 P3');
  f.acute('A', 'B', 'C');
  f.convex(['A', 'B', 'C'], 'D');
  expect(f.length('A', 'B')).toBeGreaterThan(f.length('A', 'C'));
  expect(f.angle('D', 'A', 'B')).toBeCloseTo(f.angle('C', 'A', 'D'), 8);
  f.ordered('A', 'E', 'C');
  f.ordered('A', 'F', 'B');
  expect(f.angle('A', 'D', 'E')).toBeCloseTo(f.angle('B', 'C', 'D'), 8);
  expect(f.angle('F', 'D', 'A')).toBeCloseTo(f.angle('D', 'B', 'C'), 8);
  f.collinear('A', 'C', 'X');
  f.equidistant('X', 'B', 'C');
  f.equidistant('O_1', 'A', 'D', 'C');
  f.equidistant('O_2', 'E', 'X', 'D');
});

it('2021 P4 · all contacts are on segments and all four extensions go the right way', () => {
  const f = diagram('IMO 2021 P4');
  f.convex(['A', 'B', 'C', 'D'], 'I');
  f.tangentSides(f.circle('Γ'), ['A', 'B', 'C', 'D']);
  f.onCircle('Ω', 'A', 'I', 'C', 'X', 'Y', 'Z', 'T');
  f.ordered('B', 'A', 'X');
  f.ordered('B', 'C', 'Z');
  f.ordered('A', 'D', 'Y');
  f.ordered('C', 'D', 'T');
});

it('2022 P4 · both whole-line orders on the pentagon extensions', () => {
  const f = diagram('IMO 2022 P4');
  f.convex(['A', 'B', 'C', 'D', 'E'], 'T');
  expect(f.length('B', 'C')).toBeCloseTo(f.length('D', 'E'), 8);
  f.equidistant('T', 'B', 'D');
  f.equidistant('T', 'C', 'E');
  expect(f.angle('A', 'B', 'T')).toBeCloseTo(f.angle('T', 'E', 'A'), 8);
  f.ordered('P', 'B', 'A', 'Q');
  f.ordered('R', 'E', 'A', 'S');
  f.collinear('P', 'C', 'D');
  f.collinear('R', 'C', 'D');
  f.collinear('C', 'T', 'Q');
  f.collinear('D', 'T', 'S');
});

it('2023 P2 · the midpoint of the arc containing A and both circle intersections', () => {
  const f = diagram('IMO 2023 P2');
  f.acute('A', 'B', 'C');
  expect(f.length('A', 'B')).toBeLessThan(f.length('A', 'C'));
  f.onCircle('Ω', 'A', 'B', 'C', 'S', 'E', 'P');
  f.equidistant('S', 'B', 'C');
  expect(f.sameSide('B', 'C', 'A', 'S')).toBe(true);
  f.perpendicular('A', 'E', 'B', 'C');
  f.collinear('A', 'D', 'E');
  f.collinear('B', 'S', 'D');
  f.parallel('D', 'L', 'B', 'C');
  f.collinear('B', 'E', 'L');
  f.onCircle('ω', 'B', 'D', 'L', 'P');
});

function checkEquilateral(figure: Figure) {
  const f = diagram('IMO 2023 P6', figure);
  f.equidistant('A', 'B', 'C');
  f.equidistant('C', 'A', 'B');
  for (const p of ['A_1', 'B_1', 'C_1']) f.convex(['A', 'B', 'C'], p);
  f.equidistant('A_1', 'B', 'C');
  f.equidistant('B_1', 'C', 'A');
  f.equidistant('C_1', 'A', 'B');
  const total = f.angle('B', 'A_1', 'C') + f.angle('C', 'B_1', 'A') + f.angle('A', 'C_1', 'B');
  expect(total).toBeCloseTo(480, 8);
  for (const [a, b, c, u, v, w, x, g] of [
    ['A', 'B', 'C', 'A_1', 'B_1', 'C_1', 'A_2', 'a'],
    ['B', 'C', 'A', 'B_1', 'C_1', 'A_1', 'B_2', 'b'],
    ['C', 'A', 'B', 'C_1', 'A_1', 'B_1', 'C_2', 'c'],
  ] as const) {
    expect(f.length(u, v)).not.toBeCloseTo(f.length(u, w), 5);
    f.collinear(b, w, x);
    f.collinear(c, v, x);
    f.onCircle(g, a, u, x);
  }
}

it('2023 P6 · all 480 degrees, scalene inner triangle and six incidences survive a drag', () => {
  const initial = reopen('IMO 2023 P6');
  checkEquilateral(initial);
  const c = initial.doc.objects.find((o) => o.name === 'C');
  if (!c) throw new Error('Missing C');
  const moved = movePoint(initial, registry, c.id, 3.5, 1);
  expect(moved).not.toBe(initial);
  checkEquilateral(moved);
});

it('2024 P4 · both other tangents, side order, midpoints and P', () => {
  const f = diagram('IMO 2024 P4');
  expect(f.length('A', 'B')).toBeLessThan(f.length('A', 'C'));
  expect(f.length('A', 'C')).toBeLessThan(f.length('B', 'C'));
  const w = f.circle('ω');
  f.tangentSides(w, ['A', 'B', 'C']);
  for (const [name, line, other] of [
    ['X', 'x', 'C'],
    ['Y', 'y', 'B'],
  ] as const) {
    f.collinear('B', 'C', name);
    f.onLine(line, name);
    const u = f.vector('A', other),
      v = f.vector(name, 'I');
    expect(u.x * f.line(line).d.y - u.y * f.line(line).d.x).toBeCloseTo(0, 8);
    expect(Math.abs(u.x * v.y - u.y * v.x) / Math.hypot(u.x, u.y)).toBeCloseTo(w.radius, 8);
  }
  f.collinear('A', 'I', 'P');
  f.onCircle('g', 'A', 'B', 'C', 'P');
  f.midpoint('K', 'A', 'C');
  f.midpoint('L', 'A', 'B');
});

it('2025 P2 · radii, line order, second intersections and triangle centres', () => {
  const f = diagram('IMO 2025 P2');
  expect(f.circle('Ω').radius).toBeLessThan(f.circle('Γ').radius);
  f.ordered('C', 'M', 'N', 'D');
  f.onCircle('Ω', 'A', 'B', 'C', 'E');
  f.onCircle('Γ', 'A', 'B', 'D', 'F');
  f.equidistant('M', 'A', 'B', 'C', 'E');
  f.equidistant('N', 'A', 'B', 'D', 'F');
  f.equidistant('P', 'A', 'C', 'D');
  f.collinear('A', 'P', 'E');
  f.collinear('A', 'P', 'F');
  f.orthocenter('H', 'P', 'M', 'N');
  f.onCircle('w', 'B', 'E', 'F');
});

it('2026 P2 · all four strict interior tests and all three angle equalities', () => {
  const f = diagram('IMO 2026 P2');
  f.midpoint('M', 'A', 'B');
  f.midpoint('N', 'A', 'C');
  f.convex(['B', 'M', 'C'], 'K');
  f.convex(['B', 'N', 'C'], 'L');
  f.convex(['A', 'B', 'L'], 'K');
  f.convex(['A', 'K', 'C'], 'L');
  expect(f.angle('K', 'B', 'A')).toBeCloseTo(f.angle('A', 'C', 'L'), 8);
  expect(f.angle('L', 'B', 'K')).toBeCloseTo(f.angle('L', 'N', 'C'), 8);
  expect(f.angle('L', 'C', 'K')).toBeCloseTo(f.angle('B', 'M', 'K'), 8);
  f.equidistant('O', 'A', 'K', 'L');
});
