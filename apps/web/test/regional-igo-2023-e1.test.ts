import { expect } from 'vitest';
import { check } from './regional-geometry';

check('igo-2023-e1', (d) => {
  function visiblePolygon(name: string, vertices: string[]) {
    const shape = d.figure.scene.primitives.find((p) => p.name === name)?.shape;
    if (shape?.kind !== 'polygon') throw new Error('Missing polygon ' + name);
    expect(shape.pts).toEqual(
      vertices.map((v) => {
        const { x, y } = d.point(v);
        return { x, y };
      }),
    );
  }

  function regular(name: string, vertices: string[], angle: number) {
    visiblePolygon(name, vertices);
    d.convex(vertices);
    const cycle = [...vertices, ...vertices];
    for (const [i, v] of vertices.entries()) {
      const next = cycle[i + 1],
        after = cycle[i + 2];
      if (!next || !after) throw new Error('Missing polygon vertex');
      d.equal(v, next, 'A', 'B');
      d.degrees(v, next, after, angle);
    }
  }

  regular('t_1', ['A', 'B', 'G'], 60);
  regular('t_2', ['A', 'G', 'H'], 60);
  regular('h_1', ['G', 'H', 'M', 'R', 'S', 'K'], 120);
  regular('h_2', ['G', 'B', 'E', 'F', 'Q', 'K'], 120);
  regular('s_1', ['M', 'R', 'V', 'D'], 90);
  regular('s_2', ['F', 'Q', 'C', 'W'], 90);

  // The two faces along every common edge lie on opposite sides.
  expect(d.sameSide('A', 'G', 'B', 'H')).toBe(false);
  expect(d.sameSide('B', 'G', 'A', 'E')).toBe(false);
  expect(d.sameSide('G', 'H', 'A', 'M')).toBe(false);
  expect(d.sameSide('G', 'K', 'H', 'Q')).toBe(false);
  expect(d.sameSide('M', 'R', 'H', 'D')).toBe(false);
  expect(d.sameSide('F', 'Q', 'E', 'C')).toBe(false);

  d.ordered('A', 'H', 'M');
  d.ordered('G', 'M', 'D');
  d.ordered('G', 'Q', 'C');
  d.equal('A', 'M', 'B', 'Q');
  d.degrees('D', 'M', 'A', 150);
  d.degrees('C', 'Q', 'B', 150);
  d.degrees('A', 'G', 'D', 90);
  d.degrees('B', 'G', 'C', 90);
  d.equal('G', 'D', 'G', 'C');
  visiblePolygon('q', ['A', 'B', 'C', 'D']);
  d.convex(['A', 'B', 'C', 'D']);
  d.parallel('A', 'B', 'C', 'D');
  d.equal('A', 'D', 'B', 'C');
  d.smaller('A', 'B', 'C', 'D');
});
