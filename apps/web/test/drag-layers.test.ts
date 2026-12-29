import { expect, it } from 'vitest';
import { layout } from '@geomira/scene/display';
import { stableRanges } from '../src/drag-layers';
import { loadFigure, movePoint, viewportFor } from '../src/figure';
import { stressText } from '../src/stress';
import { registry } from './helpers';

it('only reuses stable spans at the same drawing depth in a moving figure', () => {
  const figure = loadFigure(stressText(300), registry);
  const size = { width: 836, height: 578 };
  const view = { size, viewport: viewportFor(figure, size) };
  const first = layout(figure.scene, view).items;
  const next = layout(movePoint(figure, registry, 1, -3.9, -2.3).scene, view).items;
  const spans = stableRanges(first, next);
  const cached = spans.flatMap(([start, end]) => next.slice(start, end));
  expect(cached.length).toBeGreaterThan(140);
  expect(cached).not.toEqual(next);
  for (const [start, end] of spans) expect(next.slice(start, end)).toEqual(first.slice(start, end));
  const changed = first.map((item) => ({ ...item, style: { ...item.style, opacity: 0.2 } }));
  expect(stableRanges(first, changed)).toEqual([]);
  expect(stableRanges(first.slice(1), first)).toEqual([]);
  expect(
    stableRanges(
      first,
      first.map((o) => ({ ...o, fill: [{ x: 0, y: 0 }] })),
    ),
  ).toEqual([]);
});
