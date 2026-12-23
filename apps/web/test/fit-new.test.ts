/** The view follows a growing figure until the user chooses one (ADR-0275). */
import { emptyDocument } from '@geomira/kernel/document';
import { createRegistry } from '@geomira/kernel/registry';
import { parsePortable } from '@geomira/lang/portable';
import { DEFAULT_VIEWPORT, toScreen, type Viewport } from '@geomira/scene/viewport';
import { describe, expect, it } from 'vitest';
import { figureOf } from '../src/figure';
import { FittedViews, newPointOutside, Refits, viewForNew } from '../src/fit-new';

const registry = createRegistry();
const size = { width: 390, height: 400 };

function figure(source: string, viewport: Viewport = DEFAULT_VIEWPORT) {
  const { doc } = parsePortable(`@version 1\n${source}\n`, registry);
  const { scene } = figureOf(doc, registry);
  const id = (name: string) => doc.objects.find((o) => o.name === name)?.id ?? -1;
  return { state: { doc, viewport }, scene, id };
}

describe('viewForNew (ADR-0275)', () => {
  it('fits every point when a new one lands off screen', () => {
    const f = figure('A = (1, 4)\nB = (-2, 0)\nC = (5, 0)');
    const known = new Set([f.id('A'), f.id('B')]);
    expect(newPointOutside(f.scene, known, DEFAULT_VIEWPORT, size)).toBe(true);
    const viewport = viewForNew(f.state, f.scene, known, size, 24);
    if (viewport === null) throw new Error('expected a view');
    for (const p of f.scene.primitives) {
      if (p.shape.kind !== 'point') continue;
      const at = toScreen({ viewport, size }, p.shape.at);
      expect(at.x).toBeGreaterThan(0);
      expect(at.x).toBeLessThan(size.width);
      expect(at.y).toBeGreaterThan(0);
      expect(at.y).toBeLessThan(size.height);
    }
  });

  it('keeps the view when the new point is on screen, or the one off screen is not new', () => {
    const f = figure('A = (1, 1)\nB = (50, 0)');
    expect(viewForNew(f.state, f.scene, new Set([f.id('B')]), size, 24)).toBeNull();
  });

  it('keeps the view a document stores', () => {
    const f = figure('A = (50, 0)');
    const stored = { ...f.state, doc: { ...f.state.doc, viewport: DEFAULT_VIEWPORT } };
    expect(viewForNew(stored, f.scene, new Set(), size, 24)).toBeNull();
  });

  it('leaves a point far away off screen instead of shrinking the figure to a dot', () => {
    const f = figure('A = (0, 0)\nB = (3, 0)\nX = (90000, 7)');
    expect(viewForNew(f.state, f.scene, new Set([f.id('A'), f.id('B')]), size, 24)).toBeNull();
  });

  it('does not follow a first point many canvases away', () => {
    const f = figure('O = (0, 10000000000000000)');
    expect(viewForNew(f.state, f.scene, new Set(), size, 24)).toBeNull();
    const near = figure('O = (30, 0)');
    expect(viewForNew(near.state, near.scene, new Set(), size, 24)).not.toBeNull();
  });

  it('does nothing for an empty figure', () => {
    const { scene } = figure('');
    const state = { doc: emptyDocument(), viewport: DEFAULT_VIEWPORT };
    expect(viewForNew(state, scene, new Set(), size, 24)).toBeNull();
  });
});

describe('FittedViews', () => {
  it('knows the views a fit gave and the first view, not a panned copy of one', () => {
    const views = new FittedViews();
    const fit = views.add({ ...DEFAULT_VIEWPORT, zoom: 80 }, size);
    expect(views.has(fit)).toBe(true);
    expect(views.sizeOf(fit)).toEqual(size);
    expect(views.has({ ...fit })).toBe(false);
    expect(views.has(DEFAULT_VIEWPORT)).toBe(true);
    expect(views.placed(DEFAULT_VIEWPORT)).toBe(false);
  });
});

describe('Refits: the way back (ADR-0275)', () => {
  const { objects } = figure('A = (0, 0)\nB = (3, 0)').state.doc;
  const other = figure('A = (0, 0)').state.doc.objects;
  const view = { ...DEFAULT_VIEWPORT, zoom: 80 };
  const refit = { ...DEFAULT_VIEWPORT, zoom: 60 };

  it('gives the earlier view back for the same figure, once', () => {
    const refits = new Refits();
    refits.add(objects, view, size);
    expect(refits.back(other, size, () => refit)).toBeNull();
    expect(refits.back([...objects], size, () => refit)).toBe(view);
    expect(refits.back(objects, size, () => refit)).toBeNull();
  });

  it('fits again when the canvas has another size, except to a new drawing', () => {
    const refits = new Refits();
    const small = { width: 390, height: 200 };
    refits.add(objects, view, size);
    expect(refits.back(objects, small, () => refit)).toBe(refit);
    refits.add([], DEFAULT_VIEWPORT, size);
    expect(refits.back([], small, () => refit)).toBe(DEFAULT_VIEWPORT);
  });

  it('forgets the refits of another document', () => {
    const refits = new Refits();
    refits.add(objects, view, size);
    refits.clear();
    expect(refits.back(objects, size, () => refit)).toBeNull();
  });
});
