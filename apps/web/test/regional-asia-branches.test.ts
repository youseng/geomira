/** ADR-0316. Check the named orders and hypotheses before using a conclusion. */
import { expect, it } from 'vitest';
import { moved } from './contest-branches';
import { trial } from './contest-cases';

it('China TST 2015 P1 lets both sides of the equivalence be false', () => {
  const d = trial('chinatst-2015-p1', { F: 0.33 });
  d.ordered('A', 'E', 'C');
  d.ordered('A', 'F', 'B');
  d.onCircle('Γ', 'A', 'E', 'F', 'P');
  d.reflection('Q', 'P', 'E', 'F');
  expect(d.segmentDistance('Q', 'B', 'C')).toBeGreaterThan(1);
  const { center, radius } = d.circle('Γ');
  const o = d.point('O');
  expect(Math.abs(Math.hypot(o.x - center.x, o.y - center.y) - radius)).toBeGreaterThan(0.8);
});

it('CMO 2017 P2 leaves C free to test the equivalence', () => {
  const d = trial('cmo-2017-p2', { C: '(3.8,-2.3)' });
  d.acute('A', 'B', 'C');
  d.smaller('A', 'C', 'A', 'B');
  d.ordered('B', 'X', 'C');
  d.midpoint('O', 'P', 'Q');
  expect(d.segmentDistance('D', 'A', 'L')).toBeGreaterThan(0.001);
  const { center, radius } = d.circle('k');
  const q = d.point('Q');
  expect(Math.abs(Math.hypot(q.x - center.x, q.y - center.y) - radius)).toBeGreaterThan(0.001);
});

it('CMO 2020 P2 allows L beyond P while K stays on both segments', () => {
  const d = trial('cmo-2020-p2', { A: '(1.5,1.5)', P: 0.2 });
  d.ordered('B', 'K', 'R');
  d.ordered('C', 'K', 'Q');
  d.ordered('L', 'P', 'A', 'D');
  d.tangent('u', 'P', 'Q');
  d.tangent('v', 'P', 'R');
  d.equal('E', 'L', 'F', 'K');
});

it.each([-6, 6])('Iran TST 2017 P5 uses the line past T at x = %i', (x) => {
  const { d, goals } = moved('irantst-2017-p5', ['A', x, 4]);
  d.ordered('A', 'E', 'B');
  d.ordered('A', 'F', 'C');
  d.midpoint('M', 'P', 'Q');
  if (x < 0) d.ordered('E', 'T', 'X');
  else d.ordered('F', 'T', 'Y');
  d.parallel('M', 'X', 'A', 'B');
  d.parallel('M', 'Y', 'A', 'C');
  expect(goals).toEqual(['true']);
});

it('Iran TST 2018 P4 keeps the opposite half of the bisector for an obtuse angle', () => {
  const d = trial('irantst-2018-p4', { A: '(-3,4)', B: '(-8,0)' });
  expect(d.angle('B', 'A', 'C')).toBeGreaterThan(110);
  d.ordered('M', 'A', 'N');
  d.ordered('E', 'M', 'F');
  d.perpendicular('M', 'P', 'E', 'F');
  d.perpendicular('N', 'P', 'B', 'C');
  d.collinear('A', 'P', 'T');
});

it('USA TSTST 2025 P9 allows both first points beyond the sides', () => {
  const d = trial('tstst-2025-p9', { B_1: -0.4, C_1: 1.1 });
  d.ordered('B_1', 'A', 'B');
  d.ordered('A', 'C', 'C_1');
  d.collinear('B_1', 'C_1', 'B_2');
  d.collinear('B_1', 'C_1', 'C_2');
  d.onCircle('ω_B', 'B', 'B_1', 'B_2');
  d.onCircle('ω_C', 'C', 'C_1', 'C_2');
  d.onCircle('n', 'K');
});

it('USA TSTST 2019 P2 moves (a) independently of the extra condition in (b)', () => {
  const d = trial('tstst-2019-p2', { D_1: 0.24 });
  d.ordered('A', 'D_1', 'B');
  d.ordered('A', 'E_1', 'C');
  d.equal('A', 'D_1', 'A', 'E_1');
  d.collinear('P', 'E_1', 'X_1');
  d.collinear('Q', 'D_1', 'X_1');
  d.onCircle('omega_1', 'A', 'D_1', 'E_1', 'X_1');
  d.onCircle('ω', 'A', 'D', 'E', 'H', 'X', 'Y');
  expect(d.length('D_1', 'D')).toBeGreaterThan(0.1);
});

it('China TST 2026 P11 admits zero difference of the side lengths', () => {
  const d = trial('chinatst-2026-p11', { A: '(0,3)' });
  d.convex(['A', 'B', 'C', 'D']);
  d.equal('A', 'B', 'A', 'D');
  d.equal('C', 'B', 'C', 'D');
  d.lengthIs('B', 'C', 6);
  d.cyclic('P', 'Q', 'R', 'L');
  d.cyclic('E', 'F', 'G', 'H');
});

it('China TST 2025 P8 covers equal adjacent C points without collapsed guides', () => {
  const d = trial('chinatst-2025-p8', {
    A_1: '(0,0)',
    A_2: '(47/21,-4)',
    A_3: '(4,0)',
    A_4: '(1,4)',
  });
  d.convex(['A_1', 'A_2', 'A_3', 'A_4']);
  d.lengthIs('C_1', 'A_2', 0);
  d.lengthIs('C_2', 'A_2', 0);
  expect(d.length('C_3', 'C_4')).toBeGreaterThan(1);
  d.collinear('C_3', 'C_4', 'C_1');
  d.collinear('C_3', 'C_4', 'C_2');
  expect(d.figure.scene.unavailable).toEqual([]);
});

it('Iran TST 2026 P3 includes the equilateral case and both signs', () => {
  for (const J of [0.005, 0.5, 0.995]) {
    const d = trial('irantst-2026-p3', { J });
    d.ordered('B', 'D', 'C');
    d.ordered('A', 'E', 'C');
    d.ordered('A', 'F', 'B');
    d.equal('B', 'D', 'D', 'E');
    d.equal('D', 'E', 'E', 'A');
    d.equal('C', 'D', 'D', 'F');
    d.equal('D', 'F', 'F', 'A');
    d.orthocenter('H', 'P', 'E', 'F');
    d.collinear('B', 'C', 'H');
    if (J === 0.5) {
      d.equidistant('A', 'B', 'C');
      d.equal('A', 'B', 'B', 'C');
      d.lengthIs('H', 'D', 0);
    }
  }
});
