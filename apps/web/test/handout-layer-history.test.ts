import { afterEach, expect, it } from 'vitest';
import { runCommand } from '@geomira/editor/command';
import { createRegistry } from '@geomira/kernel/registry';
import {
  parsePortable,
  printPortable,
  validateHandout,
  type PortableHandout,
} from '@geomira/lang/portable';
import { prepare, saveLayout } from '../src/handout/draft';
import { handoutSnapshot } from '../src/handout/views';
import { EditorStore } from '../src/store';
import { installStorage, removeStorage } from './fake-storage';
import { MemoryRevisions } from './memory-revisions';

const registry = createRegistry();
const figure = [
  '@version 1',
  '@layer given',
  '@layer answer [visible=false]',
  '@layer image = image(f, main) [visible=false]',
  '@view student [layers=-main,given,-answer,-image] [note="Private hint"]',
  'O = (0, 0) [noimage]',
  'Q = (2, 2)',
  'f = inversion(O, 9)',
  'A = (1, 1) [layers=given]',
  'M = midpoint(O, Q) [layers=answer]',
  'P = midpoint(Q*, O) [layers=image]',
].join('\n');
afterEach(removeStorage);

async function start() {
  installStorage();
  const store = new EditorStore({ registry }, () => undefined, new MemoryRevisions());
  await store.autosave.initialize();
  store.openText(figure, 'example');
  expect(store.getSnapshot().notice).toBeNull();
  store.setWriteUp('Claim one');
  const snap = handoutSnapshot(store.getSnapshot());
  const draft = prepare(snap, { width: 700, height: 500 });
  const layout = saveLayout({ ...draft, starter: undefined }, snap.state.doc, snap.writeUp);
  const [diagram, writing] = layout.sections;
  if (diagram?.kind !== 'diagram' || !writing) throw new Error('Missing starter');
  store.setHandout({
    ...layout,
    sections: [
      writing,
      { ...diagram, layers: ['given'], caption: 'Student version' },
      { ...diagram, id: 3, layers: ['image'] },
      { ...diagram, id: 4, visible: false, layers: ['main', 'given', 'answer'] },
      { kind: 'writing', id: 5, visible: false, source: 'Teacher only' },
    ],
  });
  return store;
}

function saved(store: EditorStore): PortableHandout {
  const handout = store.document().handout;
  if (!handout) throw new Error('Missing saved layout');
  return handout;
}

function layers(store: EditorStore) {
  return saved(store)
    .sections.filter((s) => s.kind === 'diagram')
    .map((s) => s.layers);
}

function layer(store: EditorStore, name: string) {
  const found = store.current().doc.layers.find((l) => l.name === name);
  if (!found) throw new Error('Missing layer ' + name);
  return found.id;
}

function remove(store: EditorStore, name: string) {
  expect(store.apply({ kind: 'removeLayer', id: layer(store, name) }).ok).toBe(true);
}

it('undoes and redoes two layer removals including an inversion without saving absent names', async () => {
  const store = await start();
  const original = printPortable(store.document());
  remove(store, 'given');
  const first = printPortable(store.document());
  expect(layers(store)).toEqual([[], ['image'], ['main', 'answer']]);
  remove(store, 'image');
  const second = printPortable(store.document());
  expect(layers(store)).toEqual([[], [], ['main', 'answer']]);
  expect(await store.retrySaving()).toBe(true);
  expect(store.autosave.entries()[0]?.text).toBe(second);
  expect(parsePortable(second, registry).doc.handout).toEqual(saved(store));
  for (const kind of ['undo', 'redo'] as const) {
    for (const expected of [first, kind === 'undo' ? original : second]) {
      expect(store.apply({ kind }).ok).toBe(true);
      expect(printPortable(store.document())).toBe(expected);
    }
  }
  for (const entry of store.current().history.past)
    for (const doc of [entry.before, entry.after])
      expect(printPortable(doc)).not.toMatch(/@handout|@writeup|Teacher only|Student version/u);
  const preview = handoutSnapshot(store.getSnapshot());
  expect(printPortable(preview.state.doc)).not.toContain('Private hint');
  expect(preview.state.history.past).toEqual([]);
});

it('retains newer captions, visibility, order, write-up and deliberate layer changes', async () => {
  const store = await start();
  remove(store, 'given');
  store.setWriteUp('Edited claim\n---\nAnother claim');
  const layout = saved(store);
  const sections = layout.sections
    .map((s) => {
      if (s.kind !== 'diagram') return s;
      if (s.id === 1) return { ...s, visible: false, caption: 'Retitled', width: 60 };
      return { ...s, layers: ['main'] };
    })
    .reverse();
  store.setHandout({ ...layout, sections, page: { ...layout.page, title: 'Lesson' } });
  const updated = saved(store);
  expect(store.apply({ kind: 'undo' }).ok).toBe(true);
  expect(saved(store)).toEqual({
    ...updated,
    sections: sections.map((s) => (s.id === 1 ? { ...s, layers: ['given'] } : s)),
  });
  expect(store.document().writeUp).toBe('Edited claim\n---\nAnother claim');
  expect(store.apply({ kind: 'redo' }).ok).toBe(true);
  expect(saved(store)).toEqual(updated);
});

it('restores a layer created then undone only on its own redo branch', async () => {
  const store = await start();
  expect(store.apply({ kind: 'addLayer', name: 'aux' }).ok).toBe(true);
  const first = layer(store, 'aux');
  const layout = saved(store);
  store.setHandout({
    ...layout,
    sections: layout.sections.map((s) =>
      s.kind === 'diagram' && s.id === 1 ? { ...s, layers: ['aux'] } : s,
    ),
  });
  expect(store.apply({ kind: 'undo' }).ok).toBe(true);
  expect(layers(store)[0]).toEqual([]);
  expect(store.apply({ kind: 'redo' }).ok).toBe(true);
  expect(layers(store)[0]).toEqual(['aux']);
  expect(store.apply({ kind: 'undo' }).ok).toBe(true);
  expect(store.apply({ kind: 'addLayer', name: 'aux' }).ok).toBe(true);
  expect(layer(store, 'aux')).toBe(first);
  expect(layers(store)[0]).toEqual([]);
});

it('never restores removed diagram choices to a recycled section id or a reset handout', async () => {
  const store = await start();
  remove(store, 'given');
  const blank = saved(store);
  store.setHandout({ ...blank, sections: blank.sections.filter((s) => s.id !== 1) });
  store.setHandout(blank);
  expect(store.apply({ kind: 'undo' }).ok).toBe(true);
  expect(layers(store)).toEqual([[], ['image'], ['main', 'given', 'answer']]);
  expect(store.apply({ kind: 'redo' }).ok).toBe(true);
  store.setHandout(undefined);
  store.setHandout(blank);
  expect(store.apply({ kind: 'undo' }).ok).toBe(true);
  expect(saved(store)).toEqual(blank);
});

it('keeps a renamed layer through coalesced Text edits and a return to the original name', async () => {
  const store = await start();
  const name = layer(store, 'given');
  expect(store.apply({ kind: 'updateLayer', id: name, patch: { name: 'question' } }).ok).toBe(true);
  const changed = figure.replaceAll('given', 'question').replace('(2, 2)', '(2, 3)');
  expect(store.apply({ kind: 'replaceText', typing: 'start', text: changed }).ok).toBe(true);
  const text = changed
    .replace('@layer question\n', '')
    .replace('question,', '')
    .replace(' [layers=question]', '');
  expect(store.apply({ kind: 'replaceText', typing: 'continue', text }).ok).toBe(true);
  expect(layers(store)[0]).toEqual([]);
  expect(store.apply({ kind: 'undo' }).ok).toBe(true);
  expect(layers(store)[0]).toEqual(['question']);
  expect(store.apply({ kind: 'undo' }).ok).toBe(true);
  expect(layers(store)[0]).toEqual(['given']);
});

it('does not silently lose a handout when a new layer name exceeds the portable limit', async () => {
  const store = await start();
  const id = layer(store, 'given');
  const before = printPortable(store.document());
  const r = store.apply({ kind: 'updateLayer', id, patch: { name: 'x'.repeat(257) } });
  expect(r.ok).toBe(false);
  expect(store.getSnapshot().notice?.text).toMatch(/handout/iu);
  expect(printPortable(store.document())).toBe(before);
  expect(store.current().history.past).toEqual([]);
  store.setHandout(undefined);
  expect(store.apply({ kind: 'updateLayer', id, patch: { name: 'x'.repeat(257) } }).ok).toBe(true);
});

it('protects a full layout through undo, then permits a retry after trimming the text', async () => {
  const store = await start();
  remove(store, 'given');
  const layout = saved(store);
  const extra = { kind: 'writing' as const, id: 6, source: '', visible: false };
  const packed = { ...layout, sections: [...layout.sections, extra] };
  extra.source = 'x'.repeat(1_048_576 - JSON.stringify(packed).length);
  expect(validateHandout(packed)).toBe(packed);
  store.setHandout(packed);
  const before = store.current();
  expect(store.apply({ kind: 'undo' }).ok).toBe(false);
  expect(store.current()).toBe(before);
  expect(store.getSnapshot().notice?.text).toMatch(/handout/iu);
  expect(saved(store)).toEqual(packed);
  store.setHandout(layout);
  expect(store.apply({ kind: 'undo' }).ok).toBe(true);
  expect(layers(store)[0]).toEqual(['given']);
});

it('saves the restored choice and never revives it from an earlier document', async () => {
  const store = await start();
  remove(store, 'given');
  const removed = printPortable(store.document());
  expect(store.apply({ kind: 'undo' }).ok).toBe(true);
  expect(await store.retrySaving()).toBe(true);
  const entry = store.autosave.entries()[0];
  expect(entry?.text).toBe(printPortable(store.document()));
  expect(layers(store)[0]).toEqual(['given']);
  store.openText(removed, 'example');
  expect(store.current().history.past).toEqual([]);
  expect(store.apply({ kind: 'addLayer', name: 'given' }).ok).toBe(true);
  expect(layers(store)[0]).toEqual([]);
});

it('reports a refused layer change back to the command bar', async () => {
  const store = await start();
  store.openText('A = (1, 2)', 'example');
  const snap = handoutSnapshot(store.getSnapshot());
  const draft = prepare(snap, { width: 700, height: 500 });
  store.setHandout(saveLayout(draft, snap.state.doc, snap.writeUp));
  const before = printPortable(store.document());
  const command = '@layer ' + 'x'.repeat(257) + ' [main]';
  expect(runCommand(store.current(), command, store.env).kind).toBe('edit');
  const result = store.command(command);
  expect(result?.kind).toBe('error');
  if (result?.kind === 'error') expect(result.reason).toMatch(/handout/iu);
  expect(printPortable(store.document())).toBe(before);
});
