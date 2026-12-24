import { useSyncExternalStore } from 'react';
import {
  printLibrary,
  readLibrary,
  type Library,
  type LibraryResult,
} from '@geomira/editor/tool-library';
import type { EditorEnv } from '@geomira/editor/state';
import type { Registry } from '@geomira/kernel/registry';

/**
 * The user's own tools in this browser (ADR-0280), kept as text. A text with lines that cannot be
 * read (a newer version's, or a damaged one) is copied aside before the first change, so nothing
 * is lost by saving over it.
 */
const KEY = 'geomira.tools.v1';
const ASIDE = 'geomira.tools.unread';

export interface Shelf {
  readonly library: Library;
  /** How many problems the saved text had. */
  readonly unread: number;
}

export class ToolShelf {
  private shelf: Shelf;
  private readonly listeners = new Set<() => void>();

  constructor(readonly registry: Registry) {
    this.shelf = this.read();
  }

  private read(): Shelf {
    let text: string | null = null;
    try {
      text = localStorage.getItem(KEY);
    } catch {
      // No storage (a private window): the tools live as long as the page.
    }
    if (text === null) return { library: [], unread: 0 };
    const r = readLibrary(text, this.registry);
    return { library: r.library, unread: r.problems };
  }

  /** Another tab saved a tool. */
  private readonly changed = (e: StorageEvent): void => {
    if (e.key === KEY || e.key === null) this.publish(this.read());
  };

  private publish(shelf: Shelf): void {
    this.shelf = shelf;
    for (const l of this.listeners) l();
  }

  readonly subscribe = (listener: () => void): (() => void) => {
    if (this.listeners.size === 0) window.addEventListener('storage', this.changed);
    this.listeners.add(listener);
    return () => {
      this.listeners.delete(listener);
      if (this.listeners.size === 0) window.removeEventListener('storage', this.changed);
    };
  };

  readonly get = (): Shelf => this.shelf;

  /** Changes the list and saves it; the reason when it is refused, or when it cannot be saved. */
  change(f: (library: Library) => LibraryResult): LibraryResult {
    const r = f(this.shelf.library);
    if (!r.ok) return r;
    let kept = true;
    try {
      const old = localStorage.getItem(KEY);
      if (this.shelf.unread > 0 && old !== null) localStorage.setItem(ASIDE, old);
      localStorage.setItem(KEY, printLibrary(r.library));
    } catch {
      kept = false;
    }
    this.publish({ library: r.library, unread: 0 });
    return kept
      ? r
      : { ok: false, reason: 'this browser does not keep it: it lasts until you close the page' };
  }
}

export function useShelf(shelf: ToolShelf): Shelf {
  return useSyncExternalStore(shelf.subscribe, shelf.get, shelf.get);
}

/** The editor's environment with the user's tools as they are at each moment. */
export function withShelf(shelf: ToolShelf): EditorEnv {
  return {
    registry: shelf.registry,
    get library() {
      return shelf.get().library;
    },
  };
}
