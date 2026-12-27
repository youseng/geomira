/** ADR-0316. Values on either side of the former restricted controls. */
import { expect, it } from 'vitest';
import { currentClaims } from '../src/claim-current';
import { copies, trial } from './contest-cases';
import { registry } from './helpers';

it.each(copies('igo-2017-i1'))('allows both acute margins in %s', (id) => {
  for (const k of [0.51, 1, 1.98]) {
    const d = trial(id, { k });
    d.acute('A', 'B', 'C');
    d.degrees('B', 'A', 'C', 60);
    expect(d.length('A', 'C') / d.length('A', 'B')).toBeCloseTo(k, 8);
    d.ordered('A', 'E', 'C');
    d.ordered('A', 'F', 'B');
    expect(d.length('C', 'E') - d.length('B', 'F')).toBeCloseTo(
      1.5 * (d.length('A', 'C') - d.length('A', 'B')),
      8,
    );
  }
});

it.each(copies('igo-2018-a2'))('keeps the semicircle through D in %s', (id) => {
  for (const k of [0.71, 1, 1.41]) {
    const d = trial(id, { k });
    d.acute('A', 'B', 'C');
    d.degrees('B', 'A', 'C', 45);
    expect(d.length('A', 'C') / d.length('A', 'B')).toBeCloseTo(k, 8);
    d.onCircle('u', 'A', 'D', 'H', 'X');
    expect(d.sameSide('A', 'H', 'X', 'D')).toBe(true);
    d.equal('A', 'X', 'H', 'X');
    d.equal('D', 'X', 'D', 'O');
  }
});

it.each(copies('igo-2023-i3'))('retains both circles and the extension past M in %s', (id) => {
  for (const γ of [5, 10, 27, 44, 44.5]) {
    const d = trial(id, { γ });
    d.degrees('A', 'B', 'C', 3 * γ);
    d.degrees('B', 'C', 'A', γ);
    d.ordered('C', 'M', 'E');
    d.lengthIs('M', 'E', d.circle('ω').radius);
    d.onCircle('u', 'A', 'C', 'E');
    d.onCircle('v', 'B', 'D', 'M');
    const u = d.circle('u');
    const v = d.circle('v');
    const distance = Math.hypot(u.center.x - v.center.x, u.center.y - v.center.y);
    expect(Math.abs(distance ** 2 - u.radius ** 2 - v.radius ** 2)).toBeCloseTo(
      2 * u.radius * v.radius,
      6,
    );
    if (!id.startsWith('walk-')) {
      expect([...currentClaims(d.figure.doc, registry).values()].map((c) => c.value)).toEqual([
        'true',
      ]);
    }
  }
});

it.each(copies('igo-2024-a2'))('preserves the cut orders as the angle varies in %s', (id) => {
  for (const α of [5, 15, 25, 40, 44, 44.5]) {
    const d = trial(id, { α });
    d.degrees('B', 'A', 'K', α);
    d.convex(['A', 'B', 'C', 'D']);
    d.ordered('B', 'K', 'P');
    d.ordered('C', 'P', 'D');
    d.onCircle('ω', 'A', 'B', 'C', 'D');
    d.equidistant('A', 'K', 'P', 'D');
    d.perpendicular('B', 'P', 'B', 'C');
    d.perpendicular('A', 'P', 'P', 'H');
    if (!id.startsWith('walk-')) {
      expect([...currentClaims(d.figure.doc, registry).values()].map((c) => c.value)).toEqual([
        'true',
      ]);
    }
  }
});

it.each(copies('igo-2018-e2'))('varies the six parallel sides independently in %s', (id) => {
  const sides = [1, 2, 3, 4, 5, 6];
  const names = (prefix: string) => sides.map((j) => prefix + String(j));
  const outer = names('B_');
  const inner = names('A_');
  const old = trial(id);
  for (const [index, t] of [0.63, 0.54, 0.68, 0.59, 0.7, 0.62].entries()) {
    const moved = 'T_' + String(index + 1);
    const d = trial(id, { [moved]: t });
    d.convex(inner);
    for (const p of inner) d.convex(outer, p);
    for (const j of sides) {
      const n = String(j);
      const next = String((j % 6) + 1);
      d.parallel('A_' + n, 'A_' + next, 'B_' + n, 'B_' + next);
      const before = old.lineDistance('l_' + n, 'B_' + n);
      const after = d.lineDistance('l_' + n, 'B_' + n);
      if (j === index + 1) expect(Math.abs(before - after)).toBeGreaterThan(0.01);
      else expect(before).toBeCloseTo(after, 9);
    }
  }
});

it.each(copies('igo-2020-a3'))('tests the separating directions in %s', (id) => {
  // Three equal radii r, equilateral triangle of side 4. The angular caps
  // disjoint at a vertex have half width acos(2r/4) at most 30° iff r ≥ √3.
  for (const radius of [1.68, 1.75]) {
    const d = trial(id, {
      A: '(0, 0)',
      B: '(4, 0)',
      C: '(2, 3.4641016151377544)',
      U: radius,
      V: radius,
      W: radius,
    });
    for (const c of ['u', 'v', 'w']) expect(d.circle(c).radius).toBeCloseTo(radius, 9);
    d.equidistant('A', 'B', 'C');
    d.equidistant('B', 'A', 'C');
    const values = [...currentClaims(d.figure.doc, registry).values()].map((v) => v.value);
    const expected = radius > Math.sqrt(3) ? 'true' : 'false';
    expect(values.slice(0, 3)).toEqual([expected, expected, expected]);
  }
});

it.each(copies('igo-2017-a2'))(
  'allows seven independent radii above the old limits in %s',
  (id) => {
    const d = trial(id, {
      P_1: '(8, 0)',
      P_2: '(4, 7)',
      P_3: '(-4, 7)',
      P_4: '(-8, 0)',
      P_5: '(-4, -7)',
      P_6: '(4, -7)',
      R_1: 1,
      R_2: 0,
      R_3: 1.5,
      R_4: 0.6,
      R_5: 0.7,
      R_6: 0.8,
      R_7: 8,
    });
    expect(d.circle('k').radius).toBeCloseTo(8, 9);
    const expected = [2, 1, 2.5, 1.6, 1.7, 1.8];
    for (const [i, radius] of expected.entries()) {
      const n = String(i + 1);
      expect(d.circle('c_' + n).radius).toBeCloseTo(radius, 9);
      const distance = d.length('O', 'P_' + n);
      expect(distance).toBeGreaterThan(8 - radius);
      expect(distance).toBeLessThan(8 + radius);
      for (const [j, other] of expected.entries()) {
        if (j > i) expect(d.length('P_' + n, 'P_' + String(j + 1))).toBeGreaterThan(radius + other);
      }
    }
  },
);

it('preserves the two half angles after reflecting the initial trapezoid', () => {
  const d = trial('igo-2020-i1', { A: '(-3, -3)' });
  d.convex(['A', 'B', 'C', 'D']);
  d.ordered('D', 'N', 'C');
  d.midpoint('M', 'A', 'B');
  d.degrees('M', 'N', 'C', 2 * d.angle('A', 'D', 'N'));
  d.degrees('M', 'N', 'D', 2 * d.angle('B', 'C', 'N'));
  d.midpoint('N', 'D', 'C');
});

it('keeps both sides of the reflected median construction', () => {
  const d = trial('igo-2020-a1', { A: '(-0.7, -6.8)' });
  d.midpoint('M', 'B', 'C');
  d.ordered('B', 'E', 'C');
  d.ordered('B', 'F', 'C');
  d.degrees('A', 'M', 'B', 2 * d.angle('N', 'E', 'C'));
  d.degrees('A', 'M', 'C', 2 * d.angle('P', 'F', 'B'));
});

it('chooses J from the angle and side independently of the tangent intersection', () => {
  const d = trial('igo-2020-a5', { A: '(-2.7, -5.5)' });
  d.acute('A', 'B', 'C');
  d.smaller('A', 'B', 'A', 'C');
  d.onCircle('u', 'M', 'P', 'J', 'K');
  d.equalAngles('A', 'J', 'P', 'H', 'N', 'M');
  expect(d.sameSide('A', 'H', 'B', 'J')).toBe(true);
  d.onLine('t_1', 'T');
  d.onLine('t_2', 'T');
  d.onLine('nh', 'T');
});

it.each(copies('igo-2021-a2'))(
  'keeps the half-angle point opposite A on reflected circles in %s',
  (id) => {
    const d = trial(id, { B: '(-1.2, -4)' });
    d.ordered('C', 'A', 'D');
    d.onCircle('Γ_2', 'A', 'B', 'D', 'F');
    expect(d.sameSide('B', 'D', 'F', 'A')).toBe(false);
    d.degrees('A', 'B', 'C', 2 * d.angle('A', 'F', 'C'));
  },
);

it('retains the two internal cuts when the triangle is reflected', () => {
  const d = trial('igo-2021-a5', { A: '(-0.9, -4.9)' });
  d.ordered('B', 'P', 'C');
  d.ordered('B', 'Q', 'C');
  d.equalAngles('P', 'A', 'B', 'B', 'C', 'A');
  d.equalAngles('Q', 'A', 'C', 'A', 'B', 'C');
  d.onLine('ad', 'O');
  d.onLine('ad', 'H');
});

it.each(['igo-2018-a1', 'walk-igo-2018-a1', 'igo-2018-a1--other-tangent'])(
  'preserves both independent equal-chord conditions when X moves in %s',
  (id) => {
    const d = trial(id, { X: 273 });
    d.tangent('ω_1', 'P', 'Q');
    d.tangent('ω_2', 'P', 'Q');
    d.collinear('A', 'X', 'Y');
    d.collinear('B', "Y'", "X'");
    d.onCircle('ω_1', 'X', "X'");
    d.onCircle('ω_2', 'Y', "Y'");
    expect(d.length('Y', "Y'")).toBeGreaterThan(0);
    d.equal('Q', 'Y', 'Q', "Y'");
    d.equal('P', 'X', 'P', "X'");
  },
);

it.each(copies('jom-2025-p1'))('places D strictly beyond B on a longer extension in %s', (id) => {
  const d = trial(id, { C: '(5, 1.5)' });
  d.smaller('A', 'B', 'A', 'C');
  d.ordered('A', 'M', 'B', 'D');
  d.ordered('B', 'J', 'C');
  d.equal('A', 'D', 'A', 'C');
  d.midpoint('O', 'C', 'D');
  d.collinear('J', 'O', 'M');
});

it.each([
  ['(0.5, 8.75)', 'B', 'C'],
  ['(-8, 7)', 'C', 'B'],
] as const)('allows exterior P on the full line BC for A = %s', (A, start, inside) => {
  const d = trial('igo-2026-i2--extensions', { A });
  d.ordered(start, inside, 'P');
  d.equal('P', 'A', 'P', 'B');
  d.tangent('ω', 'A', 'Q');
  d.tangent('ω', 'C', 'Q');
  d.collinear('A', 'P', 'R');
  d.collinear('P', 'Q', 'S');
  d.collinear('A', 'C', 'S');
  d.collinear('R', 'S', 'X');
  d.collinear('B', 'Q', 'X');
  d.onCircle('ω', 'A', 'B', 'C', 'R', 'X');
});

it.each(copies('igo-2020-e4'))('detects the whole median as a coincidence in %s', (id) => {
  for (const P of ['(-0.75, 3)', '(-0.25, 1)', '(-1.25, 5)']) {
    const d = trial(id, { P });
    d.parallel('E', 'F', 'B', 'C');
    d.midpoint('M', 'E', 'F');
    d.midpoint('N', 'E', 'F');
    expect(d.length('M', 'N')).toBeCloseTo(0, 9);
  }
});

it.each(copies('igo-2017-a4'))('keeps two crossings beyond the old radius range in %s', (id) => {
  for (const [B, O_2] of [
    [0.5, 0.01],
    [0.2, 1.8],
    [0.94, 0.55],
    [0.84, 4.2],
  ] as const) {
    const d = trial(id, { B, O_2 });
    const r = d.circle('ω_2').radius;
    const twiceMin = Math.sqrt(d.length('A', 'B') * d.length('B', 'C'));
    expect(2 * r).toBeCloseTo((1 + O_2) * twiceMin, 8);
    expect(r < 2.1 || r > 3.25).toBe(true);
    d.ordered('A', 'B', 'C');
    d.contacts('ω_1', 'ω_2');
    d.contacts('ω_3', 'ω_2');
    d.touches('ω_1', 't');
    d.touches('ω_3', 't');
    d.onCircle('ω_2', 'B', 'X', 'Y', 'Z');
    d.onLine('t', 'X');
    d.onLine('t', 'Y');
    expect(d.length('X', 'Y')).toBeGreaterThan(0.01);
    d.tangent('u', 'Z', 'X');
    d.tangent('u', 'Z', 'Y');
  }
});
