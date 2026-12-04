/** Figure-space annotations. A single sample makes a dot. Pen width is in CSS pixels. */
export interface InkStroke {
  readonly color: string;
  readonly width: number;
  readonly points: readonly { readonly x: number; readonly y: number }[];
}

export const MAX_STROKE_POINTS = 4096;
const MAX_FIGURE_POINTS = 32000;
const MAX_STROKES = 1024;

export function strokeProblem(
  stroke: InkStroke,
  existing: readonly InkStroke[],
): string | undefined {
  if (!/^#[0-9a-f]{6}$/iu.test(stroke.color)) return 'Use a six-digit hex pen colour.';
  if (!Number.isInteger(stroke.width) || stroke.width < 1 || stroke.width > 24)
    return 'Use a whole pen width from 1 to 24 pixels.';
  if (
    !stroke.points.length ||
    stroke.points.length > MAX_STROKE_POINTS ||
    !stroke.points.every((p) => Number.isFinite(p.x) && Number.isFinite(p.y))
  )
    return 'A stroke needs 1 to 4096 finite coordinate pairs.';
  if (
    existing.length >= MAX_STROKES ||
    existing.reduce((count, s) => count + s.points.length, stroke.points.length) > MAX_FIGURE_POINTS
  )
    return 'This figure has reached its drawing limit. Remove a stroke or start another figure.';
  return undefined;
}
