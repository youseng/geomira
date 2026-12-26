import type { KeyEventLike } from '@geomira/editor/keymap';
import type { PresentTool } from '@geomira/editor/present';

export type BoardCommand =
  | PresentTool
  | 'next'
  | 'back'
  | 'first'
  | 'last'
  | 'reset'
  | 'blank'
  | 'undoInk'
  | 'cancel'
  | 'homeCamera'
  | 'ignore';

interface Binding {
  readonly action: BoardCommand;
  readonly keys: readonly string[];
  readonly help: string;
  readonly ctrl?: boolean;
  readonly shift?: boolean;
}

export const BOARD_TOOLS = [
  { action: 'move', keys: ['V'], help: 'Move' },
  { action: 'pen', keys: ['P'], help: 'Pen' },
  { action: 'laser', keys: ['L'], help: 'Laser' },
  { action: 'focus', keys: ['F'], help: 'Focus' },
] as const;

/** One source for clickers, keyboard dispatch and the board's own help. */
export const BOARD_KEYS: readonly Binding[] = [
  { action: 'next', keys: ['ArrowRight', 'PageDown', ' ', 'Enter'], help: 'Next view' },
  { action: 'back', keys: ['ArrowLeft', 'PageUp'], help: 'Previous view' },
  { action: 'back', keys: [' '], shift: true, help: 'Previous view' },
  { action: 'first', keys: ['Home'], help: 'First view' },
  { action: 'last', keys: ['End'], help: 'Last view' },
  { action: 'reset', keys: ['R'], help: 'Reset' },
  ...BOARD_TOOLS,
  { action: 'blank', keys: ['B', '.'], help: 'Blank or return' },
  { action: 'homeCamera', keys: ['0'], help: 'Restore framing' },
  { action: 'undoInk', keys: ['Z'], ctrl: true, help: 'Undo drawing' },
  { action: 'cancel', keys: ['Escape'], help: 'Cancel or return to Move' },
];

export function boardKey(e: KeyEventLike): BoardCommand | undefined {
  if (e.key === 'F5') return 'ignore';
  if (e.alt) return undefined;
  const key = e.key.length === 1 ? e.key.toUpperCase() : e.key;
  return BOARD_KEYS.find(
    (b) =>
      Boolean(b.ctrl) === e.ctrl &&
      (Boolean(b.shift) === e.shift || (!e.ctrl && /^[A-Z]$/u.test(key))) &&
      b.keys.includes(key),
  )?.action;
}

const NAMES: Readonly<Record<string, string>> = {
  ' ': 'Space',
  ArrowRight: '→',
  ArrowLeft: '←',
  PageDown: 'Page Down',
  PageUp: 'Page Up',
};

export function shortcut(b: Binding): string {
  const chord = b.ctrl ? 'Ctrl+' : b.shift ? 'Shift+' : '';
  return b.keys.map((key) => chord + (NAMES[key] ?? key)).join(', ');
}
