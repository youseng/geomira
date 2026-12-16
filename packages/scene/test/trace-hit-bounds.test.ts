import { expect, it } from 'vitest';
import { sceneBounds } from '../src/bounds';
import { layout } from '../src/display';
import { hitTest } from '../src/hit';
import type { Scene, Shape } from '../src/types';
import { fitViewport, toScreen } from '../src/viewport';
import { Doc } from './helpers/docs';

const view = { viewport: { cx: 0, cy: 0, zoom: 50 }, size: { width: 800, height: 600 } };

function traceScene(shape: Extract<Shape, { kind: 'trace' }>): Scene {
  const base = new Doc().point('T', 0, 0).scene();
  return { ...base, primitives: base.primitives.map((p) => ({ ...p, shape })) };
}

it('a trace with isolated positions and a stroke snaps to whichever is nearest', () => {
  const scene = traceScene({
    kind: 'trace',
    paths: [
      [{ x: 0, y: 0 }],
      [
        { x: 1, y: 0 },
        { x: 2, y: 0 },
      ],
      [{ x: 4, y: 0 }],
    ],
  });
  const display = layout(scene, view);
  for (const x of [1.8, 0, 4, 1.2]) {
    const hit = hitTest(display, toScreen(view, { x, y: 0.04 }));
    expect(hit.virtual).toMatchObject({ kind: 'on', world: { x, y: 0 } });
  }
  expect(hitTest(display, toScreen(view, { x: 3, y: 0 })).hits).toEqual([]);
});

it.each([0, 0.1, -1.999, 1.99, -2])(
  'fit keeps the original diagram legible near an intersection pole at x=%s',
  (x) => {
    const t = new Doc().point('A', -2, 0).point('B', 2, 0).point('F', x, 1);
    t.add('P', t.call('on', t.call('segment', 'A', 'B'), 0.25));
    t.point('Q', 1, 0).point('R', 1, 1);
    t.add('X', t.call('intersect', t.call('line', 'P', 'F'), t.call('line', 'Q', 'R')));
    t.add('h', t.call('trace', 'X', 'P'));
    const scene = t.scene();
    const shape = scene.primitives.find((p) => p.name === 'h')?.shape;
    if (shape?.kind !== 'trace') throw new Error('No trace');
    expect(shape.paths.length).toBeGreaterThan(x === -2 ? 0 : 1);
    const bounds = sceneBounds(scene);
    const viewport = fitViewport(bounds, view.size, 40);
    expect(viewport.zoom * 4).toBeGreaterThan(100);
    expect(bounds?.maxY).toBeGreaterThanOrEqual(1);
    expect(bounds?.minY).toBeLessThan(0);
    // Fit only affects framing. The actual trace still extends past the canvas.
    expect(shape.paths.flat().some((q) => Math.abs(q.y) > 1000)).toBe(true);
  },
);

it('still fits the whole finite circle when the driver and defining points are hidden', () => {
  const t = new Doc().point('O', 0, 0).point('A', 4, 0).point('B', 1000, 20);
  t.add('P', t.call('on', t.call('circle', 'O', 'A'), 45));
  t.add('M', t.call('midpoint', 'B', 'P'));
  t.add('h', t.call('trace', 'M', 'P'));
  for (const name of ['O', 'A', 'B', 'P', 'M']) t.style(name, { hidden: true });
  expect(sceneBounds(t.scene())).toEqual({ minX: 498, maxX: 502, minY: 8, maxY: 12 });
});

it('keeps separated short runs and finite extrema even when refinement hit its budget', () => {
  const circle = Array.from({ length: 65 }, (_, i) => ({
    t: i / 64,
    x: 700 + 15 * Math.cos((i * Math.PI) / 32),
    y: 100 + 15 * Math.sin((i * Math.PI) / 32),
  }));
  const scene = traceScene({
    kind: 'trace',
    truncated: true,
    paths: [
      circle,
      [{ x: -8, y: -6 }],
      [
        { x: 3, y: 0 },
        { x: 4, y: 1 },
      ],
    ],
  });
  expect(sceneBounds(scene)).toEqual({ minX: -8, maxX: 715, minY: -6, maxY: 115 });
});
