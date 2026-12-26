import { describe, expect, it } from 'vitest';
import fc from 'fast-check';
import { createEditor } from '@geomira/editor/state';
import { presentScene } from '@geomira/editor/present';
import { parse } from '@geomira/lang/parse';
import { layout } from '@geomira/scene/display';
import { toScreen, toWorld } from '@geomira/scene/viewport';
import { registry } from './helpers';
import { FOCUS_OPACITY, projectGhost, withTeaching } from '../src/present/teaching-paint';
import { laserFrame, nextSample, type LaserSample } from '../src/present/laser';
import { boardScale, paperSize } from '../src/present/camera';
import { focusObject } from '../src/present/teaching-input';

const source = `@layer next
@layer faint [opacity=0.5]
@view first [layers=main,faint] [note="NOT_FOR_THE_BOARD"]
@view last [layers=main,next]
A = (-2,0)
B = (2,0)
C = (0,2) [layers=faint]
p = polygon(A,B,C) [color=green]
d = dist(A,B) [show]
answer = circle(A,B) [layers=next]
x = text(A, "Label on A") [box]
y = text(B, "Text")
claim AB = AB
@stroke "#00ff00" 6 -1 -1 1 -1`;
const result = parse(source, registry);
const state = createEditor(result.doc, { registry });
const view = { size: { width: 800, height: 450 }, viewport: { cx: 0, cy: 0, zoom: 50 } };
const display = layout(presentScene(state, 0, true), view);
const item = (name: string) => {
  const obj = display.items.find((i) => i.name === name);
  if (!obj) throw new Error('Missing ' + name);
  return obj;
};
const sample = {
  width: 3,
  color: '#c72537',
  points: [
    { x: -1, y: 0 },
    { x: 1, y: 1 },
  ],
};

describe('Temporary board marks', () => {
  it('uses only the current view’s thin outlines from the earlier drawing, without fills or labels', () => {
    expect(result.diagnostics.filter((d) => d.severity === 'error')).toEqual([]);
    const first = projectGhost(state, 0, view);
    const last = projectGhost(state, 1, view);
    const outlines = first.flatMap((i) => i.paths);
    expect(outlines.length).toBeGreaterThan(0);
    expect(first.every((i) => !i.fill && !i.region && !i.name && i.style.width === 1)).toBe(true);
    expect(outlines.some((p) => p.kind === 'dot')).toBe(false);
    expect(outlines.some((p) => p.kind === 'arc' && p.r === 200)).toBe(false);
    expect(last.flatMap((i) => i.paths).some((p) => p.kind === 'arc' && p.r === 200)).toBe(true);
    for (const items of [first, last]) {
      expect(JSON.stringify(items)).not.toMatch(
        /Text|Label on A|NOT_FOR_THE_BOARD|answer|#00ff00/u,
      );
      expect(
        items.some(
          (i) => i.kind === 'text' || i.kind === 'distance' || i.kind === 'ink' || i.claimMark,
        ),
      ).toBe(false);
    }
  });

  it('dims every non-target and its label relative to the layer, including saved and temporary ink', () => {
    const a = item('A'),
      p = item('p');
    const ghost = projectGhost(state, 0, view);
    const raw = JSON.stringify({ display, ghost });
    const focus = [a.id, p.id];
    const picture = withTeaching(display, [sample], focus, ghost);
    const dimmed = picture.display;
    // Dim the whole layer once, so overlapping objects never accumulate opacity.
    expect(FOCUS_OPACITY).toBe(0.2);
    expect(dimmed.items.slice(0, ghost.length)).toEqual(ghost);
    expect(dimmed.items.slice(ghost.length, -1)).toEqual(
      display.items.filter((i) => !focus.includes(i.id)),
    );
    expect(dimmed.items.at(-1)?.style).toMatchObject({ opacity: 1, color: sample.color });
    expect(dimmed.labels).toEqual(display.labels.filter((l) => !focus.includes(l.id)));
    expect(picture.foreground?.items).toEqual(display.items.filter((i) => focus.includes(i.id)));
    expect(picture.foreground?.labels).toEqual(display.labels.filter((l) => focus.includes(l.id)));
    expect(picture.boxes.map((l) => l.opacity)).toEqual(
      display.labels.filter((l) => l.box).map((l) => l.opacity * 0.2),
    );
    expect(picture.foreground?.items).toContain(a);
    expect(picture.foreground?.items).toContain(p);
    expect(JSON.stringify({ display, ghost })).toBe(raw);
    const clean = withTeaching(display, [], [], []);
    expect(clean.display).toBe(display);
    expect(clean.foreground).toBeNull();
  });

  it('anchors each pen sample through any pan, aspect ratio and board enlargement with a single logical width', () => {
    fc.assert(
      fc.property(
        fc.integer({ min: 320, max: 3840 }),
        fc.integer({ min: 320, max: 2160 }),
        fc.integer({ min: 10, max: 100 }),
        fc.integer({ min: -1, max: 1 }),
        (width, height, zoom, cx) => {
          const css = { width, height };
          const scale = boardScale(css, 1);
          const current = { size: paperSize(css, scale), viewport: { cx, cy: -cx, zoom } };
          const point = toWorld(view, { x: 400, y: 225 });
          const stroke = { ...sample, points: [point] };
          const painted = withTeaching(
            { ...display, view: current },
            [stroke],
            [],
            [],
          ).display.items.at(-1);
          expect(painted?.style.width).toBe(3);
          expect(painted?.paths).toEqual([{ kind: 'dot', c: toScreen(current, point), r: 1.5 }]);
        },
      ),
    );
  });

  it('uses the actual dot, edge, polygon interior and measured labels for focus, ignoring ink', () => {
    const at = (x: number, y: number) => focusObject(display, toScreen(view, { x, y }));
    expect(at(-2, 0)).toBe(item('A').id);
    expect(at(0, 0)).toBe(item('p').id);
    expect(at(0, 1)).toBe(item('p').id);
    expect(at(0, -1)).toBeUndefined();
    const dist = display.labels.find((l) => l.id === item('d').id);
    if (!dist) throw new Error('No distance label');
    expect(focusObject(display, dist.at)).toBe(item('d').id);
    expect(focusObject(display, { x: NaN, y: 5 })).toBeUndefined();
  });

  it('bounds the tail on rapid motion and keeps a stationary dot without changing an earlier frame', () => {
    let points: readonly LaserSample[] = [];
    for (let x = 0; x < 100; x++) points = nextSample(points, { x, y: 2 }, 0);
    expect(points.length).toBeLessThanOrEqual(24);
    const before = laserFrame(points, 0);
    const during = laserFrame(points, 80);
    expect(before.at(-1)).toEqual({ x: 99, y: 2, opacity: 1 });
    expect(during.at(-1)).toEqual(before.at(-1));
    expect(during[0]?.opacity).toBeLessThan(before[0]?.opacity ?? 0);
    expect(during[0]?.opacity).toBeGreaterThan(0);
    expect(laserFrame(points, 500)).toEqual([{ x: 99, y: 2, opacity: 1 }]);
    expect(laserFrame([], 0)).toEqual([]);
    expect(before[0]?.opacity).toBe(1);
  });
});
