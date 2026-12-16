import { afterEach, describe, expect, it, vi } from 'vitest';
import { EditorStore } from '../src/store';
import { installStorage, removeStorage } from './fake-storage';
import { MemoryRevisions } from './memory-revisions';
import { registry } from './helpers';

async function fixture() {
  installStorage();
  vi.useFakeTimers();
  const storage = new MemoryRevisions();
  const store = new EditorStore({ registry }, () => undefined, storage);
  await store.autosave.initialize();
  store.openText('A=(1,2)', 'file');
  await store.retrySaving();
  return { store, storage };
}

afterEach(() => {
  vi.useRealTimers();
  removeStorage();
});

describe('saving settled geometry', () => {
  it('starts on the next task and coalesces same-turn edits before any React effect', async () => {
    const { store, storage } = await fixture();
    store.command('B=(2,3)');
    store.command('M=midpoint(A,B)');
    await vi.advanceTimersByTimeAsync(0);
    expect(store.autosave.getStatus().phase).toBe('saved');
    expect(storage.state.revisions).toHaveLength(2);
    expect(storage.state.revisions.at(-1)?.text).toContain('M = midpoint(A, B)');
  });

  it('lets pagehide flush a committed document synchronously even during a later drag', async () => {
    const { store, storage } = await fixture();
    store.command('B=(2,3)');
    const id = store.current().doc.objects[0]?.id ?? -1;
    store.apply({ kind: 'dragStart', id });
    store.apply({ kind: 'dragMove', to: { x: 3, y: 5 } });
    expect(await store.autosave.flush()).toBe(true);
    expect(storage.state.revisions.at(-1)?.text).toContain('A = (1, 2)\nB = (2, 3)');
    store.apply({ kind: 'dragCancel' });
    await vi.runAllTimersAsync();
    expect(storage.state.revisions).toHaveLength(2);
  });

  it('guards failed work from a previous session until retry completes', async () => {
    const { store, storage } = await fixture();
    storage.failure = 'complete';
    store.command('B=(2,3)');
    expect(await store.autosave.flush()).toBe(false);
    store.openText('Z=(4,5)', 'example');
    expect(await store.autosave.flush()).toBe(false);
    expect(store.autosave.getStatus().dirty).toBe(false);
    expect(store.autosave.hasUnsavedWork()).toBe(true);
    storage.failure = null;
    expect(await store.retrySaving()).toBe(true);
    expect(store.autosave.hasUnsavedWork()).toBe(false);
    expect(storage.state.revisions.at(-1)?.text).toContain('B = (2, 3)');
  });

  it('skips an empty startup failure but protects an opened file until saved', async () => {
    const { store, storage } = await fixture();
    store.openText('', 'new', false);
    storage.failure = 'put';
    store.saveSettled();
    expect(await store.autosave.flush()).toBe(false);
    expect(store.autosave.hasUnsavedWork()).toBe(false);
    store.openText('X=(2,0)', 'file', false);
    expect(store.autosave.hasUnsavedWork()).toBe(true);
    storage.failure = null;
    expect(await store.retrySaving()).toBe(true);
    expect(store.autosave.hasUnsavedWork()).toBe(false);
  });
});
