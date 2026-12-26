import { useLayoutEffect, useMemo, useState, type RefObject } from 'react';
import { presentScene, type PresentSession } from '@geomira/editor/present';
import { layout } from '@geomira/scene/display';
import { MAX_ZOOM, MIN_ZOOM, type Size } from '@geomira/scene/viewport';
import {
  boardScale,
  fitBounds,
  paperSize,
  sharedFraming,
  stepFraming,
  stableDisplay,
  type TextSize,
} from './camera';

/** Measure the actual paper, including when it lives in another window. */
export function usePaperSize(ref: RefObject<HTMLElement | null>): Size {
  const [size, set] = useState<Size>({ width: 1, height: 1 });
  useLayoutEffect(() => {
    const paper = ref.current;
    if (!paper) return;
    const measure = () => {
      const width = paper.clientWidth;
      const height = paper.clientHeight;
      if (width > 0 && height > 0)
        set((before) =>
          before.width === width && before.height === height ? before : { width, height },
        );
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(paper);
    return () => {
      observer.disconnect();
    };
  }, [ref]);
  return size;
}

/** Snapshot the geometry at a view change. A drag or even its release must never reframe. */
export function useArrival(s: PresentSession) {
  const [arrival, set] = useState({ step: s.step, live: s.live });
  if (
    s.step !== arrival.step ||
    (s.live.doc === s.baseline.doc && arrival.live.doc !== s.baseline.doc)
  ) {
    const current = { step: s.step, live: s.live };
    set(current);
    return current.live;
  }
  return arrival.live;
}

/** Share the step arrival between screens, including a reconnected or resized projector.
 * A preview instead arrives on the next step with the currently dragged figure. */
export function useBoardScene(
  s: PresentSession,
  css: Size,
  text: TextSize,
  arrival: PresentSession['live'],
  interactive = false,
) {
  const scale = boardScale(css, text);
  // The navigation pill is 52 CSS px high plus --present-edge (board.css).
  const edge = Math.min(48, Math.max(14, Math.min(css.width, css.height) * 0.028));
  const controls = interactive ? (52 + edge) / scale : 0;
  const size = useMemo(() => paperSize(css, scale), [css, scale]);
  const shared = useMemo(
    () => sharedFraming(s.baseline, size, s.showSaved, controls),
    [s.baseline, size, s.showSaved, controls],
  );
  const frame = useMemo(
    () => stepFraming(arrival, s.step, size, shared),
    [arrival, s.step, size, shared],
  );
  const { camera } = s;
  const viewport = useMemo(() => {
    const base =
      camera?.bounds === undefined ? frame.viewport : fitBounds(camera.bounds, size, controls);
    if (!camera?.manual) return base;
    const { cx, cy, ratio } = camera.manual;
    return { cx, cy, zoom: Math.max(MIN_ZOOM, Math.min(MAX_ZOOM, base.zoom * ratio)) };
  }, [camera, size, frame.viewport, controls]);
  const { doc, values } = s.live;
  const visible = useMemo(
    () => presentScene(s.live, s.step, s.showSaved),
    [doc, values, s.step, s.showSaved],
  );
  return { scale, size, viewport, visible, needsFit: s.camera === null && frame.needsFit };
}

/** One projection per geometry, viewport and drawing surface. Hover and ink do not relayout. */
export function useBoardDisplay(
  s: PresentSession,
  css: Size,
  text: TextSize,
  arrival: PresentSession['live'],
  interactive = false,
) {
  const scene = useBoardScene(s, css, text, arrival, interactive);
  const { viewport, size, visible } = scene;
  const view = useMemo(() => ({ viewport, size }), [viewport, size]);
  const { doc, values } = s.live;
  const union = useMemo(
    () => (doc.views.length < 2 ? null : presentScene(s.live, 'all')),
    [doc, values],
  );
  const places = useMemo(() => (union ? layout(union, view) : null), [union, view]);
  const display = useMemo(() => stableDisplay(visible, places, view), [visible, places, view]);
  return { ...scene, display };
}
