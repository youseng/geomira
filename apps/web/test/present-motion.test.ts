import { describe, expect, it } from 'vitest';
import { layout } from '@geomira/scene/display';
import type { DisplayItem } from '@geomira/scene/types';
import { loadFigure } from '../src/figure';
import { transition } from '../src/present/motion';
import { registry } from './helpers';

function drawing(source: string, zoom = 20) {
  return layout(loadFigure(source, registry).scene, {
    viewport: { cx: 0, cy: 0, zoom },
    size: { width: 800, height: 450 },
  });
}

function pointX(item: DisplayItem | undefined) {
  const path = item?.paths[0];
  if (path?.kind !== 'dot') throw new Error('Expected a dot');
  return path.c.x;
}

describe('Presentation motion', () => {
  it('fades an entering object and its label over 250 ms and a leaving one over 150 ms', () => {
    const a = drawing('A=(0,0)\nB=(1,1)');
    const b = drawing('A=(0,0)');
    const at = transition(a, b, 75);
    const id = a.items.find((i) => i.name === 'B')?.id;
    expect(at.items.find((i) => i.id === id)?.style.opacity).toBeCloseTo(0.5);
    expect(at.labels.find((l) => l.id === id)?.opacity).toBeCloseTo(0.5);
    expect(transition(a, b, 150).items.some((i) => i.id === id)).toBe(false);
    const midway = transition(b, a, 125);
    expect(midway.items.find((i) => i.id === id)?.style.opacity).toBeCloseTo(0.5);
    expect(midway.labels.find((l) => l.id === id)?.opacity).toBeCloseTo(0.5);
    expect(transition(b, a, 250)).toBe(a);
  });

  it('eases a reset and a camera change in the paths, labels and polygon fill, preserving inputs', () => {
    const f = (x: number, zoom: number) =>
      drawing(
        `A=(${String(x)},0)\nB=(0,1)\nC=(3,5)\np=polygon(A,B,C) [color=red]\nc=circle(A,B)`,
        zoom,
      );
    const a = f(0, 20),
      b = f(4, 30);
    const saved = JSON.stringify([a, b]);
    const mid = transition(a, b, 125);
    const x = pointX(mid.items.find((i) => i.name === 'A'));
    expect(x).toBeGreaterThan(460);
    expect(x).toBeLessThan(520);
    expect(mid.labels.find((l) => l.text === 'A')?.anchor.x).toBeCloseTo(x);
    expect(mid.items.find((i) => i.name === 'p')?.fill?.[0]?.x).toBeCloseTo(x);
    const circle = mid.items.find((i) => i.name === 'c')?.paths[0];
    expect(circle?.kind === 'arc' && circle.c.x).toBe(x);
    expect(JSON.stringify([a, b])).toEqual(saved);
  });

  it('never animates an undefined point to or from an invented location', () => {
    const figure = (y: number) =>
      drawing(`A=(0,0)\nB=(1,0)\nC=(2,${String(y)})\nH=orthocenter(A,B,C)`);
    const a = figure(1),
      b = figure(0);
    const object = (d: ReturnType<typeof drawing>) => d.items.find((i) => i.name === 'H');
    expect(object(b)).toBeUndefined();
    for (const frame of [transition(a, b, 75), transition(b, a, 125)]) {
      expect(pointX(object(frame))).toBe(pointX(object(a)));
      expect(object(frame)?.style.opacity).toBeCloseTo(0.5);
    }
  });
});
