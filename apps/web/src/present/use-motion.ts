import { useCallback, useLayoutEffect, useRef, useState } from 'react';
import type { PresentSession } from '@geomira/editor/present';
import type { DisplayList } from '@geomira/scene/display';
import { transition, MOVE_MS } from './motion';

/** Only a reveal, Reset or a chosen framing animates. Drag, pinch and wheel stay direct. */
export function useMotion(target: DisplayList, session: PresentSession, fits: number) {
  const [picture, setPicture] = useState<DisplayList | null>(null);
  const cancel = useRef<null | (() => void)>(null);
  const finish = useCallback(() => {
    cancel.current?.();
  }, []);
  const previous = useRef({ target, session, fits });
  useLayoutEffect(() => {
    const before = previous.current;
    previous.current = { target, session, fits };
    const old = before.session;
    const reveal = old.step !== session.step || old.showSaved !== session.showSaved;
    const reset = old.live.doc !== session.live.doc && session.live.doc === session.baseline.doc;
    const framing = before.fits !== fits || (old.camera !== null && session.camera === null);
    if (session.blank || before.target === target || !(reveal || reset || framing)) return;
    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    if (reduced.matches) return;
    const start = performance.now();
    let request = 0;
    const stop = () => {
      cancelAnimationFrame(request);
      reduced.removeEventListener('change', stop);
      cancel.current = null;
      setPicture(null);
    };
    const draw = (now: number) => {
      const elapsed = now - start;
      if (elapsed >= MOVE_MS) {
        stop();
        return;
      }
      setPicture(transition(before.target, target, elapsed));
      request = requestAnimationFrame(draw);
    };
    reduced.addEventListener('change', stop);
    cancel.current = stop;
    draw(start);
    return stop;
  }, [target, session.blank, fits]);
  return { display: picture ?? target, finish };
}
