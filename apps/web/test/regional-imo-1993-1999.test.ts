import { expect } from 'vitest';
import { check } from './regional-geometry';

check('imo-1993-p2', (d) => {
  d.acute('A', 'B', 'C');
  d.convex(['A', 'B', 'C'], 'D');
  expect(d.angle('A', 'D', 'B')).toBeCloseTo(d.angle('A', 'C', 'B') + 90, 8);
  expect(d.length('A', 'C') * d.length('B', 'D')).toBeCloseTo(
    d.length('A', 'D') * d.length('B', 'C'),
    8,
  );
  d.onCircle('u', 'A', 'C', 'D');
  d.onCircle('v', 'B', 'C', 'D');
  d.onLine('t', 'C');
  d.onLine('s', 'C');
  d.touches('u', 't');
  d.touches('v', 's');
});

check('imo-1993-p4', (d) => {
  // Compare each colored altitude with all three distances to the opposite lines.
  const minimum = (k: string, a: string, b: string, c: string) => {
    const distances = [
      d.segmentDistance(a, b, c),
      d.segmentDistance(b, c, a),
      d.segmentDistance(c, a, b),
    ];
    const v = d.line('h_' + k).d;
    const shown = Math.hypot(v.x, v.y);
    const object = d.figure.doc.objects.find((o) => o.name === 'm_' + k);
    const measure = object && d.figure.evaluation.values.get(object.id);
    if (measure?.kind !== 'number') throw new Error('Missing altitude');
    expect(measure.v).toBeCloseTo(shown, 8);
    expect(shown).toBeCloseTo(Math.min(...distances), 7);
    expect(shown).toBeCloseTo(d.length('V_' + k, 'H_' + k), 7);
    return shown;
  };
  const main = minimum('1', 'A', 'B', 'C');
  const first = minimum('2', 'A', 'B', 'X');
  const second = minimum('3', 'A', 'X', 'C');
  const third = minimum('4', 'X', 'B', 'C');
  expect(main).toBeLessThan(first + second + third + 1e-8);
});

check('imo-1994-p2', (d) => {
  d.equal('A', 'B', 'A', 'C');
  d.midpoint('M', 'B', 'C');
  d.collinear('A', 'M', 'O');
  d.perpendicular('O', 'B', 'A', 'B');
  d.ordered('B', 'Q', 'C');
  d.collinear('A', 'B', 'E');
  d.collinear('A', 'C', 'F');
  d.collinear('E', 'Q', 'F');
  // Both sides of the equivalence hold in the initial position.
  d.perpendicular('O', 'Q', 'E', 'F');
  d.equal('Q', 'E', 'Q', 'F');
});

check('imo-1995-p1', (d) => {
  d.ordered('A', 'B', 'C', 'D');
  d.onCircle('u', 'A', 'C', 'M', 'X', 'Y');
  d.onCircle('v', 'B', 'D', 'N', 'X', 'Y');
  expect(2 * d.circle('u').radius).toBeCloseTo(d.length('A', 'C'), 8);
  expect(2 * d.circle('v').radius).toBeCloseTo(d.length('B', 'D'), 8);
  d.ordered('B', 'Z', 'C');
  d.collinear('X', 'Z', 'Y');
  d.collinear('X', 'Y', 'P');
  expect(d.length('P', 'Z')).toBeGreaterThan(1e-6);
  d.collinear('C', 'P', 'M');
  d.collinear('B', 'P', 'N');
  d.onLine('am', 'A');
  d.onLine('am', 'M');
  d.onLine('dn', 'D');
  d.onLine('dn', 'N');
  d.onLine('xy', 'X');
  d.onLine('xy', 'Y');
});

check('imo-1995-p5', (d) => {
  d.convex(['A', 'B', 'C', 'D', 'E', 'F'], 'G');
  d.convex(['A', 'B', 'C', 'D', 'E', 'F'], 'H');
  d.equal('A', 'B', 'B', 'C');
  d.equal('B', 'C', 'C', 'D');
  d.equal('D', 'E', 'E', 'F');
  d.equal('E', 'F', 'F', 'A');
  d.degrees('B', 'C', 'D', 60);
  d.degrees('E', 'F', 'A', 60);
  d.degrees('A', 'G', 'B', 120);
  d.degrees('D', 'H', 'E', 120);
  const sum =
    d.length('A', 'G') +
    d.length('G', 'B') +
    d.length('G', 'H') +
    d.length('D', 'H') +
    d.length('H', 'E');
  expect(sum + 1e-8).toBeGreaterThan(d.length('C', 'F'));
});

check('imo-1996-p2', (d) => {
  d.convex(['A', 'B', 'C'], 'P');
  expect(d.angle('A', 'P', 'B') - d.angle('A', 'C', 'B')).toBeCloseTo(
    d.angle('A', 'P', 'C') - d.angle('A', 'B', 'C'),
    8,
  );
  d.equidistant('U', 'A', 'P', 'B');
  d.equidistant('V', 'A', 'P', 'C');
  d.incenter('D', 'A', 'P', 'B');
  d.incenter('E', 'A', 'P', 'C');
  d.tangentSides(d.circle('d'), ['A', 'P', 'B']);
  d.tangentSides(d.circle('e'), ['A', 'P', 'C']);
  d.onLine('ap', 'A');
  d.onLine('ap', 'P');
  d.onLine('bd', 'B');
  d.onLine('bd', 'D');
  d.onLine('ce', 'C');
  d.onLine('ce', 'E');
});

check('imo-1996-p5', (d) => {
  d.convex(['A', 'B', 'C', 'D', 'E', 'F']);
  d.parallel('A', 'B', 'D', 'E');
  d.parallel('B', 'C', 'E', 'F');
  d.parallel('C', 'D', 'F', 'A');
  for (const [a, b, c] of [
    ['A', 'F', 'B'],
    ['C', 'B', 'D'],
    ['E', 'D', 'F'],
  ] as const) {
    const o = 'O_' + a,
      r = 'R_' + a,
      w = 'w_' + a;
    d.onCircle(w, a, b, c);
    d.equidistant(o, a, b, c);
    expect(d.circle(w).radius).toBeCloseTo(d.length(o, a), 8);
    d.onLine(r, o);
    d.onLine(r, a);
  }
  const sides = ['A', 'B', 'C', 'D', 'E', 'F', 'A'];
  const perimeter = sides.slice(1).reduce((p, next, k) => p + d.length(sides[k] ?? '', next), 0);
  const object = d.figure.doc.objects.find((o) => o.name === 'P');
  const p = object && d.figure.evaluation.values.get(object.id);
  if (p?.kind !== 'number') throw new Error('Missing perimeter');
  expect(p.v).toBeCloseTo(perimeter, 8);
  const radii = d.circle('w_A').radius + d.circle('w_C').radius + d.circle('w_E').radius;
  expect(2 * radii + 1e-8).toBeGreaterThan(perimeter);
});

check('imo-1997-p2', (d) => {
  d.smaller('B', 'C', 'A', 'B');
  d.smaller('B', 'C', 'A', 'C');
  d.cyclicOrder('w', 'A', 'B', 'U', 'C');
  expect(d.sameSide('B', 'C', 'A', 'U')).toBe(false);
  d.collinear('A', 'V', 'U');
  d.collinear('A', 'W', 'U');
  d.equal('V', 'A', 'V', 'B');
  d.equal('W', 'A', 'W', 'C');
  d.midpoint('P', 'A', 'B');
  d.midpoint('Q', 'A', 'C');
  d.perpendicular('V', 'P', 'A', 'B');
  d.perpendicular('W', 'Q', 'A', 'C');
  d.collinear('B', 'V', 'T');
  d.collinear('C', 'W', 'T');
});

check('imo-1998-p1', (d) => {
  d.convex(['A', 'B', 'C', 'D'], 'P');
  d.ordered('A', 'O', 'C');
  d.ordered('B', 'O', 'D');
  d.perpendicular('A', 'C', 'B', 'D');
  expect(Math.abs(d.side('A', 'B', 'C') - d.side('A', 'B', 'D'))).toBeGreaterThan(1e-6);
  d.midpoint('M', 'A', 'B');
  d.midpoint('N', 'C', 'D');
  d.perpendicular('P', 'M', 'A', 'B');
  d.perpendicular('P', 'N', 'D', 'C');
  d.equal('P', 'A', 'P', 'B');
  d.equal('P', 'D', 'P', 'C');
  // The initial position is cyclic with equal areas.
  d.cyclicOrder('w', 'A', 'B', 'C', 'D');
  expect(Math.abs(d.side('A', 'B', 'P'))).toBeCloseTo(Math.abs(d.side('C', 'D', 'P')), 8);
});

check('imo-1998-p5', (d) => {
  d.incenter('I', 'A', 'B', 'C');
  d.onCircle('w', 'K', 'L', 'M');
  d.equidistant('I', 'K', 'L', 'M');
  d.tangentSides(d.circle('w'), ['A', 'B', 'C']);
  d.ordered('B', 'K', 'C');
  d.ordered('C', 'L', 'A');
  d.ordered('A', 'M', 'B');
  d.perpendicular('I', 'K', 'B', 'C');
  d.perpendicular('I', 'L', 'C', 'A');
  d.perpendicular('I', 'M', 'A', 'B');
  d.parallel('B', 'R', 'M', 'K');
  d.collinear('R', 'B', 'S');
  d.collinear('L', 'M', 'R');
  d.collinear('L', 'K', 'S');
  expect(d.angle('R', 'I', 'S')).toBeLessThan(90);
});

check('imo-1999-p5', (d) => {
  d.onCircle('G', 'M', 'N', 'A', 'B');
  d.onCircle('G_1', 'M', 'V', 'X', 'Y', 'C', 'D');
  d.onCircle('G_2', 'N', 'X', 'Y');
  d.equidistant('O', 'M', 'N', 'A', 'B');
  d.equidistant('U', 'M', 'V', 'X', 'Y', 'C', 'D');
  d.equidistant('V', 'N', 'X', 'Y');
  d.contacts('G', 'G_1', true);
  d.contacts('G', 'G_2', true);
  for (const name of ['G_1', 'G_2'])
    expect(d.circle(name).radius).toBeLessThan(d.circle('G').radius);
  d.ordered('O', 'U', 'M');
  d.ordered('O', 'V', 'N');
  d.ordered('A', 'X', 'Y', 'B');
  d.ordered('M', 'C', 'A');
  d.ordered('M', 'D', 'B');
  d.onLine('cd', 'C');
  d.onLine('cd', 'D');
});
