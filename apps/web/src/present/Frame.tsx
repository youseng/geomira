import {
  memo,
  useLayoutEffect,
  useMemo,
  useRef,
  type CanvasHTMLAttributes,
  type RefObject,
} from 'react';
import { DragLayers } from '../drag-layers';
import { paletteColour } from '@geomira/scene/palette';
import type { DisplayList } from '@geomira/scene/display';
import type { PlacedLabel } from '@geomira/scene/types';
import { useLabelFace } from '../label-face';
import { drawDisplay, LIGHT_THEME, NO_UI, type Theme } from '../render';
import { boxCss, BoxContent } from '../TextBoxes';
import { contrast, resolved, screenColour } from '../theme';
import { watchPixelRatio } from '../surface';
import { Laser } from './laser';
import type { TeachingMarks } from './teaching';
import { FOCUS_OPACITY, withTeaching, type TeachingPicture } from './teaching-paint';

/** Only audience-facing content. No editor, document, diagnostics or navigation state. */
export interface BoardFrame extends TeachingMarks {
  readonly question: string;
  readonly display: DisplayList;
  readonly theme: Theme;
  readonly scale: number;
}

type Picture = TeachingPicture & Pick<BoardFrame, 'theme' | 'scale'>;

/** A lightly coloured label may read poorly on paper. Keep the stroke and use ink for the text. */
function readable(label: PlacedLabel, theme: Theme): PlacedLabel {
  const fill = paletteColour(label.box?.style.fill ?? null);
  if (!fill && !label.color) return label;
  const paper = fill ? resolved(fill) : theme.background;
  const colour = screenColour(fill ? LIGHT_THEME : theme, label.color);
  if (contrast(resolved(colour), paper) >= 4.5) return label;
  // A filled box keeps its own background even in Dark. Use the more legible ink.
  const color = fill ? (contrast('#000', paper) >= 4.5 ? '#000' : '#fff') : null;
  return { ...label, color };
}

function paint(canvas: HTMLCanvasElement, frame: Picture, layers?: DragLayers): void {
  const owner = canvas.ownerDocument.defaultView;
  const ctx = canvas.getContext('2d');
  if (!ctx || !owner) return;
  const { display, theme, scale } = frame;
  const { width, height } = display.view.size;
  const raster = scale * owner.devicePixelRatio;
  const w = Math.max(1, Math.round(width * raster));
  const h = Math.max(1, Math.round(height * raster));
  if (canvas.width !== w) canvas.width = w;
  if (canvas.height !== h) canvas.height = h;
  const dpr = { x: w / width, y: h / height };
  const layer = (list: DisplayList, paperOpacity: number) => {
    const labels = list.labels.map((l) => readable(l, theme));
    const drag = layers && !frame.foreground ? { layers, context: ctx } : undefined;
    drawDisplay(ctx, { ...list, labels }, NO_UI, theme, dpr, 'dom', paperOpacity, drag);
  };
  layer(display, 1);
  if (frame.foreground) layer(frame.foreground, 1 - FOCUS_OPACITY);
}

interface FigureProps<T = Picture> {
  readonly frame: T;
  readonly dragging?: boolean;
  readonly canvas?: RefObject<HTMLCanvasElement | null>;
  readonly input?: CanvasHTMLAttributes<HTMLCanvasElement>;
}

/** A read-only projection by default. Only the interactive copy receives gesture handlers. */
function Figure({ frame, canvas, input, dragging }: FigureProps) {
  const local = useRef<HTMLCanvasElement>(null);
  const ref = canvas ?? local;
  const fonts = useLabelFace(ref.current?.ownerDocument);
  // A loaded font invalidates measured glyphs, including during a drag.
  const layers = useMemo(() => (dragging ? new DragLayers() : undefined), [dragging, fonts]);
  const last = useRef(frame);
  useLayoutEffect(() => {
    last.current = frame;
    if (ref.current) paint(ref.current, frame, layers);
  }, [frame, fonts, ref, layers]);
  useLayoutEffect(() => {
    const c = ref.current;
    const owner = c?.ownerDocument.defaultView;
    if (!c || !owner) return;
    return watchPixelRatio(owner, () => {
      paint(c, last.current);
    });
  }, [ref]);
  const { cx, cy, zoom } = frame.display.view.viewport;
  return (
    <canvas
      ref={ref}
      className="present-figure"
      aria-label="Presentation figure"
      data-cx={cx}
      data-cy={cy}
      data-zoom={zoom * frame.scale}
      data-scale={frame.scale}
      {...input}
    />
  );
}

function textBox(l: PlacedLabel, frame: Picture) {
  if (!l.box) return null;
  const { theme, scale } = frame;
  const style = boxCss(l.at, l.box.style, readable(l, theme).color, scale, theme);
  // A box is measured by the browser, including any MathML. If its corner is
  // on the sheet, keep its far edge on the sheet too. Off-camera boxes pan away.
  const { width, height } = frame.display.view.size;
  const shift = (at: number, limit: number) =>
    at < 0 || at >= limit ? '0px' : `min(0px, ${String((limit - at) * scale)}px - 100%)`;
  const transform = `translate(${shift(l.at.x, width)}, ${shift(l.at.y, height)})`;
  return (
    <div
      key={l.id}
      className="present-text"
      data-object={l.id}
      style={{ ...style, transform, opacity: l.opacity }}
    >
      <BoxContent text={l.text} />
    </div>
  );
}

/** Keep the largest size that fits in two lines. Measure the actual prose and MathML. */
function sizeQuestion(el: HTMLElement, px: number): void {
  let low = 1;
  let high = px;
  for (let pass = 0; pass < 10; pass++) {
    const font = pass === 0 ? px : (low + high) / 2;
    el.style.fontSize = String(font) + 'px';
    // A fraction can extend the line box well past the prose line height.
    // Count the inline fragments on each baseline, including wrapped prose.
    const rows = new Set<number>();
    for (const span of el.children) {
      for (const rect of span.getClientRects()) if (rect.width > 0) rows.add(rect.top);
    }
    if (rows.size <= 2 && el.scrollWidth <= el.clientWidth) {
      low = font;
      if (font === px) return;
    } else high = font;
  }
  el.style.fontSize = String(low) + 'px';
}

const Question = memo(function Question({ text, scale }: { text: string; scale: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const fonts = useLabelFace(ref.current?.ownerDocument);
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el || !text) return;
    const fit = () => {
      sizeQuestion(el, 20 * scale);
    };
    fit();
    const observer = new ResizeObserver(fit);
    if (el.parentElement) observer.observe(el.parentElement);
    return () => {
      observer.disconnect();
    };
  }, [text, scale, fonts]);
  // More than two hard lines cannot ever fit on two lines by shrinking alone.
  const shown = text.split('\n').length > 2 ? text.replaceAll('\n', ' ') : text;
  return (
    <div className="present-question" ref={ref} role="status" aria-live="polite" aria-atomic="true">
      <BoxContent text={shown} />
    </div>
  );
});

export const Frame = memo(function Frame(p: FigureProps<BoardFrame>) {
  const { display, theme, scale, ink, focus, ghost, laser, question } = p.frame;
  // A fading laser must not repaint the geometry on every animation frame.
  const picture = useMemo(
    () => ({
      ...withTeaching(display, ink, focus, ghost),
      theme,
      scale,
    }),
    [display, ink, focus, ghost, theme, scale],
  );
  return (
    <>
      <Figure {...p} frame={picture} />
      {picture.boxes.map((l) => textBox(l, picture))}
      <Question text={question} scale={scale} />
      {laser.length > 0 && <Laser laser={laser} view={display.view} />}
    </>
  );
});
