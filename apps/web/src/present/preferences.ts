import { useLayoutEffect, useState } from 'react';
import { useTheme, DARK_THEME } from '../theme';
import { LIGHT_THEME } from '../render';
import type { TextSize } from './camera';

const KEY = 'geomira.present.scheme';
type BoardScheme = 'light' | 'dark';

function read(defaultTheme: BoardScheme): BoardScheme {
  try {
    const saved = localStorage.getItem(KEY);
    if (saved === 'light' || saved === 'dark') return saved;
  } catch {
    // A storage-denied visit can still choose its own colours.
  }
  return defaultTheme;
}

export function useBoardPreferences() {
  const page = useTheme();
  const [scheme, setScheme] = useState(() => read(page === DARK_THEME ? 'dark' : 'light'));
  const [text, setText] = useState<TextSize>(1);
  const choose = (next: string) => {
    if (next !== 'light' && next !== 'dark') return;
    setScheme(next);
    try {
      localStorage.setItem(KEY, next);
    } catch {
      // Do not touch the editor's recovery or colour setting.
    }
  };
  return { scheme, choose, text, setText, theme: scheme === 'light' ? LIGHT_THEME : DARK_THEME };
}

export type Preferences = ReturnType<typeof useBoardPreferences>;

/** The browser's full-screen state never decides whether the editor is exposed. */
export async function fullScreen(on: boolean): Promise<boolean> {
  try {
    if (on && !document.fullscreenElement) await document.documentElement.requestFullscreen();
    if (!on && document.fullscreenElement) await document.exitFullscreen();
    return true;
  } catch {
    return false;
  }
}

export function useFullScreen() {
  const [active, setActive] = useState(Boolean(document.fullscreenElement));
  const [refused, setRefused] = useState(false);
  useLayoutEffect(() => {
    const see = () => {
      setActive(Boolean(document.fullscreenElement));
    };
    document.addEventListener('fullscreenchange', see);
    return () => {
      document.removeEventListener('fullscreenchange', see);
    };
  }, []);
  const toggle = () => {
    void fullScreen(!active).then((ok) => {
      setRefused(!ok);
    });
  };
  return { active, toggle, refused };
}
