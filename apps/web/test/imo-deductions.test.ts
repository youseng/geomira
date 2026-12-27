/** ADR-0316. Test both sides of a conditional statement where a special opening could mask it. */
import { expect, it } from 'vitest';
import { copies, trial } from './contest-cases';
import { measured, scalar, verdicts } from './imo-controls';

it('checks both conditions before reading the free diagonal in IMO 1976 P1', () => {
  const id = 'imo-1976-p1--trial';
  for (const x of [-4, -3]) {
    const d = trial(id, { B: '(' + String(x) + ', -2.8)' });
    d.convex(['A', 'B', 'C', 'D']);
    expect(scalar(d, 'areaResidual')).toBeCloseTo(0, 8);
    expect(scalar(d, 'lengthResidual') < 1e-8).toBe(x === -4);
    d.lengthIs('B', 'D', scalar(d, 'otherDiagonal'));
  }
});

it('retains the equilateral case of IMO 1981 P5 when the three centres coincide', () => {
  const d = trial('imo-1981-p5', { A: '(0,4*sqrt(3))' });
  d.lengthIs('I', 'K', 0);
  d.lengthIs('O', 'K', 0);
  for (const w of ['u', 'v', 'w']) d.onCircle(w, 'O');
  expect(verdicts(d)).toEqual(['true']);
});

it('checks both geometric conditions after sliding C in IMO 1984 P4', () => {
  for (const C of [-39 / 32, -1]) {
    const d = trial('imo-1984-p4', { C });
    d.convex(['A', 'B', 'C', 'D']);
    d.midpoint('M', 'A', 'B');
    d.midpoint('N', 'C', 'D');
    expect(scalar(d, 'h')).toBeCloseTo(0, 8);
    const x = d.vector('A', 'D'),
      y = d.vector('B', 'C');
    const parallel = Math.abs(x.x * y.y - x.y * y.x) < 1e-8;
    expect(Math.abs(scalar(d, 'k')) < 1e-8).toBe(parallel);
    expect(parallel).toBe(C === -39 / 32);
  }
});

it('does not prescribe the third vertex in the separate orbit trial of IMO 1986 P2', () => {
  const d = trial('imo-1986-p2--orbit', { A_3: '(2,4)' });
  d.equidistant('A_3', 'P_2', 'P_3');
  d.degrees('P_2', 'A_3', 'P_3', 120);
  d.lengthIs('P_0', 'P_1986', 662 * d.length('P_0', 'P_3'));
  expect(scalar(d, 'returnGap')).toBeGreaterThan(0);
  expect(d.length('A_1', 'A_3')).not.toBeCloseTo(d.length('A_1', 'A_2'), 8);
});

it.each(copies('imo-2018-p1'))('retains the segment bound on E in %s', (id) => {
  const valid = trial(id, { D: 0.65, A: '(2,6)' });
  valid.ordered('A', 'E', 'C');
  valid.equidistant('A', 'D', 'E');
  const invalid = trial(id, { D: 0.96, A: '(2,6)' });
  expect(invalid.length('A', 'D')).toBeGreaterThan(invalid.length('A', 'C'));
  expect(measured(invalid, 'E').kind).toBe('undefined');
});

it.each(['walk-imo-2009-p2', 'walk-isl-2009-g2'])(
  'keeps the independent midpoint controls in %s',
  (id) => {
    for (const V of [0.4, 0.42]) {
      const d = trial(id, { V });
      const [k, l, w] = id.startsWith('walk-imo')
        ? (['K', 'L', 'Γ'] as const)
        : (['X', 'Y', 'k'] as const);
      d.tangent(w, 'P', 'Q');
      d.midpoint('M', 'P', 'Q');
      d.midpoint(k, 'B', 'P');
      d.midpoint(l, 'C', 'Q');
      d.ordered('A', 'P', 'C');
      d.ordered('A', 'Q', 'B');
      d.equidistant('O', 'P', 'Q');
    }
  },
);

it('keeps the two documented counterexamples to ISL 2008 G2 after reflection', () => {
  for (const sign of [1, -1]) {
    const cases = [
      { A: '(0,0)', B: '(2,0)', D: '(0,' + String(sign) + ')', C: 0.5, E: 4 / 3 },
      { A: '(11,0)', B: '(0,' + String(22 * sign) + ')', D: '(1,0)', C: 1 / 11, E: 1.25 },
    ];
    for (const [j, inputs] of cases.entries()) {
      const d = trial('isl-2008-g2', inputs);
      d.convex(['A', 'B', 'C', 'D']);
      d.parallel('A', 'B', 'C', 'D');
      d.ordered('B', 'C', 'E');
      d.ordered('A', 'F', 'D');
      d.equalAngles('D', 'A', 'E', 'C', 'B', 'F');
      d.midpoint('K', 'E', 'F');
      expect(d.length('I', 'K') < 1e-8).toBe(j === 0);
      expect(Math.abs(scalar(d, 'firstGap')) < 1e-8).toBe(j === 0);
      expect(Math.abs(scalar(d, 'secondGap')) < 1e-8).toBe(j === 1);
    }
  }
});

it('keeps both truth values of the ISL 2010 G2 equivalence', () => {
  for (const [P, expected] of [
    ['(1,1.5)', false],
    ['(8/11, (64-4*sqrt(139))/11)', true],
  ] as const) {
    const d = trial('isl-2010-g2', { P });
    d.convex(['A', 'B', 'C'], 'P');
    expect(Math.abs(scalar(d, 'sides')) < 1e-8).toBe(expected);
    expect(Math.abs(scalar(d, 'chords')) < 1e-8).toBe(expected);
  }
});

it('exchanges the two pedal circles and reverses their common chord in ISL 2011 G3', () => {
  const a = trial('isl-2011-g3'),
    b = trial('isl-2011-g3--exchange');
  expect(a.point('E').x).toBeCloseTo(b.point('F').x, 8);
  expect(a.point('F').x).toBeCloseTo(b.point('E').x, 8);
  for (const d of [a, b]) {
    d.convex(['A', 'B', 'C', 'D'], 'E');
    d.convex(['A', 'B', 'C', 'D'], 'F');
    d.onCircle('ω_E', 'X_1', 'X_2', 'X_3', 'P', 'Q');
    d.onCircle('ω_F', 'Y_1', 'Y_2', 'Y_3', 'P', 'Q');
    d.midpoint('M', 'E', 'F');
    d.collinear('M', 'P', 'Q');
  }
  // Exchanging E and F changes the two feet on BC and DA, but swaps the circles.
  expect(a.point('X_2').x).not.toBeCloseTo(b.point('X_2').x, 6);
  expect(a.point('Y_2').x).not.toBeCloseTo(b.point('Y_2').x, 6);
  for (const component of ['x', 'y'] as const) {
    expect(a.circle('ω_E').center[component]).toBeCloseTo(b.circle('ω_F').center[component], 8);
    expect(a.circle('ω_F').center[component]).toBeCloseTo(b.circle('ω_E').center[component], 8);
    expect(a.point('P')[component]).toBeCloseTo(b.point('Q')[component], 8);
    expect(a.point('Q')[component]).toBeCloseTo(b.point('P')[component], 8);
  }
});

it('retains all four contacts as P moves in the ISL 2013 G3 lesson', () => {
  for (const P of [0.3, 0.8]) {
    const d = trial('walk-isl-2013-g3', { P });
    d.ordered('A', 'P', 'E');
    d.ordered('E', 'Q', 'D');
    d.ordered('D', 'R', 'B');
    d.ordered('A', 'S', 'B');
    d.equal('P', 'Q', 'Q', 'R');
    d.equal('Q', 'R', 'R', 'S');
    d.equal('R', 'S', 'S', 'P');
  }
});

it('moves the documented ISL 2008 G2 examples without losing their conditions', () => {
  const d = trial('walk-isl-2008-g2', { B_1: '(4,1)', B_2: '(-10,11)' });
  for (const j of ['_1', '_2']) {
    const a = 'A' + j,
      b = 'B' + j,
      c = 'C' + j,
      e = 'E' + j,
      f = 'F' + j,
      x = 'D' + j;
    d.parallel(a, b, x, c);
    d.ordered(b, c, e);
    d.ordered(a, f, x);
    d.equalAngles(x, a, e, c, b, f);
  }
  d.midpoint('I_1', 'E_1', 'F_1');
  d.onCircle('second_2', 'K_2');
});

it('keeps both contrary line orders and all tangencies in the ISL 2009 G8 lesson', () => {
  const d = trial('walk-isl-2009-g8', { M: '(10,-3)' });
  d.ordered('A', 'M', 'N');
  d.ordered('N_2', 'A', 'M');
  d.tangentSides(d.circle('w'), ['A', 'B', 'C', 'D']);
  d.tangentSides(d.circle('w'), ['A', 'B', 'C_2', 'D_2']);
  d.collinear('A', 'M', 'H');
  expect(d.lineDistance('g', 'H_2')).toBeGreaterThan(0.05);
});
