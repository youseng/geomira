import { useCallback, useLayoutEffect, useMemo, useRef, useState, type RefObject } from 'react';
import type { EditorState } from '@geomira/editor/state';
import type { Scene } from '@geomira/scene/types';
import type { Size, Vec2 } from '@geomira/scene/viewport';
import { layout } from '@geomira/scene/display';
import { barScene, placeBar, type BarScene } from './selbar-place';

/** The bar's size before it was ever measured (CSS px). */
const FIRST: Size = { width: 380, height: 44 };

const NOWHERE = { around: null, corner: null };

export interface BarSpot {
  readonly ref: RefObject<HTMLDivElement | null>;
  /** The bar's corner from the strip's (above it: negative), or null: it stays in the strip. */
  readonly at: Vec2 | null;
  /** A drag moves the figure under the bar: it is hidden until the drag ends. */
  readonly hidden: boolean;
}

/**
 * Places the selection bar beside the selection (selbar-place.ts, ADR-0275). It floats only in
 * the Move tool, where the next click selects; while a construction tool is active the canvas
 * stays free for its picks. A phone keeps the bar in its strip, with finger-sized buttons.
 */
export function useSelectionBarSpot(p: {
  readonly state: EditorState;
  readonly scene: Scene;
  readonly size: Size | null;
  readonly floats: boolean;
}): BarSpot {
  const { state, scene, size } = p;
  const ref = useRef<HTMLDivElement>(null);
  const [bar, setBar] = useState(FIRST);
  const floats = p.floats && state.tool === 'move' && state.selection.length > 0;
  const dragging = state.drag !== null;
  const around = useMemo(() => {
    if (!floats || dragging || size === null) return null;
    return barScene(layout(scene, { viewport: state.viewport, size }), state.selection);
  }, [floats, dragging, scene, size, state.viewport, state.selection]);
  // A drag keeps the last place: the bar is hidden, and no frame computes a new one.
  const last = useRef<{ around: BarScene | null; corner: Vec2 | null }>(NOWHERE);
  if (!dragging) {
    const keep = last.current.around === around ? last.current.corner : null;
    const corner = around === null || size === null ? null : placeBar(around, bar, size, keep);
    last.current = { around, corner };
  }
  const { corner } = last.current;
  // The strip starts where the canvas ends, and the bar is positioned from the strip.
  const at =
    !floats || corner === null || size === null ? null : { x: corner.x, y: corner.y - size.height };
  const shown = at !== null;
  const measure = useCallback(() => {
    const el = ref.current;
    if (el === null) return;
    const { offsetWidth: width, offsetHeight: height } = el;
    setBar((old) => (old.width === width && old.height === height ? old : { width, height }));
  }, []);
  // The buttons of a new selection arrive in two updates. Each is measured before it is painted:
  // the observer runs later, and until then the larger bar would cover a point.
  useLayoutEffect(() => {
    if (shown && !dragging) measure();
  });
  useLayoutEffect(() => {
    const el = ref.current;
    if (!shown || el === null) return undefined;
    const observer = new ResizeObserver(measure);
    observer.observe(el, { box: 'border-box' });
    return () => {
      observer.disconnect();
    };
  }, [shown, measure]);
  return { ref, at, hidden: floats && dragging };
}
