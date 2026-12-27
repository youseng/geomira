/** Check what is actually drawn, even when the intersections evaluate correctly. */
import { expect, it } from 'vitest';
import { FIT_MARGIN, viewportFor, WIDE_FIT_MARGIN } from '../src/figure';
import { copies, trial } from './contest-cases';

function inFrame(d: ReturnType<typeof trial>, x: number, y: number) {
  for (const size of [
    { width: 720, height: 480, margin: WIDE_FIT_MARGIN },
    { width: 360, height: 566, margin: FIT_MARGIN },
  ]) {
    const { cx, cy, zoom } = viewportFor(d.figure, size, size.margin);
    expect(Math.abs(x - cx) * zoom).toBeLessThan(size.width / 2 - 10);
    expect(Math.abs(y - cy) * zoom).toBeLessThan(size.height / 2 - 10);
  }
}

function drawnThrough(d: ReturnType<typeof trial>, ...names: string[]) {
  const reaches = d.figure.scene.primitives.some(({ shape, style }) => {
    if (shape.kind !== 'line' || shape.outside || style.opacity === 0) return false;
    const { p, u, lo, hi } = shape;
    return names.every((name) => {
      const point = d.point(name);
      const x = point.x - p.x,
        y = point.y - p.y;
      const t = x * u.x + y * u.y;
      return (
        Math.abs(x * u.y - y * u.x) < 1e-7 &&
        (lo === null || t >= lo - 1e-7) &&
        (hi === null || t <= hi + 1e-7)
      );
    });
  });
  expect(reaches, names.join('–')).toBe(true);
}

it.each([...copies('isl-2012-g1'), ...copies('imo-2012-p1')])(
  '%s extends both pairs of construction lines to F and G',
  (id) => {
    for (const d of [trial(id), trial(id, { A: '(1, 5)' })]) {
      drawnThrough(d, 'L', 'M', 'F');
      drawnThrough(d, 'J', 'B', 'F');
      drawnThrough(d, 'K', 'M', 'G');
      drawnThrough(d, 'J', 'C', 'G');
      d.midpoint('M', 'S', 'T');
    }
  },
);

it.each(['imo-2021-p3', 'isl-2021-g7'])('%s puts the common point in the opening frame', (id) => {
  for (const d of [trial(id), trial(id, { D: 0.61 })]) {
    expect(
      d.figure.scene.primitives.some(({ name, shape }) => name === 'T' && shape.kind === 'point'),
    ).toBe(true);
    inFrame(d, d.point('T').x, d.point('T').y);
    drawnThrough(d, 'B', 'C', 'T');
    drawnThrough(d, 'E', 'F', 'T');
    drawnThrough(d, 'O_1', 'O_2', 'T');
  }
});

it.each(copies('isl-2011-g5'))(
  '%s frames the finite crossing and still accepts parallel lines',
  (id) => {
    const d = trial(id);
    // T = A + t(E - A) lies on BD when the oriented area BDT vanishes.
    const a = d.side('B', 'D', 'A');
    const t = a / (a - d.side('B', 'D', 'E'));
    const start = d.point('A'),
      v = d.vector('A', 'E');
    inFrame(d, start.x + t * v.x, start.y + t * v.y);
    expect((1 - t) * d.side('K', 'P', 'A') + t * d.side('K', 'P', 'E')).toBeCloseTo(0, 7);

    // A scalene triangle with angle ACB = 60° has no finite T.
    const height = (4 + Math.sqrt(52)) / Math.sqrt(3);
    const parallel = trial(id, { C: '(-2, ' + String(height) + ')' });
    expect(parallel.figure.scene.unavailable).toEqual([]);
    parallel.parallel('A', 'E', 'B', 'D');
    parallel.parallel('A', 'E', 'K', 'P');
  },
);

it.each(copies('isl-2011-g6'))('%s draws CI past K to I', (id) => {
  for (const d of [trial(id), trial(id, { A: 1.1 })]) {
    drawnThrough(d, 'C', 'K', 'I');
    d.incenter('I', 'K', 'A', 'B');
  }
});

it.each(copies('isl-2011-g7'))('%s draws the line EO through K', (id) => {
  const radius = id.startsWith('walk-') ? 'radiusPoint' : 'U';
  for (const d of [trial(id), trial(id, { [radius]: 0.86 })]) {
    drawnThrough(d, 'E', 'O', 'K');
    d.perpendicular('B', 'K', 'D', 'F');
    d.equal('D', 'J', 'D', 'L');
  }
});

it.each(['imo-2023-p6', 'isl-2023-g8'])('%s shows both common circle intersections', (id) => {
  for (const d of [trial(id), trial(id, { B_1: 0.21 })]) {
    expect(d.length('U', 'V')).toBeGreaterThan(1e-7);
    for (const point of ['U', 'V']) {
      expect(
        d.figure.scene.primitives.some(
          ({ name, shape }) => name === point && shape.kind === 'point',
        ),
      ).toBe(true);
      inFrame(d, d.point(point).x, d.point(point).y);
    }
    for (const circle of ['a', 'b', 'c']) d.onCircle(circle, 'U', 'V');
  }
});
