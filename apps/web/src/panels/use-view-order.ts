import {
  useLayoutEffect,
  useRef,
  useState,
  type RefObject,
  type PointerEvent,
  type KeyboardEvent,
  type MouseEvent,
} from 'react';
import type { Document } from '@geomira/kernel/document';
import type { EditorStore } from '../store';

interface Drag {
  readonly doc: Document;
  readonly pointer: number;
  readonly index: number;
  readonly y: number;
}

interface Marker {
  readonly from: number;
  readonly to: number;
}

type Press = PointerEvent<HTMLButtonElement>;

/** The pointer is captured on the row. Only a destination in this list counts. */
function destination(e: Press, scroll: boolean): number {
  const list = e.currentTarget.closest('.view-list');
  const panel = list?.closest('.tab-body');
  if (!list || !panel) return -1;
  if (scroll) {
    const bounds = panel.getBoundingClientRect();
    if (e.clientY < bounds.top + 16) panel.scrollTop -= 10;
    else if (e.clientY > bounds.bottom - 16) panel.scrollTop += 10;
  }
  const row = document.elementFromPoint(e.clientX, e.clientY)?.closest('.view-row');
  return row ? Array.from(list.children).indexOf(row) : -1;
}

/** Only the thumbnail owns a touch drag. Otherwise Chromium can begin a native
 * fling after reordering and swallow the next tap. Leave taps and title scrolls alone. */
function useGripTouch(list: RefObject<HTMLUListElement | null>) {
  useLayoutEffect(() => {
    const rows = list.current;
    if (!rows) return;
    const move = (e: TouchEvent) => {
      if (e.cancelable && e.target instanceof Element && e.target.closest('.view-grip')) {
        e.preventDefault();
      }
    };
    rows.addEventListener('touchmove', move, { passive: false });
    return () => {
      rows.removeEventListener('touchmove', move);
    };
  }, [list]);
}

/** A move can detach the focused button, or disable it at either end. Copies and
 * insertions replace the whole editor for the row. Restore focus after React commits,
 * and keep the row visible without disturbing focus on ordinary edits or undo. */
function useRowFocus() {
  const list = useRef<HTMLUListElement>(null);
  const pending = useRef<{ index: number; button: HTMLButtonElement | undefined } | null>(null);
  const follow = (index: number, button?: HTMLButtonElement) => {
    pending.current = { index, button };
  };
  useLayoutEffect(() => {
    const request = pending.current;
    pending.current = null;
    if (!request || !list.current) return;
    const rows = list.current.children;
    const row = rows.item(Math.min(request.index, rows.length - 1));
    if (!row) return;
    const button = request.button;
    const target =
      button?.isConnected && !button.disabled
        ? button
        : row.querySelector<HTMLButtonElement>('.view-name');
    target?.focus({ preventScroll: true });
    (button && target ? target : row).scrollIntoView({ block: 'nearest' });
  });
  return { list, follow };
}

/** Pointer moves show an insertion marker. A release commits once. Cancel, capture
 * loss and leaving the list cannot commit a partial reorder or also open a row. */
export function useViewOrder(store: EditorStore) {
  const focus = useRowFocus();
  useGripTouch(focus.list);
  const drag = useRef<Drag | null>(null);
  const moved = useRef(false);
  const [marker, setMarker] = useState<Marker | null>(null);
  const cancel = () => {
    drag.current = null;
    setMarker(null);
  };
  const handlers = (index: number) => ({
    onPointerDown(e: Press) {
      if (e.button !== 0 || !e.isPrimary || drag.current) return;
      moved.current = false;
      drag.current = { pointer: e.pointerId, index, y: e.clientY, doc: store.current().doc };
      e.currentTarget.setPointerCapture(e.pointerId);
      if (e.pointerType === 'mouse') e.currentTarget.focus({ preventScroll: true });
    },
    onPointerMove(e: Press) {
      const d = drag.current;
      if (d?.pointer !== e.pointerId) return;
      if (!moved.current && Math.abs(e.clientY - d.y) < 5) return;
      moved.current = true;
      setMarker({ from: d.index, to: destination(e, true) });
    },
    onPointerUp(e: Press) {
      const d = drag.current;
      if (d?.pointer !== e.pointerId) return;
      cancel();
      if (!moved.current || store.current().doc !== d.doc) return;
      const view = d.doc.views[d.index];
      const to = destination(e, false);
      if (view && to >= 0 && d.index !== to)
        store.apply({ kind: 'moveView', name: view.name, index: to });
    },
    onLostPointerCapture(e: Press) {
      if (drag.current?.pointer === e.pointerId) cancel();
    },
    onPointerCancel(e: Press) {
      if (drag.current?.pointer === e.pointerId) cancel();
    },
    onKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape' && drag.current) {
        e.preventDefault();
        moved.current = true;
        cancel();
      }
    },
    onClickCapture(e: MouseEvent) {
      if (e.detail > 0 && moved.current) e.stopPropagation();
    },
  });
  return { ...focus, marker, handlers };
}
