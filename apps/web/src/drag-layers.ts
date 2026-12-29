import type { DisplayItem, Path } from '@geomira/scene/types';

/** Ignore short spans, where a texture copy can cost more than the strokes it replaces. */
const MIN_RUN = 12;
// Up to 16 MiB of RGBA backing storage per active drag, even at high device pixel ratios.
const MAX_PIXELS = 4 * 1024 * 1024;
type Range = readonly [start: number, end: number];

function samePath(a: Path, b: Path | undefined) {
  if (!b) return false;
  if (a.kind === 'poly')
    return (
      b.kind === 'poly' &&
      a.closed === b.closed &&
      a.pts.length === b.pts.length &&
      a.pts.every((p, i) => p.x === b.pts[i]?.x && p.y === b.pts[i].y)
    );
  if (b.kind === 'poly' || a.c.x !== b.c.x || a.c.y !== b.c.y || a.r !== b.r) return false;
  return a.kind === 'dot'
    ? b.kind === 'dot'
    : b.kind === 'arc' && a.from === b.from && a.to === b.to;
}

/** Match every field drawItem reads. Filled shapes always take the original vector path. */
function stable(a: DisplayItem | undefined, b: DisplayItem) {
  if (!a || a.id !== b.id || a.kind !== b.kind || a.fill || b.fill) return false;
  const { style: s } = a,
    { style: t } = b;
  return (
    s.color === t.color &&
    s.width === t.width &&
    s.opacity === t.opacity &&
    s.dash === t.dash &&
    a.paths.length === b.paths.length &&
    a.paths.every((p, i) => samePath(p, b.paths[i]))
  );
}

export function stableRanges(previous: readonly DisplayItem[], items: readonly DisplayItem[]) {
  const ranges: Range[] = [];
  let start = 0;
  for (let i = 0; i <= items.length; i++) {
    const item = items[i];
    if (item && stable(previous[i], item)) continue;
    if (i - start >= MIN_RUN) ranges.push([start, i]);
    start = i + 1;
  }
  return ranges;
}

// Some browsers support drawing but have no context-loss query.
function lost(context: { isContextLost?: () => boolean }) {
  return context.isContextLost?.() === true;
}

interface Layer {
  readonly end: number;
  readonly ctx: CanvasRenderingContext2D;
}
type DrawItem<T> = (ctx: CanvasRenderingContext2D, item: DisplayItem, theme: T) => void;

/** One surface, one drag. Halos and labels remain live on either side of the shape pass.
 * Adjacent static runs keep their exact position in the paint order. */
export class DragLayers {
  private previous: readonly DisplayItem[] = [];
  private layers = new Map<number, Layer>();
  private theme?: unknown;
  /** Text positions still follow every frame. Widths depend only on the font and run. */
  readonly widths = new Map<string, number>();
  private x = 0;
  private y = 0;

  draw<T>(
    ctx: CanvasRenderingContext2D,
    items: readonly DisplayItem[],
    theme: T,
    scale: { readonly x: number; readonly y: number },
    draw: DrawItem<T>,
  ) {
    const { width, height, ownerDocument } = ctx.canvas;
    const budget = Math.min(5, Math.floor(MAX_PIXELS / (width * height)));
    const reuse = budget > 0 && this.theme === theme && this.x === scale.x && this.y === scale.y;
    const ranges = reuse ? stableRanges(this.previous, items).slice(0, budget) : [];
    const next = new Map<number, Layer>();
    for (const [start, end] of ranges) {
      const saved = this.layers.get(start);
      if (
        saved &&
        saved.end === end &&
        saved.ctx.canvas.width === width &&
        saved.ctx.canvas.height === height &&
        !lost(saved.ctx)
      ) {
        next.set(start, saved);
        continue;
      }
      const surface = ownerDocument.createElement('canvas');
      surface.width = width;
      surface.height = height;
      const layer = surface.getContext('2d');
      if (!layer) continue;
      layer.setTransform(scale.x, 0, 0, scale.y, 0, 0);
      layer.lineCap = layer.lineJoin = 'round';
      for (const item of items.slice(start, end)) draw(layer, item, theme);
      next.set(start, { end, ctx: layer });
    }
    this.theme = theme;
    this.x = scale.x;
    this.y = scale.y;
    this.previous = items;
    this.layers = next;
    for (let i = 0; i < items.length; i++) {
      const layer = next.get(i);
      if (layer) {
        ctx.globalAlpha = 1;
        ctx.drawImage(layer.ctx.canvas, 0, 0, width / scale.x, height / scale.y);
        i = layer.end - 1;
      } else {
        const item = items[i];
        if (item) draw(ctx, item, theme);
      }
    }
  }
}
