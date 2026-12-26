/** One newly opened blank window. A reload replaces its original document. */
export interface Outlet {
  readonly mount: HTMLElement;
  readonly current: () => boolean;
  readonly close: () => void;
}

/** The browser has opened a window but has not committed its blank page yet. */
export interface Opening {
  readonly ready: (done: (target: Outlet | null) => void) => void;
  readonly close: () => void;
}

type State<T> =
  | { readonly kind: 'opening'; readonly target: Opening; readonly held: T | null }
  | { readonly kind: 'single'; readonly target: null; readonly held: null }
  | { readonly kind: 'blocked' | 'disconnected'; readonly target: null; readonly held: T | null }
  | { readonly kind: 'waiting' | 'showing'; readonly target: Outlet; readonly held: T | null };

/**
 * Only 'showing' permits a private screen. Retain at most one immutable source
 * across a freeze, even if the coach reconnects while reading ahead (ADR-0287).
 */
export class Connection<T> {
  private state: State<T> = { kind: 'single', target: null, held: null };
  private readonly listeners = new Set<() => void>();

  constructor(
    private readonly create: (lost: (target: Outlet) => void) => Opening | Outlet | null,
  ) {}

  readonly read = () => this.state;
  readonly subscribe = (listener: () => void) => {
    this.listeners.add(listener);
    return () => {
      this.listeners.delete(listener);
    };
  };
  private change(next: State<T>) {
    this.state = next;
    for (const listener of this.listeners) listener();
  }

  private readonly lost = (target: Outlet) => {
    if (this.state.target !== target) return;
    this.change({ kind: 'disconnected', target: null, held: this.state.held });
    target.close();
  };

  readonly open = () => {
    if (this.state.target) return;
    const result = this.create(this.lost);
    const { held } = this.state;
    const ready = (target: Outlet | null) => {
      this.change(
        target ? { kind: 'waiting', target, held } : { kind: 'blocked', target: null, held },
      );
    };
    if (!result || !('ready' in result)) {
      ready(result);
      return;
    }
    this.change({ kind: 'opening', target: result, held });
    result.ready((target) => {
      if (this.state.target === result) ready(target);
      else target?.close();
    });
  };

  /** Check the window again at consent, including a close before the next poll. */
  confirm(target: Outlet) {
    const s = this.state;
    if (s.kind !== 'waiting' || s.target !== target) return;
    if (target.current()) this.change({ ...s, kind: 'showing' });
    else this.lost(target);
  }

  toggle(source: T) {
    const s = this.state;
    if (s.kind !== 'showing') return;
    if (!s.target.current()) this.lost(s.target);
    else this.change({ ...s, held: s.held === null ? source : null });
  }

  readonly stop = () => {
    const { target } = this.state;
    this.change({ kind: 'single', target: null, held: null });
    target?.close();
  };
}
