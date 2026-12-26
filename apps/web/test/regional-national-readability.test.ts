/** ADR-0293. Check the saved national figures in the editor, presentation and phone layouts. */
import { expect, it } from 'vitest';
import { parsePortable, printPortable } from '@geomira/lang/portable';
import { layout, type DisplayList } from '@geomira/scene/display';
import { boxesOverlap, labelBox, LABEL_FONT_PX } from '@geomira/scene/label-box';
import { NATIONAL_EXAMPLES } from '../src/examples';
import { figureOf, setLayerVisible, viewportFor } from '../src/figure';
import { fitDrawing } from '../src/present/camera';
import { registry } from './helpers';

const sizes = [
  { width: 720, height: 480 },
  { width: 390, height: 664 },
];

function views(id: string, partB = false) {
  const entry = NATIONAL_EXAMPLES.find((e) => e.id === id);
  if (!entry) throw new Error('Missing example ' + id);
  const saved = printPortable(parsePortable(entry.text, registry).doc);
  let f = figureOf(parsePortable(saved, registry).doc, registry);
  if (partB) {
    for (const name of ['part_a', 'part_b']) {
      const layer = f.doc.layers.find((l) => l.name === name);
      if (!layer) throw new Error('Missing layer ' + name);
      f = setLayerVisible(f, registry, layer.id, name === 'part_b');
    }
  }
  const frames = sizes.map((size) => layout(f.scene, { size, viewport: viewportFor(f, size) }));
  const size = { width: 800, height: 450 };
  const board = layout(f.scene, { size, viewport: fitDrawing(f.scene, size) });
  return { frames, all: [...frames, board] };
}

function dots(view: DisplayList) {
  return view.items.flatMap((item) =>
    item.paths.flatMap((path) => (path.kind === 'dot' ? [path] : [])),
  );
}

function checkLabel(view: DisplayList, name: string) {
  const object = view.items.find((item) => item.name === name);
  const label = view.labels.find((l) => l.id === object?.id);
  if (!label) throw new Error('Missing label for ' + name);
  expect(label.text).toBe(name);
  const b = labelBox(label);
  for (const other of view.labels)
    if (other.id !== label.id)
      expect(boxesOverlap(b, labelBox(other)), name + ' and ' + other.text).toBe(false);
  for (const dot of dots(view)) {
    const dx = Math.max(0, b.minX - dot.c.x, dot.c.x - b.maxX);
    const dy = Math.max(0, b.minY - dot.c.y, dot.c.y - b.maxY);
    expect(Math.hypot(dx, dy), name).toBeGreaterThan(dot.r);
  }
  return label;
}

it.each([
  ['chinatst-2015-p1', 'Γ'],
  ['chinatst-2015-p9', 'ω'],
  ['chinatst-2016-p12', 'Γ Ω C D P'],
  ['chinatst-2018-p3', 'ω'],
  ['chinatst-2018-p13', 'ω_1 ω_2'],
  ['chinatst-2018-p17', 'ω'],
  ['chinatst-2018-p21', 'ω_1 ω_2'],
  ['cmo-2021-p4', 'ω'],
  ['cmo-2025-p2', 'ω'],
])('%s keeps the labels for %s readable', (id, names) => {
  for (const view of views(id).all) for (const name of names.split(' ')) checkLabel(view, name);
});

it.each(['cmo-2025-p2', 'vntst-2018-p6', 'vntst-2019-p5', 'vntst-2023-p3'])(
  '%s keeps the closest construction points at least one label height apart',
  (id) => {
    const { frames } = views(id);
    if (id === 'vntst-2018-p6') frames.push(...views(id, true).frames);
    for (const frame of frames) {
      const points = dots(frame);
      expect(points.length).toBeGreaterThan(2);
      for (const [i, a] of points.entries())
        for (const b of points.slice(i + 1))
          expect(Math.hypot(a.c.x - b.c.x, a.c.y - b.c.y)).toBeGreaterThanOrEqual(LABEL_FONT_PX);
    }
  },
);

it('separates the H label from the midpoint of AS in the second Vietnam TST 2019 P3 figure', () => {
  for (const frame of views('vntst-2019-p3', true).all) {
    expect(frame.items.some((item) => item.name === 'T')).toBe(true);
    checkLabel(frame, 'H');
  }
});

it('keeps the incenter and secant labels clear in Vietnam TST 2019 P5', () => {
  for (const frame of views('vntst-2019-p5').all) {
    checkLabel(frame, 'I');
    checkLabel(frame, 'P');
  }
});

it('keeps the reflected point label clear of S in Vietnam TST 2025 P2', () => {
  for (const frame of views('vntst-2025-p2').all) checkLabel(frame, 'F');
});

it('keeps the letter positions distinct near the centroid in China TST 2015 P9', () => {
  for (const view of views('chinatst-2015-p9').all) {
    for (const name of ['D', 'E', 'F', 'G', 'O']) checkLabel(view, name);
  }
});

it.each([
  ['chinatst-2022-p8', 'W'],
  ['usatst-2016-p2', 'B D S_1 T'],
  ['usatst-2024-p2', 'D Q'],
  ['tstst-2016-p6', 'B C_2 F K M'],
  ['tstst-2017-p5', 'P'],
  ['tstst-2018-p3', 'I O Q Y'],
  ['tstst-2022-p6', 'O'],
  ['tstst-2025-p9', 'B_1 C_1'],
])('%s keeps the nearest point to each crowded label unambiguous', (id, names) => {
  for (const view of views(id).all) {
    for (const name of names.split(' ')) {
      const label = checkLabel(view, name);
      const { minX, minY, maxX, maxY } = labelBox(label);
      const distance = (p: { x: number; y: number }) =>
        Math.hypot(p.x - (minX + maxX) / 2, p.y - (minY + maxY) / 2);
      for (const dot of dots(view))
        if (dot.c.x !== label.anchor.x || dot.c.y !== label.anchor.y)
          expect(distance(dot.c), name).toBeGreaterThan(distance(label.anchor));
    }
  }
});
