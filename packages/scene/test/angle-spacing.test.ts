import { describe, expect, it } from 'vitest';
import { layout, type DisplayList } from '../src/display';
import { hitLabel, labelOffset } from '../src/label-hit';
import { boxesOverlap, labelBox } from '../src/label-box';
import { CURVE_LABEL_DIST } from '../src/style';
import { Doc } from './helpers/docs';

const size = { width: 420, height: 420 };
const view = { size, viewport: { cx: 0, cy: 0, zoom: 32 } };

function figure(deg: number) {
  const t = new Doc().point('A', 0, 0);
  for (const [name, offset] of [
    ['M', -5],
    ['B', 0],
    ['P', 12],
  ] as const) {
    const a = ((deg + offset) * Math.PI) / 180;
    t.point(name, 5 * Math.cos(a), 5 * Math.sin(a));
  }
  t.add('a', t.call('angle', 'M', 'A', 'B'), { style: { show: true } });
  t.add('b', t.call('dangle', 'B', 'A', 'P'), { style: { show: true } });
  return t;
}

function measurement(d: DisplayList, t: Doc, name: string) {
  const label = d.labels.find((l) => l.id === t.id(name));
  if (!label) throw new Error('missing angle value');
  return label;
}

describe('neighbouring angle values at a vertex', () => {
  it('keeps both readable, on their bisectors, and pickable around the full circle', () => {
    for (let deg = 0; deg < 360; deg += 5) {
      const t = figure(deg);
      const d = layout(t.scene(), view);
      const a = measurement(d, t, 'a');
      const b = measurement(d, t, 'b');
      expect(boxesOverlap(labelBox(a), labelBox(b)), String(deg)).toBe(false);
      expect(a.angle).toBeCloseTo((deg + 357.5) % 360);
      expect(b.angle).toBeCloseTo((deg + 6) % 360);
      for (const l of [a, b]) {
        const r = labelBox(l);
        const centre = { x: (r.minX + r.maxX) / 2, y: (r.minY + r.maxY) / 2 };
        expect(hitLabel(d, centre)?.id).toBe(l.id);
        expect(labelOffset(l, l.at).dist).toBeLessThanOrEqual(100);
      }
      expect(layout(t.scene(), view).labels).toEqual(d.labels);
    }
  });

  it('gives a later explicit position priority, including a distance alone', () => {
    for (const offset of [{ labelDist: CURVE_LABEL_DIST }, { labelAngle: 270 }]) {
      const t = figure(270);
      t.style('b', { show: true, ...offset });
      const d = layout(t.scene(), view);
      const a = measurement(d, t, 'a');
      const b = measurement(d, t, 'b');
      expect(boxesOverlap(labelBox(a), labelBox(b))).toBe(false);
      expect(labelOffset(b, b.at).dist).toBeCloseTo(CURVE_LABEL_DIST);
      expect(labelOffset(a, a.at).dist).toBeGreaterThan(CURVE_LABEL_DIST);
      t.style('b', { hidden: true, show: true });
      const lone = measurement(layout(t.scene(), view), t, 'a');
      expect(labelOffset(lone, lone.at).dist).toBeCloseTo(CURVE_LABEL_DIST);
    }
  });

  it('never pushes a visible value off the surface when there is no room', () => {
    const t = figure(270);
    const d = layout(t.scene(), { ...view, size: { width: 420, height: 74 } });
    for (const name of ['a', 'b'])
      expect(labelBox(measurement(d, t, name)).maxY).toBeLessThanOrEqual(74);
  });
});
