/** ADR-0316. Verify the visible extent independently of the construction's truth value. */
import { expect, it } from 'vitest';
import { copies, trial } from './contest-cases';

type Drawing = ReturnType<typeof trial>;

function visibleLine(d: Drawing, name: string, ...points: string[]) {
  const line = d.line(name);
  expect(line.lo).toBeNull();
  expect(line.hi).toBeNull();
  expect(d.figure.scene.primitives.some((s) => s.name === name && s.shape.kind === 'line')).toBe(
    true,
  );
  for (const point of points) {
    const p = d.point(point);
    const area = (p.x - line.p.x) * line.d.y - (p.y - line.p.y) * line.d.x;
    expect(area).toBeCloseTo(0, 7);
  }
}

it('ISL 2015 G3 draws both lines through their meeting on the semicircle', () => {
  const d = trial('isl-2015-g3');
  visibleLine(d, 's_2', 'A', 'D');
  visibleLine(d, 's_5', 'C', 'Q');
  const B = d.point('B');
  const { p, d: v } = d.line('s_2');
  // The foot from B is the second point of AD on the circle with diameter BD.
  const t = ((B.x - p.x) * v.x + (B.y - p.y) * v.y) / (v.x * v.x + v.y * v.y);
  expect(t).toBeGreaterThan(1);
  const q = d.line('s_5');
  expect((p.x + t * v.x - q.p.x) * q.d.y - (p.y + t * v.y - q.p.y) * q.d.x).toBeCloseTo(0, 7);
});

it.each([...copies('isl-2022-g5'), 'isl-2022-g5--direction'])(
  '%s draws each supporting line past both cuts',
  (id) => {
    const d = trial(id);
    visibleLine(d, 's_a', 'B', 'C', 'X_1', 'X_2');
    visibleLine(d, 's_b', 'C', 'A', 'Y_1', 'Y_2');
    visibleLine(d, 's_c', 'A', 'B', 'Z_1', 'Z_2');
  },
);

it.each(copies('isl-2023-g6'))('%s shows both secants all the way to their second cuts', (id) => {
  const d = trial(id);
  visibleLine(d, 'a_0', 'M', 'P', 'I', 'K');
  visibleLine(d, 'b_0', 'N', 'Q', 'J', 'K');
});

function fourCells(d: Drawing) {
  d.convex(['A', 'B', 'C', 'D']);
  d.ordered('P', 'O', 'R');
  d.ordered('Q', 'O', 'S');
  for (const [name, region] of Object.entries({ u: 'APOS', v: 'BQOP', w: 'CROQ', z: 'DSOR' })) {
    const vertices = Array.from(region);
    d.convex(vertices);
    d.tangentSides(d.circle(name), vertices);
  }
}

it.each([...copies('isl-2015-g7'), 'isl-2015-g7--angles'])(
  'keeps the four incircles and tests the third line independently in %s',
  (id) => {
    const d = trial(id);
    fourCells(d);
    d.collinear('P', 'Q', 'T');
    d.collinear('R', 'S', 'T');
    d.collinear('A', 'C', 'T');
    if (!id.startsWith('walk-')) {
      expect(d.figure.scene.primitives.some((s) => s.name === 'T')).toBe(true);
    }
  },
);

it.each([56, 72, 95])('ISL 2015 G7 also permits parallel lines with crossing angle %i', (θ) => {
  const d = trial('isl-2015-g7--parallel', { θ });
  fourCells(d);
  d.midpoint('O', 'U', 'W');
  expect(d.length('O', 'V')).not.toBeCloseTo(d.length('O', 'Z'), 7);
  d.parallel('P', 'Q', 'R', 'S');
  d.parallel('P', 'Q', 'A', 'C');
});
