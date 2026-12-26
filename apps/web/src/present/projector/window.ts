/// <reference types="vite/client" />
import { flushSync } from 'react-dom';
import css from './audience.css?inline';
import type { Outlet } from './connection';

function safeClose(win: Window) {
  try {
    win.close();
  } catch {
    // The mount is already detached. A browser that refuses close keeps a blank window.
  }
}

function mountPoint(win: Window): HTMLElement {
  // Keep the handle in this page. Links back from the audience window are unnecessary.
  win.opener = null;
  const doc = win.document;
  doc.title = 'Geomira · Present';
  doc.documentElement.lang = 'en';
  const style = doc.createElement('style');
  style.textContent = css;
  doc.head.append(style);
  const mount = doc.createElement('main');
  doc.body.append(mount);
  return mount;
}

function matches(win: Window, mount: HTMLElement): boolean {
  try {
    return !win.closed && mount.isConnected && win.document === mount.ownerDocument;
  } catch {
    // A navigation can make the original window cross-origin.
    return false;
  }
}

function monitor(win: Window, mount: HTMLElement, lost: (target: Outlet) => void): Outlet {
  const listeners = new AbortController();
  const { signal } = listeners;
  const current = () => !signal.aborted && matches(win, mount);
  const prevent = (event: Event) => {
    event.preventDefault();
  };
  const fullscreen = () => {
    const doc = mount.ownerDocument;
    if (!doc.fullscreenEnabled) return;
    const request = doc.fullscreenElement
      ? doc.exitFullscreen()
      : doc.documentElement.requestFullscreen();
    void request.catch(() => undefined);
  };
  const end = () => {
    listeners.abort();
    mount.remove();
    clearInterval(timer);
  };
  const close = () => {
    if (signal.aborted) return;
    const ours = current();
    end();
    if (ours) safeClose(win);
  };
  const outlet: Outlet = { mount, current, close };
  const leave = () => {
    close();
    flushSync(() => {
      lost(outlet);
    });
  };
  const dropped = () => {
    if (signal.aborted) return;
    // On navigation, abandon the original mount. Never follow or close a replacement page.
    end();
    flushSync(() => {
      lost(outlet);
    });
  };
  const check = () => {
    if (!current()) dropped();
  };
  const ignoreStart = (event: KeyboardEvent) => {
    if (event.key === 'F5') event.preventDefault();
  };
  win.addEventListener('keydown', ignoreStart, { signal });
  win.addEventListener('pagehide', dropped, { signal });
  win.addEventListener('dblclick', fullscreen, { signal });
  win.addEventListener('dragover', prevent, { signal });
  win.addEventListener('drop', prevent, { signal });
  window.addEventListener('pagehide', leave, { signal });
  window.addEventListener('focus', check, { signal });
  const timer = window.setInterval(check, 250);
  return outlet;
}

/** Run synchronously in the user's click. No URL, script, shared state or network. */
export function openWindow(lost: (target: Outlet) => void): Outlet | null {
  let win: Window | null = null;
  try {
    win = window.open('', '_blank', 'popup,width=1024,height=720');
    if (!win || win === window || win.closed) return null;
    return monitor(win, mountPoint(win), lost);
  } catch {
    if (win && win !== window) safeClose(win);
    return null;
  }
}
