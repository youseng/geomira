import { useCallback, useEffect, useRef, type RefObject } from 'react';
import type { EditorState } from '@geomira/editor/state';
import type { Document } from '@geomira/kernel/document';
import type { Scene } from '@geomira/scene/types';
import { DEFAULT_VIEWPORT, toScreen, type Size, type Viewport } from '@geomira/scene/viewport';
import { viewportFor } from './figure';
import type { EditorStore } from './store';

/**
 * Keeps a growing figure on screen (ADR-0275). When a new point lands outside the canvas, the
 * figure is fitted, as long as nobody has chosen the view: the viewport is still the one a
 * document opened with, or the one the last fit gave. A pan or a zoom makes another viewport
 * object, and from then on the view is the user's until the next Fit. When the figure is again
 * the one from before such a refit (Undo, or the new objects deleted), so is the view.
 *
 * Degenerate cases: a document with a stored view → never refitted; a point so far away that
 * showing it would shrink the figure past SMALLEST of its size, or move the view by more than
 * 1 / SMALLEST canvases → left off screen, since a nearly parallel pair of lines would otherwise
 * reduce the drawing to a dot or take the view away from it; a drag → nothing
 * (no object is new); Undefined or hidden objects are not drawn, so they never count.
 */

/** A refit may shrink the figure to this part of its size on screen, not below. */
export const SMALLEST = 1 / 6;

/** The viewports that a new drawing or a fit gave, not the user. */
export class FittedViews {
  private readonly views = new WeakMap<Viewport, Size | null>([[DEFAULT_VIEWPORT, null]]);
  /** Records a fit into a canvas of this size; returns the view. */
  add(view: Viewport, size: Size): Viewport {
    this.views.set(view, size);
    return view;
  }
  /** The canvas size a fit gave this view for, if one did. */
  sizeOf(view: Viewport): Size | null {
    return this.views.get(view) ?? null;
  }
  has(view: Viewport): boolean {
    return this.views.has(view);
  }
  /** Whether a fit placed the figure there; a new drawing's first view shows no figure yet. */
  placed(view: Viewport): boolean {
    return view !== DEFAULT_VIEWPORT && this.has(view);
  }
}

/**
 * Whether no object was added, removed or edited. A layer's edit rebuilds the list and its
 * images (managed objects), so those count by number only: they follow from the others.
 */
export function sameObjects(a: Document['objects'], b: Document['objects']): boolean {
  return (
    a.length === b.length &&
    a.every((o, i) => o === b[i] || (o.managedBy !== undefined && o.id === b[i]?.id))
  );
}

type Objects = Document['objects'];

/** How many refits a document remembers; an older one is not taken back. */
const REMEMBERED = 50;

/** The refits for new points, with the figure and the view from before each. */
export class Refits {
  private list: readonly { objects: Objects; view: Viewport; size: Size }[] = [];
  clear(): void {
    this.list = [];
  }
  /** Records the figure and the view that a refit replaces. */
  add(objects: Objects, view: Viewport, size: Size): void {
    const others = this.list.filter((r) => !sameObjects(r.objects, objects));
    this.list = [...others, { objects, view, size }].slice(-REMEMBERED);
  }
  /**
   * The view from before the refit that followed this figure, once: as it was in a canvas of
   * the same size, `refit` in another one, null when no refit followed it.
   */
  back(objects: Objects, size: Size, refit: () => Viewport): Viewport | null {
    const found = this.list.find((r) => sameObjects(r.objects, objects));
    if (found === undefined) return null;
    this.list = this.list.filter((r) => r !== found);
    const same = found.size.width === size.width && found.size.height === size.height;
    return same || found.view === DEFAULT_VIEWPORT ? found.view : refit();
  }
}

/** Whether a drawn point that is not in `known` lies outside the canvas. */
export function newPointOutside(
  scene: Scene,
  known: ReadonlySet<number>,
  viewport: Viewport,
  size: Size,
): boolean {
  return scene.primitives.some((p) => {
    if (known.has(p.id) || p.shape.kind !== 'point') return false;
    const at = toScreen({ viewport, size }, p.shape.at);
    return at.x < 0 || at.y < 0 || at.x > size.width || at.y > size.height;
  });
}

/** The view that shows a new point left off screen, or null when the view should stay. */
export function viewForNew(
  state: Pick<EditorState, 'doc' | 'viewport'>,
  scene: Scene,
  known: ReadonlySet<number>,
  size: Size,
  margin: number,
): Viewport | null {
  if (state.doc.viewport !== null) return null;
  if (!newPointOutside(scene, known, state.viewport, size)) return null;
  const view = viewportFor({ doc: state.doc, scene }, size, margin);
  const { cx, cy, zoom } = state.viewport;
  const moved = Math.hypot(view.cx - cx, view.cy - cy) * zoom;
  const far = moved > Math.max(size.width, size.height) / SMALLEST;
  return far || view.zoom < zoom * SMALLEST ? null : view;
}

export function useFitNew(env: {
  readonly store: EditorStore;
  readonly openCount: number;
  readonly state: EditorState;
  readonly size: Size | null;
  readonly fitted: RefObject<FittedViews>;
  readonly sceneOf: () => Scene;
  readonly margin: () => number;
}): void {
  const { store, openCount, state, size, fitted, sceneOf, margin } = env;
  const seen = useRef<{ open: number; objects: Objects }>({ open: -1, objects: [] });
  const refits = useRef(new Refits());
  const fit = useCallback(
    (known: Objects) => {
      const now = store.current();
      const { doc, viewport } = now;
      if (size === null || !fitted.current.has(viewport) || sameObjects(known, doc.objects)) return;
      const show = (view: Viewport) => {
        // A new drawing's first view shows no figure: it is not recorded as a fit.
        const next = view === DEFAULT_VIEWPORT ? view : fitted.current.add(view, size);
        store.apply({ kind: 'viewport', viewport: next });
      };
      const back = refits.current.back(doc.objects, size, () =>
        viewportFor({ doc, scene: sceneOf() }, size, margin()),
      );
      if (back !== null) {
        show(back);
        return;
      }
      const view = viewForNew(now, sceneOf(), new Set(known.map((o) => o.id)), size, margin());
      if (view === null) return;
      refits.current.add(known, viewport, size);
      show(view);
    },
    [store, size, fitted, sceneOf, margin],
  );
  const dragging = state.drag !== null;
  useEffect(() => {
    if (dragging) return;
    const before = seen.current;
    seen.current = { open: openCount, objects: state.doc.objects };
    // Opening a document has its own fit (useFitOnOpen).
    if (before.open === openCount) fit(before.objects);
    else refits.current.clear();
  }, [openCount, dragging, state.doc]);
}
