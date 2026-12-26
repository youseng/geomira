/// <reference types="vite/client" />
import { flushSync } from 'react-dom';
import css from './audience.css?inline';
import type { Opening, Outlet } from './connection';

function safeClose(win: Window) {
  try {
    win.close();
  } catch {
    // The mount is already detached. A browser that refuses close keeps a blank window.
  }
}

function mountPoint(win: Window): HTMLElement {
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

/**
 * An initial empty popup can have zero history entries. In Firefox a reload
 * then leaves the old document alive, including the coach's connection to it.
 * WebKit instead starts with a committed page. Replacing it after clearing
 * the opener gives it an opaque origin and the coach loses access.
 */
function prepare(win: Window, lost: (target: Outlet) => void): Opening | Outlet {
  win.opener = null;
  const first = win.document;
  if (win.location.href === 'about:blank' && first.readyState === 'complete') {
    if (win.history.length === 1) return monitor(win, mountPoint(win), lost);
    if (window.location.protocol === 'file:') {
      // A second navigation would separate the blank page from Chromium's local
      // file origin. Give Firefox a reloadable entry within the existing page.
      win.history.replaceState(null, '');
      return monitor(win, mountPoint(win), lost);
    }
  }
  win.location.replace('about:blank');
  const listeners = new AbortController();
  const { signal } = listeners;
  let timer: number | undefined;
  const stop = () => {
    listeners.abort();
    clearInterval(timer);
  };
  const close = () => {
    if (signal.aborted) return;
    stop();
    try {
      if (!win.closed && win.location.href === 'about:blank') safeClose(win);
    } catch {
      // A navigated window no longer belongs to the lesson.
    }
  };
  window.addEventListener('pagehide', close, { signal });
  return {
    close,
    ready(done) {
      if (signal.aborted) return;
      let checks = 0;
      timer = window.setInterval(() => {
        let target: Outlet | null = null;
        try {
          if (!win.closed && win.location.href === 'about:blank') {
            const doc = win.document;
            if (doc !== first && doc.readyState === 'complete') {
              target = monitor(win, mountPoint(win), lost);
            } else if (++checks < 250) return;
          }
        } catch {
          // A denied, closed or replaced popup must never reveal notes.
        }
        if (target) stop();
        else close();
        done(target);
      }, 20);
    },
  };
}

/** The actual popup must open synchronously in the user's click. */
export function openWindow(lost: (target: Outlet) => void): Opening | Outlet | null {
  let win: Window | null = null;
  try {
    win = window.open('', '_blank', 'popup,width=1024,height=720');
    if (!win || win === window || win.closed) return null;
    return prepare(win, lost);
  } catch {
    if (win && win !== window) safeClose(win);
    return null;
  }
}
