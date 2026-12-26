import { readFileSync } from 'node:fs';
import { expect, it } from 'vitest';
import { presentScene, questionAt, startPresent } from '@geomira/editor/present';
import { createEditor } from '@geomira/editor/state';
import { viewPreviews } from '@geomira/editor/views';
import { evalContextFor } from '@geomira/kernel/context';
import { evaluate } from '@geomira/kernel/evaluate';
import { half, vAdd, vCross, vDot, vScale, vSub } from '@geomira/kernel/geom';
import type { Vec } from '@geomira/kernel/value';
import { parsePortable, printPortable } from '@geomira/lang/portable';
import { abs, compare, neg, sign, sub, ZERO, type Rational } from '@geomira/num/rational';
import { RationalField as Q } from '@geomira/num/rational-field';
import { registry } from './helpers';

const lessons = [
  'lesson-01-reflection',
  'lesson-02-nine-point-circle',
  'lesson-03-euler-line',
  'lesson-04-simson-line',
  'lesson-05-miquel-point',
  'lesson-06-radical-axes',
] as const;

function load(i: number, replace: Record<string, string> = {}) {
  const id = lessons[i];
  if (!id) throw new Error('Unknown lesson');
  const url = new URL('../../../examples/lessons/' + id + '.geo', import.meta.url);
  let text = readFileSync(url, 'utf8');
  for (const [name, def] of Object.entries(replace)) {
    const pattern = new RegExp('^' + name + ' = [^\\[\\n]+', 'mu');
    expect(text).toMatch(pattern);
    text = text.replace(pattern, name + ' = ' + def + ' ');
  }
  const { doc, diagnostics } = parsePortable(text, registry);
  expect(diagnostics).toEqual([]);
  if (!Object.keys(replace).length) expect(printPortable(doc)).toBe(text);
  return doc;
}

it('opens each editable figure on its first question and alternates asking with revealing', () => {
  for (const [i, id] of lessons.entries()) {
    const doc = load(i);
    const state = createEditor(doc, { registry });
    expect(startPresent(state).step).toBe(0);
    expect(doc.views.length).toBeGreaterThanOrEqual(4);
    expect(doc.views.length).toBeLessThanOrEqual(8);
    expect(doc.claims).toEqual([]);
    const previews = viewPreviews(state);
    for (const [j, view] of doc.views.entries()) {
      expect(view.note, id).toMatch(/drag/iu);
      expect(previews[j]?.warnings, id).toEqual([]);
      expect(previews[j]?.question.trim(), id).toMatch(/\?$/u);
      const ids = (at: number) => previews[at]?.scene.primitives.map((p) => p.id);
      if (j % 2 === 0) {
        expect(view.ask, id).toBeTruthy();
        if (j) expect(ids(j), id).toEqual(ids(j - 1));
      } else {
        expect(view.ask, id).toBeUndefined();
        expect(questionAt(doc, j), id).toBe(doc.views[j - 1]?.ask);
        expect(ids(j), id).not.toEqual(ids(j - 1));
      }
    }
    for (const value of state.values.values.values())
      expect(['undefined', 'inexact', 'ideal_point'], id).not.toContain(value.kind);
  }
});

it('asks before the circle, before the two matching marks and before the angle at A', () => {
  const doc = load(0);
  const state = createEditor(doc, { registry });
  expect(doc.views.map((v) => v.ask)).toEqual([
    'Where does H′ lie as A moves?',
    undefined,
    'Why? Which angles does the reflection make equal?',
    undefined,
    'How is ∠BHC related to ∠BAC?',
    undefined,
  ]);
  const names = (i: number) => presentScene(state, i).primitives.map((p) => p.name);
  const base = names(0);
  expect(base).toEqual(expect.arrayContaining(['A', 'B', 'C', 'H', 'R', 'abc', 'be', 'cf', 'ah']));
  expect(base).not.toContain('w');
  for (let i = 0; i < 6; i++) {
    const visible = names(i);
    expect(visible.includes('w')).toBe(i > 0);
    for (const mark of ['ar', 'atH', 'br', 'cr']) expect(visible.includes(mark)).toBe(i >= 3);
    for (const mark of ['atA', 'sqE', 'sqF']) expect(visible.includes(mark)).toBe(i === 5);
  }
  expect(doc.views.at(-1)?.note).toMatch(/acute.*B or C.*obtuse/u);
});

type Point = Vec<Rational>;

function exact(i: number, replace: Record<string, string> = {}) {
  const doc = load(i, replace);
  const c = evalContextFor(doc);
  if (!c.ok) throw new Error('Invalid lesson scale');
  const { values } = evaluate(doc, registry, Q, c.ctx);
  function value(name: string) {
    const result = values.get(doc.objects.find((o) => o.name === name)?.id ?? -1);
    if (!result) throw new Error('Missing ' + name);
    return result;
  }
  function point(name: string) {
    const p = value(name);
    if (p.kind !== 'point') throw new Error('Expected point ' + name);
    return p;
  }
  function line(name: string) {
    const l = value(name);
    if (l.kind !== 'line') throw new Error('Expected line ' + name);
    return l;
  }
  function power(name: string, p: Point) {
    const circle = value(name);
    if (circle.kind !== 'circle') throw new Error('Expected circle ' + name);
    const d = vSub(Q, p, circle.c);
    return sub(vDot(Q, d, d), circle.r2);
  }
  const from = (a: string, b: string) => vSub(Q, point(b), point(a));
  const midpoint = (a: string, b: string) => vScale(Q, vAdd(Q, point(a), point(b)), half(Q));
  function foot(p: string, d: string, a: string, b: string) {
    expect(vCross(Q, from(a, b), from(a, d))).toEqual(ZERO);
    expect(vDot(Q, from(p, d), from(a, b))).toEqual(ZERO);
  }
  function orthocentre() {
    for (const [a, b, c] of [
      ['A', 'B', 'C'],
      ['B', 'C', 'A'],
      ['C', 'A', 'B'],
    ] as const) {
      expect(vDot(Q, from(a, 'H'), from(b, c))).toEqual(ZERO);
    }
  }
  const cot = (v: string) =>
    Q.div(vDot(Q, from(v, 'B'), from(v, 'C')), abs(vCross(Q, from(v, 'B'), from(v, 'C'))));
  return { value, point, line, power, from, midpoint, foot, orthocentre, cot };
}

// Cotangent distinguishes supplementary from equal *ordinary* angles and requires
// only rational arithmetic. A zero cross product would fail the division.
it('checks the reflection and the change of angle roles when B or C is obtuse over Q', () => {
  for (const a of [null, '(-2, 12)', '(2, 14)', '(-13, 12)', '(13, 14)']) {
    const { value, power, point, from, foot, midpoint, cot, orthocentre } = exact(
      0,
      a ? { A: a } : {},
    );
    orthocentre();
    for (const p of ['A', 'B', 'C', 'R']) expect(power('w', point(p))).toEqual(ZERO);
    expect(point('D')).toMatchObject(midpoint('H', 'R'));
    foot('H', 'D', 'B', 'C');
    foot('B', 'E', 'C', 'A');
    foot('C', 'F', 'A', 'B');
    for (const [name, vertex] of [
      ['ar', 'R'],
      ['atH', 'H'],
      ['atA', 'A'],
    ] as const) {
      const { x, y } = point(vertex);
      expect(value(name)).toMatchObject({ kind: 'angle_mark', b: { x, y }, right: false });
    }
    const acute = ['B', 'C'].every(
      (v) => sign(vDot(Q, from(v, 'A'), from(v, v === 'B' ? 'C' : 'B'))) === 1,
    );
    expect(sign(cot('A'))).toBe(1);
    expect(cot('H')).toEqual(cot('R'));
    expect(cot('H')).toEqual(acute ? neg(cot('A')) : cot('A'));
  }
});

it('raising A changes its circumcircle and shrinks the angle at A while enlarging the angle at H', () => {
  const before = exact(0);
  const above = exact(0, { A: '(-37/10, 15)' });
  for (const vertex of ['B', 'C']) expect(above.point(vertex)).toEqual(before.point(vertex));
  expect(above.value('w')).not.toEqual(before.value('w'));
  expect(compare(above.cot('A'), before.cot('A'))).toBe(1);
  expect(compare(above.cot('H'), before.cot('H'))).toBe(-1);
  expect(above.cot('H')).toEqual(above.cot('R'));
  expect(above.power('w', above.point('R'))).toEqual(ZERO);
});

it('keeps all three families on the nine-point circle as A moves, exactly over Q', () => {
  for (const a of [null, '(-2, 7)', '(1, 8)', '(3, 7)']) {
    const { power, point, midpoint, foot, from } = exact(1, a ? { A: a } : {});
    expect(point('M_a')).toEqual(exact(1).point('M_a'));
    for (const [u, v, w, side, d, x] of [
      ['A', 'B', 'C', 'M_a', 'D', 'X'],
      ['B', 'C', 'A', 'M_b', 'E', 'Y'],
      ['C', 'A', 'B', 'M_c', 'F', 'Z'],
    ] as const) {
      expect(point(side)).toMatchObject(midpoint(v, w));
      expect(point(x)).toMatchObject(midpoint(u, 'H'));
      foot(u, d, v, w);
      expect(vCross(Q, from(u, d), from(u, 'H'))).toEqual(ZERO);
      for (const p of [side, x, d]) expect(power('ν', point(p))).toEqual(ZERO);
    }
  }
});

it('checks three equal directed steps from O through G to H over Q', () => {
  for (const a of [null, '(-3, 8)', '(3, 7)', '(1, 3)']) {
    const { from, line, point, orthocentre } = exact(2, a ? { A: a } : {});
    orthocentre();
    const radius2 = (v: string) => vDot(Q, from('O', v), from('O', v));
    expect(radius2('A')).toEqual(radius2('B'));
    expect(radius2('A')).toEqual(radius2('C'));
    expect(vAdd(Q, vAdd(Q, from('G', 'A'), from('G', 'B')), from('G', 'C'))).toEqual({
      x: ZERO,
      y: ZERO,
    });
    expect(from('O', 'G')).toEqual(from('G', 'T'));
    expect(from('O', 'G')).toEqual(from('T', 'H'));
    const e = line('e');
    for (const p of ['O', 'G', 'H']) expect(vCross(Q, e.d, vSub(Q, point(p), e.p))).toEqual(ZERO);
  }
});

it('keeps all three feet on the Simson line as P slides over Q', () => {
  for (const p of [null, 'on(ω, 1, 2)', 'on(ω, -2, 1)', 'on(ω, 4, 1)']) {
    const { power, point, foot, line } = exact(3, p ? { P: p } : {});
    for (const p of ['P', 'A', 'B', 'C']) expect(power('ω', point(p))).toEqual(ZERO);
    foot('P', 'D', 'B', 'C');
    foot('P', 'E', 'C', 'A');
    foot('P', 'F', 'A', 'B');
    const s = line('s');
    for (const d of ['D', 'E', 'F']) expect(vCross(Q, s.d, vSub(Q, point(d), s.p))).toEqual(ZERO);
  }
});

it('keeps the second intersection on all three Miquel circles when D, E or F moves over Q', () => {
  for (const placement of [{}, { D: 'on(a, 3/5)' }, { E: 'on(b, 3/4)' }, { F: 'on(c, 1/4)' }]) {
    const { point, power, from } = exact(4, placement);
    for (const [a, b, p] of [
      ['B', 'C', 'D'],
      ['C', 'A', 'E'],
      ['A', 'B', 'F'],
    ] as const) {
      expect(vCross(Q, from(a, b), from(a, p))).toEqual(ZERO);
      expect(sign(vDot(Q, from(p, a), from(p, b)))).toBe(-1);
    }
    expect(point('M')).not.toEqual(point('F'));
    for (const [circle, points] of [
      ['u', 'AEFM'],
      ['v', 'BFDM'],
      ['w', 'CDEM'],
    ] as const)
      for (const p of points) expect(power(circle, point(p))).toEqual(ZERO);
  }
});

it('starts with a common chord for the first two circles and X outside all three', () => {
  const { line, point, power, from } = exact(5);
  const { p, d } = line('r12');
  // The foot lies inside both circles. Equal power on this perpendicular
  // gives two common intersections, one on each side of PQ.
  expect(vCross(Q, from('P', 'Q'), vSub(Q, p, point('P')))).toEqual(ZERO);
  expect(vDot(Q, d, from('P', 'Q'))).toEqual(ZERO);
  expect(power('c1', p)).toEqual(power('c2', p));
  expect(sign(power('c1', p))).toBe(-1);
  for (const circle of ['c1', 'c2', 'c3']) expect(sign(power(circle, point('X')))).toBe(1);
});

it('checks perpendicular axes and a common equal-power point over Q', () => {
  for (const r of [null, '(1, 5)', '(4, 6)', '(5, -4)']) {
    const { line, power, point, from, value } = exact(5, r ? { R: r } : {});
    const x = point('X');
    const start = exact(5);
    for (const name of ['c1', 'c2', 'r12']) expect(value(name)).toEqual(start.value(name));
    if (r) expect(x).not.toEqual(start.point('X'));
    for (const [axis, a, b, u, v] of [
      ['r12', 'P', 'Q', 'c1', 'c2'],
      ['r13', 'P', 'R', 'c1', 'c3'],
      ['r23', 'Q', 'R', 'c2', 'c3'],
    ] as const) {
      const { p, d } = line(axis);
      expect(vDot(Q, from(a, b), d)).toEqual(ZERO);
      expect(vCross(Q, d, vSub(Q, x, p))).toEqual(ZERO);
      for (const q of [x, p, vAdd(Q, p, d)]) expect(power(u, q)).toEqual(power(v, q));
    }
  }
});
