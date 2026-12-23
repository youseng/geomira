/** The floating selection bar never covers a drawn point (ADR-0275). */
import { createRegistry } from '@geomira/kernel/registry';
import { parsePortable } from '@geomira/lang/portable';
import { layout } from '@geomira/scene/display';
import fc from 'fast-check';
import { describe, expect, it } from 'vitest';
import { figureOf } from '../src/figure';
import { barScene, placeBar, type BarScene } from '../src/selbar-place';

const canvas = { width: 800, height: 600 };
const bar = { width: 320, height: 40 };
const registry = createRegistry();

const inside = (at: { x: number; y: number }, b = bar) =>
  at.x >= 0 && at.y >= 0 && at.x + b.width <= canvas.width && at.y + b.height <= canvas.height;
const covered = (at: { x: number; y: number }, p: { x: number; y: number }, b = bar) =>
  p.x >= at.x && p.x <= at.x + b.width && p.y >= at.y && p.y <= at.y + b.height;

function sceneOf(source: string, names: readonly string[]): BarScene {
  const { doc } = parsePortable(`@version 1\n${source}\n`, registry);
  const { scene } = figureOf(doc, registry);
  const ids = doc.objects.filter((o) => names.includes(o.name)).map((o) => o.id);
  const viewport = { cx: 0, cy: 0, zoom: 50 };
  return barScene(layout(scene, { viewport, size: canvas }), ids);
}

describe('placeBar', () => {
  it('law: inside the canvas and over no point, or no place at all', () => {
    const at = fc.record({
      x: fc.integer({ min: 0, max: 800 }),
      y: fc.integer({ min: 0, max: 600 }),
    });
    fc.assert(
      fc.property(fc.array(at, { minLength: 1, maxLength: 25 }), fc.nat(3), (points, k) => {
        const chosen = points.slice(0, k + 1);
        const xs = chosen.map((p) => p.x);
        const ys = chosen.map((p) => p.y);
        const box = {
          left: Math.min(...xs),
          right: Math.max(...xs),
          top: Math.min(...ys),
          bottom: Math.max(...ys),
        };
        const place = placeBar({ box, points, strokes: [] }, bar, canvas);
        if (place === null) return true;
        return inside(place) && !points.some((p) => covered(place, p));
      }),
      { numRuns: 500 },
    );
  });

  it('is beside a point, and stays when a button changes its size a little', () => {
    const s = sceneOf('A = (0, 0)', ['A']);
    const at = placeBar(s, bar, canvas);
    if (at === null) throw new Error('expected a place');
    expect(Math.min(Math.abs(at.y - 300), Math.abs(at.y + bar.height - 300))).toBeLessThan(60);
    expect(placeBar(s, { width: 330, height: 42 }, canvas, at)).toEqual(at);
  });

  it('moves away when the larger bar would cover a point', () => {
    const s = sceneOf('A = (0, 0)\nB = (4, 1)', ['A']);
    const at = placeBar(s, bar, canvas);
    const tall = { width: 420, height: 120 };
    const next = placeBar(s, tall, canvas, at);
    if (next !== null) for (const p of s.points) expect(covered(next, p, tall)).toBe(false);
  });

  it('prefers the side with fewer strokes under it', () => {
    const s = sceneOf(
      'A = (0, 0)\nB = (2, -3)\nC = (-2, -3)\na = segment(A, B)\nb = segment(A, C)',
      ['A'],
    );
    expect((placeBar(s, bar, canvas)?.y ?? 0) + bar.height).toBeLessThan(300);
  });

  it('gives no place for nothing drawn on the canvas, or a canvas smaller than the bar', () => {
    expect(placeBar(sceneOf('A = (900, 0)', ['A']), bar, canvas)).toBeNull();
    expect(placeBar(sceneOf('A = (0, 0)', []), bar, canvas)).toBeNull();
    expect(placeBar(sceneOf('A = (0, 0)', ['A']), bar, { width: 300, height: 600 })).toBeNull();
  });
});
