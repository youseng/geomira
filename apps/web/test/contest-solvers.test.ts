/** Independent checks of the problem hypotheses following a portable round trip. */
import { expect, it } from 'vitest';
import { CONSTRUCTIONS } from '../src/construction-variants';
import { copies, trial } from './contest-cases';

it.each([
  ['(-2, 5)', '(6, 2)', '(4, -4)', 0.25, 0.45],
  ['(1, -1)', '(3, 3)', '(2, 6)', 0.8, 0.73],
  ['(1, 1)', '(-3, 1)', '(-3, -4)', 0.4, 0.2],
] as const)('APMO 2023 P3 recovers the other two cuts with A at %s', (A, B, C, W, X) => {
  const d = trial('apmo-2023-p3--incenters', { A, B, C, W, X });
  d.ordered('A', 'W', 'B');
  d.ordered('B', 'X', 'C');
  d.ordered('C', 'Y', 'D');
  d.ordered('A', 'Z', 'D');
  d.incenter('I_1', 'A', 'W', 'Z');
  d.incenter('I_2', 'B', 'X', 'W');
  d.incenter('I_3', 'C', 'Y', 'X');
  d.incenter('I_4', 'D', 'Z', 'Y');
  d.midpoint('U', 'I_1', 'I_3');
  d.midpoint('U', 'I_2', 'I_4');
  d.parallel('W', 'X', 'Z', 'Y');
  d.parallel('W', 'Z', 'X', 'Y');
});

it.each([0.06, 0.25, 0.78, 0.91])('ISL 2020 G1 solves for the height at AD/AM = %f', (D) => {
  const d = trial('isl-2020-g1--collinearity', { A: '(-3, 2)', B: '(3, 5.4)', D });
  d.equal('B', 'C', 'C', 'A');
  d.smaller('A', 'D', 'D', 'B');
  d.ordered('B', 'P', 'C');
  d.ordered('C', 'E', 'Q', 'A');
  d.perpendicular('D', 'P', 'P', 'B');
  d.perpendicular('D', 'Q', 'Q', 'A');
  d.equal('E', 'P', 'E', 'Q');
  d.onCircle('u', 'A', 'B', 'C', 'F');
  d.onCircle('v', 'C', 'P', 'Q', 'F');
  expect(d.length('C', 'F')).toBeGreaterThan(0);
  d.collinear('P', 'E', 'F');
  d.perpendicular('C', 'A', 'C', 'B');
});

it.each(copies('isl-2016-g3'))('%s respects ties, reflections and all base assignments', (id) => {
  for (const P_1 of ['(3, 5)', '(7, -3)', '(2, 2)', '(2, 3.4641016151377544)']) {
    const d = trial(id, { P_1, P_2: '(0, 0)', P_3: '(4, 0)' });
    const [a = 0, b = 0, c = 0] = [d.length('P_1', 'P_2'), d.length('P_1', 'P_3'), 4].sort(
      (x, y) => y - x,
    );
    const longest = id.startsWith('walk-') ? 'A' : 'K';
    const middle = longest === 'A' ? 'K' : 'A';
    d.lengthIs('B', longest, (2 * b) / a);
    d.lengthIs('C', longest, (2 * c) / a);
    d.lengthIs('B', middle, (2 * a) / b);
    d.lengthIs('C', middle, (2 * c) / b);
    if (longest === 'K') {
      d.lengthIs('B', 'L', (2 * a) / c);
      d.lengthIs('C', 'L', (2 * b) / c);
    }
    for (const name of ['A', 'K']) {
      expect(d.point(name).x).toBeGreaterThanOrEqual(-1e-8);
      expect(d.point(name).y).toBeGreaterThan(0);
    }
    expect(d.length('B', 'A') * d.length('B', 'K')).toBeCloseTo(4, 8);
  }
});

const rays = CONSTRUCTIONS.filter((v) => v.problem === 'apmo-2018-p4');
it('includes the perpendicular return and two distinct 19-bounce paths', () => {
  expect(rays.filter((v) => v.label.startsWith('1 bounce'))).toHaveLength(1);
  expect(rays.filter((v) => v.label.startsWith('19 bounces'))).toHaveLength(2);
});
for (const { id, label } of rays) {
  it('checks the entire ray for ' + label, () => {
    const n = Number.parseInt(label, 10);
    const d = trial(id, { B: '(-3, 2)', C: '(5, 1)' });
    d.equal('A', 'B', 'B', 'C');
    d.equal('A', 'C', 'B', 'C');
    for (let i = 1; i <= n; i++) {
      const cur = 'P_' + String(i);
      const prev = i === 1 ? 'A' : 'P_' + String(i - 1);
      const next = i === n ? 'A' : 'P_' + String(i + 1);
      const edge = [
        ['B', 'C'],
        ['C', 'A'],
        ['A', 'B'],
      ].find(([x, y]) => d.segmentDistance(cur, x ?? '', y ?? '') < 1e-8);
      if (!edge?.[0] || !edge[1]) throw new Error('No side at ' + cur);
      d.ordered(edge[0], cur, edge[1]);
      d.equalAngles(prev, cur, edge[0], next, cur, edge[1]);
      expect(d.length(prev, cur)).toBeGreaterThan(0);
      expect(d.length(cur, next)).toBeGreaterThan(0);
    }
    d.onLine('outgoing', 'A');
  });
}
