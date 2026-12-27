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

it('separates intersecting line names without moving a pinned name off its chosen angle', () => {
  const t = new Doc().point('A', -2, 0).point('B', 2, 0).point('C', 0, -2).point('D', 0, 2);
  t.add('g', t.call('line', 'A', 'B'), { style: { label: 'g' } });
  t.add('h', t.call('line', 'C', 'D'), { style: { label: 'h', labelAngle: 45 } });
  const d = layout(t.scene(), view);
  const g = label(d, t, 'g');
  const h = label(d, t, 'h');
  expect(g.anchor).toEqual(h.anchor);
  expect(h.angle).toBe(45);
  expect(labelBox(g).maxX < labelBox(h).minX || labelBox(g).minY > labelBox(h).maxY).toBe(true);
  t.style('g', { label: 'g', labelAngle: 45 });
  expect(label(layout(t.scene(), view), t, 'g').angle).toBe(45);
});

it('fits long automatic point captions inside the view when possible and respects explicit offsets', () => {
  const t = new Doc().point('A', 3.6, 0, { style: { label: 'A(-a,√(r^2-a^2))' } });
  const initial = label(layout(t.scene(), view), t, 'A');
  expect(labelBox(initial).maxX).toBeLessThanOrEqual(view.size.width);
  t.style('A', { label: 'A(-a,√(r^2-a^2))', labelAngle: 45 });
  const fixed = label(layout(t.scene(), view), t, 'A');
  expect(fixed.angle).toBe(45);
  expect(labelBox(fixed).maxX).toBeGreaterThan(view.size.width);
});

it('stays within dragging range while separating a pencil of named lines at a visible point', () => {
  const t = new Doc().point('O', 0, 0);
  const names = ['g', 'h', 'i', 'j', 'k', 'l', 'm'];
  for (const [i, name] of names.entries()) {
    const a = (Math.PI * i) / names.length;
    const point = 'P_' + String(i + 1);
    t.point(point, 2 * Math.cos(a), 2 * Math.sin(a), { style: { label: '' } });
    t.add(name, t.call('line', 'O', point), { style: { label: name } });
  }
  const d = layout(t.scene(), view);
  for (const name of names) {
    const current = label(d, t, name);
    expect(current.anchor.x).toBeCloseTo(200);
    expect(current.anchor.y).toBeCloseTo(150);
    expect(Math.hypot(current.at.x - 200, current.at.y - 150)).toBeLessThanOrEqual(100);
    expect(clear(d, t, name, 'O')).toBe(true);
    for (const other of d.labels) {
      if (other.id === current.id) continue;
      const b = labelBox(current);
      const c = labelBox(other);
      expect(b.maxX < c.minX || c.maxX < b.minX || b.maxY < c.minY || c.maxY < b.minY).toBe(true);
    }
  }
});
