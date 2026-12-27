/** ADR-0316. Count every circle and line, including any inside a point construction. */
import { expect, it } from 'vitest';
import { presentScene } from '@geomira/editor/present';
import { createEditor } from '@geomira/editor/state';
import { mapExpr, ref } from '@geomira/kernel/expr';
import { layout } from '@geomira/scene/display';
import { boxesOverlap, labelBox } from '@geomira/scene/label-box';
import { sharedFraming, stableDisplay, stepFraming } from '../src/present/camera';
import { trial } from './contest-cases';
import { registry } from './helpers';

const variant = 'cmo-2022-p5--nine-objects';

it('uses exactly the seven numbered circles and two numbered lines, including the answer line', () => {
  const { doc, evaluation } = trial(variant).figure;
  const curves: string[] = [];
  for (const { name, def, id } of doc.objects) {
    mapExpr(def, ref, (tool) => {
      if (tool === 'line' || tool === 'circle') curves.push(name);
      return tool;
    });
    const kind = evaluation.values.get(id)?.kind;
    expect(kind).toBe(curves.includes(name) ? (name.startsWith('c') ? 'circle' : 'line') : 'point');
  }
  expect(curves).toEqual(['c_1', 'l_2', 'c_3', 'c_4', 'c_5', 'c_6', 'c_7', 'l_8', 'c_9']);
});

it.each([0, 37, 90, 213, 315])('transfers the earlier lengths after rotating AB to %i°', (B) => {
  const d = trial(variant, { A: '(-2.25, 4)', B });
  d.lengthIs('A', 'B', 1);
  d.ordered('H', 'G', 'F', 'D', 'C', 'A', 'B', 'E');
  const radii = [
    ['c_1', 'A', 'A', 'B', 1],
    ['c_3', 'C', 'C', 'B', 2],
    ['c_4', 'B', 'A', 'D', 3],
    ['c_5', 'D', 'C', 'E', 5],
    ['c_6', 'F', 'F', 'E', 12],
    ['c_7', 'G', 'G', 'E', 24],
    ['c_9', 'C', 'B', 'H', 45],
  ] as const;
  for (const [name, center, from, to, distance] of radii) {
    const circle = d.circle(name);
    expect(circle.center.x).toBeCloseTo(d.point(center).x, 8);
    expect(circle.center.y).toBeCloseTo(d.point(center).y, 8);
    expect(circle.radius).toBeCloseTo(d.length(from, to), 8);
    expect(circle.radius).toBeCloseTo(distance, 8);
  }
  d.onCircle('c_1', 'B', 'C');
  d.onCircle('c_3', 'B', 'D');
  d.onCircle('c_4', 'X', 'Y', 'E');
  d.onCircle('c_5', 'X', 'Y', 'F');
  d.onCircle('c_6', 'E', 'G');
  d.onCircle('c_7', 'E', 'H');
  d.onCircle('c_9', 'P');
  for (const p of ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H']) d.onLine('l_2', p);
  for (const p of ['X', 'Y', 'B', 'P']) d.onLine('l_8', p);
  d.perpendicular('A', 'B', 'B', 'P');
  d.lengthIs('B', 'P', Math.sqrt(2021));
});

const screens: [number, number][] = [
  [720, 480],
  [1024, 680],
  [390, 664],
  [360, 566],
  [800, 450],
];

it.each(screens)('keeps each construction stage legible at %i × %i', (width, height) => {
  const size = { width, height };
  const state = createEditor(trial(variant).figure.doc, { registry });
  const shared = sharedFraming(state, size);
  const union = presentScene(state, 'all');
  const expected = ['123ABCD', '245ABCDEFXY', '267BEFGH', '2458BDXY', '289BCHP'];
  expect(state.doc.views).toHaveLength(expected.length);
  for (const [step, names] of expected.entries()) {
    const { viewport, needsFit } = stepFraming(state, step, size, shared);
    expect(needsFit).toBe(false);
    const view = { size, viewport };
    const frame = stableDisplay(presentScene(state, step), layout(union, view), view);
    const labels = frame.labels.map((label) => label.text);
    expect(labels.sort().join('')).toBe(names);
    const dots = frame.items.flatMap((item) => item.paths.filter((p) => p.kind === 'dot'));
    for (const [i, a] of dots.entries())
      for (const b of dots.slice(0, i))
        expect(Math.hypot(a.c.x - b.c.x, a.c.y - b.c.y)).toBeGreaterThan(a.r + b.r);
    for (const [i, label] of frame.labels.entries()) {
      const box = labelBox(label);
      expect(box.minX).toBeGreaterThanOrEqual(0);
      expect(box.minY).toBeGreaterThanOrEqual(0);
      expect(box.maxX).toBeLessThanOrEqual(width);
      expect(box.maxY).toBeLessThanOrEqual(height);
      for (const other of frame.labels.slice(0, i))
        expect(boxesOverlap(box, labelBox(other)), label.text + ' and ' + other.text).toBe(false);
      for (const { c, r } of dots) {
        const dx = Math.max(0, box.minX - c.x, c.x - box.maxX);
        const dy = Math.max(0, box.minY - c.y, c.y - box.maxY);
        expect(Math.hypot(dx, dy), label.text).toBeGreaterThan(r);
      }
    }
  }
});
