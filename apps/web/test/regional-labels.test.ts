/** ADR-0290/0291/0293. Read the saved figures as they first appear in the archive. */
import { expect, it } from 'vitest';
import { presentScene } from '@geomira/editor/present';
import { createEditor } from '@geomira/editor/state';
import { parsePortable, printPortable } from '@geomira/lang/portable';
import { layout, type DisplayList } from '@geomira/scene/display';
import { boxesOverlap, labelBox } from '@geomira/scene/label-box';
import {
  IMO_EXAMPLES,
  ISL_EXAMPLES,
  MALAYSIA_EXAMPLES,
  NATIONAL_EXAMPLES,
  REGIONAL_EXAMPLES,
  openingScene,
} from '../src/examples';
import { CONSTRUCTIONS } from '../src/construction-variants';
import { figureOf, viewportFor, FIT_MARGIN, WIDE_FIT_MARGIN } from '../src/figure';
import { fitDrawing, sharedFraming } from '../src/present/camera';
import { registry } from './helpers';

const archive = [...IMO_EXAMPLES, ...REGIONAL_EXAMPLES, ...NATIONAL_EXAMPLES, ...MALAYSIA_EXAMPLES];
const sizes = [
  { width: 720, height: 480, margin: WIDE_FIT_MARGIN },
  { width: 1024, height: 680, margin: WIDE_FIT_MARGIN },
  { width: 390, height: 664, margin: FIT_MARGIN },
  { width: 360, height: 566, margin: FIT_MARGIN },
  { width: 800, height: 450, margin: null },
];

function check(view: DisplayList) {
  const errors: string[] = [];
  // Text handles use a zero-radius path for hit testing. Only visible dots occupy space.
  const dots = view.items.flatMap(({ id, name, paths, claimMark }) =>
    paths.flatMap((p) => (p.kind === 'dot' && p.r > 0 ? [{ id, name, claimMark, ...p }] : [])),
  );
  for (const [i, label] of view.labels.entries()) {
    const box = labelBox(label);
    const { minX, minY, maxX, maxY } = box;
    if (minX < 0 || minY < 0 || maxX > view.view.size.width || maxY > view.view.size.height)
      errors.push(label.text + ' is clipped');
    for (const other of view.labels.slice(0, i))
      if (boxesOverlap(box, labelBox(other))) errors.push(label.text + ' overlaps ' + other.text);
    const ownsDot = dots.some((d) => d.id === label.id);
    const distance = (p: { x: number; y: number }) =>
      Math.hypot(p.x - (minX + maxX) / 2, p.y - (minY + maxY) / 2);
    for (const { id, name, c, r, claimMark } of dots) {
      const dx = Math.max(0, minX - c.x, c.x - maxX);
      const dy = Math.max(0, minY - c.y, c.y - maxY);
      if (Math.hypot(dx, dy) <= r) errors.push(label.text + ' covers ' + name);
      // A claim marker has no point name. Count its area for occlusion only.
      if (ownsDot && id !== label.id && !claimMark && distance(c) < distance(label.anchor))
        errors.push(label.text + ' nearer ' + name);
    }
  }
  return errors;
}

it.each(archive)('$id keeps letters separate and next to their points', ({ id, text }) => {
  const saved = printPortable(parsePortable(text, registry).doc);
  const f = figureOf(parsePortable(saved, registry).doc, registry);
  const opening = { doc: f.doc, scene: openingScene(f.doc.meta.title, f.scene) };
  for (const { width, height, margin } of sizes) {
    const size = { width, height };
    const viewport =
      margin === null ? fitDrawing(f.scene, size) : viewportFor(opening, size, margin);
    const view = layout(f.scene, { size, viewport });
    expect(view.problem).toBeNull();
    expect(view.undrawable).toEqual([]);
    expect(check(view), id + ' at ' + String(width)).toEqual([]);
  }
});

// ADR-0316. Fit the named arcs exactly as the opening preview does. All
// primitives still reach layout, including those omitted from the fit bounds.
const additional = [...ISL_EXAMPLES, ...CONSTRUCTIONS];
it.each(additional)('$id has readable labels in all five opening sizes', ({ id, text }) => {
  const saved = printPortable(parsePortable(text, registry).doc);
  const f = figureOf(parsePortable(saved, registry).doc, registry);
  const opening = { doc: f.doc, scene: openingScene(f.doc.meta.title, f.scene) };
  for (const { width, height, margin } of sizes) {
    const size = { width, height };
    const viewport =
      margin === null ? fitDrawing(opening.scene, size) : viewportFor(opening, size, margin);
    const view = layout(f.scene, { size, viewport });
    expect(view.problem).toBeNull();
    expect(view.undrawable).toEqual([]);
    expect(check(view), id + ' at ' + String(width)).toEqual([]);
  }
});

it('ISL 2010 G7 keeps the framing of its three arcs when presenting', () => {
  const card = ISL_EXAMPLES.find((e) => e.id === 'isl-2010-g7');
  if (!card) throw new Error('Missing diagram');
  const state = createEditor(parsePortable(card.text, registry).doc, { registry });
  const all = presentScene(state, 'unframed');
  const size = { width: 800, height: 450 };
  const viewport = sharedFraming(state, size);
  expect(viewport.zoom).toBeGreaterThan(fitDrawing(all, size).zoom);
  expect(viewport).toEqual(fitDrawing(openingScene(card.title, all), size));
  expect(check(layout(all, { size, viewport }))).toEqual([]);
});
