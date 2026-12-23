/**
 * Text boxes on a canvas (ADR-0085): the PNG export and every surface without the board's
 * DOM overlay (TextBoxes.tsx) draw a box here: its background, then its plain text (formulas
 * read by the scene's plainMath, since a canvas has no TeX), line by line from its top-left
 * corner. The width is the box's own, else its longest line as measured.
 */
import type { TextFont } from '@geomira/kernel/document';
import { paletteColour } from '@geomira/scene/palette';
import { boxPadding, lineHeight, type TextBoxStyle } from '@geomira/scene/text-box';
import type { PlacedBox, PlacedLabel } from '@geomira/scene/types';
import { assertNever } from '@geomira/num/assert';

/** What drawBox uses of a 2D context (render.ts's Canvas2D has it all). */
type BoxCanvas = Pick<
  CanvasRenderingContext2D,
  | 'measureText'
  | 'globalAlpha'
  | 'fillStyle'
  | 'fillRect'
  | 'fillText'
  | 'textAlign'
  | 'textBaseline'
>;

/** The CSS font family of a box font (the board's overlay uses the same). */
export function boxFamily(font: TextFont): string {
  switch (font) {
    case 'sans':
      return 'system-ui, "Segoe UI", Roboto, Helvetica, Arial, sans-serif';
    case 'serif':
      return 'Georgia, "Times New Roman", Times, serif';
    case 'mono':
      return 'ui-monospace, Menlo, Consolas, "DejaVu Sans Mono", monospace';
    default:
      return assertNever(font, 'text font');
  }
}

/** The CSS font of a box (its size and family). */
export function boxFont(style: TextBoxStyle): string {
  return `${String(style.size)}px ${boxFamily(style.font)}`;
}

/** The ink of a box with a background: the light theme's, in every theme. */
const PAPER_INK = '#1b1f24';

/**
 * A box's text colour. A box with its own background is a sheet of paper on the canvas: it
 * keeps its colours in the dark theme (ADR-0276). Other text follows the theme.
 */
export function boxInk(
  color: string | null,
  filled: boolean,
  theme: { readonly foreground: string; readonly drawn?: (css: string) => string },
): string {
  if (filled) return color ?? PAPER_INK;
  if (color === null) return theme.foreground;
  return theme.drawn === undefined ? color : theme.drawn(color);
}

/** Draws a text box's background and lines at its label's corner. */
export function drawBox(
  ctx: BoxCanvas,
  l: PlacedLabel,
  box: PlacedBox,
  theme: { readonly foreground: string; readonly drawn?: (css: string) => string },
  fonts: { set(font: string): void },
): void {
  const s = box.style;
  const pad = boxPadding(s);
  // Later layers can draw point labels after this box. Keep their font cache in sync.
  fonts.set(boxFont(s));
  const widest = Math.max(0, ...box.lines.map((line) => ctx.measureText(line).width));
  const width = (s.width ?? widest) + 2 * pad;
  const height = box.lines.length * lineHeight(s) + 2 * pad;
  ctx.globalAlpha = l.opacity;
  const fill = paletteColour(s.fill);
  if (fill !== null) {
    ctx.fillStyle = fill;
    ctx.fillRect(l.at.x, l.at.y, width, height);
  }
  ctx.fillStyle = boxInk(l.color, fill !== null, theme);
  ctx.textAlign = 'left';
  ctx.textBaseline = 'top';
  for (const [i, line] of box.lines.entries())
    ctx.fillText(
      line,
      l.at.x + pad,
      l.at.y + pad + i * lineHeight(s) + (lineHeight(s) - s.size) / 2,
    );
}
