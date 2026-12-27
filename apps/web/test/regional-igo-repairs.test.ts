/** ADR-0316. Printed labels and distinguishable intersection choices. */
import { expect, it } from 'vitest';
import { copies, sourceOf, trial } from './contest-cases';

it.each(copies('igo-2020-e3'))('puts the three gaps between the printed sides in %s', (id) => {
  const d = trial(id);
  // English booklet pp. 9 and 14. The inequality alone cannot distinguish a permutation.
  for (const [name, left, right] of [
    ['x', "B'", 'C'],
    ['y', "A'", 'B'],
    ['z', "C'", 'A'],
  ] as const) {
    d.onLine(name, left);
    d.onLine(name, right);
    const { p, d: v, lo, hi } = d.line(name);
    if (lo === null || hi === null) throw new Error('Expected a finite gap');
    for (const [t, end] of [
      [lo, left],
      [hi, right],
    ] as const) {
      expect(p.x + t * v.x).toBeCloseTo(d.point(end).x, 9);
      expect(p.y + t * v.y).toBeCloseTo(d.point(end).y, 9);
    }
    expect(d.figure.doc.objects.find((o) => o.name === name)?.style.label).toBe(name);
  }
});

it('unfolds the three gaps in the order y, x, z starting at U', () => {
  const id = 'walk-igo-2020-e3';
  const d = trial(id);
  d.midpoint('O', "A'", 'V');
  d.equal('B', 'Z', "B'", 'C');
  d.equal('Z', 'V', "C'", 'A');
  expect(sourceOf(id)).toContain('start of y');
  expect(sourceOf(id)).toContain('Rotate z clockwise by 120°');
});

it.each(copies('igo-2026-e5'))('keeps both orders of the cuts on PD and PC in %s', (id) => {
  for (const [E, F, outside] of [
    [0.2, 0.25, true],
    [0.4, 0.75, false],
  ] as const) {
    const d = trial(id, { E, F });
    d.ordered('O', 'E', 'A');
    d.ordered('O', 'F', 'B');
    if (outside) {
      d.ordered('D', 'P', 'M');
      d.ordered('C', 'P', 'N');
    } else {
      d.ordered('D', 'M', 'P');
      d.ordered('C', 'N', 'P');
    }
    d.ordered('A', 'M', 'B');
    d.ordered('A', 'N', 'B');
    d.collinear('K', 'M', 'Q');
    d.collinear('L', 'N', 'Q');
    d.midpoint('X', 'M', 'N');
    d.ordered('P', 'X', 'Q');
  }
});

it.each(copies('igo-2021-a3'))('measures CK on the segment even when D is exterior in %s', (id) => {
  const d = trial(id, { A: '(-1, 2)', B: '(0, 0)', C: '(3, 0)' });
  d.ordered('D', 'B', 'K', 'C');
  d.equal('B', 'D', 'C', 'K');
  d.onCircle('ω', 'H', 'P', 'W');
  d.onCircle('u', 'A', 'T', 'L', 'W');
  d.contacts('u', 'ω');
  // The printed second assertion would require the reflected point (4, 0).
  expect(d.point('K').x).toBeCloseTo(2, 9);
  expect(d.point('W').x).toBeCloseTo(11 / 29, 9);
  expect(d.point('W').y).toBeCloseTo(-42 / 29, 9);
  expect(d.lineDistance('kh', 'W')).toBeGreaterThan(0.1);
});

it.each(copies('igo-2026-a4'))('selects by avoidance even with parallel sides in %s', (id) => {
  for (const [U, V, W, T] of [
    [21, 136, 201, 274],
    [21, 136, 210, 274],
    [21, 90, 178, 274],
    [0, 90, 180, 270],
  ] as const) {
    const d = trial(id, { U, V, W, T });
    d.convex(['A', 'B', 'C', 'D'], 'I');
    d.tangentSides(d.circle('k'), ['A', 'B', 'C', 'D']);
    d.tangent('ω_1', 'A', 'B');
    d.tangent('ω_1', 'C', 'D');
    d.tangent('ω_2', 'A', 'D');
    d.tangent('ω_2', 'B', 'C');
    d.contacts('Γ', 'ω_1', true);
    d.contacts('Γ', 'ω_2', true);
    const r = d.circle('ω_1').radius;
    const s = d.circle('ω_2').radius;
    expect(d.segmentDistance('P', 'A', 'D')).toBeGreaterThan(r);
    expect(d.segmentDistance('Q', 'A', 'B')).toBeGreaterThan(s);
    expect(d.sameSide('B', 'D', 'A', 'M')).toBe(true);
    d.equal('M', 'B', 'M', 'D');
    d.onLine('l', 'M');
    expect(d.length('M', 'P') ** 2 - r ** 2).toBeCloseTo(d.length('M', 'Q') ** 2 - s ** 2, 7);
  }
});

it.each(copies('igo-2025-e1'))('binds each angle mark to both tile edges in %s', (id) => {
  const d = trial(id, { A: '(-4, 3.2)' });
  for (const [i, center] of [
    [1, 'B'],
    [2, 'B'],
    [3, 'D'],
  ] as const) {
    for (const endpoint of ['L_', 'R_']) {
      expect(sourceOf(id)).not.toContain(endpoint + String(i) + ' = on(');
    }
    d.equidistant(center, 'L_' + String(i), 'R_' + String(i));
    const { center: at } = d.circle('m_' + String(i));
    expect(at.x).toBeCloseTo(d.point(center).x, 8);
    expect(at.y).toBeCloseTo(d.point(center).y, 8);
  }
});
