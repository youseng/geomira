import { useState } from 'react';
import type { FocusEvent, KeyboardEvent, MouseEvent, PointerEvent } from 'react';
import type { ToolId } from '@geomira/editor/tool-state';
import type { ToolUI } from '@geomira/editor/tools';
import type { Box } from './card-place';
import { LongPress, timeout, type Schedule } from './long-press';

/**
 * The tool card (ADR-0089): what a palette or quick-bar tool does, before it is chosen. It
 * replaces the browser's title tooltip, which showed one line after a long wait and never on
 * touch. A mouse resting on a tool (HOVER_MS), or the keyboard focus arriving on it, shows a
 * passing card; a right click, Shift+F10, the context-menu key or a held touch shows a kept
 * one, with Use and Pin; Escape, a press elsewhere or leaving the tool closes it.
 */
export const HOVER_MS = 450;

/** "First point", "Second point", then the repeated pick and the number the tool asks for. */
export function toolSteps(tool: ToolUI): readonly string[] {
  const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);
  const steps = tool.steps.map((s) => cap(s.prompt));
  if (tool.rest !== undefined) steps.push(`${cap(tool.rest.prompt)}, as many as needed; Finish`);
  if (tool.value !== undefined) steps.push(`${tool.value.label}, in the field below the canvas`);
  return steps;
}

export interface CardState {
  readonly tool: ToolId;
  readonly anchor: Box;
  /** Kept until closed, with Use and Pin; otherwise it passes with the pointer or the focus. */
  readonly sticky: boolean;
  /** The tool button it was opened on: the focus goes back there when a kept card closes. */
  readonly from: HTMLElement;
}

export interface CardHandlers {
  readonly onPointerEnter: (e: PointerEvent<HTMLElement>) => void;
  readonly onPointerLeave: () => void;
  readonly onPointerDown: (e: PointerEvent<HTMLElement>) => void;
  readonly onPointerMove: (e: PointerEvent<HTMLElement>) => void;
  readonly onPointerUp: () => void;
  readonly onPointerCancel: () => void;
  readonly onFocus: (e: FocusEvent<HTMLElement>) => void;
  readonly onBlur: () => void;
  readonly onContextMenu: (e: MouseEvent<HTMLElement>) => void;
  readonly onKeyDown: (e: KeyboardEvent<HTMLElement>) => void;
}

export interface ToolCardControl {
  /** The handlers of one tool's button; the same object for the same tool (memoised bars). */
  readonly bind: (tool: ToolId) => CardHandlers;
  /**
   * The handlers of a palette button with a menu (ADR-0315): the focus shows its card as a
   * tool's does, but what would keep the card (a right click, Shift+F10, a held touch) opens
   * the menu. The palette lets a resting mouse open it too.
   */
  readonly bindMenu: (tool: ToolId, open: (from: HTMLElement) => void) => CardHandlers;
  /** Whether the click now arriving ends a held touch that opened the card (then it is no choice). */
  readonly takeClick: () => boolean;
  readonly close: () => void;
}

/**
 * The anchor of a card or a family's menu, so that it covers no tool: the tool widened to the
 * right edge of the palette's column or of the menu it is in (the card goes beside it), or on a
 * phone the whole strip (the card goes above).
 */
export function boxOf(el: HTMLElement): Box {
  const r = el.getBoundingClientRect();
  const around = el.closest('.palette, .family-menu');
  const bar = around?.getBoundingClientRect();
  if (bar === undefined) return { left: r.left, top: r.top, right: r.right, bottom: r.bottom };
  if (bar.width > bar.height && around?.classList.contains('palette') === true)
    return { left: 0, top: bar.top, right: window.innerWidth, bottom: bar.bottom };
  return { left: r.left, top: r.top, right: bar.right, bottom: r.bottom };
}

/**
 * The card's opening and closing (see HOVER_MS): host code without React, the timer injected,
 * so its rules are tested without a browser. `publish` receives every new card state.
 */
export class CardController implements ToolCardControl {
  private readonly press: LongPress;
  private cancel: (() => void) | null = null;
  private shown: CardState | null = null;
  private readonly cache = new Map<ToolId, CardHandlers>();

  constructor(
    private readonly schedule: Schedule,
    private readonly publish: (card: CardState | null) => void,
  ) {
    this.press = new LongPress(schedule);
  }

  private set(next: CardState | null): void {
    this.cancel?.();
    this.cancel = null;
    this.shown = next;
    this.publish(next);
  }

  private show(tool: ToolId, from: HTMLElement, sticky: boolean): void {
    this.set({ tool, anchor: boxOf(from), sticky, from });
  }

  /** A passing card closes; a kept one stays (a pending hover is dropped either way). */
  private pass(): void {
    if (this.shown?.sticky !== true) this.set(null);
    else this.cancel?.();
  }

  private hover(tool: ToolId, from: HTMLElement): void {
    if (this.shown?.sticky === true) return;
    this.cancel?.();
    // Moving along the palette with a card open shows the next one at once.
    if (this.shown !== null) this.show(tool, from, false);
    else
      this.cancel = this.schedule(() => {
        this.show(tool, from, false);
      }, HOVER_MS);
  }

  private key(e: KeyboardEvent<HTMLElement>, keep: (from: HTMLElement) => void): void {
    if ((e.shiftKey && e.key === 'F10') || e.key === 'ContextMenu') {
      e.preventDefault();
      keep(e.currentTarget);
    } else if (e.key === 'Escape' && this.shown !== null) {
      e.stopPropagation();
      this.set(null);
    }
  }

  private make(tool: ToolId, keep: (from: HTMLElement) => void): CardHandlers {
    return {
      onPointerEnter: (e) => {
        if (e.pointerType === 'mouse') this.hover(tool, e.currentTarget);
      },
      onPointerLeave: () => {
        this.press.stop();
        this.pass();
      },
      onPointerDown: (e) => {
        const from = e.currentTarget;
        this.press.down(e.clientX, e.clientY, e.pointerType !== 'mouse', () => {
          keep(from);
        });
        this.pass();
      },
      onPointerMove: (e) => {
        this.press.move(e.clientX, e.clientY);
      },
      onPointerUp: () => {
        this.press.stop();
      },
      onPointerCancel: () => {
        this.press.stop();
      },
      onFocus: (e) => {
        if (this.shown?.sticky !== true && e.currentTarget.matches(':focus-visible'))
          this.show(tool, e.currentTarget, false);
      },
      onBlur: () => {
        this.pass();
      },
      onContextMenu: (e) => {
        e.preventDefault();
        keep(e.currentTarget);
      },
      onKeyDown: (e) => {
        this.key(e, keep);
      },
    };
  }

  readonly bind = (tool: ToolId): CardHandlers => {
    const known = this.cache.get(tool);
    if (known !== undefined) return known;
    const made = this.make(tool, (from) => {
      this.show(tool, from, true);
    });
    this.cache.set(tool, made);
    return made;
  };

  readonly bindMenu = (tool: ToolId, open: (from: HTMLElement) => void): CardHandlers =>
    this.make(tool, (from) => {
      this.set(null);
      open(from);
    });

  readonly takeClick = (): boolean => {
    // A click chooses the tool: any card closes, unless the click ends the hold that opened it.
    const held = this.press.takeClick();
    if (!held) this.set(null);
    return held;
  };

  readonly close = (): void => {
    this.set(null);
  };
}

/** The card's state and the controller that opens and closes it (see HOVER_MS). */
export function useToolCard(schedule: Schedule = timeout): {
  readonly card: CardState | null;
  /** The same object while the page lives (memoised bars keep their props). */
  readonly control: ToolCardControl;
} {
  const [card, setCard] = useState<CardState | null>(null);
  const [control] = useState(() => new CardController(schedule, setCard));
  return { card, control };
}
