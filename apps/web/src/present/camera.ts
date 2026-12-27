import { presentScene } from '@geomira/editor/present';
import type { EditorState } from '@geomira/editor/state';
import type { View as SavedView } from '@geomira/kernel/document';
import { sceneBounds } from '@geomira/scene/bounds';
import { layout, type DisplayList } from '@geomira/scene/display';
import type { Scene } from '@geomira/scene/types';
import {
  fitViewport,
  MAX_ZOOM,
  MIN_ZOOM,
  toScreen,
  type Rect,
  type Size,
  type View,
  type Viewport,
} from '@geomira/scene/viewport';
import { openingScene } from '../contest-framing';

export const TEXT_SIZES = [0.85, 1, 1.25, 1.5] as const;
export type TextSize = (typeof TEXT_SIZES)[number];

/** CSS pixels per logical drawing pixel. The device ratio belongs to the renderer. */
export function boardScale(css: Size, text: TextSize): number {
  return Math.max(1, Math.min(css.width / 800, css.height / 450, 3)) * text;
}

export function paperSize(css: Size, scale: number): Size {
  return { width: css.width / scale, height: css.height / scale };
}

/** Reserve space for labels, the question and the floating pills on the same sheet. */
export function fitDrawing(scene: Scene, size: Size, controls = 0): Viewport {
  return fitBounds(sceneBounds(scene), size, controls);
}

export function fitBounds(bounds: Rect | null, size: Size, controls = 0): Viewport {
  const width = size.width - 2 * Math.min(size.width / 8, 40);
  // The live pills are CSS-sized even at 200% zoom. Keep a label's height
  // between them and a fitted vertex, capped on an unusually short screen.
  const inset = controls
    ? Math.min(size.height / 3, Math.max(80, controls + 28))
    : Math.min(size.height / 5, 80);
  const height = size.height - 2 * inset;
  return fitViewport(bounds, { width, height }, 0);
}

/** Always fit the prepared figure, never the last frame of a drag. */
export function sharedFraming(
  baseline: EditorState,
  size: Size,
  showSaved = false,
  controls = 0,
): Viewport {
  const scene = presentScene(baseline, 'unframed', showSaved);
  // Match the archive preview for three diagrams with remote circle centers.
  // Layout still draws every primitive, and saved cameras retain priority.
  return fitDrawing(openingScene(baseline.doc.meta.title, scene), size, controls);
}

/** Keep the whole saved world rectangle on the board or in a handout diagram. */
export function savedCamera(view: SavedView | undefined, size: Size, shared: Viewport): Viewport {
  if (!view?.viewport) return shared;
  const { frame, viewport } = view;
  if (!frame) return viewport;
  const k = Math.min(size.width / frame.width, size.height / frame.height);
  return { ...viewport, zoom: Math.min(MAX_ZOOM, Math.max(MIN_ZOOM, viewport.zoom * k)) };
}

interface Framing {
  readonly viewport: Viewport;
  readonly needsFit: boolean;
}

/**
 * Only on arrival. Keep the prepared centre, with a bounded zoom correction for
 * a vertex that moved off the sheet. Very distant points may need a deliberate Fit.
 */
export function stepFraming(
  arrival: EditorState,
  step: number,
  size: Size,
  shared: Viewport,
): Framing {
  const viewport = savedCamera(arrival.doc.views[step], size, shared);
  const { width, height } = size;
  let dx = 0;
  let dy = 0;
  for (const { shape } of presentScene(arrival, step).primitives) {
    if (shape.kind !== 'point') continue;
    const p = toScreen({ size, viewport }, shape.at);
    dx = Math.max(dx, Math.abs(p.x - width / 2));
    dy = Math.max(dy, Math.abs(p.y - height / 2));
  }
  if (dx <= width / 2 && dy <= height / 2) return { viewport, needsFit: false };
  const roomX = width / 2 - Math.min(width / 8, 36);
  const roomY = height / 2 - Math.min(height / 5, 80);
  const k = Math.min(roomX / dx, roomY / dy);
  const zoom = Math.max(MIN_ZOOM, viewport.zoom / 3, viewport.zoom * k);
  return { viewport: { ...viewport, zoom }, needsFit: k < 1 / 3 || viewport.zoom * k < MIN_ZOOM };
}

/**
 * Reuse only positions, never the union's visibility, layer opacity or z-order.
 * A fixed image suppressed against its source in the union has its own place in
 * an image-only view. With one view the ordinary layout already is the union.
 */
export function stableDisplay(scene: Scene, all: DisplayList | null, view: View): DisplayList {
  const current = layout(scene, view);
  const places = new Map(all?.labels.map((l) => [l.id, l]));
  const labels =
    all === null
      ? current.labels
      : current.labels.map((label) => {
          const place = places.get(label.id);
          if (!place) return label;
          const { at, align, angle, baseline } = place;
          return { ...label, at, align, angle, baseline };
        });
  return { ...current, labels, problem: null, undrawable: [] };
}
