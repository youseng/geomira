import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useLayoutEffect,
  useMemo,
  useState,
} from 'react';

/**
 * The reader's choice of colours (ADR-0277): the device's scheme, or always light or dark. The
 * choice is host UI state with its own key, so a second tab that saves its workspace
 * preferences cannot undo it. It is on the page as <html data-scheme="light" | "dark">, absent
 * for the device's; the short script in index.html and about.html sets it before the first
 * paint.
 */
export const SCHEMES = ['system', 'light', 'dark'] as const;
export type Scheme = (typeof SCHEMES)[number];
export const SCHEME_KEY = 'geomira.scheme';

/** A stored or typed value as a choice; anything else follows the device. */
export function schemeOf(value: unknown): Scheme {
  return SCHEMES.find((s) => s === value) ?? 'system';
}

export function readScheme(): Scheme {
  try {
    return schemeOf(localStorage.getItem(SCHEME_KEY));
  } catch {
    return 'system';
  }
}

function writeScheme(scheme: Scheme): void {
  try {
    localStorage.setItem(SCHEME_KEY, scheme);
  } catch {
    /* Without storage the choice lasts for this visit. */
  }
}

export interface SchemeChoice {
  readonly scheme: Scheme;
  readonly choose: (scheme: Scheme) => void;
}

export const SchemeContext = createContext<SchemeChoice>({
  scheme: 'system',
  choose: () => undefined,
});

export function useSchemeChoice(): SchemeChoice {
  return useContext(SchemeContext);
}

/** The page's one choice: kept on <html>, stored, and followed when another tab changes it. */
export function useSchemeState(): SchemeChoice {
  const [scheme, setScheme] = useState(readScheme);
  useLayoutEffect(() => {
    const root = document.documentElement;
    if (scheme === 'system') root.removeAttribute('data-scheme');
    else root.setAttribute('data-scheme', scheme);
  }, [scheme]);
  useEffect(() => {
    const follow = (e: StorageEvent) => {
      // A null key: the whole storage was cleared.
      if (e.key === SCHEME_KEY || e.key === null) setScheme(schemeOf(e.newValue));
    };
    addEventListener('storage', follow);
    return () => {
      removeEventListener('storage', follow);
    };
  }, []);
  const choose = useCallback((next: Scheme) => {
    setScheme(next);
    writeScheme(next);
  }, []);
  return useMemo(() => ({ scheme, choose }), [scheme, choose]);
}
