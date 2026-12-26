import { expect } from 'vitest';
import { setLayerVisible } from '../src/figure';
import { registry } from './helpers';
import { check } from './regional-geometry';

check('igo-2023-e1', (d) => {
  function visiblePolygon(name: string, vertices: string[], fig = d.figure) {
    const shape = fig.scene.primitives.find((p) => p.name === name)?.shape;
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
      d.equal(v, next, 'B', 'C');
      d.degrees(v, next, after, angle);
    }
  }

  regular('t_1', ['B', 'C', 'G'], 60);
  regular('t_2', ['B', 'G', 'H'], 60);
  regular('h_1', ['G', 'H', 'M', 'R', 'S', 'K'], 120);
  regular('h_2', ['G', 'C', 'E', 'F', 'Q', 'K'], 120);
  regular('s_1', ['M', 'R', 'V', 'A'], 90);
  regular('s_2', ['F', 'Q', 'D', 'W'], 90);

  // The two faces along every common edge lie on opposite sides.
  expect(d.sameSide('B', 'G', 'C', 'H')).toBe(false);
  expect(d.sameSide('C', 'G', 'B', 'E')).toBe(false);
  expect(d.sameSide('G', 'H', 'B', 'M')).toBe(false);
  expect(d.sameSide('G', 'K', 'H', 'Q')).toBe(false);
  expect(d.sameSide('M', 'R', 'H', 'A')).toBe(false);
  expect(d.sameSide('F', 'Q', 'E', 'D')).toBe(false);

  d.ordered('B', 'H', 'M');
  d.ordered('G', 'M', 'A');
  d.ordered('G', 'Q', 'D');
  d.equal('B', 'M', 'C', 'Q');
  d.degrees('A', 'M', 'B', 150);
  d.degrees('D', 'Q', 'C', 150);
  d.degrees('B', 'G', 'A', 90);
  d.degrees('C', 'G', 'D', 90);
  d.equal('G', 'A', 'G', 'D');
  // Page 6 of the 10th IGO booklet. A is at the upper left of the first square,
  // B is at the top, and the vertical side BG is shared by the two triangles.
  expect(d.point('A').x).toBeLessThan(d.point('B').x);
  expect(d.point('A').y).toBeCloseTo(d.point('G').y, 7);
  expect(d.point('B').x).toBeCloseTo(d.point('G').x, 7);
  expect(d.point('B').y).toBeGreaterThan(d.point('C').y);
  expect(d.point('C').x).toBeGreaterThan(d.point('B').x);
  expect(d.point('D').y).toBeLessThan(d.point('R').y);
  expect(d.figure.scene.primitives.filter((p) => p.shape.kind === 'polygon')).toHaveLength(6);
  expect(d.figure.scene.primitives.find((p) => p.name === 'q')).toBeUndefined();
  const layer = d.figure.doc.layers.find((l) => l.name === 'outline');
  if (!layer) throw new Error('Missing outline layer');
  expect(d.figure.doc.views.map((v) => [v.name, v.layerVisibility[layer.id]])).toEqual([
    ['mosaic', false],
    ['quadrilateral', true],
  ]);
  const revealed = setLayerVisible(d.figure, registry, layer.id, true);
  visiblePolygon('q', ['A', 'B', 'C', 'D'], revealed);
  expect(revealed.scene.primitives.filter((p) => p.shape.kind === 'polygon')).toHaveLength(7);
  d.convex(['A', 'B', 'C', 'D']);
  d.parallel('B', 'C', 'D', 'A');
  d.equal('B', 'A', 'C', 'D');
  d.smaller('B', 'C', 'D', 'A');
});
