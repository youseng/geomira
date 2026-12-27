/** ADR-0316. Exercise every generated size after editing its geometric inputs. */
import { expect, it } from 'vitest';
import { trial } from './contest-cases';

const sizes = [3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 16, 20, 24, 32];

it.each([2, ...sizes])('China TST 2023 P1 closes the last angle for n = %i', (n) => {
  const id = 'chinatst-2023-p1--size-' + String(n);
  const d = trial(id, { P: 0.47, A_1: 31 });
  const v = (j: number) => 'A_' + String((j % (2 * n)) + 1);
  const vertices = Array.from({ length: 2 * n }, (_, j) => v(j));
  d.cyclicOrder('ω', ...vertices);
  let balance = 1;
  const winding = Math.sign(d.side('A_1', 'A_2', 'P'));
  expect(Math.abs(winding)).toBe(1);
  for (let j = 0; j < 2 * n; j++) {
    const a = v(j),
      b = v(j + 1);
    expect(Math.sign(d.side(a, b, 'P'))).toBe(winding);
    d.equalAngles('P', a, b, 'P', 'A_1', 'A_2');
    if (j % 2 === 0) balance *= d.length(a, b) / d.length(b, v(j + 2));
  }
  expect(balance).toBeCloseTo(1, 7);
});

it.each(sizes)('Iran TST 2016 P11 keeps the two regular %i-gons unequal', (n) => {
  const id = 'irantst-2016-p11--size-' + String(n);
  const d = trial(id, { A: '(-4.2,0.5)', "A'": '(3,0.11)' });
  for (const suffix of ['', "'"]) {
    const v = (i: number) => 'P_' + String((i % n) + 1) + suffix;
    for (let j = 0; j < n; j++) {
      d.equal(v(0), v(1), v(j), v(j + 1));
      d.degrees(v(j), 'O' + suffix, v(j + 1), 360 / n);
      expect(d.sameSide(v(j), v(j + 1), 'A' + suffix, 'O' + suffix)).toBe(true);
    }
  }
  d.smaller("P_1'", "P_2'", 'P_1', 'P_2');
});

it.each(sizes)(
  'USA TSTST 2018 P9 normalizes an edited %i-gon and translates all vertices equally',
  (n) => {
    const id = 'tstst-2018-p9--size-' + String(n);
    const d = trial(id, { U_1: '(2.92,1.24)', θ: 217 });
    const vertex = (j: number) => 'A_' + String((j % n) + 1);
    let twiceArea = 0;
    for (let j = 0; j < n; j++) {
      const a = vertex(j),
        b = vertex(j + 1);
      const { x, y } = d.vector(a, a + "'");
      expect(x).toBeCloseTo(d.vector('A_1', "A_1'").x, 9);
      expect(y).toBeCloseTo(d.vector('A_1', "A_1'").y, 9);
      d.lengthIs(a, a + "'", 0.01);
      twiceArea += d.side('A_1', a, b);
    }
    expect(Math.abs(twiceArea)).toBeCloseTo(2, 8);
  },
);
