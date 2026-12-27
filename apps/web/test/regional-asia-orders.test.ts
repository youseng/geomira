/** ADR-0316. A supporting line, a closed side and an open arc are different carriers. */
import { expect, it } from 'vitest';
import { trial } from './contest-cases';

it('China TST 2016 P1 includes the closing diameter AE', () => {
  const d = trial('chinatst-2016-p1', { B: 135 });
  d.cyclicOrder('ω', 'A', 'B', 'C', 'D', 'E', 'F');
  d.midpoint('K', 'A', 'E');
  d.lengthIs('K', 'O', 0);
  d.equalAngles('B', 'K', 'C', 'K', 'F', 'E');
  d.equalAngles('C', 'K', 'D', 'K', 'F', 'A');
  d.equal('K', 'C', 'K', 'F');
});

it('China TST 2017 P14 separates the common chord from the radical axis', () => {
  const d = trial('chinatst-2017-p14', {
    B: '(0,0)',
    C: '(1,0)',
    A: '(1/10,1/10)',
    D: '(3/5,1/10)',
  });
  d.convex(['A', 'B', 'C', 'D']);
  d.ordered('B', 'P', 'C');
  d.ordered('B', 'Q', 'D');
  d.ordered('C', 'D', 'R');
  d.ordered('A', 'X', 'C');
  d.ordered('B', 'Y', 'C');
  d.ordered('B', 'A', 'Z');
  d.midpoint('M', 'B', 'H');
  const m = d.point('M');
  for (const w of ['u', 'v']) {
    const { center, radius } = d.circle(w);
    expect((m.x - center.x) ** 2 + (m.y - center.y) ** 2 - radius ** 2).toBeCloseTo(7 / 1200, 9);
  }
  for (const p of ['U', 'M', 'V']) d.onLine('axis', p);
});

it.each([0, 0.001, 5])(
  'China TST 2017 P20 permits contact at the endpoint and in the extended range at %d',
  (X_0) => {
    const d = trial('chinatst-2017-p20', { X_0 });
    const p = (d.length('B', 'E') * d.length('C', 'E')) / d.length('E', 'J') ** 2;
    if (X_0 === 0) {
      expect(p).toBeCloseTo(0.5, 9);
      d.lengthIs('D', 'B_1', 0);
    } else d.ordered('D', 'B_1', 'F');
    d.ordered('D', 'C_1', 'F');
    d.orthocenter('H', 'X', 'Y', 'Z');
    d.cyclic('H', 'K', 'X', 'Y');
  },
);

it.each([0.01, 0.99])('China TST 2018 P7 fits both lengths inside shorter sides at %d', (D) => {
  const d = trial('chinatst-2018-p7', { A: '(-1,3)', D });
  d.ordered('B', 'D', 'C');
  d.ordered('C', 'E', 'A');
  d.ordered('B', 'F', 'A');
  d.equal('B', 'D', 'C', 'E');
  d.equal('C', 'D', 'B', 'F');
  d.onCircle('u', 'B', 'D', 'F', 'P');
  d.onCircle('v', 'C', 'D', 'E', 'P');
});

it.each([43, 133])('China TST 2019 P7 moves P on both halves of the minor arc at %d', (P) => {
  const d = trial('chinatst-2019-p7', { P });
  d.onCircle('ω', 'B', 'P', 'C');
  expect(d.sameSide('B', 'C', 'O', 'P')).toBe(false);
  d.tangent('ω', 'D', 'E');
  d.perpendicular('A', 'B', 'M', 'P');
  d.perpendicular('A', 'C', 'N', 'P');
  expect(d.length('M', 'N')).toBeGreaterThan(0.01);
});

it.each([7.8, 8.35])('China TST 2019 P11 retains both side cuts for h = %d', (h) => {
  const low = 7.7304600268,
    high = 8.352410032;
  const d = trial('chinatst-2019-p11', { J: (h - low) / (high - low) });
  d.ordered('A', 'D', 'B');
  d.ordered('A', 'E', 'C');
  d.convex(['A', 'B', 'C'], 'P');
  expect((d.length('M', 'A') / d.length('M', 'B')) ** 2).toBeCloseTo(h, 7);
  d.smaller('M', 'B', 'M', 'X');
  expect(d.angle('B', 'X', 'C') + d.angle('B', 'A', 'C')).toBeCloseTo(90, 7);
});

it('China TST 2019 P17 respects the signed E,F order for obtuse B', () => {
  const d = trial('chinatst-2019-p17', { A: '(-6,5)' });
  d.ordered('D', 'B', 'C');
  d.ordered('A', 'F', 'B', 'E');
  d.equidistant('B', 'D', 'E', 'F');
});

it('China TST 2026 P23 uses the remaining distinct feet when P₁ = C', () => {
  const d = trial('chinatst-2026-p23', { A: '(0,5)', B: '(-4,-3)', C: '(5,0)', P_1: 0 });
  d.lengthIs('C', 'P_1', 0);
  d.lengthIs('X_1', 'Y_1', 0);
  expect(d.length('X_1', 'Z_1')).toBeGreaterThan(1);
  d.onLine('g_1', 'C');
  d.onLine('g_1', 'Z_1');
  d.onLine('g_1', 'W');
  d.onLine('g_2', 'W');
  expect(d.figure.scene.unavailable).toEqual([]);
});

it.each([0.005, 0.99])(
  'Iran TST 2024 P12 approaches each end of the obtuse interval at %d',
  (X) => {
    const d = trial('irantst-2024-p12', { X });
    expect(d.angle('B', 'A', 'C')).toBeGreaterThan(90);
    d.ordered('B', 'R', 'K', 'S');
    d.equal('K', 'R', 'K', 'L');
    d.degrees('C', 'L', 'B', 135);
    d.degrees('B', 'L', 'S', 135);
    d.collinear('E', 'F', 'K');
    d.collinear('E', 'F', 'L');
    d.contacts('u', 'w');
  },
);

it('Iran TST 2026 P5 preserves the same fixed point on both exterior rays', () => {
  const a = trial('irantst-2026-p5', { P: 0.38 });
  const b = trial('irantst-2026-p5--other-ray', { P: 0.45 });
  a.ordered('A', 'B', 'P');
  b.ordered('B', 'A', 'P');
  for (const d of [a, b]) {
    d.tangent('w_2', 'P', 'R');
    d.tangent('w_2', 'P', 'S');
    d.onCircle('u', 'Q', 'R', 'S');
    const { center, radius } = d.circle('u');
    const c = d.point('C'),
      o = d.point('O');
    const k = d.circle('w_2').radius ** 2 / d.length('O', 'C') ** 2;
    expect(
      Math.hypot(center.x - o.x - k * (c.x - o.x), center.y - o.y - k * (c.y - o.y)),
    ).toBeCloseTo(radius, 8);
  }
});

it('Iran TST 2016 P7 realizes both roots for one acute triangle', () => {
  const inputs = { A: '(3,2)', B: '(0,0)', C: '(3,-2)' };
  const a = trial('irantst-2016-p7', inputs);
  const b = trial('irantst-2016-p7--other-cut', inputs);
  expect(a.point('T').y * b.point('T').y).toBeLessThan(0);
  for (const d of [a, b]) {
    d.acute('A', 'B', 'C');
    d.ordered('A', 'P', 'B');
    d.ordered('B', 'Q', 'C');
    d.onCircle('w', 'A', 'B', 'C', 'T');
    d.onCircle('u', 'B', 'P', 'M', 'Q');
    d.parallel('B', 'P', 'Q', 'T');
    d.parallel('B', 'Q', 'P', 'T');
  }
});

it('Iran TST 2017 P18 permits the boundary when P = B', () => {
  const d = trial('irantst-2017-p18--boundary', { A: '(3,4)', B: '(-3,4)', C: '(0,0)' });
  d.lengthIs('B', 'P', 0);
  d.lengthIs('C', 'F', 0);
  d.equal('B', 'E', 'P', 'C');
  d.equal('C', 'F', 'P', 'B');
  d.degrees('E', 'K', 'F', 90);
});

it('Iran TST 2025 P7 retains the line reading of AM separately', () => {
  const d = trial('irantst-2025-p7--median-line', { P: 1.25 });
  d.ordered('A', 'M', 'P');
  d.onCircle('u', 'B', 'P', 'Q', 'F');
  d.equidistant('O', 'C', 'F', 'T');
  d.collinear('B', 'Q', 'O');
});

it('Iran TST 2025 P12 retains an exterior second cut on line ZT', () => {
  const d = trial('irantst-2025-p12--supporting-lines', { X: 0.4 });
  d.collinear('Z', 'T', 'P');
  expect(Math.abs(d.length('P', 'Z') + d.length('P', 'T') - d.length('Z', 'T'))).toBeGreaterThan(
    0.1,
  );
  d.equidistant('O', 'X', 'Z', 'P');
  d.onCircle('v', 'H');
});

it('USA TSTST 2023 P6 keeps all three internal angle bisectors before finding M', () => {
  const d = trial('tstst-2023-p6', { X: 0.99 });
  d.convex(['A', 'B', 'C'], 'P');
  d.convex(['A', 'B', 'C'], 'Q');
  expect(d.length('P', 'Q')).toBeGreaterThan(0.1);
  for (const [a, b] of [
    ['A', 'D'],
    ['B', 'E'],
    ['C', 'F'],
  ] as const)
    d.equalAngles('P', a, b, b, a, 'Q');
  d.midpoint('M', 'P', 'Q');
  d.collinear('O', 'H', 'M');
});

it('USA TSTST 2025 P9 covers a transversal through A if coincident labels are permitted', () => {
  const d = trial('tstst-2025-p9--transversal', { X: 'A', Y: 'rotate(B,A,11)' });
  d.lengthIs('B_1', 'A', 0);
  d.lengthIs('C_1', 'A', 0);
  d.onCircle('ω_B', 'B', 'B_1', 'B_2');
  d.onCircle('ω_C', 'C', 'C_1', 'C_2');
  d.onCircle('n', 'K');
});

it('Vietnam TST 2023 P3 permits the indicated minor arcs when the three lines are parallel', () => {
  const d = trial('vntst-2023-p3--line-directions', {
    A: '(-1/2,2)',
    B: '(-1,0)',
    C: '(1,0)',
    L: 512 / 617,
  });
  d.acute('A', 'B', 'C');
  expect(d.sameSide('A', 'B', 'C', 'P')).toBe(false);
  expect(d.sameSide('A', 'C', 'B', 'Q')).toBe(false);
  d.parallel('P', 'Q', 'B', 'C');
  const { d: mk } = d.line('mk');
  for (const l of ['e', 'f']) {
    const { d: v } = d.line(l);
    expect(v.x * mk.y - v.y * mk.x).toBeCloseTo(0, 7);
    expect(d.lineDistance(l, 'M')).toBeGreaterThan(0.001);
  }
  expect(d.lineDistance('e', 'F')).toBeGreaterThan(0.001);
});

it.each(['irantst-2022-p8', 'walk-irantst-2022-p8'])(
  '%s draws the internal bisector through I all the way to the opposite arc',
  (id) => {
    const d = trial(id);
    d.ordered('A', 'I', 'M');
    d.equidistant('M', 'B', 'C');
    expect(d.sameSide('B', 'C', 'M', 'A')).toBe(false);
    const segment = d.line('ai');
    for (const axis of ['x', 'y'] as const) {
      expect(segment.p[axis]).toBeCloseTo(d.point('A')[axis], 8);
      expect(segment.p[axis] + segment.d[axis]).toBeCloseTo(d.point('M')[axis], 8);
    }
  },
);
