/** ADR-0316. Different polygon sizes use the same constraints as the archive examples. */
import { expect, it } from 'vitest';
import { trial, sourceOf } from './contest-cases';
import { measured, scalar, verdicts } from './imo-controls';
import { measurements } from './regional-geometry';

it('keeps independent nonincreasing cut ratios for an odd polygon in 1963 P3', () => {
  const id = 'imo-1963-p3--five';
  const closed = trial(id);
  expect(scalar(closed, 'gap')).toBeCloseTo(0, 8);
  const open = trial(id, { r_4: 0.6 });
  open.degrees('A', 'B', 'C', 108);
  open.degrees('C', 'D', 'E', 108);
  open.lengthIs('D', 'E', 0.6 * open.length('C', 'D'));
  expect(verdicts(open)[0]).toBe('false');
  expect(scalar(open, 'gap')).toBeGreaterThan(0);
});

it.each([
  ['imo-1973-p1', 5],
  ['imo-1973-p1--three', 3],
] as const)('tracks the sum of independently rotated unit vectors in %s', (id, n) => {
  const d = trial(id, { P_1: 179, P_2: 1 });
  let x = 0,
    y = 0;
  for (let j = 1; j <= n; j++) {
    const p = 'P_' + String(j);
    d.lengthIs('O', p, 1);
    const v = d.vector('O', p);
    expect(v.y).toBeGreaterThan(0);
    x += v.x;
    y += v.y;
  }
  expect(scalar(d, 'magnitude')).toBeCloseTo(Math.hypot(x, y), 8);
  expect(Math.hypot(x, y)).toBeGreaterThanOrEqual(1);
});

it.each([
  ['imo-1984-p5', 'ABCDEF'],
  ['imo-1984-p5--five', 'ABCDE'],
])('counts each side and diagonal exactly once in %s', (id, names) => {
  if (!id || !names) throw new Error('Missing polygon');
  const d = trial(id, { B: '(-2,-2.5)' });
  const vertices = Array.from(names);
  d.convex(vertices);
  let p = 0,
    s = 0;
  const n = names.length;
  for (const [i, a] of vertices.entries())
    for (const [j, b] of vertices.entries())
      if (i < j) {
        if (j === i + 1 || j - i === n - 1) p += d.length(a, b);
        else s += d.length(a, b);
      }
  expect(scalar(d, 'p')).toBeCloseTo(p, 8);
  expect(scalar(d, 'd')).toBeCloseTo(s, 8);
  expect(scalar(d, 'value')).toBeGreaterThan(n - 3);
  expect(scalar(d, 'value')).toBeLessThan(Math.floor(n / 2) * Math.floor((n + 1) / 2) - 2);
});

it('returns to the initial triangle and passes through all sectors for variable n in 1986 P4', () => {
  const id = 'imo-1986-p4--boundary';
  for (const n of [5, 6, 11]) {
    const source = sourceOf(id).replace('n = 6', 'n = ' + String(n));
    for (const t of [0, 0.5, 1, 1.2, n / 2, n - 0.25, n]) {
      const angle = 234 + (360 * t) / n;
      const d = measurements('imo-1986-p4', () =>
        source.replace('on(guide, 264)', 'on(guide, ' + String(angle) + ')'),
      );
      d.equal('X', 'Y', 'O', 'A');
      d.equal('X', 'Z', 'O', 'B');
      d.equal('Y', 'Z', 'A', 'B');
      d.equidistant('O', 'A', 'B', 'J', 'K', 'L');
      d.equal('A', 'B', 'J', 'K');
      d.equal('A', 'B', 'K', 'L');
      d.collinear('J', 'Y', 'K');
      d.collinear('K', 'Z', 'L');
      expect(d.side('O', 'A', 'B') * d.side('X', 'Y', 'Z')).toBeGreaterThan(0);
      expect(d.length('O', 'X')).toBeLessThan(d.length('O', 'A') * Math.cos(Math.PI / n));
      if (t === 0 || t === n) {
        d.lengthIs('O', 'X', 0);
        d.lengthIs('Y', 'A', 0);
        d.lengthIs('Z', 'B', 0);
      }
    }
  }
});

it.each(['imo-2006-p6--four', 'isl-2006-g10--four'])(
  'updates each maximizing quadrilateral vertex in %s',
  (id) => {
    for (const D of ['(-2,4)', '(-2,5)']) {
      const d = trial(id, { D });
      const names = ['A', 'B', 'C', 'D'];
      d.convex(names);
      let sum = 0;
      for (const [i, a] of names.entries()) {
        const b = names[(i + 1) % 4] ?? '';
        const expected = Math.max(...names.map((k) => Math.abs(d.side(a, b, k))));
        const item = measured(d, 'u_' + String(i + 1));
        if (item.kind !== 'polygon' || !item.pts[2]) throw new Error('Missing maximizing triangle');
        const p = d.point(a),
          q = item.pts[2],
          v = d.vector(a, b);
        expect(Math.abs(v.x * (q.y - p.y) - v.y * (q.x - p.x))).toBeCloseTo(expected, 8);
        sum += expected / 2;
      }
      expect(scalar(d, 'total')).toBeCloseTo(sum, 8);
      expect(sum + 1e-8).toBeGreaterThanOrEqual(2 * scalar(d, 'areaP'));
    }
  },
);

it('detects lost containment independently of the area ratio in ISL 2009 G5', () => {
  for (const U of ['(-4.4,-3.1)', '(-2,-2)']) {
    const d = trial('isl-2009-g5', { U });
    expect(scalar(d, 'coverage') <= 1).toBe(U.startsWith('(-4'));
    expect(scalar(d, 'quotient')).toBeLessThan(Math.SQRT2);
  }
});

it('uses exact supporting lines for each free octagon orientation in ISL 2009 G5', () => {
  for (const U of ['(5,0)', '(5,1)']) {
    const d = trial('isl-2009-g5--supports', { U });
    const vertices = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'];
    d.convex(vertices, 'O');
    const enclosure = ['W', 'X', 'Y', 'Z'];
    d.convex(enclosure, 'O');
    for (const [i, x] of enclosure.entries()) {
      const y = enclosure[(i + 1) % 4] ?? '';
      const values = vertices.map((k) => d.side(x, y, k) * Math.sign(d.side(x, y, 'O')));
      expect(Math.min(...values)).toBeCloseTo(0, 8);
    }
    if (U === '(5,0)') expect(scalar(d, 'quotient')).toBeLessThan(Math.SQRT2);
  }
});

it.each([
  ['isl-2010-g3', 5],
  ['isl-2010-g3--four', 4],
] as const)('compares the closing pair too when taking the maximum in %s', (id, n) => {
  const d = trial(id, { X_1: 0.1, X_2: 0.6 });
  const ratios = [];
  for (let i = 1; i <= n; i++) {
    const j = (i % n) + 1,
      a = 'A_' + String(i),
      b = 'A_' + String(j),
      foot = 'P_' + String(i),
      x = 'X_' + String(i);
    d.ordered(a, foot, b);
    d.ordered(a, x, b);
    d.perpendicular('P', foot, a, b);
    ratios.push(d.length(x, 'X_' + String(j)) / d.length(foot, 'P_' + String(j)));
  }
  expect(scalar(d, 'maximum')).toBeCloseTo(Math.max(...ratios), 8);
  expect(scalar(d, 'maximum')).toBeGreaterThanOrEqual(1);
});
