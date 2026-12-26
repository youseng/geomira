import { expect, it, vi } from 'vitest';
import { openWindow } from '../src/present/projector/window';

function blank(length: number, protocol = 'https:') {
  const doc = {
    readyState: 'complete',
    documentElement: {},
    head: { append: vi.fn() },
    body: { append: vi.fn() },
    createElement: () => ({ ownerDocument: doc, isConnected: true, remove: vi.fn() }),
  };
  const popup = {
    opener: {},
    document: doc,
    closed: false,
    history: { length, replaceState: vi.fn() },
    location: { href: 'about:blank', replace: vi.fn() },
    addEventListener: vi.fn(),
    close: vi.fn(),
  };
  vi.stubGlobal('window', {
    location: { protocol },
    open: () => popup,
    addEventListener: vi.fn(),
    setInterval: vi.fn(),
  });
  return popup;
}

it('keeps a committed empty document when another navigation would lose its origin', () => {
  try {
    const popup = blank(1);
    const port = openWindow(vi.fn());
    expect(popup.opener).toBeNull();
    expect(popup.location.replace).not.toHaveBeenCalled();
    if (!port || !('current' in port)) throw new Error('Expected a ready blank page');
    expect(port.current()).toBe(true);
    expect(popup.document.body.append).toHaveBeenCalledOnce();
    port.close();
    expect(popup.close).toHaveBeenCalledOnce();
  } finally {
    vi.unstubAllGlobals();
  }
});

it('commits a blank page when the fresh popup has no reloadable history entry', () => {
  try {
    const popup = blank(0);
    const opening = openWindow(vi.fn());
    expect(popup.opener).toBeNull();
    expect(popup.location.replace).toHaveBeenCalledWith('about:blank');
    if (!opening || !('ready' in opening)) throw new Error('Expected a pending opening');
    expect(popup.document.body.append).not.toHaveBeenCalled();
    opening.close();
    expect(popup.close).toHaveBeenCalledOnce();
  } finally {
    vi.unstubAllGlobals();
  }
});

it('does not navigate a file popup away from the inherited local origin', () => {
  try {
    const popup = blank(0, 'file:');
    const port = openWindow(vi.fn());
    expect(popup.opener).toBeNull();
    expect(popup.location.replace).not.toHaveBeenCalled();
    expect(popup.history.replaceState).toHaveBeenCalledWith(null, '');
    if (!port || !('current' in port)) throw new Error('Expected a local blank page');
    expect(port.current()).toBe(true);
    expect(popup.document.body.append).toHaveBeenCalledOnce();
    port.close();
    expect(popup.close).toHaveBeenCalledOnce();
  } finally {
    vi.unstubAllGlobals();
  }
});
