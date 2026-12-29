import {
  useCallback,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type PointerEvent,
  type RefObject,
} from 'react';
import { stepCount, type PresentAction } from '@geomira/editor/present';
import { assertNever } from '@geomira/num/assert';
import type { DisplayList } from '@geomira/scene/display';
import { Gestures } from '../gestures';
import { modalOwnsInteraction } from '../Modal';
import type { Theme } from '../render';
import { logicalPoint } from '../surface-coordinates';
import { boardKey, type BoardCommand } from './keymap';
import type { PresentStore } from './store';
import type { TeachingTools } from './teaching';
import type { TeachingInput } from './teaching-input';

type CanvasPress = PointerEvent<HTMLCanvasElement>;

/** Hit the final picture even if the press itself finished a transition. */
export function boardEvents(
  gestures: Gestures,
  display: DisplayList,
  tools: TeachingTools,
  theme: Theme,
) {
  const { input, tool, color } = tools;
  const at = (e: CanvasPress) =>
    logicalPoint(
      { x: e.clientX, y: e.clientY },
      e.currentTarget.getBoundingClientRect(),
      display.view.size,
    );
  const cancel = (e: CanvasPress) => {
    gestures.cancel(e.pointerId);
    input.lost(e.pointerId);
  };
  return {
    onPointerDown: (e: CanvasPress) => {
      const q = at(e);
      if (!q) return;
      e.preventDefault();
      if (e.nativeEvent.isTrusted) e.currentTarget.setPointerCapture(e.pointerId);
      if (tool === 'move')
        gestures.down(e.pointerId, q, display, false, e.button === 0 ? 'present' : 'pan');
      else input.down(e, q, display.view, tool, color);
    },
    onPointerMove: (e: CanvasPress) => {
      const q = at(e);
      if (!q) return;
      if (tool === 'move') gestures.move(e.pointerId, q, display);
      else input.move(e, q, display.view);
    },
    onPointerUp: (e: CanvasPress) => {
      const q = at(e);
      if (!q) cancel(e);
      else if (tool === 'move') gestures.up(e.pointerId, q, display);
      else input.up(e, q, display, theme);
    },
    onPointerCancel: cancel,
    onLostPointerCapture: cancel,
    onPointerLeave: () => {
      if (tool === 'move') gestures.leave();
      else input.leave();
    },
  };
}

function commandAction(
  command: BoardCommand,
  store: PresentStore,
  gestures: Gestures,
): PresentAction | null {
  switch (command) {
    case 'back':
    case 'next':
    case 'reset':
    case 'blank':
    case 'homeCamera':
    case 'undoInk':
      return { kind: command };
    case 'first':
      return { kind: 'step', step: 0 };
    case 'last':
      return { kind: 'step', step: stepCount(store.current().doc) - 1 };
    case 'move':
    case 'pen':
    case 'laser':
    case 'focus':
      return { kind: 'tool', tool: command };
    case 'cancel':
      return gestures.cancelAll() ? null : { kind: 'tool', tool: 'move' };
    case 'ignore':
      return null;
    default:
      return assertNever(command, 'board key');
  }
}

function nativeControl(e: KeyboardEvent): boolean {
  if (!(e.target instanceof HTMLElement)) return false;
  if (
    e.target instanceof HTMLSelectElement &&
    ['ArrowRight', 'ArrowLeft', 'Home', 'End', 'PageDown', 'PageUp'].includes(e.key)
  )
    return true;
  return (
    (e.key === ' ' || e.key === 'Enter') &&
    e.target.closest('button, input, select, summary') !== null
  );
}

/** Do not let a key fall through to the workbench even if the browser moves focus to body. */
function useKeys(onKey: (command: BoardCommand) => void, activity: () => void) {
  const handle = useRef({ onKey, activity });
  useLayoutEffect(() => {
    handle.current = { onKey, activity };
  });
  useLayoutEffect(() => {
    const key = (e: KeyboardEvent) => {
      if (e.key !== 'F5' && modalOwnsInteraction()) return;
      // Decimal points, zero, arrow keys and native text undo belong to the field.
      if (
        e.key !== 'F5' &&
        e.target instanceof HTMLInputElement &&
        e.target.closest('.parameter-controls')
      )
        return;
      e.stopImmediatePropagation();
      handle.current.activity();
      if (e.defaultPrevented || e.isComposing) return;
      const ctrl = e.ctrlKey || e.metaKey;
      if (e.key === 'Backspace' || (ctrl && ['z', 'y', 'k'].includes(e.key.toLowerCase())))
        e.preventDefault();
      const command = boardKey({ key: e.key, shift: e.shiftKey, ctrl, alt: e.altKey });
      if (command === undefined || (!e.repeat && nativeControl(e))) return;
      e.preventDefault();
      if (!e.repeat && command !== 'ignore') handle.current.onKey(command);
    };
    window.addEventListener('keydown', key, true);
    return () => {
      window.removeEventListener('keydown', key, true);
    };
  }, []);
}

export function useBoardInput(
  store: PresentStore,
  root: RefObject<HTMLElement | null>,
  activity: () => void,
  closeMenu: () => void,
  teaching: TeachingInput,
) {
  const gestures = useMemo(() => new Gestures(store), [store]);
  const focus = useCallback(() => {
    root.current?.focus({ preventScroll: true });
  }, [root]);
  const { blank, step, tool } = store.getSnapshot();
  useLayoutEffect(() => {
    const cancel = () => {
      gestures.cancelAll();
      teaching.cancel();
    };
    focus();
    window.addEventListener('blur', cancel);
    return () => {
      window.removeEventListener('blur', cancel);
      cancel();
    };
  }, [gestures, teaching, focus, blank, step, tool]);
  const act = (action: PresentAction) => {
    teaching.cancel();
    store.dispatch(action);
    if (action.kind === 'parameter' || action.kind === 'showSaved' || action.kind === 'showGhost')
      return;
    closeMenu();
    // A held press cannot continue panning or dragging after a navigation command.
    gestures.cancelAll();
    focus();
  };
  useKeys((command) => {
    if (blank && command !== 'blank') return;
    if (command === 'cancel' && teaching.cancel()) return;
    const a = commandAction(command, store, gestures);
    if (a) act(a);
  }, activity);
  return { gestures, act, focus };
}

/** The pills dim only when neither the keyboard nor a changed drawing needs them. */
export function useIdle() {
  const [idle, setIdle] = useState(false);
  const timer = useRef<number | null>(null);
  const active = useCallback(() => {
    setIdle(false);
    if (timer.current !== null) window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => {
      setIdle(true);
    }, 3000);
  }, []);
  useLayoutEffect(() => {
    active();
    return () => {
      if (timer.current !== null) window.clearTimeout(timer.current);
    };
  }, [active]);
  return { idle, active };
}
