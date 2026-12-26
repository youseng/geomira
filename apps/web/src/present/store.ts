import type { Edit } from '@geomira/editor/edit';
import {
  presentAction,
  startPresent,
  type PresentSession,
  type PresentAction,
} from '@geomira/editor/present';
import { done, refuse, type EditResult } from '@geomira/editor/result';
import type { EditorEnv, EditorState } from '@geomira/editor/state';
import type { BoardHost } from '../board-host';
import type { Notice } from '../store';

/**
 * A disposable host for canvas gestures. It receives only an immutable snapshot and its
 * evaluation environment, never a page store, text draft, save handle or persistence API.
 */
export class PresentStore implements BoardHost {
  private session: PresentSession;
  private readonly listeners = new Set<() => void>();
  private closed = false;

  constructor(
    baseline: EditorState,
    readonly env: EditorEnv,
    step?: number,
    private readonly feedback?: (notice: Notice | null) => void,
  ) {
    this.session = startPresent(baseline, step);
  }

  readonly subscribe = (notify: () => void): (() => void) => {
    if (!this.closed) this.listeners.add(notify);
    return () => {
      this.listeners.delete(notify);
    };
  };
  readonly getSnapshot = (): PresentSession => this.session;
  current(): EditorState {
    return this.session.live;
  }

  dispatch(action: PresentAction): boolean {
    if (this.closed) return false;
    const next = presentAction(this.session, action, this.env);
    if (next === this.session) return false;
    this.session = next;
    for (const notify of this.listeners) notify();
    return true;
  }

  apply(edit: Edit): EditResult {
    return this.dispatch({ kind: 'edit', edit })
      ? done(this.current())
      : refuse(this.current(), 'That edit is unavailable in Present.');
  }

  /** Construction and selection clicks from the editor gesture recognizer are never edits. */
  input(): EditResult {
    return refuse(this.current(), 'Use Move to drag a point.');
  }

  setNotice(notice: Notice | null): void {
    if (!this.closed) this.feedback?.(notice);
  }

  /** Late pointer-up and animation callbacks must not revive a closed board. */
  exit(): EditorState {
    this.closed = true;
    this.listeners.clear();
    return this.session.baseline;
  }
}
