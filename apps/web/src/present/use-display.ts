import { useLayoutEffect, useMemo, useState, type RefObject } from 'react';
import { presentScene, type PresentSession } from '@geomira/editor/present';
import { layout } from '@geomira/scene/display';
import type { Size } from '@geomira/scene/viewport';
import {
  boardScale,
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
function useArrival(s: PresentSession) {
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

/** One projection per geometry, viewport and drawing surface. Hover and ink do not relayout. */
export function useBoardDisplay(s: PresentSession, css: Size, text: TextSize) {
  const scale = boardScale(css, text);
  const size = useMemo(() => paperSize(css, scale), [css, scale]);
  const shared = useMemo(
    () => sharedFraming(s.baseline, size, s.showSaved),
    [s.baseline, size, s.showSaved],
  );
  const arrival = useArrival(s);
  const frame = useMemo(
    () => stepFraming(arrival, s.step, size, shared),
    [arrival, s.step, size, shared],
  );
  const viewport = s.camera ?? frame.viewport;
  const view = useMemo(() => ({ viewport, size }), [viewport, size]);
  const { doc, values } = s.live;
  const visible = useMemo(
    () => presentScene(s.live, s.step, s.showSaved),
    [doc, values, s.step, s.showSaved],
  );
  const union = useMemo(
    () => (doc.views.length < 2 ? null : presentScene(s.live, 'all')),
    [doc, values],
  );
  const places = useMemo(() => (union ? layout(union, view) : null), [union, view]);
  const display = useMemo(() => stableDisplay(visible, places, view), [visible, places, view]);
  return { scale, size, viewport, display, visible, needsFit: s.camera === null && frame.needsFit };
}
