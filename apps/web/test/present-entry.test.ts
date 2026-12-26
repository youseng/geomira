import { afterEach, describe, expect, it, vi } from 'vitest';
import { EditorStore } from '../src/store';
import { registry } from './helpers';
import { MemoryRevisions } from './memory-revisions';

afterEach(() => vi.useRealTimers());

function editor() {
  const store = new EditorStore(
    { registry },
    (m) => {
      throw new Error(m);
    },
    new MemoryRevisions(),
  );
  store.openText('A=(1,2)', 'example');
  return store;
}

describe('Present protects the authoring session', () => {
  it('suspends a valid draft across blur and resumes applying only on new author input', () => {
    vi.useFakeTimers();
    const store = editor();
    const initial = store.current();
    const draft = store.textDraft;
    draft.type('B=(3,4)');
    expect(draft.pending()).toBe(true);
    const release = store.holdForPresent();
    draft.leave();
    vi.advanceTimersByTime(800);
    expect(store.current()).toBe(initial);
    expect(draft.unappliedText()).toBe('B=(3,4)');
    release();
    vi.advanceTimersByTime(800);
    expect(store.current()).toBe(initial);
    expect(draft.unappliedText()).toBe('B=(3,4)');
    draft.type('B=(3,5)');
    vi.advanceTimersByTime(800);
    expect(store.current().doc.objects[0]?.name).toBe('B');
    expect(draft.unappliedText()).toBeNull();
  });

  it('does not let an ending IME composition or an earlier dialog restart a held timer', () => {
    vi.useFakeTimers();
    const store = editor();
    const before = store.current();
    const draft = store.textDraft;
    draft.type('B=(3,4)');
    const close = draft.hold();
    draft.compose('B=(1,2)');
    const release = store.holdForPresent();
    draft.compose(null);
    draft.type('B=(1,2)');
    close();
    draft.leave();
    vi.advanceTimersByTime(800);
    expect(store.current()).toBe(before);
    expect(draft.unappliedText()).toBe('B=(1,2)');
    release();
    draft.applyNow();
    expect(store.current().doc.objects[0]?.name).toBe('B');
  });

  it('does not reopen an older recovery request even if the board has already closed', async () => {
    const store = editor();
    const before = store.current();
    vi.spyOn(store.autosave, 'restore').mockResolvedValue('C=(5,6)');
    const reading = store.restoreRevision();
    const release = store.holdForPresent();
    release();
    expect(await reading).toBe(false);
    expect(store.current()).toBe(before);
  });

  it('rejects late editor callbacks, including an async switch started before entry', async () => {
    const store = editor();
    store.setWriteUp('Private');
    vi.spyOn(store, 'retrySaving').mockResolvedValue(true);
    const switchTo = vi.fn();
    store.beforeBrowse(switchTo);
    const before = store.getSnapshot();
    const release = store.holdForPresent();
    expect(store.canReplace(before)).toBe(false);
    store.beforeBrowse(switchTo);
    store.command('B=(0,0)');
    store.openText('C=(2,3)', 'link');
    store.requestFit();
    store.setWriteUp('changed');
    expect(store.apply({ kind: 'hover', id: 1 }).ok).toBe(false);
    expect(store.input({ kind: 'object', id: 1 }).ok).toBe(false);
    release();
    await Promise.resolve();
    expect(switchTo).not.toHaveBeenCalled();
    expect(store.getSnapshot()).toBe(before);
    expect(store.canReplace(before)).toBe(true);
    expect(store.apply({ kind: 'hover', id: 1 }).ok).toBe(true);
  });
});
