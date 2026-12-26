import { afterEach, expect, it, vi } from 'vitest';
import { printPortable } from '@geomira/lang/portable';
import { FileSession } from '../src/file-session';
import { LARGE_FILE_BYTES } from '../src/document-file';
import { EditorStore } from '../src/store';
import { installStorage, removeStorage } from './fake-storage';
import { registry } from './helpers';
import { MemoryRevisions } from './memory-revisions';

const incoming = '@version 2\n@writeup "First lesson"\n@title "Lesson"\nP=(3,4)';
const lesson = () => new File([incoming], 'lesson.geo');
async function empty() {
  installStorage();
  const store = new EditorStore({ registry }, () => undefined, new MemoryRevisions());
  await store.autosave.initialize();
  const files = new FileSession(store);
  files.toggle();
  return { store, files };
}

afterEach(() => {
  removeStorage();
  vi.restoreAllMocks();
});

it('a valid .geo opens directly over a blank page without even briefly showing a dialog', async () => {
  const { store, files } = await empty();
  const choices: string[] = [];
  files.subscribe(() => {
    const choice = files.snapshot().choice;
    if (choice) choices.push(choice.kind);
  });
  await files.read(lesson());
  expect(files.snapshot().error).toBeNull();
  expect(choices).toEqual([]);
  expect(files.snapshot()).toMatchObject({ menu: false, choice: null, busy: false });
  expect(store.document().meta.title).toBe('Lesson');
  expect(store.document().objects.map((o) => o.name)).toEqual(['P']);
  expect(store.textDraft.getSnapshot().text).toContain('P');
  await files.read(new File(['A=(1,2)'], 'next.geo'));
  expect(files.snapshot().choice?.kind).toBe('open');
  expect(store.document().meta.title).toBe('Lesson');
  files.finish();
});

it('a fresh Untitled figure opens a file immediately, even without working recovery storage', async () => {
  const { store, files } = await empty();
  store.openText('@version 1\n@title "Untitled"', 'file');
  vi.spyOn(store, 'retrySaving').mockResolvedValue(false);
  await files.read(lesson());
  expect(files.snapshot().error).toBeNull();
  expect(store.document().meta.title).toBe('Lesson');
  expect(files.snapshot().choice).toBeNull();
});

it.each([
  'A=(1,2)',
  '@writeup "Notes"',
  '@title "Unfinished"',
  '@stroke "#334455" 3 0 0 1 1',
  '# remember this',
])('still protects work with no visible construction, including %s', async (source) => {
  const { store, files } = await empty();
  const version = source.startsWith('@writeup') ? 2 : 1;
  store.openText('@version ' + String(version) + '\n' + source, 'file');
  expect(store.getSnapshot().notice?.originalText).toBeUndefined();
  const before = printPortable(store.document());
  await files.read(lesson());
  expect(files.snapshot().choice?.kind).toBe('open');
  expect(printPortable(store.document())).toBe(before);
  files.finish();
});

it('a draft, even one entered while the selected file is being read, still needs consent', async () => {
  const { store, files } = await empty();
  let release: (text: string) => void = () => undefined;
  const pending = new Promise<string>((resolve) => {
    release = resolve;
  });
  const file = lesson();
  vi.spyOn(file, 'text').mockReturnValue(pending);
  const opening = files.read(file);
  store.textDraft.type('A=(');
  release(incoming);
  await opening;
  expect(files.snapshot().choice?.kind).toBe('open');
  expect(store.textDraft.unappliedText()).toBe('A=(');
  files.finish();
  store.textDraft.revert();
});

it('a superseded read cannot replace a blank figure', async () => {
  const { store, files } = await empty();
  const before = store.current();
  const pending = files.read(lesson());
  files.finish();
  await pending;
  expect(store.current()).toBe(before);
  expect(files.snapshot().choice).toBeNull();
});

it('invalid input and the separate large-file warning are still reported on a blank page', async () => {
  const { store, files } = await empty();
  const before = store.current();
  await files.read(new File(['P=('], 'incomplete.geo'));
  expect(files.snapshot().error).toContain('Line');
  const large = new File([new Uint8Array(LARGE_FILE_BYTES + 1)], 'large.geo');
  const text = vi.spyOn(large, 'text');
  await files.read(large);
  expect(files.snapshot().choice).toMatchObject({ kind: 'open', file: large });
  expect(text).not.toHaveBeenCalled();
  expect(store.current()).toBe(before);
  files.finish();
});

it('protects redo history even when undo returned to the exact empty figure', async () => {
  const { store, files } = await empty();
  store.command('A=(3,5)');
  store.apply({ kind: 'undo' });
  expect(store.document().objects).toHaveLength(0);
  await files.read(lesson());
  expect(files.snapshot().choice?.kind).toBe('open');
  files.finish();
  store.apply({ kind: 'redo' });
  expect(store.document().objects[0]?.name).toBe('A');
});

it.each(['text', 'write-up'])(
  'protects an active %s composition before its first committed change',
  async (field) => {
    const { store, files } = await empty();
    if (field === 'text') store.textDraft.compose('下');
    else store.writeUpComposing = true;
    const before = store.current();
    await files.read(lesson());
    expect(files.snapshot().choice?.kind).toBe('open');
    expect(store.current()).toBe(before);
    files.finish();
  },
);
