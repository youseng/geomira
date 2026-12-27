/** ADR-0316. Vary givens beyond the original presets and test conditional examples both ways. */
import { expect, it } from 'vitest';
import { trial } from './contest-cases';
import { measured, scalar, verdicts } from './imo-controls';
import { measurements } from './regional-geometry';

it('locates the middle piece for different odd divisions in 1960 P3', () => {
  for (const k of [1, 3, 5]) {
    const n = 2 * k + 1;
    const d = measurements('imo-1960-p3', (text) => text.replace('n = 5', 'n = ' + String(n)));
    const a = d.length('B', 'C');
    d.lengthIs('B', 'U', (k * a) / n);
    d.lengthIs('U', 'V', a / n);
    d.lengthIs('V', 'C', (k * a) / n);
    const tan = Math.tan((d.angle('U', 'A', 'V') * Math.PI) / 180);
    expect(tan).toBeCloseTo((4 * n * d.length('A', 'H')) / ((n * n - 1) * a), 8);
  }
});

it('permits the rest of the acute quadrant in 1961 P5', () => {
  for (const Y of [2, 88]) trial('imo-1961-p5', { Y }).degrees('X', 'O', 'Y', Y);
});

it('tests closure before equality of sides in 1963 P3', () => {
  const d = trial('imo-1963-p3', { r_2: 0.8 });
  d.degrees('A', 'B', 'C', 120);
  d.degrees('B', 'C', 'D', 120);
  d.smaller('B', 'C', 'A', 'B');
  d.lengthIs('A', 'G', d.length('A', 'B') / 5);
  expect(verdicts(d)[0]).toBe('false');
});

it('tests the tangent hypothesis before isosceles symmetry in 1966 P2', () => {
  for (const x of [0, 1]) {
    const d = trial('imo-1966-p2', { C: '(' + String(x) + ', 5)' });
    const a = d.length('B', 'C'),
      b = d.length('C', 'A');
    const u = Math.PI / 180;
    const rhs =
      Math.tan((u * d.angle('A', 'C', 'B')) / 2) *
      (a * Math.tan(u * d.angle('B', 'A', 'C')) + b * Math.tan(u * d.angle('A', 'B', 'C')));
    expect(scalar(d, 'residual')).toBeCloseTo(a + b - rhs, 8);
    expect(verdicts(d)).toEqual(x ? ['false', 'false'] : ['true', 'true']);
  }
});

it('uses the true acute bounds on AB when D varies in 1967 P1', () => {
  for (const D of [25, 82]) {
    const d = trial('imo-1967-p1', { D, B: 0.8 });
    d.acute('A', 'B', 'D');
    const x = Math.cos((D * Math.PI) / 180);
    d.lengthIs('A', 'B', x + 0.8 * (1 / x - x));
    d.lengthIs('A', 'D', 1);
  }
});

it('allows a reflected model in 1967 P4 and still checks all three side contacts', () => {
  const d = trial('imo-1967-p4', { A_1: '(5.6,-3.3)', B_1: '(3.3,1)', C_1: '(8.7,1.5)', U: 0.5 });
  d.ordered('B', 'A_0', 'C');
  d.ordered('C', 'B_0', 'A');
  d.ordered('A', 'C_0', 'B');
  d.equalAngles('B', 'A', 'C', 'B_1', 'A_1', 'C_1');
  d.equalAngles('A', 'C', 'B', 'A_1', 'C_1', 'B_1');
});

it('distinguishes two, one and no candidate cuts for 1974 P2', () => {
  for (const y of [2, 3, 6]) {
    const d = trial('imo-1974-p2', { C: '(0,' + String(y) + ')' });
    expect(Math.sign(scalar(d, 'margin'))).toEqual(Math.sign(3 - y));
    if (y > 3) {
      expect(measured(d, 'D').kind).toBe('undefined');
      expect(scalar(d, 'excess')).toBeGreaterThan(0);
    } else {
      for (const x of ['D', 'D_2']) {
        d.ordered('A', x, 'B');
        expect(d.length('C', x) ** 2).toBeCloseTo(d.length('A', x) * d.length(x, 'B'), 8);
      }
      d.lengthIs('D', 'D_2', y === 3 ? 0 : Math.sqrt(18));
    }
  }
});

it('keeps the ratios equal without prescribing their common value in 1982 P5', () => {
  const d = trial('imo-1982-p5', { r: 0.25 });
  d.lengthIs('A', 'M', d.length('A', 'C') / 4);
  d.lengthIs('C', 'N', d.length('C', 'E') / 4);
  expect(Math.abs(d.side('B', 'M', 'N'))).toBeGreaterThan(0);
  expect(verdicts(d)).toEqual(['false']);
});

it('allows either radius to be larger in 1983 P2', () => {
  for (const A of ['(-2, 3)', '(3, -2)']) {
    const d = trial('imo-1983-p2', { A });
    d.onCircle('C_1', 'A', 'P_1', 'Q_1');
    d.onCircle('C_2', 'A', 'P_2', 'Q_2');
    d.equalAngles('O_1', 'A', 'O_2', 'M_1', 'A', 'M_2');
    expect(d.circle('C_1').radius > d.circle('C_2').radius).toBe(d.point('A').x > 0);
  }
});

it('recovers the returning orbit even if the third rotation fixes its input in 1986 P2', () => {
  const d = trial('imo-1986-p2', { P_0: '(0, 3*sqrt(3))' });
  for (const name of ['P_2', 'P_3', 'P_1986', 'A_3']) d.lengthIs(name, 'P_0', 0);
  d.equal('A_1', 'A_2', 'A_1', 'A_3');
  d.equal('A_1', 'A_2', 'A_2', 'A_3');
});

it('keeps the tangent case A=P while varying the radius ratio in 1988 P1', () => {
  for (const k of [0.3, 0.9]) {
    const d = trial('imo-1988-p1', { k, B: 15 });
    d.lengthIs('A', 'P', 0);
    d.lengthIs('O', 'P', k * d.length('O', 'B'));
    d.midpoint('M', 'B', 'C');
  }
});

it('keeps the four pairs of cuts and the rectangle at the limit in 1989 P4', () => {
  const d = trial('imo-1989-p4');
  for (const c of ['C', 'C_2'])
    for (const q of ['D', 'D_2']) {
      d.convex(['A', 'B', c, q], 'P');
      const h = d.segmentDistance('P', c, q);
      d.lengthIs('A', 'P', h + d.length('A', q));
      d.lengthIs('B', 'P', h + d.length('B', c));
      d.lengthIs('A', 'B', d.length('A', q) + d.length('B', c));
    }
  const r = trial('imo-1989-p4', { J: 0.5, U: 0.25, H: 90 });
  r.convex(['A', 'B', 'C', 'D'], 'P');
  r.lengthIs('D', 'D_2', 0);
  r.lengthIs('C', 'C_2', 0);
  r.lengthIs('P', 'H', 1);
  r.lengthIs('A', 'D', 4);
  r.lengthIs('B', 'C', 4);
});

it('reaches interior points beyond the former guide segment in 1996 P2', () => {
  const d = trial('imo-1996-p2', { U: -0.2 });
  d.convex(['A', 'B', 'C'], 'P');
  expect(d.angle('A', 'P', 'B') - d.angle('A', 'C', 'B')).toBeCloseTo(
    d.angle('A', 'P', 'C') - d.angle('A', 'B', 'C'),
    8,
  );
  expect(verdicts(d)).toContain('true');
});

it('spans the full acute interval at a fixed difference in 2001 P1', () => {
  for (const δ of [30, 70])
    for (const t of [0.01, 0.98]) {
      const d = trial('imo-2001-p1', { δ, t });
      d.acute('A', 'B', 'C');
      d.degrees('A', 'B', 'C', ((90 - δ) * (1 + t)) / 2);
      expect(d.angle('B', 'C', 'A') - d.angle('A', 'B', 'C')).toBeCloseTo(δ, 8);
      expect(d.angle('C', 'A', 'B') + d.angle('C', 'O', 'P')).toBeLessThan(90);
    }
});

it('does not assume the solution angles when testing the lengths in 2001 P5', () => {
  const d = trial('imo-2001-p5', { C: 1.25 });
  d.degrees('B', 'A', 'C', 60);
  d.equalAngles('B', 'A', 'P', 'P', 'A', 'C');
  d.equalAngles('A', 'B', 'Q', 'Q', 'B', 'C');
  expect(scalar(d, 'residual')).toBeCloseTo(
    d.length('A', 'B') + d.length('B', 'P') - d.length('A', 'Q') - d.length('Q', 'B'),
    8,
  );
  expect(verdicts(d)).toEqual(['false']);
});

it('tests all three opposite-midpoint conditions independently in 2003 P3', () => {
  const d = trial('imo-2003-p3', { C: '(4, -0.1)' });
  d.convex(['A', 'B', 'C', 'D', 'E', 'F']);
  for (const [j, a, b, c, f] of [
    [1, 'A', 'B', 'D', 'E'],
    [2, 'B', 'C', 'E', 'F'],
    [3, 'C', 'D', 'F', 'A'],
  ] as const) {
    const distance = d.length('M_' + String(j), 'M_' + String(j + 3));
    const sum = d.length(a, b) + d.length(c, f);
    expect(scalar(d, 'h_' + String(j))).toBeCloseTo(distance - (Math.sqrt(3) * sum) / 2, 8);
  }
  expect(verdicts(d).slice(0, 3)).toEqual(['true', 'false', 'false']);
});

it('compares the two bisector cuts even in a square in 2003 P4', () => {
  const d = trial('imo-2003-p4', { A: 0, B: 90, C: 180, D: 270 });
  d.lengthIs('X', 'Y', 0);
  d.equal('R', 'P', 'R', 'Q');
  expect(d.figure.scene.unavailable).toEqual([]);
});

it('retains all six equal sides outside the former split limits in 2005 P1', () => {
  for (const t of [0.1, 0.8]) {
    const d = trial('imo-2005-p1', { t });
    const names = ['A_1', 'A_2', 'B_1', 'B_2', 'C_1', 'C_2'];
    d.convex(names);
    for (const [j, p] of names.entries()) d.equal(p, names[(j + 1) % 6] ?? '', 'A_1', 'A_2');
    expect(d.length('B', 'A_1') / d.length('C', 'A_2')).toBeCloseTo(t / (1 - t), 8);
  }
});

it('checks the 45-degree condition for both apex values in 2009 P4', () => {
  for (const [A, answer] of [
    [Math.sqrt(3) / 2, 60],
    [0.5, 90],
  ] as const) {
    const d = trial('imo-2009-p4', { A });
    d.equal('A', 'B', 'A', 'C');
    d.degrees('B', 'E', 'K', 45);
    d.degrees('B', 'A', 'C', answer);
  }
  expect(trial('imo-2009-p4', { A: 0.65 }).angle('B', 'E', 'K')).not.toBeCloseTo(45, 5);
});
