import type { PointerEvent } from 'react';
import type { PresentTool } from '@geomira/editor/present';
import { MAX_STROKE_POINTS, type InkStroke } from '@geomira/kernel/ink';
import { assertNever } from '@geomira/num/assert';
import type { DisplayList } from '@geomira/scene/display';
import { hitItem, HIT_RADIUS, type Hit } from '@geomira/scene/hit';
import { hitLabel, type RunWidth } from '@geomira/scene/label-hit';
import { toWorld, type Vec2, type View } from '@geomira/scene/viewport';
import { CLICK_SLOP } from '../gestures';
import { measuredWidth, type Theme } from '../render';
import { laserFrame, nextSample, type LaserPoint, type LaserSample } from './laser';
import type { PresentStore } from './store';

type Press = PointerEvent<HTMLCanvasElement>;

/** Prefer the nearest dot, a label, a stroke, then an interior. No need to compute virtual
 * intersections when all we want is one visible object to emphasise. */
export function focusObject(
  display: DisplayList,
  q: Vec2,
  width?: RunWidth,
  px?: number,
): number | undefined {
  let dot: Hit | undefined, curve: Hit | undefined, fill: Hit | undefined;
  for (const item of display.items) {
    if (item.kind === 'text') continue;
    const hit = hitItem(item, q, HIT_RADIUS);
    if (!hit) continue;
    if (hit.part === 'point' && (!dot || hit.distance <= dot.distance)) dot = hit;
    if (hit.part === 'curve' && (!curve || hit.distance <= curve.distance)) curve = hit;
    if (hit.part === 'fill') fill = hit;
  }
  // The editor excludes text strings from label drags. Here the string is itself a target.
  const labels = display.labels.filter((l) => !l.box);
  return (
    dot?.id ??
    hitLabel({ ...display, items: [], labels }, q, width, px)?.id ??
    curve?.id ??
    fill?.id
  );
}

function pick(e: Press, display: DisplayList, q: Vec2, theme: Theme) {
  const canvas = e.currentTarget;
  // Typeset boxes can wrap or shift at the paper edge. Use the final browser rectangle.
  const boxes = canvas.parentElement?.querySelectorAll<HTMLElement>('.present-text');
  for (const box of Array.from(boxes ?? []).reverse()) {
    const r = box.getBoundingClientRect();
    if (e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom)
      return Number(box.dataset['object']);
  }
  const ctx = canvas.getContext('2d');
  return focusObject(display, q, ctx ? measuredWidth(ctx, theme) : undefined, theme.fontSize);
}

interface Contact {
  readonly id: number;
  readonly view: View;
}
type Mark = Contact &
  (
    | { readonly kind: 'pen'; stroke: InkStroke; last: Vec2 }
    | { readonly kind: 'laser' }
    | { readonly kind: 'focus'; readonly start: Vec2 }
  );

export interface Preview {
  readonly stroke?: InkStroke;
  readonly laser?: readonly LaserPoint[];
  readonly warning?: string;
}

/** Only the active contact and the short-lived laser trail. A preview is immutable once
 * published: a projector may keep showing it while the gesture continues here. */
export class TeachingInput {
  private contact: Mark | null = null;
  private trail: readonly LaserSample[] = [];
  private request: number | null = null;

  constructor(
    private readonly store: PresentStore,
    private readonly publish: (preview: Preview | null) => void,
  ) {}

  cancel(): boolean {
    const held = this.contact !== null;
    this.contact = null;
    this.trail = [];
    if (this.request !== null) cancelAnimationFrame(this.request);
    this.request = null;
    this.publish(null);
    return held;
  }

  lost(id: number): void {
    if (this.contact?.id === id) this.cancel();
  }

  leave(): void {
    if (!this.contact && this.trail.length) this.cancel();
  }

  private drawLaser(): void {
    // A motion preference can change mid-fade, with no further pointer movement.
    if (this.trail.length > 1 && matchMedia('(prefers-reduced-motion: reduce)').matches)
      this.trail = this.trail.slice(-1);
    const laser = laserFrame(this.trail, performance.now());
    if (laser.length < this.trail.length) this.trail = this.trail.slice(-laser.length);
    this.publish({ laser });
    if (laser.length > 1 && this.request === null)
      this.request = requestAnimationFrame(() => {
        this.request = null;
        this.drawLaser();
      });
  }

  private point(view: View, at: Vec2): void {
    const p = toWorld(view, at);
    if (!Number.isFinite(p.x) || !Number.isFinite(p.y)) return;
    this.trail = nextSample(this.trail, p, performance.now());
    this.drawLaser();
  }

  private sample(mark: Extract<Mark, { kind: 'pen' }>, at: Vec2, end: boolean): void {
    const { points } = mark.stroke;
    const distance = Math.hypot(at.x - mark.last.x, at.y - mark.last.y);
    if (points.length && (distance === 0 || (!end && distance < 2))) return;
    const p = toWorld(mark.view, at);
    if (points.length === MAX_STROKE_POINTS || !Number.isFinite(p.x) || !Number.isFinite(p.y)) {
      this.cancel();
      this.publish({ warning: 'Draw this line in shorter strokes.' });
      return;
    }
    mark.stroke = { ...mark.stroke, points: [...points, p] };
    mark.last = at;
    this.publish({ stroke: mark.stroke });
  }

  down(e: Press, q: Vec2, view: View, tool: Exclude<PresentTool, 'move'>, color: string): void {
    if (!e.isPrimary || this.contact) {
      this.cancel();
      return;
    }
    if (e.button !== 0) return;
    const id = e.pointerId;
    switch (tool) {
      case 'pen':
        this.contact = { kind: tool, id, view, last: q, stroke: { width: 3, color, points: [] } };
        this.sample(this.contact, q, false);
        return;
      case 'laser':
        this.contact = { kind: tool, id, view };
        this.point(view, q);
        return;
      case 'focus':
        this.contact = { kind: tool, id, view, start: q };
        return;
      default:
        assertNever(tool, 'board gesture');
    }
  }

  move(e: Press, q: Vec2, view: View): void {
    const mark = this.contact;
    if (!mark) {
      if (e.pointerType === 'mouse' && !e.buttons && this.store.getSnapshot().tool === 'laser')
        this.point(view, q);
      return;
    }
    if (e.pointerId !== mark.id) return;
    switch (mark.kind) {
      case 'laser':
        this.point(view, q);
        return;
      case 'pen':
        this.sample(mark, q, false);
        return;
      case 'focus':
        if (Math.hypot(q.x - mark.start.x, q.y - mark.start.y) >= CLICK_SLOP) this.cancel();
        return;
      default:
        assertNever(mark, 'moving a board gesture');
    }
  }

  up(e: Press, q: Vec2, display: DisplayList, theme: Theme): void {
    const mark = this.contact;
    if (!mark || e.pointerId !== mark.id) return;
    if (mark.view !== display.view || this.store.getSnapshot().tool !== mark.kind) {
      this.cancel();
      return;
    }
    switch (mark.kind) {
      case 'pen':
        this.sample(mark, q, true);
        if (this.contact === null) return;
        this.cancel();
        if (!this.store.dispatch({ kind: 'ink', stroke: mark.stroke }))
          this.publish({ warning: 'Drawing limit reached. Undo a stroke or reset.' });
        return;
      case 'focus': {
        this.cancel();
        if (Math.hypot(q.x - mark.start.x, q.y - mark.start.y) >= CLICK_SLOP) return;
        const id = pick(e, display, q, theme);
        if (id !== undefined) this.store.dispatch({ kind: 'focus', id });
        return;
      }
      case 'laser':
        this.contact = null;
        if (e.pointerType === 'mouse') this.point(display.view, q);
        else this.cancel();
        return;
      default:
        assertNever(mark, 'finishing a board gesture');
    }
  }
}
