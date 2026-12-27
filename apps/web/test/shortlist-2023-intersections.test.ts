import { expect, it } from 'vitest';
import { layout } from '@geomira/scene/display';
import { openingScene } from '../src/contest-framing';
import { viewportFor, type Figure } from '../src/figure';
import { trial } from './contest-cases';

/** A valid claim can still have its point of interest beyond the edge of the paper. */
function visible(f: Figure, names: string[]) {
  const scene = openingScene(f.doc.meta.title, f.scene);
  for (const size of [
    { width: 720, height: 480 },
    { width: 390, height: 664 },
  ]) {
    const viewport = viewportFor({ doc: f.doc, scene }, size);
    const view = layout(f.scene, { size, viewport });
    for (const name of names) {
      const item = view.items.find((i) => i.name === name);
      const dot = item?.paths.find((p) => p.kind === 'dot');
      if (!dot) throw new Error('Missing visible point ' + name);
      expect(Math.min(dot.c.x, size.width - dot.c.x)).toBeGreaterThan(dot.r);
      expect(Math.min(dot.c.y, size.height - dot.c.y)).toBeGreaterThan(dot.r);
    }
  }
}

it('ISL 2023 G3 shows the intersection of AD and BC and checks PM independently', () => {
  const initial = trial('isl-2023-g3');
  visible(initial.figure, ['T']);
  for (const d of [initial, trial('isl-2023-g3', { C: 59, D: 127 })]) {
    d.convex(['A', 'B', 'C', 'D'], 'P');
    expect(d.angle('B', 'A', 'D')).toBeLessThan(d.angle('A', 'D', 'C'));
    d.equalAngles('A', 'D', 'B', 'C', 'P', 'D');
    d.equalAngles('A', 'D', 'P', 'P', 'C', 'B');
    d.collinear('A', 'D', 'T');
    d.collinear('B', 'C', 'T');
    d.collinear('P', 'M', 'T');
  }
});

it.each(['isl-2023-g8', 'imo-2023-p6'])(
  '%s shows both intersections and checks the third circumcircle after a median slide',
  (id) => {
    const initial = trial(id);
    visible(initial.figure, ['U', 'V']);
    const { doc, scene } = initial.figure;
    const opening = { doc, scene: openingScene(doc.meta.title, scene) };
    for (const size of [
      { width: 390, height: 664 },
      { width: 390, height: 415 },
      { width: 390, height: 192 }, // Phone with the Write-up panel expanded.
      { width: 720, height: 480 },
    ]) {
      const span = Math.min(size.width, size.height);
      const side = initial.length('B', 'C');
      expect(viewportFor(opening, size).zoom * side).toBeGreaterThan(span / 2);
      expect(viewportFor(initial.figure, size).zoom * side).toBeLessThan(span / 4);
    }
    for (const d of [initial, trial(id, { A_1: 0.1 }), trial(id, { A_1: 0.08, B_1: 0.18 })]) {
      const total = d.angle('B', 'A_1', 'C') + d.angle('C', 'B_1', 'A') + d.angle('A', 'C_1', 'B');
      expect(total).toBeCloseTo(480, 8);
      expect(d.length('U', 'V')).toBeGreaterThan(0);
      for (const name of ['a', 'b', 'c']) d.onCircle(name, 'U', 'V');
    }
  },
);
