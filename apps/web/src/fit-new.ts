import { useCallback, useEffect, useRef, type RefObject } from 'react';
import type { EditorState } from '@geomira/editor/state';
import type { Scene } from '@geomira/scene/types';
import { DEFAULT_VIEWPORT, toScreen, type Size, type Viewport } from '@geomira/scene/viewport';
import { viewportFor } from './figure';
import type { EditorStore } from './store';

/**
 * Keeps a growing figure on screen (ADR-0275). When a new point lands outside the canvas, the
 * figure is fitted, as long as nobody has chosen the view: the viewport is still the one a
 * document opened with, or the one the last fit gave. A pan or a zoom makes another viewport
 * object, and from then on the view is the user's until the next Fit.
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
  const seen = useRef<{ open: number; ids: ReadonlySet<number> }>({ open: -1, ids: new Set() });
  const fit = useCallback(
    (known: ReadonlySet<number>) => {
      const now = store.current();
      if (size === null || !fitted.current.has(now.viewport)) return;
      const view = viewForNew(now, sceneOf(), known, size, margin());
      if (view !== null)
        store.apply({ kind: 'viewport', viewport: fitted.current.add(view, size) });
    },
    [store, size, fitted, sceneOf, margin],
  );
  const dragging = state.drag !== null;
  useEffect(() => {
    if (dragging) return;
    const before = seen.current;
    seen.current = { open: openCount, ids: new Set(state.doc.objects.map((o) => o.id)) };
    // Opening a document has its own fit (useFitOnOpen).
    if (before.open === openCount) fit(before.ids);
  }, [openCount, dragging, state.doc]);
}
