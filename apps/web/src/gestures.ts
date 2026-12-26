/**
 * Pointer gestures on the canvas, turned into editor edits (host code: the geometry is the
 * editor's and the scene's). One finger or the mouse: on a draggable object in the Move tool
 * it DRAGS (dragStart / dragMove / dragEnd, one history entry); elsewhere it PANS; a press
 * that moves less than CLICK_SLOP px is a CLICK, given to the active tool with the scene's
 * hit test at the cursor and its world position. Two fingers PINCH: zoom about their
 * midpoint and pan with it. Viewport changes are UI edits (outside history). A drag ended
 * elsewhere (Escape, undo) ends its gesture quietly: the rest of the press does nothing
 * (ADR-0028). On touch, a press held LONG_PRESS_MS within CLICK_SLOP is a LONG PRESS (the
 * style card, ADR-0029): it cancels a drag it started, and the rest of the press does nothing.
 *
 * Labels (ADR-0049): in the Move tool, a press that starts no point drag (none hit within the
 * dot and its pick radius, or the editor refuses to drag it) and lies inside a label's drawn
 * box (scene hitLabel, with the widths the renderer measures) DRAGS THE LABEL: dragStart(id,
 * part 'label'), then dragLabel with the offset that keeps the label's reference point under
 * the pointer where it was grabbed, then dragEnd (one edit of label_angle / label_dist). The
 * same click slop and long press apply: a still press is a click, or on touch the style card
 * of the label's object (pressedObject); a press that moves past CLICK_SLOP first is a drag.
 *
 * The mouse (ADR-0062): a LEFT press that starts no drag draws a SELECTION BOX in the Move
 * tool (BoxHost: the box while it is drawn, then the objects wholly inside it are selected;
 * with Shift or Ctrl they are added), and pans in the other tools as before; a RIGHT or middle
 * press PANS in every tool, and a right press that does not move opens the style card of the
 * object under it (the long press's action). A finger still pans on empty canvas.
 */
import { hitTest } from '@geomira/scene/hit';
import type { DisplayList } from '@geomira/scene/display';
import { LABEL_FONT_PX } from '@geomira/scene/label-box';
import { estimatedWidth, hitLabel, labelOffset, type RunWidth } from '@geomira/scene/label-hit';
import type { PlacedLabel } from '@geomira/scene/labels';
import { panViewport, toWorld, zoomViewport, type Vec2, type View } from '@geomira/scene/viewport';
import type { BoardHost } from './board-host';

/** A press that moved less than this (px) is a click. */
export const CLICK_SLOP = 4;

/** A touch press held this long (ms) without moving is a long press. */
export const LONG_PRESS_MS = 500;

/** The long press: a timer (host code) and what a long press does. */
export interface Hold {
  /** Runs `f` after `ms` milliseconds; returns the function that cancels it. */
  readonly schedule: (f: () => void, ms: number) => () => void;
  readonly onHold: (q: Vec2, display: DisplayList) => void;
}

/** Which press a pointer makes: a finger or pen (or a caller that says nothing), or a mouse button. */
export type Press = 'plain' | 'left' | 'right' | 'pan' | 'present';

/** On a board a nearby derived dot should not intercept a press right on a vertex. */
function pointAt(display: DisplayList, q: Vec2, press: Press) {
  const hits = hitTest(display, q).hits;
  if (press !== 'present') return hits.find((h) => h.part === 'point');
  return hits
    .filter((h) => h.part === 'point' && h.kind === 'point')
    .sort((a, b) => a.distance - b.distance)[0];
}

/** The selection box of the Move tool (ADR-0062), in canvas px. */
export interface BoxHost {
  /** The box being drawn (from its start to the pointer), or null when there is none. */
  readonly change: (box: { readonly a: Vec2; readonly b: Vec2 } | null) => void;
  /** The box is finished: select what is inside (`extend`: add to the selection). */
  readonly done: (a: Vec2, b: Vec2, display: DisplayList, extend: boolean) => void;
}

/** How the renderer measures label runs (render.ts measuredWidth) at its base label size. */
export interface LabelMetrics {
  readonly width: RunWidth;
  readonly px: number;
}

/** The scene's estimate, where no canvas measures (Node tests). */
export const ESTIMATED_METRICS: LabelMetrics = { width: estimatedWidth, px: LABEL_FONT_PX };

/**
 * The object a press at `q` is about (the style card's target on a right-click or a long
 * press): the topmost hit object, else the object of the label under the press, else none.
 */
export function pressedObject(
  display: DisplayList,
  q: Vec2,
  metrics: LabelMetrics = ESTIMATED_METRICS,
): number | undefined {
  return hitTest(display, q).hits[0]?.id ?? hitLabel(display, q, metrics.width, metrics.px)?.id;
}

/** A label being dragged: the label as placed when grabbed, and the grab point's offset. */
interface Grab {
  readonly label: PlacedLabel;
  readonly dx: number;
  readonly dy: number;
}

type Mode =
  | { readonly kind: 'none' }
  | {
      readonly kind: 'press';
      readonly start: Vec2;
      last: Vec2;
      moved: boolean;
      readonly drag: boolean;
      /** The label dragged (ADR-0049), or null: the drag (if any) moves a point. */
      readonly grab: Grab | null;
      /** What a press that drags nothing does when it moves: pan, or draw the selection box. */
      readonly empty: 'pan' | 'box';
      /** A right press: without a move it opens the style card (ADR-0062). */
      readonly menu: boolean;
      readonly click: boolean;
    }
  /** A long press happened: the rest of the press does nothing. */
  | { readonly kind: 'held' }
  | {
      readonly kind: 'pinch';
      readonly d0: number;
      readonly mid0: Vec2;
      readonly view0: View;
    };

function distance(a: Vec2, b: Vec2): number {
  return Math.hypot(a.x - b.x, a.y - b.y);
}

function middle(a: Vec2, b: Vec2): Vec2 {
  return { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 };
}

export class Gestures {
  private readonly pointers = new Map<number, Vec2>();
  private mode: Mode = { kind: 'none' };
  /** Cancels the pending long press, if any. */
  private unhold: (() => void) | null = null;

  constructor(
    private readonly store: BoardHost,
    private readonly hold: Hold | null = null,
    /** The renderer's label measure, asked at each press (the font may load later). */
    private readonly metrics: () => LabelMetrics = () => ESTIMATED_METRICS,
    /** The selection box's host; null: a left press on empty canvas pans, as a finger does. */
    private readonly box: BoxHost | null = null,
  ) {}

  private stopHold(): void {
    this.unhold?.();
    this.unhold = null;
  }

  /**
   * Ends the current press as a long press does, without its action: the browser's own
   * contextmenu (a touch held) opened the style card.
   */
  endPress(): void {
    this.stopHold();
    const m = this.mode;
    if (m.kind !== 'press') return;
    if (m.drag && !this.dragGone(m)) this.store.apply({ kind: 'dragCancel' });
    this.mode = { kind: 'held' };
  }

  /** The long press fires: only while its press is still a click (one pointer, not moved). */
  private held(q: Vec2, display: DisplayList): void {
    this.unhold = null;
    const m = this.mode;
    if (m.kind !== 'press' || m.moved || this.pointers.size !== 1) return;
    this.endPress();
    this.hold?.onHold(q, display);
  }

  private view(display: DisplayList): View {
    return { viewport: this.store.current().viewport, size: display.view.size };
  }

  /** Whether the press's drag was ended by something else (Escape, undo): then it is over. */
  private dragGone(m: Mode): boolean {
    return m.kind === 'press' && m.drag && this.store.current().drag === null;
  }

  private twoPointers(): [Vec2, Vec2] | undefined {
    const [a, b] = [...this.pointers.values()];
    return a === undefined || b === undefined ? undefined : [a, b];
  }

  /**
   * A pointer goes down; `touch` (a finger or a pen) may start a long press; `press` says
   * which mouse button it is (ADR-0062), 'plain' for a finger or pen.
   */
  down(id: number, q: Vec2, display: DisplayList, touch = false, press: Press = 'plain'): void {
    this.pointers.set(id, q);
    this.stopHold();
    const two = this.twoPointers();
    if (two !== undefined) {
      const m = this.mode;
      if (m.kind === 'press' && m.drag && !this.dragGone(m))
        this.store.apply({ kind: 'dragCancel' });
      this.box?.change(null);
      this.mode = {
        kind: 'pinch',
        d0: distance(...two),
        mid0: middle(...two),
        view0: this.view(display),
      };
      return;
    }
    if (this.pointers.size !== 1) return;
    const s = this.store.current();
    // A right (or middle) press drags nothing: it pans, or opens the style card (ADR-0062).
    const moving = s.tool === 'move' && press !== 'right' && press !== 'pan';
    const target = moving ? pointAt(display, q, press) : undefined;
    const point = target !== undefined && this.store.apply({ kind: 'dragStart', id: target.id }).ok;
    const grab = moving && !point && press !== 'present' ? this.grabLabel(q, display) : null;
    const drag = point || grab !== null;
    const empty = moving && press === 'left' && this.box !== null ? 'box' : 'pan';
    const menu = press === 'right';
    this.mode = {
      kind: 'press',
      start: q,
      last: q,
      moved: false,
      drag,
      grab,
      empty,
      menu,
      click: press !== 'pan' && press !== 'present',
    };
    const hold = this.hold;
    if (touch && hold !== null)
      this.unhold = hold.schedule(() => {
        this.held(q, display);
      }, LONG_PRESS_MS);
  }

  /** Starts the drag of the label under `q`, if any (ADR-0049); its grab, or null. */
  private grabLabel(q: Vec2, display: DisplayList): Grab | null {
    const m = this.metrics();
    const h = hitLabel(display, q, m.width, m.px);
    if (h === undefined) return null;
    if (!this.store.apply({ kind: 'dragStart', id: h.id, part: 'label' }).ok) return null;
    return { label: h.label, dx: q.x - h.label.at.x, dy: q.y - h.label.at.y };
  }

  move(id: number, q: Vec2, display: DisplayList): void {
    if (!this.pointers.has(id)) {
      this.hover(q, display);
      return;
    }
    this.pointers.set(id, q);
    const m = this.mode;
    if (m.kind === 'pinch') {
      this.pinch(m);
      return;
    }
    if (m.kind !== 'press') return;
    if (this.dragGone(m)) {
      this.mode = { kind: 'none' };
      return;
    }
    if (!m.moved && distance(q, m.start) < CLICK_SLOP) return;
    this.stopHold();
    m.moved = true;
    if (m.drag && m.grab !== null) {
      const at = { x: q.x - m.grab.dx, y: q.y - m.grab.dy };
      this.store.apply({ kind: 'dragLabel', ...labelOffset(m.grab.label, at) });
    } else if (m.drag) this.store.apply({ kind: 'dragMove', to: toWorld(this.view(display), q) });
    else if (m.empty === 'box') this.box?.change({ a: m.start, b: q });
    else {
      const vp = this.store.current().viewport;
      this.store.apply({
        kind: 'viewport',
        viewport: panViewport(vp, q.x - m.last.x, q.y - m.last.y),
      });
    }
    m.last = q;
  }

  private pinch(m: Extract<Mode, { kind: 'pinch' }>): void {
    const two = this.twoPointers();
    if (two === undefined || m.d0 <= 0) return;
    const mid = middle(...two);
    const panned = panViewport(m.view0.viewport, mid.x - m.mid0.x, mid.y - m.mid0.y);
    const viewport = zoomViewport(
      { viewport: panned, size: m.view0.size },
      mid,
      distance(...two) / m.d0,
    );
    this.store.apply({ kind: 'viewport', viewport });
  }

  /** A pointer goes up; `extend` (Shift or Ctrl held, ADR-0060) makes its click an extended one. */
  up(id: number, q: Vec2, display: DisplayList, extend = false): void {
    if (!this.pointers.delete(id)) return;
    this.stopHold();
    const m = this.mode;
    if (m.kind === 'pinch') {
      // The remaining finger, if any, starts nothing new until it is lifted.
      if (this.pointers.size === 0) this.mode = { kind: 'none' };
      return;
    }
    this.mode = { kind: 'none' };
    if (m.kind !== 'press' || this.dragGone(m)) return;
    if (m.drag) this.store.apply({ kind: m.moved ? 'dragEnd' : 'dragCancel' });
    if (m.moved && !m.drag && m.empty === 'box') {
      this.box?.change(null);
      this.box?.done(m.start, q, display, extend);
    }
    // A still right press is the style card's (the long press's action); never a tool's click.
    if (!m.moved && m.menu) this.hold?.onHold(q, display);
    else if (!m.moved && m.click) this.click(q, display, extend);
  }

  /** Release every contact at once on Escape, tool changes or a window losing focus. */
  cancelAll(): boolean {
    const active = this.pointers.size > 0;
    for (const id of this.pointers.keys()) this.cancel(id);
    return active;
  }

  cancel(id: number): void {
    if (!this.pointers.delete(id)) return;
    this.stopHold();
    const m = this.mode;
    if (m.kind === 'press' && m.drag && !this.dragGone(m)) this.store.apply({ kind: 'dragCancel' });
    this.box?.change(null);
    if (this.pointers.size === 0) this.mode = { kind: 'none' };
  }

  /**
   * A click: the tool gets the hit test; in the Move tool, when no object is hit, also the
   * object of the label under the click (it selects it: a measurement's value is its label,
   * ADR-0048). An extended click (Shift or Ctrl) adds the object to the selection or takes it
   * out (ADR-0060).
   */
  private click(q: Vec2, display: DisplayList, extend: boolean): void {
    const world = toWorld(this.view(display), q);
    const hit = hitTest(display, q);
    const m = this.metrics();
    const label =
      this.store.current().tool === 'move' && hit.hits.length === 0
        ? hitLabel(display, q, m.width, m.px)?.id
        : undefined;
    this.store.input({
      kind: 'click',
      hit,
      world,
      ...(label === undefined ? {} : { label }),
      ...(extend ? { extend: true as const } : {}),
    });
  }

  private hover(q: Vec2, display: DisplayList): void {
    const id = hitTest(display, q).hits[0]?.id ?? null;
    if (id !== this.store.current().hover) this.store.apply({ kind: 'hover', id });
  }

  leave(): void {
    if (this.pointers.size === 0 && this.store.current().hover !== null)
      this.store.apply({ kind: 'hover', id: null });
  }
}
