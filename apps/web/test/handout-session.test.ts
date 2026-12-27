import { afterEach, expect, it } from 'vitest';
import { createRegistry } from '@geomira/kernel/registry';
import { parsePortable, printPortable } from '@geomira/lang/portable';
import { encodeShare, encodeShareChecked, decodeShare } from '@geomira/editor/share';
import { EditorStore } from '../src/store';
import { WriteUpInput } from '../src/writeup-input';
import { replaceDocument } from '../src/file-actions';
import { prepare, saveLayout } from '../src/handout/draft';
import { handoutSnapshot } from '../src/handout/views';
import { MemoryRevisions } from './memory-revisions';
import { installStorage, removeStorage } from './fake-storage';

const registry = createRegistry();
const source = 'Claim one\n---\nClaim two';
const secret = 'Extra solution reserved for the coach';
const size = { width: 675, height: 488 };
afterEach(removeStorage);

async function start() {
  installStorage();
  const storage = new MemoryRevisions();
  const store = new EditorStore({ registry }, () => undefined, storage);
  await store.autosave.initialize();
  store.openText('A = (1,2)', 'example');
  return { store, storage };
}

function privateLayout(store: EditorStore) {
  const snap = handoutSnapshot(store.getSnapshot());
  const draft = prepare(snap, size);
  const [diagram, ...rest] = draft.sections;
  if (diagram?.kind !== 'diagram') throw new Error('Expected starter');
  const sections = [...rest, { ...diagram, caption: secret }];
  return saveLayout({ ...draft, sections }, snap.state.doc, snap.writeUp);
}

it('recovers a layout-only edit without putting it in the geometry or the undo stack', async () => {
  const { store, storage } = await start();
  const before = store.getSnapshot();
  const layout = privateLayout(store);
  expect(store.autosave.wasEdited()).toBe(false);
  expect(store.getSnapshot()).toBe(before);
  expect(printPortable(store.document())).toMatch(/^@version 1/u);
  store.setHandout(layout);
  expect(store.current()).toBe(before.state);
  expect(store.canReplace(before)).toBe(false);
  expect(store.autosave.wasEdited()).toBe(true);
  storage.failure = 'put';
  expect(await store.retrySaving()).toBe(false);
  expect(store.document().handout).toEqual(layout);
  storage.failure = null;
  expect(await store.retrySaving()).toBe(true);
  const entry = store.autosave.entries()[0];
  if (!entry) throw new Error('Missing recovery entry');
  expect(parsePortable(entry.text, registry).doc.handout).toEqual(layout);
  store.setHandout(undefined);
  expect(printPortable(store.document())).toMatch(/^@version 1/u);
  await store.retrySaving();
  expect(await store.restoreRevision(entry.id)).toBe(true);
  expect(store.document().handout).toEqual(layout);
  store.command('B = (3,4)');
  store.apply({ kind: 'undo' });
  expect(store.document().handout).toEqual(layout);
  expect(store.current().doc).not.toHaveProperty('handout');
  expect(printPortable(store.current().doc)).not.toContain(secret);
  const portable = store.document();
  const link = encodeShareChecked(portable);
  if (!link.ok) throw new Error(link.reason);
  for (const fragment of [link.fragment, encodeShare(portable)]) {
    const copy = decodeShare(fragment, registry);
    if (!copy.ok) throw new Error('Missing public figure');
    expect(printPortable(copy.doc)).not.toMatch(/@handout|Extra solution/u);
  }
});

it('keeps the write-up and layout outside geometry-only copies even after reopening', async () => {
  const { store } = await start();
  store.setWriteUp(source);
  const layout = privateLayout(store);
  store.setHandout(layout);
  const full = printPortable(store.document());
  store.openText(full, 'example');
  expect(store.document().handout).toEqual(layout);
  expect(store.getSnapshot().writeUp).toBe(source);
  const shared = encodeShareChecked(store.current().doc);
  if (!shared.ok) throw new Error(shared.reason);
  const read = decodeShare(shared.fragment, registry);
  if (!read.ok) throw new Error('Cannot open link');
  expect(printPortable(read.doc)).not.toMatch(/@handout|@writeup|Claim one|Extra solution/u);
  store.openText('P=(2,3)', 'example');
  expect(store.document().handout).toBeUndefined();
  expect(store.getSnapshot().writeUp).toBe('');
  expect(printPortable(store.document())).toMatch(/^@version 1/u);
});

it('keeps a changed layout if a different file was being opened', async () => {
  const { store, storage } = await start();
  store.setWriteUp(source);
  let finish = () => {};
  storage.barrier = new Promise<void>((resolve) => {
    finish = resolve;
  });
  const switching = replaceDocument(store, store.current().doc, false);
  store.setHandout(privateLayout(store));
  finish();
  await expect(switching).rejects.toThrow('changed');
  expect(printPortable(store.document())).toContain(secret);
});

it('opens the drawing and text when an otherwise valid reference points beyond its source', async () => {
  const { store } = await start();
  store.setWriteUp(source);
  store.setHandout(privateLayout(store));
  const broken = printPortable(store.document()).replace('"part":1', '"part":20');
  expect(broken).toContain('"part":20');
  store.openText(broken, 'example');
  expect(store.current().doc.objects.map((o) => o.name)).toContain('A');
  expect(store.getSnapshot().writeUp).toBe(source);
  expect(store.getSnapshot().handout).toBeUndefined();
  expect(store.getSnapshot().handoutNotice).toContain('default layout');
  expect(printPortable(store.document())).not.toContain(secret);
});

function withPrivateCopy(store: EditorStore) {
  store.setWriteUp(source);
  const layout = privateLayout(store);
  store.setHandout({
    ...layout,
    sections: layout.sections.map((s) =>
      s.kind === 'writing' && s.part === 0 ? { ...s, source: 'Private first claim' } : s,
    ),
  });
}

it('keeps the first export edit when Firefox replaces a selection in several input events', async () => {
  const { store } = await start();
  withPrivateCopy(store);
  const edit = new WriteUpInput(store);
  edit.change('');
  expect(store.document().writeUp).toBe('');
  expect(printPortable(store.document())).not.toContain('Private first claim');
  store.setNotice({ tone: 'info', text: 'Unrelated notification' });
  edit.change('Claim one\n');
  edit.change('Claim one\n---\nSecond');
  edit.end();
  const copy = store.document();
  expect(copy.handout?.sections.map((s) => s.kind)).toEqual(['writing', 'writing', 'diagram']);
  expect(printPortable(copy)).toContain('Private first claim');
  expect(store.getSnapshot().handoutNotice).toBe('');
  expect(copy.writeUp).toBe('Claim one\n---\nSecond');
});

it('commits deletion on blur and discards a pending edit baseline across a document switch', async () => {
  const { store } = await start();
  withPrivateCopy(store);
  const edit = new WriteUpInput(store);
  edit.change('');
  edit.end();
  edit.change(source);
  expect(printPortable(store.document())).not.toContain('Private first claim');
  withPrivateCopy(store);
  edit.change('');
  store.openText('Z = (2,4)', 'example');
  edit.change(source);
  expect(store.document().handout).toBeUndefined();
  expect(printPortable(store.document())).not.toContain(secret);
});
