/** ADR-0316. Finite illustrations preserve their structural hypotheses as controls move. */
import { expect, it } from 'vitest';
import { trial } from './contest-cases';

type Drawing = ReturnType<typeof trial>;
function reading(d: Drawing, name: string) {
  const object = d.figure.doc.objects.find((o) => o.name === name);
  const value = object && d.figure.evaluation.values.get(object.id);
  if (value?.kind !== 'number') throw new Error('Missing reading ' + name);
  return value.v;
}

function area(d: Drawing, vertices: string[]) {
  let sum = 0;
  for (const [index, name] of vertices.entries()) {
    const next = vertices[(index + 1) % vertices.length];
    if (!next) throw new Error('Expected another vertex');
    const a = d.point(name),
      b = d.point(next);
    sum += a.x * b.y - b.x * a.y;
  }
  return Math.abs(sum) / 2;
}

it('China TST 2021 P12 translates and turns the equilateral cover at any positive scale', () => {
  const id = 'chinatst-2021-p12';
  const d = trial(id, { T: '(0.11,-0.13)', P: '(0.6,1)' });
  d.equidistant('T', 'P', 'Q', 'R');
  d.equal('P', 'Q', 'Q', 'R');
  d.equal('Q', 'R', 'R', 'P');
  expect(d.length('P', 'Q')).toBeLessThan(2.8);
  const inside = trial(id, { T: '(0.01,0.01)', P: '(0.02,2.2)' });
  for (const v of 'ABC') {
    inside.convex(['P', 'Q', 'R'], v);
    expect(reading(inside, 'excess' + v)).toBeCloseTo(0, 8);
  }
  expect(Math.max(...['A', 'B', 'C'].map((v) => reading(d, 'excess' + v)))).toBeGreaterThan(0.1);
});

it('China TST 2021 P23 normalizes a free convex pentagon and reflects it about an exterior center', () => {
  const d = trial('chinatst-2021-p23', {
    U: '(2,0)',
    V: '(2,1)',
    W: '(1.2,2)',
    X: '(0,1)',
    M: '(-2,-2)',
  });
  d.convex(['A', 'B', 'C', 'D', 'E']);
  expect(area(d, ['A', 'B', 'C', 'D', 'E'])).toBeCloseTo(1, 8);
  for (const p of 'ABCDE') d.midpoint('M', p, p + "'");
  d.convex(['A', 'B', 'C', 'D', 'E'].map((p) => p + "'"));
  expect(reading(d, 'orderGap')).toBeGreaterThan(0);
});

it('China TST 2021 P23 checks the sample hull in either orientation and at a change of order', () => {
  const id = 'chinatst-2021-p23';
  const hull = ['E', 'A', "D'", "E'", "A'", 'D'];
  for (const d of [trial(id), trial(id, { M: '(1.36,0.55)' })]) {
    for (const x of ['B', 'C', "B'", "C'"]) d.convex(hull, x);
    expect(reading(d, 'orderGap')).toBeCloseTo(0, 8);
    expect(reading(d, 'sampleArea')).toBeCloseTo(area(d, hull), 8);
  }
  for (const sign of ['', '-']) {
    const shape = { V: `(1,${sign}1/2)`, W: `(1/2,${sign}5/4)`, X: `(0,${sign}1)` };
    const boundary = trial(id, { ...shape, M: `(5/8,${sign}9/16)` });
    boundary.midpoint('B', "D'", "E'");
    boundary.midpoint("B'", 'D', 'E');
    expect(reading(boundary, 'orderGap')).toBeCloseTo(0, 8);
    expect(reading(boundary, 'sampleArea')).toBeCloseTo(1.5, 8);

    const outside = trial(id, { ...shape, M: `(5/8,${sign}23/40)` });
    expect(outside.sameSide("D'", "E'", 'B', 'M')).toBe(false);
    expect(reading(outside, 'orderGap')).toBeGreaterThan(0);
  }
});

it('China TST 2021 P23 covers both hull orders of a unit triangle', () => {
  const id = 'chinatst-2021-p23--triangle';
  for (const [M, h] of [
    ['(2/3,1/3)', 2],
    ['(0,0)', 4],
  ] as const) {
    const d = trial(id, { M });
    expect(area(d, ['A', 'B', 'C'])).toBeCloseTo(1, 8);
    expect(reading(d, 'hull')).toBeCloseTo(h, 8);
  }
});

it('China TST 2021 P23 includes a centrally symmetric unit polygon', () => {
  const id = 'chinatst-2021-p23--parallelogram';
  const d = trial(id, { M: '(0.5,0.5)' });
  expect(area(d, ['A', 'B', 'C', 'D'])).toBeCloseTo(1, 8);
  expect(reading(d, 'hull')).toBeCloseTo(1, 8);
  const k = trial(id, { M: '(0,0)' });
  expect(reading(k, 'hull')).toBeCloseTo(3, 8);
});

it('China TST 2023 P1 closes the six chords even at the center', () => {
  const id = 'chinatst-2023-p1',
    count = 6;
  for (const P of [0, 0.37, 0.76]) {
    const d = trial(id, { P, A_1: 23 });
    const v = (i: number) => 'A_' + String((i % count) + 1);
    const vertices = Array.from({ length: count }, (_, i) => v(i));
    d.convex(vertices, 'P');
    d.cyclicOrder('ω', ...vertices);
    expect(d.length('O', 'P') / d.circle('ω').radius).toBeCloseTo(P, 8);
    let odd = 1,
      even = 1;
    for (let i = 0; i < count; i++) {
      d.equalAngles('P', v(i), v(i + 1), 'P', v(0), v(1));
      if (i % 2) even *= d.length(v(i), v(i + 1));
      else odd *= d.length(v(i), v(i + 1));
    }
    expect(even / odd).toBeCloseTo(1, 8);
  }
});

it('China TST 2023 P15 tests an arbitrary off-diagonal point in both boundary orders', () => {
  const id = 'chinatst-2023-p15--free-point';
  const opening = trial(id);
  for (const p of 'ABCD') {
    opening.ordered(p, 'P', p + "'");
    expect(reading(opening, 'k_' + p)).toBeCloseTo(16, 7);
  }
  for (const P of ['(0.28,0.47)', '(0.74,0.57)']) {
    const d = trial(id, { A: '(0,1)', B: '(0,0)', C: '(1,0)', D: '(1,1)', P });
    d.convex(['A', 'B', 'C', 'D'], 'P');
    for (const p of 'ABCD') {
      d.ordered(p, 'P', p + "'");
      const { x, y } = d.point(p + "'");
      expect(Math.min(Math.abs(x), Math.abs(1 - x), Math.abs(y), Math.abs(1 - y))).toBeCloseTo(
        0,
        7,
      );
    }
    expect(Math.abs(reading(d, 'k_A') - reading(d, 'k_B'))).toBeGreaterThan(0.001);
  }
});

it.each([
  ['chinatst-2024-p6', 'ABCDEF', 'PQRU', 'XYZW', 15],
  ['chinatst-2024-p6--triangle-square', 'ABCD', 'PQR', 'XYZ', 15],
] as const)(
  '%s separates the unit polygon from the translated smaller polygon',
  (id, outer, unit, target, angle) => {
    const d = trial(id, { J: 1.3, H: '(-0.86,0.04)', K: '(-0.79,0.08)', P: 29, X: 49 });
    d.lengthIs('P', 'Q', 1);
    d.lengthIs('X', 'Y', Math.cos((angle * Math.PI) / 180));
    for (const v of unit) d.convex(Array.from(outer), v);
    for (const v of target) {
      d.convex(Array.from(outer), v + "'");
      const before = d.vector('V', v),
        after = d.vector('K', v + "'");
      expect(before.x).toBeCloseTo(after.x, 8);
      expect(before.y).toBeCloseTo(after.y, 8);
    }
    expect(reading(d, 'given')).toBeCloseTo(0, 8);
    expect(reading(d, 'trial')).toBeCloseTo(0, 8);
    const outside = trial(id, { K: '(1,2)' });
    expect(reading(outside, 'trial')).toBeGreaterThan(0.1);
  },
);

it('USA TSTST 2018 P9 permits a nonconvex polygon with a disconnected overlap', () => {
  const d = trial('tstst-2018-p9--notched-polygon', { θ: 90 });
  const vertices = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'];
  expect(area(d, vertices)).toBeCloseTo(1, 8);
  expect(
    area(
      d,
      vertices.map((p) => p + "'"),
    ),
  ).toBeCloseTo(1, 8);
  for (const p of vertices) d.lengthIs(p, p + "'", 0.01);
  expect(d.side('A', 'B', 'C') * d.side('D', 'E', 'F')).toBeLessThan(0);
  expect(d.point("A'").y).toBeGreaterThan(d.point('E').y);
});

it('Iran TST 2016 P11 keeps two independently movable points inside the pentagons', () => {
  const id = 'irantst-2016-p11',
    n = 5;
  const d = trial(id, { A: '(-4.2,0.5)', "A'": '(3,0.11)' });
  for (const suffix of ['', "'"]) {
    const vertices = Array.from({ length: n }, (_, i) => 'P_' + String(i + 1) + suffix);
    d.convex(vertices, 'A' + suffix);
    d.equidistant('O' + suffix, 'P_1' + suffix, ...vertices);
    d.degrees('P_1' + suffix, 'O' + suffix, 'P_2' + suffix, 360 / n);
  }
  d.smaller("P_1'", "P_2'", 'P_1', 'P_2');
});
