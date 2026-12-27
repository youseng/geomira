/** ADR-0316. Radius ratios and branches excluded by the former fixed presets. */
import { expect, it } from 'vitest';
import { copies, trial } from './contest-cases';

it.each(copies('mytst-2024-p6'))('tests the farther secant point from B and C in %s', (id) => {
  for (const [O_2, R] of [
    [1, 3],
    [1.2, 4],
    [2.25, 3.2],
  ] as const) {
    const d = trial(id, { O_2, R });
    const first = d.circle('ω_1').radius;
    expect(d.circle('ω_2').radius).toBeCloseTo(O_2 * first, 8);
    expect(d.circle('ω_3').radius).toBeCloseTo(R * first, 8);
    d.contacts('ω_1', 'ω_2');
    d.contacts('ω_2', 'ω_3');
    d.contacts('ω_3', 'ω_1');
    d.tangent('ω_3', 'A', 'B');
    d.tangent('ω_3', 'A', 'C');
    d.onCircle('ω_3', 'X', 'Y');
    d.smaller('B', 'Y', 'B', 'X');
    d.smaller('C', 'Y', 'C', 'X');
    if (id.startsWith('walk-')) {
      d.touches('ex', 'g');
      d.touches('ω_2', 'g');
    }
  }
});

it.each(copies('mytst-2025-p12'))('supports either order of unequal radii in %s', (id) => {
  for (const ratio of [0.1, 0.25, 0.49, 0.51, 0.75, 1.5, 3]) {
    const O_1 = id.startsWith('walk-') ? ratio / 0.75 : ratio;
    const d = trial(id, { O_1 });
    const first = d.circle('ω_1').radius;
    expect(first / d.length('B', 'C')).toBeCloseTo(ratio, 9);
    expect(first * d.circle('ω_2').radius * 4).toBeCloseTo(d.length('B', 'C') ** 2, 8);
    d.contacts('ω_1', 'ω_2');
    d.ordered('X', 'M', 'P');
    d.ordered('X', 'N', 'Q');
    d.ordered('Y', 'M', 'S');
    d.ordered('Y', 'N', 'R');
    d.convex(['X', 'M', 'Y', 'N'], 'I');
    d.tangentSides(d.circle('γ'), ['X', 'M', 'Y', 'N']);
    d.onCircle('Γ', 'P', 'Q', 'R', 'S');
    expect(d.circle('Γ').radius / d.circle('γ').radius).toBeCloseTo(Math.sqrt(5), 8);
  }
});

it('distinguishes the equal-radii case of part a from a quadrilateral', () => {
  const d = trial('mytst-2025-p12--equal');
  d.equal('B', 'X', 'C', 'Y');
  d.onCircle('Γ', 'P', 'Q', 'R', 'S');
  d.lengthIs('X', 'R', 0);
  d.lengthIs('Y', 'Q', 0);
  d.tangent('ω_1', 'X', 'Y');
  d.tangent('ω_2', 'X', 'Y');
  expect(d.figure.doc.objects.some((o) => o.name === 'γ')).toBe(false);
});

it('permits k just above 1 and beyond 4 with a free arc point', () => {
  for (const A of [0.075, 0.5, 1.2, 4, 6.5]) {
    const d = trial('mapmo-2024-p2', { A, P: 43 });
    expect(d.length('A', 'O') / d.circle('ω').radius).toBeCloseTo(A + 1, 8);
    d.ordered('O', 'S', 'A');
    d.tangent('ω', 'A', 'B');
    d.tangent('ω', 'A', 'C');
    d.onCircle('ω', 'P');
    expect(d.sameSide('B', 'C', 'P', 'A')).toBe(true);
    d.onCircle('u', 'B', 'P', 'X', 'Z');
    d.onCircle('v', 'C', 'P', 'Y', 'Z');
    expect(d.length('P', 'Z')).toBeGreaterThan(0.01);
  }
});

it('has parallel lines at the exceptional value of k', () => {
  for (const P of [0, 10, 40, 63]) {
    const d = trial('mapmo-2024-p2--special', { P });
    expect(d.length('A', 'O') / d.circle('ω').radius).toBeCloseTo(Math.sqrt(2), 8);
    d.onCircle('u', 'B', 'P', 'X', 'Z');
    d.onCircle('v', 'C', 'P', 'Y', 'Z');
    d.parallel('P', 'Z', 'O', 'A');
  }
});

it.each([...copies('mapmo-2026-p1'), 'mapmo-2026-p1--other'])(
  'varies the radius ratio and checks both tangents in %s',
  (id) => {
    for (const A of [15, 35, 43]) {
      const d = trial(id, { A });
      expect(Math.abs(d.circle('ω_2').radius - d.circle('ω_1').radius / 2)).toBeGreaterThan(0.1);
      d.onCircle('ω_1', 'A', 'B', 'D');
      d.onCircle('ω_2', 'A', 'B', 'X', 'Y');
      d.tangent('ω_2', 'O', 'X');
      d.reflection('C', 'B', 'O', 'X');
      d.collinear('A', 'D', 'Y');
      d.perpendicular('Y', 'Z', 'C', 'D');
      d.equal('Y', 'Z', 'Y', 'B');
    }
  },
);
