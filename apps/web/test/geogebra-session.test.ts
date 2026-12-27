/** Use the real converter in the browser. Here we control both asynchronous boundaries. */
import { afterEach, expect, it, vi } from 'vitest';
import { printPortable } from '@geomira/lang/portable';
import { readDocumentText } from '../src/document-file';
import { FileSession } from '../src/file-session';
import { importGeoGebra, MAX_GGB_BYTES, type GeoGebraImport } from '../src/geogebra/import';
import { EditorStore } from '../src/store';
import { installStorage, removeStorage } from './fake-storage';
import { registry } from './helpers';
import { MemoryRevisions } from './memory-revisions';

vi.mock('../src/geogebra/import', () => ({ importGeoGebra: vi.fn(), MAX_GGB_BYTES: 4096 }));

const file = new File([], 'Euler.GGB');
const converted: GeoGebraImport = {
  doc: readDocumentText('@title "Euler"\nP=(8,5)', registry),
  imported: 1,
  skipped: ['Image1'],
  warnings: ['Unsupported view'],
};

async function session(empty = false) {
  installStorage();
  const storage = new MemoryRevisions();
  const store = new EditorStore({ registry }, () => undefined, storage);
  await store.autosave.initialize();
  if (!empty) {
    store.openText('A=(1,2)', 'file');
    await store.retrySaving();
  }
  vi.mocked(importGeoGebra).mockResolvedValue(converted);
  return { store, storage, files: new FileSession(store) };
}

afterEach(() => {
  removeStorage();
  vi.resetAllMocks();
});

it('requires confirmation even in a blank document and opens the converted figure only once', async () => {
  const { store, files } = await session(true);
  const initial = store.current();
  await files.read(file);
  expect(files.snapshot().choice).toMatchObject({
    kind: 'geogebra',
    phase: 'preview',
    result: converted,
  });
  expect(store.current()).toBe(initial);
  expect(importGeoGebra).toHaveBeenCalledWith(file, registry);
  await files.confirm();
  expect(files.snapshot().choice).toBeNull();
  expect(store.autosave.origin()).toBe('file');
  expect(printPortable(store.document())).toBe(printPortable(converted.doc));
  await files.confirm();
  expect(store.getSnapshot().openCount).toBe(1);
  expect(importGeoGebra).toHaveBeenCalledTimes(1);
  await store.retrySaving();
});

it('keeps invalid text, geometry, history and recovery intact on cancellation', async () => {
  const { store, storage, files } = await session();
  store.command('B=(2,0)');
  await store.retrySaving();
  store.textDraft.type('A=(1,2)\nB=(');
  const figure = store.current();
  const draft = store.textDraft.getSnapshot();
  const recovery = structuredClone(storage.state);
  files.toggle();
  await files.read(file);
  files.finish();
  expect(store.current()).toBe(figure);
  expect(store.textDraft.getSnapshot()).toBe(draft);
  expect(storage.state).toEqual(recovery);
  store.textDraft.revert();
});

it('saves the current geometry and write-up before replacement', async () => {
  const { store, storage, files } = await session();
  store.setWriteUp('Construction notes');
  store.command('B=(2,0)');
  const prior = printPortable(store.document());
  await files.read(file);
  await files.confirm();
  expect(storage.state.revisions.some((r) => r.text === prior)).toBe(true);
  expect(store.getSnapshot().writeUp).toBe('');
  expect(store.current().doc.meta.title).toBe('Euler');
  await store.retrySaving();
});

it('can explicitly apply a pending draft before importing and keeps that revision', async () => {
  const { store, storage, files } = await session();
  store.textDraft.type('B=(4,5)');
  files.toggle();
  await files.read(file);
  files.applyDraft();
  expect(store.textDraft.unappliedText()).toBeNull();
  await files.confirm();
  expect(storage.state.revisions.some((r) => r.text.includes('B = (4, 5)'))).toBe(true);
  expect(store.current().doc.meta.title).toBe('Euler');
  await store.retrySaving();
});

it('rejects excessive archives before reading bytes or offering an import action', async () => {
  const { store, files } = await session();
  const initial = store.current();
  const excessive = new File([], 'excessive.ggb');
  Object.defineProperty(excessive, 'size', { value: MAX_GGB_BYTES + 1 });
  await files.read(excessive);
  expect(importGeoGebra).not.toHaveBeenCalled();
  expect(files.snapshot().error).toMatch(/larger|size|limit/iu);
  await files.confirm(true);
  expect(store.current()).toBe(initial);
  files.finish();
});

it('keeps the figure when conversion fails for an explicit import without an extension', async () => {
  const { store, files } = await session();
  const initial = store.current();
  vi.mocked(importGeoGebra).mockRejectedValueOnce(new Error('No supported geometry'));
  await files.read(new File([], 'diagram'), 'geogebra');
  expect(files.snapshot().choice).toMatchObject({ kind: 'geogebra', phase: 'failed' });
  expect(files.snapshot().error).toContain('No supported geometry');
  await files.confirm();
  expect(store.current()).toBe(initial);
  files.finish();
});

it('cancelling while the converter loads never reads the archive', async () => {
  const { files } = await session();
  const operation = files.read(file);
  files.finish();
  await operation;
  expect(importGeoGebra).not.toHaveBeenCalled();
  expect(files.snapshot().choice).toBeNull();
});

it.each(['cancel', 'supersede', 'dispose'])('drops a late conversion after %s', async (action) => {
  const { store, files } = await session();
  const initial = store.current();
  let resolve: (result: GeoGebraImport) => void = () => undefined;
  const started = new Promise<void>((ready) => {
    vi.mocked(importGeoGebra).mockImplementationOnce(() => {
      ready();
      return new Promise<GeoGebraImport>((done) => {
        resolve = done;
      });
    });
  });
  const operation = files.read(file);
  await started;
  expect(files.snapshot().choice).toMatchObject({ kind: 'geogebra', phase: 'reading' });
  if (action === 'cancel') files.finish();
  else if (action === 'dispose') files.dispose();
  else files.start({ kind: 'new' });
  const next = files.snapshot();
  resolve(converted);
  await operation;
  expect(files.snapshot()).toBe(next);
  expect(store.current()).toBe(initial);
  files.finish();
});

it('rejects a stale preview if the document changed during conversion', async () => {
  const { store, files } = await session();
  vi.mocked(importGeoGebra).mockImplementationOnce(() => {
    store.command('B=(2,0)');
    return Promise.resolve(converted);
  });
  await files.read(file);
  await files.confirm();
  expect(files.snapshot().error).toMatch(/changed/iu);
  expect(printPortable(store.document())).toContain('B = (2, 0)');
  files.finish();
  await store.retrySaving();
});

it('protects draft text entered after preview even on explicit recovery discard', async () => {
  const { store, files } = await session();
  await files.read(file);
  store.textDraft.type('B=(');
  await files.confirm(true);
  expect(files.snapshot().error).toMatch(/changed/iu);
  expect(store.textDraft.unappliedText()).toBe('B=(');
  expect(store.current().doc.objects[0]?.name).toBe('A');
  files.finish();
  store.textDraft.revert();
});

it.each(['draft', 'geometry', 'writeup'])(
  'protects a concurrent %s change during recovery',
  async (change) => {
    const { store, storage, files } = await session();
    store.command('B=(2,0)');
    await files.read(file);
    let release: () => void = () => undefined;
    storage.barrier = new Promise((done) => {
      release = done;
    });
    const replacing = files.confirm();
    expect(files.snapshot().busy).toBe(true);
    files.finish();
    expect(files.snapshot().choice?.kind).toBe('geogebra');
    if (change === 'draft') store.textDraft.type('Z=(');
    if (change === 'geometry') store.command('Z=(0,1)');
    if (change === 'writeup') store.setWriteUp('Still writing');
    const current = store.document();
    const draft = store.textDraft.unappliedText();
    release();
    await replacing;
    expect(files.snapshot().busy).toBe(false);
    expect(files.snapshot().error).toMatch(/changed/iu);
    expect(store.document()).toEqual(current);
    expect(store.textDraft.unappliedText()).toBe(draft);
    files.finish();
    store.textDraft.revert();
    await store.retrySaving();
  },
);

it('requires a separate explicit discard when the old figure cannot be saved', async () => {
  const { store, storage, files } = await session();
  store.command('B=(2,0)');
  const before = store.current();
  storage.failure = 'put';
  await files.read(file);
  await files.confirm();
  expect(files.snapshot().failedRecovery).toBe(true);
  expect(store.current()).toBe(before);
  await files.confirm(true);
  expect(files.snapshot().choice).toBeNull();
  expect(store.current().doc.meta.title).toBe('Euler');
  expect(store.autosave.entries().some((r) => r.pending && r.text.includes('B ='))).toBe(true);
  storage.failure = null;
  await store.retrySaving();
});
