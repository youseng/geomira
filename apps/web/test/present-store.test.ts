import { describe, expect, it, vi } from 'vitest';
import fc from 'fast-check';
import { registry } from './helpers';
import { MemoryRevisions } from './memory-revisions';
import { EditorStore } from '../src/store';
import { PresentStore } from '../src/present/store';
import type { BoardHost } from '../src/board-host';

describe('PresentStore', () => {
  it('S1 • arbitrary gestures and exit leave the page editor and every revision untouched', async () => {
    const storage = new MemoryRevisions();
    const author = new EditorStore(
      { registry },
      (msg) => {
        throw new Error(msg);
      },
      storage,
    );
    author.openText(
      '@version 1\nA = (1, 2)\n@view one [layers=main]\n@view two [layers=main] [ask="What changed?"]\n',
      'new',
    );
    author.apply({ kind: 'viewport', viewport: { cx: 12, cy: 1, zoom: 27 } });
    author.apply({ kind: 'select', ids: [1], mode: 'replace' });
    await author.autosave.flush();
    const original = author.getSnapshot();
    const writes = vi.spyOn(storage, 'update');
    const publish = vi.fn();
    const unsub = author.subscribe(publish);
    fc.assert(
      fc.property(fc.array(fc.integer({ min: -50, max: 50 }), { maxLength: 28 }), (xs) => {
        const board = new PresentStore(author.current(), author.env);
        const host: BoardHost = board;
        for (const x of xs) {
          host.apply({ kind: 'dragStart', id: 1 });
          host.apply({ kind: 'dragMove', to: { x, y: x + 2 } });
          host.apply({ kind: 'dragEnd' });
          board.dispatch({
            kind: 'ink',
            stroke: { width: 2, color: '#ff0000', points: [{ x, y: 2 }] },
          });
          board.dispatch({ kind: x < 0 ? 'next' : 'back' });
          if (x % 3 === 0) board.dispatch({ kind: 'reset' });
          expect(host.input({ kind: 'object', id: 1 }).ok).toBe(false);
          expect(host.apply({ kind: 'rename', id: 1, name: 'wrong' }).ok).toBe(false);
        }
        expect(board.exit()).toBe(original.state);
        expect(board.dispatch({ kind: 'next' })).toBe(false);
        expect(board).not.toHaveProperty('autosave');
        expect(author.getSnapshot()).toBe(original);
      }),
      { numRuns: 40, seed: 282 },
    );
    await author.autosave.flush();
    expect(writes).not.toHaveBeenCalled();
    expect(publish).not.toHaveBeenCalled();
    unsub();
  }, 30000);

  it('publishes changes only, keeps declined edits out of the live state, and unsubscribes', () => {
    const author = new EditorStore({ registry }, () => undefined, new MemoryRevisions());
    const callback = vi.fn();
    const board = new PresentStore(author.current(), author.env, 0, callback);
    const notify = vi.fn();
    const unsub = board.subscribe(notify);
    const original = board.getSnapshot();
    expect(board.apply({ kind: 'undo' }).ok).toBe(false);
    expect(board.dispatch({ kind: 'next' })).toBe(false);
    expect(board.getSnapshot()).toBe(original);
    expect(notify).not.toHaveBeenCalled();
    board.dispatch({ kind: 'framing', viewport: { cx: 3, cy: 4, zoom: 30 } });
    expect(board.current().viewport.zoom).toBe(30);
    expect(board.getSnapshot().camera).toBeNull();
    expect(notify).toHaveBeenCalledTimes(1);
    board.setNotice({ tone: 'refusal', text: 'Too long' });
    expect(callback).toHaveBeenCalledWith({ tone: 'refusal', text: 'Too long' });
    unsub();
    board.dispatch({ kind: 'blank' });
    expect(notify).toHaveBeenCalledTimes(1);
  });
});
