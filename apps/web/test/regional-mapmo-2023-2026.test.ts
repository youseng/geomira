import { expect } from 'vitest';
import { moved } from './contest-branches';
import { check } from './regional-geometry';

type Diagram = ReturnType<typeof moved>['d'];

check('mapmo-2023-p3', (d) => {
  d.smaller('A', 'B', 'A', 'C');
  d.orthocenter('H', 'A', 'B', 'C');
  d.midpoint('M', 'B', 'C');
  d.collinear('C', 'H', 'X');
  d.collinear('B', 'H', 'Y');
  d.equalAngles('B', 'A', 'X', 'X', 'A', 'C');
  d.degrees('B', 'A', 'X', d.angle('B', 'A', 'C') / 2);
  d.perpendicular('A', 'Y', 'A', 'X');
  d.onCircle('u', 'B', 'H', 'X', 'Z');
  d.onCircle('v', 'C', 'H', 'Y', 'Z');
  d.degrees('H', 'Z', 'M', 90);
});

function arcPoint(d: Diagram) {
  d.onCircle('ω', 'B', 'P', 'C');
  d.equidistant('O', 'B', 'P', 'C');
  d.perpendicular('A', 'B', 'O', 'B');
  d.perpendicular('A', 'C', 'O', 'C');
  expect(d.sameSide('B', 'C', 'O', 'P')).toBe(false);
  d.collinear('A', 'B', 'X');
  d.collinear('C', 'P', 'X');
  d.collinear('A', 'C', 'Y');
  d.collinear('B', 'P', 'Y');
  d.onCircle('u', 'B', 'P', 'X', 'Z');
  d.onCircle('v', 'C', 'P', 'Y', 'Z');
  d.onLine('pz', 'P');
  d.onLine('pz', 'Z');
}

check('mapmo-2024-p2', (d) => {
  const r = d.circle('ω').radius;
  expect(d.length('O', 'A')).toBeGreaterThan(r);
  expect(d.length('O', 'A')).toBeCloseTo(2.2 * r, 7);
  arcPoint(d);
  const trial = moved('mapmo-2024-p2', ['P', 4, -0.5]).d;
  arcPoint(trial);
  for (const p of ['A', 'O', 'B', 'C']) expect(trial.point(p)).toEqual(d.point(p));
  expect(trial.point('P')).not.toEqual(d.point('P'));
});

check('mapmo-2024-p5', (d) => {
  expect(d.length('A', 'B')).not.toBeCloseTo(d.length('A', 'C'), 7);
  for (const p of ['B', 'C']) expect(d.length('A', p)).not.toBeCloseTo(d.length('B', 'C'), 7);
  d.ordered('B', 'D', 'C');
  d.perpendicular('A', 'D', 'B', 'C');
  for (const [b, i, h, y, u, g] of [
    ['B', 'I_1', 'H_1', 'Y', 'u', 'g'],
    ['C', 'I_2', 'H_2', 'Z', 'v', 'h'],
  ] as const) {
    d.incenter(i, 'A', b, 'D');
    d.orthocenter(h, 'A', b, i);
    d.onCircle(u, 'A', i, h, 'X');
    d.collinear('A', h, y);
    d.collinear('X', i, y);
    d.onCircle(g, b, i, h);
  }
  for (const tangent of ['l', 'm']) {
    d.touches('g', tangent);
    d.touches('h', tangent);
    d.onLine(tangent, 'U');
    const { p, d: v } = d.line(tangent);
    const side = (name: string) => {
      const c = d.circle(name).center;
      return (c.x - p.x) * v.y - (c.y - p.y) * v.x;
    };
    expect(side('g') * side('h')).toBeGreaterThan(0);
  }
  d.equal('U', 'Y', 'U', 'Z');
});

function beyondM(d: Diagram) {
  d.perpendicular('A', 'B', 'A', 'C');
  d.convex(['A', 'B', 'C'], 'M');
  d.equidistant('B', 'M', 'A');
  d.collinear('B', 'C', 'O');
  d.ordered('O', 'M', 'S');
  d.ordered('O', 'M', 'T');
  expect(d.angle('A', 'C', 'S')).toBeCloseTo(d.angle('A', 'C', 'M') / 2, 7);
  d.perpendicular('C', 'S', 'C', 'T');
  d.onCircle('w', 'C', 'S', 'T');
}

check('mapmo-2025-p3', (d) => {
  beyondM(d);
  const trial = moved('mapmo-2025-p3', ['O', 5.5, 5]).d;
  beyondM(trial);
  for (const p of ['A', 'B', 'C', 'M']) expect(trial.point(p)).toEqual(d.point(p));
  for (const p of ['O', 'S', 'T']) expect(trial.point(p)).not.toEqual(d.point(p));
});

check('mapmo-2025-p5', (d) => {
  const vertices = ['P_1', 'P_2', 'P_3', 'P_4', 'P_5', 'P_6'];
  const trial = moved('mapmo-2025-p5', ['X', -1, 1]).d;
  expect(trial.point('X')).not.toEqual(d.point('X'));
  d.convex(vertices, 'X');
  trial.convex(vertices, 'X');
  const a = d.point('P_2');
  const b = d.point('P_3');
  const edge = moved('mapmo-2025-p5', ['X', (a.x + b.x) / 2, (a.y + b.y) / 2]).d;
  edge.midpoint('X', 'P_2', 'P_3');
  for (const figure of [d, trial, edge]) {
    for (const p of vertices) expect(figure.point(p)).toEqual(d.point(p));
    figure.cyclicOrder('w', ...vertices);
    for (const [arm, p] of [
      ['a', 'P_1'],
      ['b', 'P_2'],
      ['c', 'P_4'],
      ['e', 'P_5'],
    ] as const) {
      figure.onLine(arm, 'X');
      figure.onLine(arm, p);
    }
  }
  const xy = (name: string) => {
    const { x, y } = d.point(name);
    return { x, y };
  };
  const marks = [...d.figure.evaluation.values.values()].filter((v) => v.kind === 'angle_mark');
  for (const [from, to] of [
    ['P_1', 'P_2'],
    ['P_4', 'P_5'],
  ] as const)
    expect(marks).toContainEqual(
      expect.objectContaining({ b: xy('X'), from: xy(from), to: xy(to) }),
    );
  expect(d.figure.doc.claims).toHaveLength(0);
});

check('mapmo-2026-p1', (d) => {
  d.onCircle('ω_1', 'A', 'B', 'D');
  d.onCircle('ω_2', 'A', 'B', 'X', 'Y');
  d.equidistant('O', 'A', 'B', 'D');
  d.tangent('ω_2', 'O', 'X');
  d.reflection('C', 'B', 'O', 'X');
  d.collinear('A', 'D', 'Y');
  d.collinear('C', 'D', 'Z');
  d.perpendicular('Y', 'Z', 'C', 'D');
  d.equal('Y', 'B', 'Y', 'Z');
});
