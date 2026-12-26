import { useLayoutEffect, useRef } from 'react';
import { layout } from '@geomira/scene/display';
import type { Scene } from '@geomira/scene/types';
import type { Size, Viewport } from '@geomira/scene/viewport';
import { drawDisplay, NO_UI } from '../render';
import { useTheme } from '../theme';

/** Two samples per CSS pixel in the 56 × 36 preview. At three, a central
 * horizontal or vertical stroke can fall between every sampled row or column. */
export const SAMPLE = { width: 112, height: 72 };

interface Thumbnail {
  readonly scene: Scene;
  readonly viewport: Viewport;
  readonly frame: Size | undefined;
}

/** A projected scene only. A saved rectangle fits inside the thumbnail. */
export function ViewThumbnail({ scene, viewport, frame }: Thumbnail) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const theme = useTheme();
  useLayoutEffect(() => {
    const ctx = canvas.current?.getContext('2d');
    if (!ctx) return;
    const ratio = frame ? Math.min(SAMPLE.width / frame.width, SAMPLE.height / frame.height) : 1;
    const scaled = { ...viewport, zoom: viewport.zoom * ratio };
    const display = layout(scene, { size: SAMPLE, viewport: scaled });
    // Reserve room for automatic labels near the edge without shrinking the figure.
    drawDisplay(ctx, display, NO_UI, { ...theme, fontSize: 12 }, 1);
  }, [scene, viewport, frame, theme]);
  return <canvas width={SAMPLE.width} height={SAMPLE.height} ref={canvas} aria-hidden="true" />;
}
