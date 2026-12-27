/** ADR-0316. Exercise complementary constructions independently of the saved placement. */
import { expect, it } from 'vitest';
import { trial } from './contest-cases';
import { measured, scalar, verdicts } from './imo-controls';

it('switches M from the side into the whole triangle in 1965 P5', () => {
  for (const λ of [1, 0.2, 0.86]) {
    const d = trial('imo-1965-p5--ratio', { λ, M: 0.4 });
    if (λ === 1) d.ordered('A', 'M', 'B');
    else d.convex(['O', 'A', 'B'], 'M');
    d.perpendicular('M', 'P', 'O', 'A');
    d.perpendicular('M', 'Q', 'O', 'B');
    d.orthocenter('H', 'O', 'P', 'Q');
  }
});

it('keeps the common point when three lines coincide in ISL 2006 G6', () => {
  const d = trial('isl-2006-g6', { O_2: '(4, 0)' });
  d.contacts('ω_1', 'ω_2');
  d.contacts('ω_1', 'ω', true);
  d.contacts('ω_2', 'ω', true);
  d.collinear('O_1', 'O', 'O_2');
  d.lengthIs('T', 'D', 0);
  for (const name of ['a', 'b', 't', 'v']) d.onLine(name, 'T');
  expect(verdicts(d)).toEqual(['true', 'true']);
});

it('checks the two rectangle cases as well as a strict trapezoid in ISL 2007 G3', () => {
  const d = trial('isl-2007-g3--circles', { Z: -2, Q_3: 1.5 });
  d.convex(['A', 'B', 'C', 'D']);
  d.parallel('A', 'D', 'B', 'C');
  d.equalAngles('A', 'Q', 'D', 'C', 'Q', 'B');
  d.equalAngles('B', 'Q', 'P', 'D', 'A', 'Q');
  expect(d.sameSide('C', 'D', 'P', 'Q')).toBe(false);
  for (const q of ['Q_2', 'Q_3']) {
    d.equalAngles('A_2', q, 'D_2', 'C_2', q, 'B_2');
    d.equalAngles('B_2', q, 'P_2', 'D_2', 'A_2', q);
    expect(d.sameSide('C_2', 'D_2', 'P_2', q)).toBe(false);
  }
});

it('retains the two angle families of ISL 2007 G7, including equality', () => {
  const d = trial('isl-2007-g7--angles', { α: 63, γ: 27 });
  for (const suffix of ['', '_2']) {
    const a = 'A' + suffix,
      k = 'K' + suffix,
      i = 'I' + suffix,
      e = 'E' + suffix,
      f = 'F' + suffix;
    d.acute(a, 'B', 'C');
    d.ordered(a, 'D' + suffix, k);
    d.ordered(a, e, 'C');
    d.ordered('B', f, 'C');
    d.incenter(i, a, 'B', 'C');
    d.equidistant(i, e, f);
    d.lengthIs(a, k, d.length('B', 'C') / Math.sin((d.angle('B', a, 'C') * Math.PI) / 180));
  }
  d.degrees('A_2', 'B', 'C', 81);
  d.degrees('A_2', 'C', 'B', 27);
});

it('distinguishes both directions of the diagonal test in ISL 2008 G6', () => {
  for (const [x, last] of [
    [0, 'true'],
    [0.1, 'false'],
  ] as const) {
    const d = trial('isl-2008-g6--candidate', { D: '(' + String(x) + ', 6)' });
    d.convex(['A', 'B', 'C', 'D'], 'P');
    expect(verdicts(d)).toEqual(['true', 'true', last, last, last]);
  }
});

it('solves only for the inner side differences in ISL 2009 G7', () => {
  for (const T of ['(0.5,5.6)', '(-0.3,-5.5)']) {
    const d = trial('isl-2009-g7--trial', { T });
    d.incenter('I', 'A', 'B', 'C');
    d.incenter('X', 'B', 'I', 'C');
    d.incenter('Y', 'C', 'I', 'A');
    d.incenter('Z', 'A', 'I', 'B');
    d.equal('X', 'Y', 'Y', 'Z');
    d.equal('Y', 'Z', 'Z', 'X');
    d.equal('A', 'B', 'B', 'C');
    d.equal('B', 'C', 'C', 'A');
  }
});

it('allows reflection while preserving the length and angle hypotheses of ISL 2010 G5', () => {
  for (const B of ['(3.8,8.1)', '(3.8,-8.1)']) {
    const d = trial('isl-2010-g5--angle', { B });
    d.convex(['A', 'B', 'C', 'D', 'E']);
    d.parallel('B', 'C', 'A', 'E');
    d.lengthIs('A', 'B', d.length('B', 'C') + d.length('A', 'E'));
    d.equalAngles('A', 'B', 'C', 'C', 'D', 'E');
    d.degrees('D', 'M', 'O', 90);
    d.degrees('B', 'D', 'A', d.angle('C', 'D', 'E') / 2);
  }
});

it('keeps the six arc contacts and six side contacts in both orders in ISL 2010 G7', () => {
  for (const T of [0.5, 2]) {
    const d = trial('isl-2010-g7--arcs', { T });
    for (const [name, j, k] of [
      ['w_1', 1, 1],
      ['w_2', 1, 2],
      ['w_3', 2, 1],
    ] as const) {
      const { center, radius } = d.circle(name);
      for (const n of [k, k + 1]) {
        const a = 'V_' + String(n) + String(j),
          b = 'V_' + String(n) + String(j + 1);
        d.tangent(name, a, b);
        const p = d.point(a),
          v = d.vector(a, b);
        const t = ((center.x - p.x) * v.x + (center.y - p.y) * v.y) / (v.x * v.x + v.y * v.y);
        expect(t).toBeGreaterThan(0);
        expect(t).toBeLessThan(1);
      }
      for (const n of [j, j + 1]) {
        const arc = measured(d, 'γ_' + String(n));
        if (arc.kind !== 'circle') throw new Error('Missing arc');
        const r = Math.sqrt(arc.r2);
        const s = Math.hypot(center.x - arc.c.x, center.y - arc.c.y);
        expect(s).toBeCloseTo((n === j) === T > 1 ? r + radius : r - radius, 7);
        const x = arc.c.x + (r * (center.x - arc.c.x)) / s,
          y = arc.c.y + (r * (center.y - arc.c.y)) / s;
        const b = d.point('B'),
          u = d.vector('B', 'V_' + String(k) + String(n)),
          v = d.vector('B', 'V_' + String(k + 1) + String(n));
        const cross = (p: typeof u) => p.x * (y - b.y) - p.y * (x - b.x);
        expect(y).toBeGreaterThan(0);
        expect(cross(u) * cross(v)).toBeLessThan(0);
      }
    }
  }
});

it.each(['isl-2011-g1--contact', 'walk-isl-2011-g1'])(
  'reaches equal base angles and both base orders in %s',
  (id) => {
    for (const t of [-0.6, 0, 0.6]) {
      const d = trial(id, { t });
      d.acute('A', 'B', 'C');
      d.ordered('B', 'L', 'C');
      d.equidistant('L', "B'", "C'", 'O');
      expect(d.sameSide("B'", "C'", 'O', 'L')).toBe(false);
      expect(2 * d.length('L', 'O')).toBeGreaterThan(d.length('O', 'B'));
      expect(Math.abs(d.length('A', 'B') - d.length('A', 'C')) < 1e-8).toBe(t === 0);
    }
  },
);

it('retains the four required side cuts across reflections in ISL 2013 G3', () => {
  for (const C of ['(-1,6)', '(-1,-6)']) {
    const d = trial('isl-2013-g3--ratio', { C, P: 0.8 });
    d.convex(['P', 'Q', 'R', 'S']);
    d.ordered('A', 'P', 'E');
    d.ordered('E', 'Q', 'D');
    d.ordered('D', 'R', 'B');
    d.ordered('A', 'S', 'B');
    d.equal('P', 'Q', 'Q', 'R');
    d.equal('Q', 'R', 'R', 'S');
    d.equal('R', 'S', 'S', 'P');
  }
});

it.each(['imo-2013-p3--bracket', 'isl-2013-g6--bracket'])(
  'admits a right angle at each vertex and rejects a bad bracket in %s',
  (id) => {
    for (const [U, V, x, y, z] of [
      ['(0,3)', '(0,5)', 'B', 'A', 'C'],
      ['(-5,3)', '(-3,3)', 'C', 'B', 'A'],
      ['(3,5)', '(5,5)', 'A', 'C', 'B'],
    ] as const) {
      const d = trial(id, { U, V });
      d.ordered('U', 'A', 'V');
      d.equidistant('K', 'A_1', 'B_1', 'C_1');
      d.onCircle('w', 'K');
      d.degrees(x, y, z, 90);
      expect(scalar(d, 'f_1') * scalar(d, 'f_2')).toBeLessThan(0);
    }
    const bad = trial(id, { U: '(0,0.5)', V: '(0,3)' });
    expect(verdicts(bad)).toEqual(['false', 'false']);
  },
);

it.each(['imo-2014-p3', 'isl-2014-g5--circles'])(
  'reconstructs both contacts from the angle differences in %s',
  (id) => {
    const d = trial(id, { B: 68, D: -79 });
    d.convex(['A', 'B', 'C', 'D']);
    d.convex(['S', 'C', 'T'], 'H');
    d.ordered('A', 'S', 'B');
    d.ordered('A', 'T', 'D');
    d.degrees('S', 'H', 'C', 90 + d.angle('B', 'S', 'C'));
    d.degrees('T', 'H', 'C', 90 + d.angle('D', 'T', 'C'));
    d.tangent('u', 'B', 'D');
  },
);

it('uses two independently movable interesting pairs in ISL 2014 G6', () => {
  const d = trial('isl-2014-g6--rotation', { E_1: 0.5, E_2: 0.7 });
  for (const j of ['1', '2']) {
    const e = 'E_' + j,
      f = 'F_' + j,
      k = 'K_' + j,
      m = 'M_' + j;
    d.ordered('A', e, 'C');
    d.ordered('A', f, 'B');
    d.equidistant(k, e, f);
    d.midpoint(m, e, f);
    d.equidistant('S_' + j, k, m);
    d.equidistant('T_' + j, k, m);
    d.onCircle('w_' + j, k);
  }
  expect(d.length('E_1', 'E_2') / d.length('A', 'B')).toBeCloseTo(
    d.length('F_1', 'F_2') / d.length('A', 'C'),
    8,
  );
});

it('uses both extremes of the side-length range in ISL 2014 G7', () => {
  for (const P of [0.01, 0.99]) {
    const d = trial('isl-2014-g7--lengths', { P });
    d.lengthIs('A', 'C', 3 * d.length('A', 'B') - d.length('B', 'C'));
    d.ordered('B', 'U', 'C');
    expect(d.sameSide('B', 'C', 'A', 'V')).toBe(false);
    d.parallel('U', 'X', 'A', 'I');
    d.parallel('V', 'Y', 'A', 'I');
    d.collinear('I', 'X', 'Y');
    d.collinear('I', 'W', 'Z');
  }
});
