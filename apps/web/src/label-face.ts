import { useState, useEffect } from 'react';
import { LIGHT_THEME } from './render';

/**
 * The label face (an @font-face of local fonts) loads on first use; a canvas does not redraw
 * by itself when it arrives, so the board draws again once it has loaded (Run 9b).
 */
export function useLabelFace(owner?: Document): number {
  const [loaded, setLoaded] = useState(0);
  useEffect(() => {
    let live = true;
    (owner ?? document).fonts
      .load(`${String(LIGHT_THEME.fontSize)}px ${LIGHT_THEME.fontFamily}`)
      .then(
        () => {
          if (live) setLoaded((n) => n + 1);
        },
        () => undefined,
      );
    return () => {
      live = false;
    };
  }, [owner]);
  return loaded;
}
