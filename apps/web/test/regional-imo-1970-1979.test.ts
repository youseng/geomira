import { expect } from 'vitest';
import { createEditor } from '@geomira/editor/state';
import { dragEdit } from '@geomira/editor/drag-edit';
import { figureOf } from '../src/figure';
import { registry } from './helpers';
import { diagram } from './imo-geometry';
import { check } from './regional-geometry';

check('imo-1970-p1', (d) => {
  d.convex(['A', 'B', 'C']);
  d.ordered('A', 'M', 'B');
  for (const [u, v, i, j, p, s, a, b] of [
    ['u', 'v', 'I', 'J', 'R', 'Q', 'A', 'B'],
    ['u_1', 'v_1', 'I_1', 'J_1', 'R_1', 'Q_1', 'A', 'M'],
    ['u_2', 'v_2', 'I_2', 'J_2', 'R_2', 'Q_2', 'B', 'M'],
  ] as const) {
    d.incenter(i, a, b, 'C');
    d.onCircle(u, p);
    d.onCircle(v, s);
    expect(d.circle(u).center).toMatchObject({ x: d.point(i).x, y: d.point(i).y });
    expect(d.circle(v).center).toMatchObject({ x: d.point(j).x, y: d.point(j).y });
    expect(d.sameSide(a, b, j, 'C')).toBe(false);
    expect(d.sameSide('C', a, j, b)).toBe(true);
    expect(d.sameSide('C', b, j, a)).toBe(true);
    for (const circle of [u, v]) {
      d.tangent(circle, a, b);
      d.tangent(circle, a, 'C');
      d.tangent(circle, b, 'C');
    }
  }
  const ratio = (u: string, v: string) => d.circle(u).radius / d.circle(v).radius;
  expect(ratio('u_1', 'v_1') * ratio('u_2', 'v_2')).toBeCloseTo(ratio('u', 'v'), 8);
});

check('imo-1973-p1', (d) => {
  d.onLine('g', 'O');
  d.onLine('g', 'T');
  const points = ['P_1', 'P_2', 'P_3', 'P_4', 'P_5'];
  const sum = { x: 0, y: 0 };
  for (const p of points) {
    d.lengthIs('O', p, 1);
    expect(d.sameSide('O', 'T', p, 'P_1')).toBe(true);
    const v = d.vector('O', p);
    sum.x += v.x;
    sum.y += v.y;
  }
  expect(Math.hypot(sum.x, sum.y)).toBeGreaterThanOrEqual(1);
});

check('imo-1973-p4', (d) => {
  d.convex(['A', 'B', 'C']);
  d.equal('A', 'B', 'B', 'C');
  d.equal('A', 'B', 'C', 'A');
  d.ordered('B', 'H', 'C');
  d.perpendicular('A', 'H', 'B', 'C');
  d.midpoint('R', 'A', 'H');
  d.onCircle('k', 'R');
  expect(d.circle('k').center).toMatchObject({ x: d.point('A').x, y: d.point('A').y });
  expect(d.circle('k').radius * 2).toBeCloseTo(d.length('A', 'H'), 8);
});

check('imo-1974-p2', (d) => {
  d.convex(['A', 'B', 'C']);
  d.ordered('A', 'D', 'B');
  expect(d.length('C', 'D') ** 2).toBeCloseTo(d.length('A', 'D') * d.length('D', 'B'), 8);
  const a = (d.angle('B', 'A', 'C') * Math.PI) / 180,
    b = (d.angle('A', 'B', 'C') * Math.PI) / 180,
    c = (d.angle('B', 'C', 'A') * Math.PI) / 180;
  expect(Math.sin(a) * Math.sin(b)).toBeLessThanOrEqual(Math.sin(c / 2) ** 2);
});

check('imo-1975-p3', (d) => {
  d.convex(['A', 'B', 'C']);
  expect(d.sameSide('A', 'B', 'R', 'C')).toBe(false);
  expect(d.sameSide('B', 'C', 'P', 'A')).toBe(false);
  expect(d.sameSide('C', 'A', 'Q', 'B')).toBe(false);
  d.degrees('C', 'B', 'P', 45);
  d.degrees('C', 'A', 'Q', 45);
  d.degrees('B', 'C', 'P', 30);
  d.degrees('A', 'C', 'Q', 30);
  d.degrees('A', 'B', 'R', 15);
  d.degrees('B', 'A', 'R', 15);
  d.degrees('Q', 'R', 'P', 90);
  d.equal('Q', 'R', 'R', 'P');
});

check('imo-1976-p1', (d) => {
  d.convex(['A', 'B', 'C', 'D']);
  const twiceArea = d.side('A', 'B', 'C') + d.side('A', 'C', 'D');
  expect(Math.abs(twiceArea) / 2).toBeCloseTo(32, 8);
  expect(d.length('A', 'B') + d.length('C', 'D') + d.length('A', 'C')).toBeCloseTo(16, 8);
  expect(d.length('B', 'D')).toBeGreaterThan(0);
});

check('imo-1977-p1', (d) => {
  d.convex(['A', 'B', 'C', 'D']);
  d.equal('A', 'B', 'B', 'C');
  d.equal('B', 'C', 'C', 'D');
  d.equal('C', 'D', 'D', 'A');
  d.perpendicular('A', 'B', 'B', 'C');
  for (const [a, b, v] of [
    ['A', 'B', 'K'],
    ['B', 'C', 'L'],
    ['C', 'D', 'M'],
    ['D', 'A', 'N'],
  ] as const) {
    d.convex(['A', 'B', 'C', 'D'], v);
    d.equal(a, b, b, v);
    d.equal(a, b, v, a);
  }
  d.midpoint('P_1', 'C', 'M');
  d.midpoint('P_2', 'N', 'K');
  d.midpoint('P_3', 'C', 'L');
  d.midpoint('P_4', 'D', 'N');
  d.midpoint('P_5', 'K', 'L');
  d.midpoint('P_6', 'D', 'M');
  d.midpoint('P_7', 'A', 'K');
  d.midpoint('P_8', 'L', 'M');
  d.midpoint('P_9', 'A', 'N');
  d.midpoint('P_10', 'B', 'L');
  d.midpoint('P_11', 'M', 'N');
  d.midpoint('P_12', 'B', 'K');
  const points = Array.from({ length: 12 }, (_, i) => 'P_' + String(i + 1));
  d.convex(points);
  for (const [i, p] of points.entries()) {
    const q = points[(i + 1) % 12],
      r = points[(i + 2) % 12];
    if (!q || !r) throw new Error('Missing midpoint');
    d.equal(p, q, 'P_1', 'P_2');
    d.degrees(p, q, r, 150);
  }
});

check('imo-1978-p4', (d) => {
  d.convex(['A', 'B', 'C']);
  d.equal('A', 'B', 'A', 'C');
  d.onCircle('k', 'A', 'B', 'C');
  d.onCircle('u', 'P', 'Q');
  d.ordered('A', 'P', 'B');
  d.ordered('A', 'Q', 'C');
  d.contacts('k', 'u', true);
  d.tangent('u', 'A', 'B');
  d.tangent('u', 'A', 'C');
  expect(d.circle('k').radius).toBeGreaterThan(d.circle('u').radius);
  expect(d.circle('u').center).toMatchObject({ x: d.point('J').x, y: d.point('J').y });
  d.perpendicular('J', 'P', 'A', 'B');
  d.perpendicular('J', 'Q', 'A', 'C');
  d.midpoint('I', 'P', 'Q');
  d.incenter('I', 'A', 'B', 'C');
  d.tangent('v', 'A', 'B');
  d.tangent('v', 'A', 'C');
  d.tangent('v', 'B', 'C');
});

check('imo-1979-p3', (d) => {
  d.onCircle('u', 'A', 'X');
  d.onCircle('v', 'A', 'Y');
  const a = d.point('A'),
    c = d.circle('u'),
    e = d.circle('v');
  const offset = { x: e.center.x - c.center.x, y: e.center.y - c.center.y };
  const separation = Math.hypot(offset.x, offset.y);
  expect(separation).toBeGreaterThan(Math.abs(e.radius - c.radius));
  expect(separation).toBeLessThan(e.radius + c.radius);
  // The reflection of A in the perpendicular bisector of the centers is fixed.
  const scale = (e.radius ** 2 - c.radius ** 2) / separation ** 2;
  const fixed = { x: a.x + scale * offset.x, y: a.y + scale * offset.y };
  const env = { registry };
  const initial = createEditor(d.figure.doc, env);
  const x = initial.doc.objects.find((o) => o.name === 'X');
  if (!x) throw new Error('Missing moving point');
  const drag = dragEdit(initial, { kind: 'dragStart', id: x.id }, env);
  if (!drag.ok) throw new Error(drag.reason);
  let state = drag.state;
  for (const step of [0, 1, 2, 3, 4, 5, 6, 7, 8]) {
    const angle = (step * Math.PI) / 4;
    const turn = (center: typeof c.center) => ({
      x: center.x + (a.x - center.x) * Math.cos(angle) - (a.y - center.y) * Math.sin(angle),
      y: center.y + (a.x - center.x) * Math.sin(angle) + (a.y - center.y) * Math.cos(angle),
    });
    const move = dragEdit(state, { kind: 'dragMove', to: turn(c.center) }, env);
    if (!move.ok) throw new Error(move.reason);
    state = move.state;
    const f = diagram('IMO 1979 P3', figureOf(state.doc, registry));
    for (const [name, circle] of [
      ['X', c],
      ['Y', e],
    ] as const) {
      const expected = turn(circle.center);
      expect(f.point(name).x).toBeCloseTo(expected.x, 8);
      expect(f.point(name).y).toBeCloseTo(expected.y, 8);
    }
    const distance = (p: string) => Math.hypot(f.point(p).x - fixed.x, f.point(p).y - fixed.y);
    expect(distance('X')).toBeCloseTo(distance('Y'), 8);
  }
  expect(dragEdit(state, { kind: 'dragEnd' }, env).ok).toBe(true);
});
