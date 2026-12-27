/** ADR-0317: dense GeoGebra figures can put the name of a point or the
 * numerical value of an angle directly over another construction point. */
import { expect, it } from 'vitest';
import { layout, type DisplayList } from '../src/display';
import { labelBox } from '../src/label-box';
import { Doc } from './helpers/docs';

const view = { size: { width: 400, height: 300 }, viewport: { cx: 0, cy: 0, zoom: 50 } };

function label(d: DisplayList, t: Doc, name: string) {
  const v = d.labels.find((l) => l.id === t.id(name));
  if (!v) throw new Error('Missing label ' + name);
  return v;
}

function clear(d: DisplayList, t: Doc, name: string, point: string) {
  const { minX, minY, maxX, maxY } = labelBox(label(d, t, name));
  const dot = d.items.find((i) => i.id === t.id(point))?.paths.find((p) => p.kind === 'dot');
  if (!dot) throw new Error('Missing dot ' + point);
  const dx = Math.max(0, minX - dot.c.x, dot.c.x - maxX);
  const dy = Math.max(0, minY - dot.c.y, dot.c.y - maxY);
  return Math.hypot(dx, dy) > dot.r;
}

it('keeps an automatic name clear of an unlabelled point on its preferred side', () => {
  const t = new Doc().point('P', 0, 0).point('K', 0.23, 0.27, { style: { label: '' } });
  const d = layout(t.scene(), view);
  expect(clear(d, t, 'P', 'K')).toBe(true);
  t.style('P', { labelAngle: 45, labelDist: 9 });
  const pinned = layout(t.scene(), view);
  expect(label(pinned, t, 'P').angle).toBe(45);
  expect(clear(pinned, t, 'P', 'K')).toBe(false);
});

it('moves an automatic angle value along the bisector when the text would cover a dot', () => {
  const t = new Doc().point('A', 0, 0).point('P', 3, 0).point('Q', 0, 3);
  t.add('m', t.call('angle', 'P', 'A', 'Q'), { style: { show: true } });
  const before = label(layout(t.scene(), view), t, 'm');
  const box = labelBox(before);
  t.point('K', ((box.minX + box.maxX) / 2 - 200) / 50, (150 - (box.minY + box.maxY) / 2) / 50, {
    style: { label: '' },
  });
  const d = layout(t.scene(), view);
  expect(label(d, t, 'm').angle).toBeCloseTo(before.angle);
  expect(clear(d, t, 'm', 'K')).toBe(true);
  t.style('K', { hidden: true });
  expect(label(layout(t.scene(), view), t, 'm')).toEqual(before);
});
