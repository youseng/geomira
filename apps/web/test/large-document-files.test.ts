import { afterEach, describe, expect, it, vi } from 'vitest';
import { printPortable } from '@geomira/lang/portable';
import { LARGE_FILE_BYTES } from '../src/document-file';
import { FileSession } from '../src/file-session';
import { EditorStore } from '../src/store';
import { installStorage, removeStorage } from './fake-storage';
import { registry } from './helpers';
import { MemoryRevisions } from './memory-revisions';

async function opened() {
  installStorage();
  const storage = new MemoryRevisions();
  const store = new EditorStore({ registry }, () => undefined, storage);
  await store.autosave.initialize();
  store.openText('A=(1,2)', 'file');
  await store.retrySaving();
  const files = new FileSession(store);
  files.toggle();
  return { store, files, storage };
}

afterEach(() => {
  removeStorage();
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
});

describe('large local .geo files (ADR-0095)', () => {
  it('reads a file exactly at the threshold through the ordinary open flow', async () => {
    const { store, files } = await opened();
    const file = new File(['B=(2,3)\n#'.padEnd(LARGE_FILE_BYTES, 'x')], 'normal.geo');
    const read = vi.spyOn(file, 'text');
    await files.read(file);
    expect(read).toHaveBeenCalledOnce();
    const choice = files.snapshot().choice;
    expect(choice?.kind === 'open' && choice.doc?.objects[0]?.name).toBe('B');
    expect(store.current().doc.objects[0]?.name).toBe('A');
    files.finish();
  });

  it('waits for consent before reading and then validates before changing the figure', async () => {
    const { store, files } = await opened();
    store.textDraft.type('A=(');
    const before = store.getSnapshot();
    const draft = store.textDraft.getSnapshot();
    const file = new File(['#'.padEnd(LARGE_FILE_BYTES, 'x'), '\nB=(2,3)\nC=('], 'bad.geo');
    const read = vi.spyOn(file, 'text');
    await files.read(file);
    expect(read).not.toHaveBeenCalled();
    files.finish();
    expect(read).not.toHaveBeenCalled();
    expect(store.getSnapshot()).toBe(before);
    expect(store.textDraft.getSnapshot()).toBe(draft);
    files.toggle();
    await files.read(file);
    await files.confirm();
    expect(read).toHaveBeenCalledOnce();
    expect(files.snapshot().error).toMatch(/Line 3/u);
    expect(store.getSnapshot()).toBe(before);
    expect(store.textDraft.getSnapshot()).toBe(draft);
    files.finish();
    store.textDraft.revert();
  });

  it('allows ink, Save, Save As and confirmed reopen of the full file including a large write-up', async () => {
    const { store, files } = await opened();
    const writeUp = 'é'.repeat(LARGE_FILE_BYTES / 2);
    store.setWriteUp(writeUp);
    const stroke = { color: '#123456', width: 2, points: [{ x: 1, y: 3 }] };
    expect(store.apply({ kind: 'addStroke', stroke }).ok).toBe(true);
    const click = vi.fn();
    const anchor = { click, remove: vi.fn() };
    vi.stubGlobal('document', { createElement: () => anchor, body: { append: vi.fn() } });
    const createURL = vi.spyOn(URL, 'createObjectURL').mockReturnValue('blob:large-geo');
    files.save();
    expect(click).toHaveBeenCalledOnce();
    const saved = createURL.mock.calls[0]?.[0];
    if (!(saved instanceof Blob)) throw new Error('Expected the saved file');
    expect(saved.size).toBeGreaterThan(LARGE_FILE_BYTES);
    const contents = await saved.text();
    expect(contents).toBe(printPortable(store.document()));
    files.start({ kind: 'save-as' });
    files.patch({ name: 'Copy' });
    await files.confirm();
    expect(click).toHaveBeenCalledTimes(2);
    expect(store.current().doc.meta.title).toBe('Copy');
    const file = new File([saved], 'saved.geo');
    const read = vi.spyOn(file, 'text');
    await files.read(file);
    expect(read).not.toHaveBeenCalled();
    await files.confirm();
    expect(read).toHaveBeenCalledOnce();
    expect(files.snapshot().choice).toBeNull();
    expect(store.document().writeUp).toBe(writeUp);
    expect(store.document().strokes).toEqual([stroke]);
    expect(printPortable(store.document())).toBe(contents);
  });

  it('keeps changes made while reading and permits a recovery retry without rereading', async () => {
    const { store, files, storage } = await opened();
    const file = new File([], 'delayed.geo');
    Object.defineProperty(file, 'size', { value: LARGE_FILE_BYTES + 1 });
    let finishReading: (value: string) => void = () => undefined;
    const read = vi.spyOn(file, 'text').mockReturnValue(
      new Promise<string>((resolve) => {
        finishReading = resolve;
      }),
    );
    await files.read(file);
    const opening = files.confirm();
    store.command('C=(3,4)');
    finishReading('B=(2,3)');
    await opening;
    expect(files.snapshot().error).toContain('figure changed');
    expect(store.current().doc.objects.map((item) => item.name)).toEqual(['A', 'C']);
    storage.failure = 'put';
    await files.confirm();
    expect(files.snapshot().failedRecovery).toBe(true);
    expect(store.current().doc.objects.map((item) => item.name)).toEqual(['A', 'C']);
    await files.confirm(true);
    expect(read).toHaveBeenCalledOnce();
    expect(store.current().doc.objects.map((item) => item.name)).toEqual(['B']);
    expect(files.snapshot().choice).toBeNull();
  });
});
