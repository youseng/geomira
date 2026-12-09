import type { KeyboardEvent } from 'react';

/**
 * Arrow keys, Home and End move the focus among a toolbar's buttons (one tab stop, ARIA's
 * roving tabindex): the palette and the quick bar. `horizontal`: the strip of a phone, where
 * Left and Right move; otherwise Up and Down.
 */
export function roveFocus(e: KeyboardEvent<HTMLElement>, horizontal: boolean, selector: string) {
  if (!(e.target instanceof HTMLButtonElement)) return;
  const buttons = [...e.currentTarget.querySelectorAll<HTMLButtonElement>(selector)];
  const index = buttons.indexOf(e.target);
  const forward = horizontal ? 'ArrowRight' : 'ArrowDown';
  const backward = horizontal ? 'ArrowLeft' : 'ArrowUp';
  const next =
    e.key === 'Home'
      ? 0
      : e.key === 'End'
        ? buttons.length - 1
        : e.key === forward
          ? (index + 1) % buttons.length
          : e.key === backward
            ? (index + buttons.length - 1) % buttons.length
            : undefined;
  if (next !== undefined) {
    e.preventDefault();
    buttons[next]?.focus();
  }
}
