import { useCallback, useSyncExternalStore } from 'react';
import { paletteColour } from '@geomira/scene/palette';
import { LIGHT_THEME, type Theme } from './render';
import { useSchemeChoice } from './scheme';

/**
 * The canvas in the dark scheme (ADR-0276): near-black paper, light ink, and every colour of
 * the figure moved until it reads on that paper. Only the screen changes: the document keeps
 * its colours as written, and the exports, the handout and the print are always light.
 */

/** The least contrast of a drawn colour with the paper: WCAG AA for the labels' size. */
export const DARK_CONTRAST = 4.5;
const PAPER = '#15181b';
const INK = '#e8e8e4';

type Rgb = readonly [number, number, number];

/** "#rgb", "#rrggbb", "#rrggbbaa" or the canvas's "rgba(r, g, b, a)" as [0, 1] parts. */
function parse(css: string): { rgb: Rgb; alpha: string } | null {
  const short = /^#([0-9a-f])([0-9a-f])([0-9a-f])$/iu.exec(css);
  const long = /^#([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})?$/iu.exec(css);
  const hex = short ?? long;
  if (hex !== null) {
    const part = (i: number) => {
      const t = hex[i] ?? '0';
      return parseInt(t.length === 1 ? t + t : t, 16) / 255;
    };
    return { rgb: [part(1), part(2), part(3)], alpha: long?.[4] ?? '' };
  }
  const rgba = /^rgba?\((\d+), (\d+), (\d+)(?:, ([\d.]+))?\)$/u.exec(css);
  if (rgba === null) return null;
  const alpha = Math.round(255 * Number(rgba[4] ?? 1));
  return {
    rgb: [Number(rgba[1]) / 255, Number(rgba[2]) / 255, Number(rgba[3]) / 255],
    alpha: alpha >= 255 ? '' : alpha.toString(16).padStart(2, '0'),
  };
}

function hexOf(rgb: Rgb, alpha: string): string {
  const part = (v: number) =>
    Math.round(255 * Math.max(0, Math.min(1, v)))
      .toString(16)
      .padStart(2, '0');
  return `#${rgb.map(part).join('')}${alpha}`;
}

function luminance(rgb: Rgb): number {
  const [r, g, b] = rgb.map((v) => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));
  return 0.2126 * (r ?? 0) + 0.7152 * (g ?? 0) + 0.0722 * (b ?? 0);
}

/** The WCAG contrast of two hex colours. */
export function contrast(a: string, b: string): number {
  const [x, y] = [a, b].map((c) => luminance(parse(c)?.rgb ?? [0, 0, 0]));
  const [hi, lo] = [Math.max(x ?? 0, y ?? 0), Math.min(x ?? 0, y ?? 0)];
  return (hi + 0.05) / (lo + 0.05);
}

/** Greys: less colourful than this are turned over instead of lightened. */
const NEUTRAL = 0.12;

/**
 * The colour drawn on the dark paper for a colour chosen on the light one. A grey is turned
 * over (black is the light ink, white is the paper); any other colour keeps its hue and is
 * mixed with white until it has DARK_CONTRAST. Degenerate cases: a colour that reads already
 * → itself; a string that is no hex or rgba() → as written.
 */
export function onDark(css: string): string {
  const c = parse(css);
  if (c === null) return css;
  const { rgb, alpha } = c;
  const mean = (rgb[0] + rgb[1] + rgb[2]) / 3;
  if (Math.max(...rgb) - Math.min(...rgb) < NEUTRAL) {
    const [paper, ink] = [parse(PAPER)?.rgb, parse(INK)?.rgb];
    if (paper === undefined || ink === undefined) return css;
    const mix = (i: 0 | 1 | 2) => paper[i] + (ink[i] - paper[i]) * (1 - mean);
    return hexOf([mix(0), mix(1), mix(2)], alpha);
  }
  for (let k = 0; k <= 20; k++) {
    const light = (v: number) => v + (1 - v) * (k / 20);
    const next = hexOf([light(rgb[0]), light(rgb[1]), light(rgb[2])], '');
    if (contrast(next, PAPER) >= DARK_CONTRAST) return next + alpha;
  }
  return css;
}

export const DARK_THEME: Theme = {
  ...LIGHT_THEME,
  background: PAPER,
  foreground: INK,
  hover: '#7fb4ff',
  selection: '#7aa7ff',
  fillAlpha: 0.14,
  drawn: onDark,
};

const QUERY = '(prefers-color-scheme: dark)';

function subscribe(change: () => void): () => void {
  const media = matchMedia(QUERY);
  media.addEventListener('change', change);
  return () => {
    media.removeEventListener('change', change);
  };
}

/** The canvas theme of the chosen scheme, or of the device's; it follows a change at once. */
export function useTheme(): Theme {
  const { scheme } = useSchemeChoice();
  const device = useSyncExternalStore(
    subscribe,
    () => matchMedia(QUERY).matches,
    () => false,
  );
  return scheme === 'dark' || (scheme === 'system' && device) ? DARK_THEME : LIGHT_THEME;
}

/** A CSS colour as the canvas writes it (#rrggbb or rgba()); as written if it is unreadable. */
export function resolved(css: string): string {
  if (parse(css) !== null || typeof document === 'undefined') return css;
  const ctx = document.createElement('canvas').getContext('2d');
  if (ctx === null) return css;
  ctx.fillStyle = css;
  return ctx.fillStyle;
}

/** The colour a style colour has on screen (null: the ink), for page elements beside the canvas. */
export function screenColour(theme: Theme, color: string | null): string {
  const c = paletteColour(color);
  if (c === null) return theme.foreground;
  return theme.drawn === undefined ? c : theme.drawn(resolved(c));
}

/** screenColour in the current theme. */
export function useScreenColour(): (color: string | null) => string {
  const theme = useTheme();
  return useCallback((color) => screenColour(theme, color), [theme]);
}
