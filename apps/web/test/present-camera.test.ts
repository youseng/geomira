import { readFileSync } from 'node:fs';
import fc from 'fast-check';
import { describe, expect, it } from 'vitest';
import { createEditor } from '@geomira/editor/state';
import { presentScene } from '@geomira/editor/present';
import { parse } from '@geomira/lang/parse';
import { layout } from '@geomira/scene/display';
import { toScreen, worldRect } from '@geomira/scene/viewport';
import { registry } from './helpers';
import {
  boardScale,
  paperSize,
  sharedFraming,
  stepFraming,
  stableDisplay,
  fitDrawing,
} from '../src/present/camera';

const six = readFileSync(new URL('../e2e/fixtures/present-six.geo', import.meta.url), 'utf8');
function editor(text: string) {
  const r = parse(text, registry);
  expect(r.diagnostics.filter((d) => d.severity === 'error')).toEqual([]);
  return createEditor(r.doc, { registry });
}

const lesson = editor(six);
const size = { width: 800, height: 450 };

describe('Board framing and labels', () => {
  it('enlarges all drawing dimensions by the same logical factor', () => {
    for (const [width, height, scale] of [
      [1280, 720, 1.6],
      [1024, 768, 1.28],
      [390, 664, 1],
      [3840, 2160, 3],
    ] as const) {
      for (const k of [0.85, 1, 1.25, 1.5] as const) {
        const s = boardScale({ width, height }, k);
        expect(s).toBeCloseTo(scale * k);
        const paper = paperSize({ width, height }, s);
        expect(paper.width * s).toBeCloseTo(width);
        expect(paper.height * s).toBeCloseTo(height);
      }
    }
  });

  it('preserves the world rectangle on every aspect ratio and keeps legacy zoom', () => {
    const state = editor(`@view saved [layers=main] [viewport=-2,5,28] [frame=836,616]
@view old [layers=main] [viewport=-2,5,28]`);
    const original = worldRect(
      { viewport: { cx: -2, cy: 5, zoom: 28 }, size: { width: 836, height: 616 } },
      0,
    );
    fc.assert(
      fc.property(
        fc.integer({ min: 200, max: 7000 }),
        fc.integer({ min: 200, max: 4000 }),
        (width, height) => {
          const paper = paperSize({ width, height }, boardScale({ width, height }, 1));
          const shared = sharedFraming(state, paper);
          const { viewport } = stepFraming(state, 0, paper, shared);
          expect(viewport).toMatchObject({ cx: -2, cy: 5 });
          const bounds = worldRect({ viewport, size: paper }, 0);
          expect(bounds.minX).toBeLessThanOrEqual(original.minX + 1e-10);
          expect(bounds.minY).toBeLessThanOrEqual(original.minY + 1e-10);
          expect(bounds.maxX).toBeGreaterThanOrEqual(original.maxX - 1e-10);
          expect(bounds.maxY).toBeGreaterThanOrEqual(original.maxY - 1e-10);
          expect(stepFraming(state, 1, paper, shared).viewport).toEqual({
            cx: -2,
            cy: 5,
            zoom: 28,
          });
        },
      ),
    );
  });

  it('fits the union of unframed views, excluding later framed or never shown layers', () => {
    const state = editor(`@layer more
@layer framed
@layer secret
@view first [layers=main]
@view next [layers=main,more]
@view detail [layers=framed] [viewport=500,0,1]
A = (0, 0)
B = (8, 0) [layers=more]
F = (500, 0) [layers=framed]
S = (-1000, -1000) [layers=secret]`);
    const shared = sharedFraming(state, size);
    expect(shared.cx).toBe(4);
    expect(shared.cy).toBe(0);
    expect(stepFraming(state, 0, size, shared).viewport).toEqual(shared);
    expect(stepFraming(state, 1, size, shared).viewport).toEqual(shared);
    const p = toScreen({ viewport: shared, size }, { x: 8, y: 0 });
    expect(p.x).toBeGreaterThan(700);
    expect(p.x).toBeLessThan(780);
  });

  it('enlarges the visible area on reaching a displaced point, with a one-third floor and Fit', () => {
    const distant = (y: number) =>
      editor(`@view first [layers=main] [viewport=0,0,40]\nA=(0,${String(y)})\nB=(0,0)`);
    const shared = sharedFraming(lesson, size);
    const inside = stepFraming(distant(7), 0, size, shared);
    expect(inside.needsFit).toBe(false);
    expect(inside.viewport.zoom).toBeLessThan(40);
    expect(toScreen({ size, viewport: inside.viewport }, { x: 0, y: 7 }).y).toBeGreaterThan(20);
    const far = distant(500);
    const clamped = stepFraming(far, 0, size, shared);
    expect(clamped.viewport.zoom).toBeCloseTo(40 / 3);
    expect(clamped.needsFit).toBe(true);
    const fit = fitDrawing(presentScene(far, 0), size);
    expect(toScreen({ size, viewport: fit }, { x: 0, y: 500 }).y).toBeGreaterThan(20);
  });

  it('does not move a label or disclose a later mark when an object is revealed', () => {
    const shared = sharedFraming(lesson, size);
    const union = presentScene(lesson, 'all');
    const view = { size, viewport: shared };
    const all = layout(union, view);
    const reflection = all.labels.find((l) => l.text === 'H′');
    expect(reflection).toBeDefined();
    for (let i = 0; i < 6; i++) {
      expect(stepFraming(lesson, i, size, shared).viewport).toEqual(shared);
      const scene = presentScene(lesson, i);
      const ordinary = layout(scene, view);
      const frame = stableDisplay(scene, all, view);
      expect(frame.items).toEqual(ordinary.items);
      expect(frame.labels.map((l) => l.id)).toEqual(ordinary.labels.map((l) => l.id));
      expect(frame.labels.find((l) => l.text === 'H′')).toEqual(reflection);
      expect(frame.items.filter((item) => item.kind === 'angle_mark')).toHaveLength(
        [1, 1, 1, 3, 3, 6][i] ?? -1,
      );
    }
  });

  it('never returns unavailable reasons or off-screen notices in the projected display', () => {
    const state = editor('A=(0,0)\nB=(1,0)\nll=line(A,A)');
    const scene = presentScene(state, 0);
    const frame = stableDisplay(scene, null, { size, viewport: { cx: 0, cy: 0, zoom: 0 } });
    expect(frame.problem).toBeNull();
    expect(frame.undrawable).toEqual([]);
    expect(frame.items).toEqual([]);
  });
});
