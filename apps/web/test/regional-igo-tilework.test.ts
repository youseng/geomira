import { expect } from 'vitest';
import { check } from './regional-geometry';

type Vertex = { x: number; y: number };

function distances(vertices: readonly Vertex[]) {
  const n = vertices.length;
  return vertices.map((a, i) => {
    const b = vertices[(i + 1) % n],
      c = vertices[(i + 2) % n];
    if (!b || !c) throw new Error('Incomplete tile');
    const ux = b.x - a.x,
      uy = b.y - a.y,
      vx = c.x - b.x,
      vy = c.y - b.y;
    const turn = (Math.atan2(ux * vy - uy * vx, ux * vx + uy * vy) * 180) / Math.PI;
    return { side: Math.hypot(ux, uy), turn };
  });
}

check('igo-2025-e1', (d) => {
  const patterns = new Set<string>();
  const marks: number[] = [];
  let questions = 0;
  for (const { shape } of d.figure.scene.primitives) {
    if (shape.kind === 'text' && shape.text === '?') questions++;
    if (shape.kind === 'circle' && shape.arc) {
      const high = shape.c.y > d.point('C').y;
      const v = d.point(high ? 'B' : 'D');
      expect(shape.c.x).toBeCloseTo(v.x, 9);
      expect(shape.c.y).toBeCloseTo(v.y, 9);
      const measure = ((shape.arc.to - shape.arc.from) * 180) / Math.PI;
      expect((measure + 360) % 360).toBeCloseTo(
        high ? d.angle('A', 'B', 'C') : d.angle('C', 'D', 'E'),
        8,
      );
      marks.push(high ? 2 : 1);
    }
    if (shape.kind !== 'polygon') continue;
    const sides = distances(shape.pts);
    const orientation = Math.sign(sides.reduce((n, s) => n + s.turn, 0));
    const angles = sides.map(({ side, turn }) => {
      expect(side).toBeCloseTo(d.length('A', 'B'), 8);
      const angle = 180 - orientation * turn;
      expect(angle).toBeCloseTo(Math.round(angle), 8);
      return Math.round(angle);
    });
    patterns.add(angles.sort((a, b) => a - b).join(' '));
  }
  expect(marks.sort((a, b) => a - b)).toEqual([1, 2, 2]);
  expect(questions).toBe(2);
  expect(patterns).toEqual(
    new Set([
      '72 72 108 108',
      '108 108 108 108 108',
      '72 72 144 144 144 144',
      '72 72 72 72 216 216',
      '144 144 144 144 144 144 144 144 144 144',
    ]),
  );
});
