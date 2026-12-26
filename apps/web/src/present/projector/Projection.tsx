import { memo, useLayoutEffect, useMemo, useRef, type RefObject } from 'react';
import { createPortal } from 'react-dom';
import type { PresentSession } from '@geomira/editor/present';
import type { Size } from '@geomira/scene/viewport';
import { DARK_THEME } from '../../theme';
import { Frame, type BoardFrame } from '../Frame';
import type { TextSize } from '../camera';
import { useBoardToolsFrame } from '../teaching';
import { useBoardDisplay } from '../use-display';
import { useMotion } from '../use-motion';

/** Private, held in the presenting page. Used for layout at the destination size. */
export interface Source {
  readonly session: PresentSession;
  readonly arrival: PresentSession['live'];
  readonly fits: number;
  readonly text: TextSize;
  readonly frame: BoardFrame;
}

/** The entire public surface. Only this frame crosses the portal. */
const Audience = memo(function Audience({ frame }: { readonly frame: BoardFrame }) {
  return (
    <div className="presentation" data-board-theme={frame.theme === DARK_THEME ? 'dark' : 'light'}>
      <Frame frame={frame} />
    </div>
  );
});

interface Props {
  readonly source: Source;
  readonly size: Size;
  readonly held: boolean;
  readonly mount: HTMLElement;
  readonly interrupt: RefObject<(() => void) | null>;
}

/** Lay out before the portal. Never enter or leave a freeze via a transition. */
export function Projection({ source, size, held, mount, interrupt }: Props) {
  const { session, text, frame } = source;
  const drawing = useBoardDisplay(session, size, text, source.arrival);
  const motion = useMotion(drawing.display, session, source.fits);
  const frozen = useRef(held);
  const instant = held || frozen.current !== held;
  useLayoutEffect(() => {
    if (frozen.current !== held) motion.finish();
    frozen.current = held;
    interrupt.current = motion.finish;
    return () => {
      interrupt.current = null;
    };
  }, [held, motion.finish, interrupt]);
  const display = instant ? drawing.display : motion.display;
  const marks = useBoardToolsFrame(session, display, frame);
  const projected: BoardFrame = useMemo(
    () =>
      Object.freeze({
        display,
        scale: drawing.scale,
        question: frame.question,
        theme: frame.theme,
        ink: marks.ink,
        laser: marks.laser,
        focus: marks.focus,
        ghost: marks.ghost,
      }),
    [display, drawing.scale, frame.question, frame.theme, marks],
  );
  return createPortal(<Audience frame={projected} />, mount);
}
