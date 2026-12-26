import type { KeyboardEvent, PointerEvent as ReactPointerEvent } from 'react';

type Hold = () => () => void;

/**
 * A click may finish after the source timer expires. Bridge the press, then let
 * the clicked menu or Present take over. Do not capture the pointer: releasing
 * off the button must still cancel the click and resume ordinary editing.
 */
export function draftPress(hold: Hold | undefined) {
  if (!hold) return {};
  return {
    onPointerDown(event: ReactPointerEvent<HTMLButtonElement>) {
      if (event.button !== 0 || !event.isPrimary) return;
      const id = event.pointerId;
      const { end, options } = pause(hold);
      const finish = (e: PointerEvent) => {
        if (e.pointerId === id) end();
      };
      window.addEventListener('pointerup', finish, options);
      window.addEventListener('pointercancel', finish, options);
    },
    onKeyDown(event: KeyboardEvent<HTMLButtonElement>) {
      if (event.key !== ' ' || event.repeat) return;
      const { end, options } = pause(hold);
      window.addEventListener(
        'keyup',
        (e) => {
          if (e.key === ' ') end();
        },
        options,
      );
    },
  };
}

function pause(hold: Hold) {
  const release = hold();
  const controller = new AbortController();
  const options = { capture: true, signal: controller.signal };
  const end = () => {
    controller.abort();
    release();
  };
  window.addEventListener('blur', end, { signal: controller.signal });
  return { end, options };
}
