/** Coordinates which used to lose a required object or silently miss a contact. */
import { expect, it } from 'vitest';
import { currentClaims } from '../src/claim-current';
import { copies, sourceOf, trial } from './contest-cases';
import { registry } from './helpers';

it.each(copies('usamo-2016-p3'))('%s meets the excenter line beyond F', (id) => {
  const d = trial(id, { A: '(2, 5)' });
  d.acute('A', 'B', 'C');
  d.ordered('I_B', 'F', 'P');
  d.collinear('I_C', 'E', 'P');
  d.perpendicular('P', 'O', 'Y', 'Z');
});

it.each(copies('isl-2023-g6'))('%s keeps the inscribed circle when AB = AC', (id) => {
  const d = trial(id, { A: '(0, 7)' });
  d.acute('A', 'B', 'C');
  expect(d.point('L').x).toBeCloseTo(0, 9);
  expect(d.point('L').y).toBeCloseTo(3.5, 9);
  d.tangent('Γ', 'B', 'C');
  d.contacts('Γ', 'ω', true);
  d.equalAngles('B', 'X', 'P', 'C', 'X', 'Q');
});

it.each(copies('egmo-2018-p5'))('%s keeps both contacts on either side of AB', (id) => {
  for (const C of ['(-1.9, -6.1)', '(-1.9, 2.7)', '(0.5, 3)']) {
    for (const T of C === '(-1.9, 2.7)' ? [0.42, 0.5] : [0.5, 0.58]) {
      const d = trial(id, { C, T });
      d.tangent('Ω', 'A', 'B');
      d.contacts('Ω', 'Γ', true);
      d.onCircle('Ω', 'T', 'X', 'P', 'Q');
      d.onCircle('Γ', 'X');
      expect(d.sameSide('A', 'B', 'X', 'C')).toBe(true);
      expect(d.length('P', 'Q')).toBeGreaterThan(0);
      d.equalAngles('A', 'B', 'P', 'Q', 'B', 'C');
    }
  }
});

it.each(copies('egmo-2023-p6'))('%s works with B or C obtuse and after reflection', (id) => {
  for (const A of ['(5, 3)', '(-5, 3)', '(-3, -7.7)']) {
    const d = trial(id, { A });
    d.tangent('ω_b', 'A', 'B');
    d.tangent('ω_c', 'A', 'C');
    d.contacts('ω_b', 'Ω', true);
    d.contacts('ω_c', 'Ω', true);
    expect(d.length('X', 'Y')).toBeGreaterThan(0);
    d.onCircle('Ω', 'T');
    d.collinear('I', 'N_a', 'T');
    d.collinear('X', 'Y', 'T');
  }
});

it.each(copies('usatst-2024-p2'))('%s offers only finite triangles at both slider ends', (id) => {
  const bounds = /^α = param\(([^,]+), ([^,]+),/mu.exec(sourceOf(id));
  if (!bounds) throw new Error('No angle slider');
  expect(Number(bounds[1])).toBeGreaterThan(38.1727);
  expect(Number(bounds[2])).toBeLessThan(45);
  for (const α of [Number(bounds[1]), 38.25, 41, 43, Number(bounds[2])]) {
    const d = trial(id, { α });
    d.incenter('I', 'A', 'B', 'C');
    d.ordered('B', 'Q', 'D');
    d.perpendicular('B', 'D', 'A', 'C');
    d.tangent('u', 'B', 'I');
    d.degrees('A', 'X', 'P', 45);
    const results = currentClaims(d.figure.doc, registry);
    for (const check of results.values()) expect(check.value).toBe('true');
  }
});

// For the obtuse C here a tangent circle still exists at this T, but the
// bisector misses it. Never display spurious cuts from a different circle.
it.each(copies('egmo-2018-p5'))('%s rejects a bisector missing the tangent circle', (id) => {
  const d = trial(id, { C: '(-1.9, 2.7)', T: 0.58 });
  d.tangent('Ω', 'A', 'B');
  d.contacts('Ω', 'Γ', true);
  expect(d.lineDistance('b', 'K')).toBeGreaterThan(d.circle('Ω').radius);
  for (const name of ['P', 'Q']) {
    const pt = d.figure.doc.objects.find((o) => o.name === name);
    expect(pt && d.figure.evaluation.values.get(pt.id)?.kind).toBe('undefined');
  }
});

it('USAMO 2015 P2 keeps T on the Q side of AB as X traverses the open segment PQ', () => {
  for (const X of [0.05, 0.35, 0.5, 0.8, 0.95]) {
    const d = trial('usamo-2015-p2', { X });
    d.ordered('P', 'X', 'Q');
    d.onCircle('ω', 'S', 'T');
    expect(d.sameSide('A', 'B', 'Q', 'T')).toBe(true);
    d.perpendicular('X', 'T', 'A', 'X');
    d.midpoint('M', 'S', 'T');
  }
});

it.each(['P', 'Q'])('USAMO 2015 P2 fixes X to segment endpoint %s in its endpoint case', (end) => {
  const id = 'usamo-2015-p2--at-' + end.toLowerCase();
  // An independently draggable X would leave the combined point labels behind.
  expect(sourceOf(id)).not.toMatch(/^X = on\(/mu);
  for (const P of [93, 116, 152]) {
    const d = trial(id, { P });
    expect(d.length('X', end)).toBeCloseTo(0, 9);
    expect(d.length('S', end)).toBeCloseTo(0, 9);
    expect(d.length('T', 'B')).toBeCloseTo(0, 9);
    d.perpendicular('X', 'T', 'A', 'X');
    d.midpoint('M', 'S', 'T');
  }
});
