/** ADR-0316. The branch checks distinguish valid inverse data from a single saved position. */
import { expect, it } from 'vitest';
import { copies, trial } from './contest-cases';
import { measured, pentagonSetting, scalar, verdicts } from './imo-controls';

it.each([...copies('imo-2006-p1'), ...copies('isl-2006-g1')])(
  'uses the exact interval for both orientations and reaches I in %s',
  (id) => {
    for (const A of ['(2,5)', '(2,-5)'])
      for (const t of [-0.97, 0, 0.96]) {
        const d = trial(id, { A, t });
        d.convex(['A', 'B', 'C'], 'P');
        const x = d.angle('P', 'B', 'C'),
          y = d.angle('P', 'C', 'B');
        expect(x + y).toBeCloseTo(d.angle('P', 'B', 'A') + d.angle('P', 'C', 'A'), 8);
        expect(d.length('I', 'P') < 1e-8).toBe(t === 0);
      }
  },
);

it.each([...copies('imo-2006-p6'), ...copies('isl-2006-g10')])(
  'reselects the maximum triangle on every side in %s, including ties',
  (id) => {
    for (const D of ['(-1,3.5)', '(-1,4)']) {
      const d = trial(id, { D });
      const names = ['A', 'B', 'C', 'D', 'E'];
      d.convex(names);
      for (const [j, a] of names.entries()) {
        const b = names[(j + 1) % 5] ?? '';
        const candidate = measured(d, 'u_' + String(j + 1));
        if (candidate.kind !== 'polygon' || !candidate.pts[2]) throw new Error('Missing triangle');
        const p = d.point(a),
          q = candidate.pts[2],
          v = d.vector(a, b);
        const area = Math.abs(v.x * (q.y - p.y) - v.y * (q.x - p.x));
        expect(area).toBeCloseTo(Math.max(...names.map((k) => Math.abs(d.side(a, b, k)))), 8);
      }
    }
  },
);

it.each(['imo-2007-p2', 'isl-2007-g4--arc'])(
  'obtains both cuts without first constructing the requested bisector in %s',
  (id) => {
    const d = trial(id);
    d.cyclicOrder('w', 'B', 'C', 'E', 'D');
    d.ordered('D', 'F', 'C');
    d.collinear('B', 'C', 'G');
    d.collinear('A', 'F', 'G');
    d.equidistant('E', 'F', 'G', 'C');
    d.equalAngles('D', 'A', 'F', 'F', 'A', 'B');
  },
);

it.each(['imo-2009-p2', 'isl-2009-g2--diameter'])(
  'chooses the midpoint circle before recovering the vertices in %s',
  (id) => {
    const d = trial(id, { V: 0.42 });
    const [k, l, w] = id.startsWith('imo')
      ? (['K', 'L', 'Γ'] as const)
      : (['X', 'Y', 'k'] as const);
    d.onCircle(w, k, l, 'M');
    d.midpoint(k, 'B', 'P');
    d.midpoint(l, 'C', 'Q');
    d.midpoint('M', 'P', 'Q');
    d.ordered('A', 'P', 'C');
    d.ordered('A', 'Q', 'B');
    d.tangent(w, 'P', 'Q');
    d.equidistant('O', 'P', 'Q');
  },
);

it.each([...copies('imo-2022-p4'), ...copies('isl-2022-g1')])(
  'keeps both strict line orders beyond the old angular limits in %s',
  (id) => {
    for (const α of [25, 39, 40, 65, 67, 74]) {
      const d = trial(id, { t: pentagonSetting(α), B: '(-3,-1)', C: '(-2,3)', D: -306 });
      d.convex(['A', 'B', 'C', 'D', 'E'], 'T');
      d.equal('B', 'C', 'D', 'E');
      d.equidistant('T', 'B', 'D');
      d.equidistant('T', 'C', 'E');
      d.degrees('A', 'B', 'T', α);
      d.degrees('T', 'E', 'A', α);
      d.ordered('P', 'B', 'A', 'Q');
      d.ordered('R', 'E', 'A', 'S');
      d.cyclic('P', 'S', 'Q', 'R');
      if (!id.startsWith('walk-')) expect(verdicts(d)).toEqual(['true']);
    }
  },
);

it.each([...copies('imo-2025-p2'), ...copies('isl-2025-g4')])(
  'preserves intersection order and tangency for independent radii in %s',
  (id) => {
    for (const A of ['(-1,3)', '(-3,-2)']) {
      const d = trial(id, { A });
      const r = d.circle('Ω').radius / d.circle('Γ').radius;
      expect(r).toBeLessThan(1);
      expect(r).not.toBeCloseTo(5 / 8, 4);
      d.onCircle('Ω', 'A', 'B', 'C', 'E');
      d.onCircle('Γ', 'A', 'B', 'D', 'F');
      d.reflection('B', 'A', 'M', 'N');
      d.ordered('C', 'M', 'N', 'D');
      d.touches('w', 'h');
    }
  },
);

it.each(['imo-2018-p6--loci', 'isl-2018-g6--loci'])(
  'keeps the square and unequal sides on either side of it in %s',
  (id) => {
    for (const c of [4.5, 5.5, 6.5]) {
      const d = trial(id, { A: '(0,5.5)', B: '(0,0)', C: '(' + String(c) + ',0)' });
      d.convex(['A', 'B', 'C', 'D'], 'X');
      expect(d.length('A', 'B') * d.length('C', 'D')).toBeCloseTo(
        d.length('B', 'C') * d.length('D', 'A'),
        8,
      );
      d.equalAngles('X', 'A', 'B', 'X', 'C', 'D');
      d.equalAngles('X', 'B', 'C', 'X', 'D', 'A');
      if (c === 5.5) d.midpoint('X', 'A', 'C');
    }
  },
);

it('checks four strict containments for the moving pair in IMO 2026 P2', () => {
  for (const U of [0.15, 0.5, 0.8]) {
    const d = trial('imo-2026-p2--sides', { U, A: '(0, 6)' });
    d.convex(['B', 'M', 'C'], 'K');
    d.convex(['B', 'N', 'C'], 'L');
    d.convex(['A', 'B', 'L'], 'K');
    d.convex(['A', 'K', 'C'], 'L');
    d.equalAngles('K', 'B', 'A', 'A', 'C', 'L');
    d.equalAngles('L', 'B', 'K', 'L', 'N', 'C');
    d.equalAngles('L', 'C', 'K', 'B', 'M', 'K');
    d.equidistant('O', 'M', 'N');
  }
});

it('compares both orders on the complete supporting lines in ISL 2009 G6', () => {
  const d = trial('isl-2009-g6', { D: '(-13,-8)', C: '(6,-19)' });
  d.convex(['A', 'B', 'C', 'D']);
  d.ordered('P', 'A', 'D');
  d.ordered('P', 'B', 'C');
  d.orthocenter('H_1', 'A', 'B', 'P');
  d.orthocenter('H_2', 'D', 'C', 'P');
  expect(verdicts(d)).toEqual(['true']);
});

it('retains the line order that fails the printed claim in ISL 2009 G8', () => {
  const d = trial('isl-2009-g8', { T_3: 91, M: 0.01 });
  d.convex(['A', 'B', 'C', 'D']);
  d.tangentSides(d.circle('w'), ['A', 'B', 'C', 'D']);
  d.ordered('B', 'M', 'C');
  d.ordered('N', 'A', 'M');
  expect(d.lineDistance('g', 'H')).toBeGreaterThan(0.01);
  expect(verdicts(d)).toEqual(['false']);
});

it('tests each intersection of EF independently in ISL 2010 G1', () => {
  const d = trial('isl-2010-g1', { A: '(1,6)' });
  d.acute('A', 'B', 'C');
  expect(d.length('P', 'P_2')).toBeGreaterThan(0);
  for (const [p, q] of [
    ['P', 'Q'],
    ['P_2', 'Q_2'],
  ] as const) {
    d.onCircle('w', p);
    d.collinear('E', 'F', p);
    d.collinear('B', p, q);
    d.collinear('D', 'F', q);
    d.equidistant('A', p, q);
  }
});

it('retains the contact for an acute isosceles triangle in ISL 2011 G4', () => {
  const d = trial('isl-2011-g4', { A: '(0,6)' });
  d.acute('A', 'B', 'C');
  d.midpoint('C_0', 'A', 'B');
  d.midpoint('B_0', 'A', 'C');
  d.onCircle('ω', 'B_0', 'C_0', 'X');
  d.onCircle('Ω', 'X');
  d.contacts('ω', 'Ω', true);
  d.collinear('D', 'G', 'X');
});

it('varies the inner radius in ISL 2011 G7', () => {
  for (const U of [0.85, 0.9]) {
    const d = trial('isl-2011-g7', { U });
    const names = ['A', 'B', 'C', 'D', 'E', 'F'];
    d.convex(names);
    d.tangentSides(d.circle('ω'), names);
    expect(d.circle('ω').radius / d.circle('w').radius).toBeCloseTo(U, 8);
    d.equidistant('D', 'J', 'L');
  }
});

it.each(copies('isl-2012-g7'))('keeps both incircles tangent as the wedge changes in %s', (id) => {
  const angleHalf = id.startsWith('walk-') ? 22.25 : 12.02;
  const d = trial(id, { angleHalf });
  d.ordered('B', 'E', 'C');
  d.convex(['A', 'B', 'C', 'D']);
  d.tangentSides(d.circle('u'), ['A', 'B', 'E', 'D']);
  d.tangentSides(d.circle('v'), ['A', 'E', 'C', 'D']);
  d.degrees('E', 'U', 'I', angleHalf);
});

it('includes independent centrally symmetric hexagons in ISL 2013 G5', () => {
  const d = trial('isl-2013-g5--central', { C: '(2.8,1.5)' });
  d.convex(['A', 'B', 'C', 'D', 'E', 'F']);
  d.equal('A', 'B', 'D', 'E');
  d.equal('B', 'C', 'E', 'F');
  d.equal('C', 'D', 'F', 'A');
  d.equalAngles('F', 'A', 'B', 'C', 'D', 'E');
  expect(verdicts(d)).toEqual(['true']);
});

it.each(copies('isl-2014-g4'))(
  'keeps λ fixed through a sweep beyond the old limits in %s',
  (id) => {
    for (const λ of [0.05, 0.95])
      for (const P of [35, 75]) {
        const d = trial(id, { λ, P });
        d.ordered('C', 'M', 'P');
        expect(d.length('C', 'M') / d.length('C', 'P')).toBeCloseTo(λ, 8);
        d.onCircle('u', 'A', 'M', 'P', 'Q');
        d.onCircle('v', 'B', 'M', 'C', 'Q');
        expect(d.length('M', 'Q')).toBeGreaterThan(0);
      }
  },
);

it.each(copies('isl-2007-g6'))('recomputes the two smallest corner areas in %s', (id) => {
  for (const A_1 of [0.15, 0.75]) {
    const d = trial(id, { A_1, B_1: 0.3, C_1: 0.5, D_1: 0.8 });
    const areas = [
      ['A', 'A_1', 'D_1'],
      ['B', 'B_1', 'A_1'],
      ['C', 'C_1', 'B_1'],
      ['D', 'D_1', 'C_1'],
    ] as const;
    const [x = 0, y = 0] = areas
      .map(([a, b, c]) => Math.abs(d.side(a, b, c)) / 2)
      .sort((a, b) => a - b);
    expect(scalar(d, 'S')).toBeCloseTo(x + y, 8);
  }
});

it.each(['walk-imo-2012-p5', 'walk-isl-2012-g5'])('retains the free right triangle in %s', (id) => {
  const d = trial(id, { C: 115 });
  d.degrees('B', 'C', 'A', 90);
  d.ordered('C', 'X', id.startsWith('walk-isl') ? 'C_0' : 'D');
  d.equidistant('B', 'K', 'C');
  d.equidistant('A', 'L', 'C');
  d.equidistant('M', 'K', 'L');
});

it.each([
  [1.4, 100, 95],
  [0.8, 70, 120],
  [1, 10, 105],
  [1, 60, 60],
])('adapts both ray orders in 2022 P4 at TC/TB = %d, angles %d, %d', (ratio, beta, gamma) => {
  const c = (beta * Math.PI) / 180;
  const C = '(' + String(ratio * Math.cos(c)) + ', ' + String(ratio * Math.sin(c)) + ')';
  for (const t of [0.01, 0.55, 0.99]) {
    const d = trial('imo-2022-p4', { B: '(1,0)', C, D: beta + gamma, t });
    d.convex(['A', 'B', 'C', 'D', 'E'], 'T');
    d.ordered('P', 'B', 'A', 'Q');
    d.ordered('R', 'E', 'A', 'S');
    d.equalAngles('A', 'B', 'T', 'T', 'E', 'A');
    d.cyclic('P', 'S', 'Q', 'R');
  }
});
