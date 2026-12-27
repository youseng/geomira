/**
 * A palette menu opened by the mouse alone (ADR-0315): it opens when the pointer rests on a
 * button, sooner on its arrow, so a pointer that only passes over the palette opens nothing, and
 * closes when the pointer has left it for a while. Host code; the timer is injected, so the rules are
 * tested without a browser.
 */
import { CLICK_SLOP } from './gestures';
import type { Schedule } from './schedule';

/** How long the pointer rests on a button and on its arrow, and may be away from the menu. */
export const REST_MS = 300;
export const ARROW_REST_MS = 120;
export const LEAVE_MS = 400;

interface Resting {
  readonly x: number;
  readonly y: number;
  readonly ms: number;
  readonly onRest: () => void;
  readonly cancel: () => void;
}

export class PointerRest {
  private resting: Resting | null = null;

  constructor(private readonly schedule: Schedule) {}

  /** The pointer comes onto the button; `onRest` runs once, when it has stayed `ms` in place. */
  enter(x: number, y: number, ms: number, onRest: () => void): void {
    this.stop();
    const cancel = this.schedule(() => {
      this.resting = null;
      onRest();
    }, ms);
    this.resting = { x, y, ms, onRest, cancel };
  }

  /** A move of CLICK_SLOP px or more starts the wait again; after the rest it does nothing. */
  move(x: number, y: number): void {
    const r = this.resting;
    if (r !== null && Math.hypot(x - r.x, y - r.y) >= CLICK_SLOP) this.enter(x, y, r.ms, r.onRest);
  }

  /** The pointer goes on or off the arrow: another wait, if it still waits at all. */
  pace(ms: number): void {
    const r = this.resting;
    if (r !== null) this.enter(r.x, r.y, ms, r.onRest);
  }

  /** The pointer left or was pressed: nothing opens until it comes back. */
  stop(): void {
    this.resting?.cancel();
    this.resting = null;
  }
}

/** Where the pointer moves: on the menu, its button or its card; on the palette; elsewhere. */
export type Over = 'menu' | 'palette' | 'outside';

export class PointerLeave {
  private cancel: (() => void) | null = null;

  constructor(
    private readonly schedule: Schedule,
    private readonly close: () => void,
  ) {}

  /** The way to the menu may cross the palette's other column: a move there waits anew. */
  over(where: Over): void {
    if (where !== 'outside') this.stop();
    if (where === 'menu' || this.cancel !== null) return;
    this.cancel = this.schedule(() => {
      this.cancel = null;
      this.close();
    }, LEAVE_MS);
  }

  stop(): void {
    this.cancel?.();
    this.cancel = null;
  }
}
