import { afterEach, expect, it } from 'vitest';
import { createRegistry } from '@geomira/kernel/registry';
import { EditorStore } from '../src/store';
import { WriteUpInput } from '../src/writeup-input';
import { prepare, saveLayout } from '../src/handout/draft';
import { splitSection } from '../src/handout/draft';
import { printPortable } from '@geomira/lang/portable';
import { handoutSnapshot } from '../src/handout/views';
import { MemoryRevisions } from './memory-revisions';
import { installStorage, removeStorage } from './fake-storage';

const registry = createRegistry();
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

const answer = 'Problem\n---\nSolution\nPrivate answer';
const merged = answer.replace('---', '--');
const split = answer.replace('Solution\n', 'Solution\n---\n');

async function fixture(mode: 'hide' | 'omit' | 'print') {
  const { store } = await start();
  store.setWriteUp(answer);
  const snap = handoutSnapshot(store.getSnapshot());
  const draft = prepare(snap, size);
  const sections = draft.sections
    .map((s) => (s.kind === 'writing' && s.part === 1 ? { ...s, visible: mode === 'print' } : s))
    .filter((s) => mode !== 'omit' || s.kind !== 'writing' || s.part !== 1);
  const layout = saveLayout({ ...draft, sections }, snap.state.doc, snap.writeUp);
  store.setHandout(layout);
  return { store, layout, input: new WriteUpInput(store) };
}

function printed(store: EditorStore) {
  const snap = store.getSnapshot();
  const draft = prepare(handoutSnapshot(snap), size, snap.handout);
  return draft.sections.flatMap((s) => (s.kind === 'writing' && s.visible ? [s.source] : []));
}

it('transfers the first source edit and the original audience together exactly once', async () => {
  const { store, input, layout } = await fixture('hide');
  input.change('');
  input.change(merged);
  const pending = input.takePending();
  if (!pending) throw new Error('Missing initial write-up change');
  expect(input.takePending()).toBeUndefined();
  expect(pending.source).toBe(answer);
  expect(printed(store)).toEqual([]);
  input.change(pending.source, pending.layout);
  expect(store.document().handout).toEqual(layout);
  expect(printed(store)).toEqual(['Problem']);
});

it('drops a pending edit on opening another file or editing the audience', async () => {
  const { store, input } = await fixture('hide');
  input.change(merged);
  store.setHandout(undefined);
  expect(input.takePending()).toBeUndefined();
  input.change(answer);
  store.openText('A = (3,1)', 'example');
  expect(input.takePending()).toBeUndefined();
});

it.each(['hide', 'omit'] as const)(
  'keeps both parts of a restricted answer out on a split (%s)',
  async (mode) => {
    const { store } = await fixture(mode);
    store.setWriteUp(split);
    expect(printed(store)).toEqual(['Problem']);
    expect(store.document().writeUp).toBe(split);
    if (mode === 'omit')
      expect(store.document().handout?.sections.filter((s) => s.kind === 'writing')).toHaveLength(
        1,
      );
  },
);

it.each(['hide', 'omit'] as const)(
  'requires review before a mixed merge prints (%s)',
  async (mode) => {
    const { input, store } = await fixture(mode);
    input.change(merged);
    expect(printed(store)).toEqual([]);
    expect(store.getSnapshot().handoutNotice).toMatch(/hidden/iu);
    expect(store.document().writeUp).toBe(merged);
  },
);

it.each(['hide', 'omit'] as const)(
  'restores a precise layout across blur, undo and redo (%s)',
  async (mode) => {
    const { store, input, layout } = await fixture(mode);
    const before = input.checkpoint();
    input.change(merged);
    input.end();
    const interim = store.document().handout;
    const after = input.checkpoint();
    input.change(answer, before);
    expect(store.document().handout).toEqual(layout);
    expect(printed(store)).toEqual(['Problem']);
    input.change(merged, after);
    expect(store.document().handout).toEqual(interim);
    input.change(answer, before);
    expect(store.document().handout).toEqual(layout);
  },
);

it('keeps genuine additions visible beside a hidden solution and honours explicit changes to the layout', async () => {
  const { store, input } = await fixture('hide');
  const before = input.checkpoint();
  input.change('New introduction\n---\n' + answer);
  expect(printed(store)).toEqual(['New introduction', 'Problem']);
  input.end();
  const current = store.document().handout;
  if (!current) throw new Error('No layout');
  store.setHandout({
    ...current,
    sections: current.sections.map((s) => ({ ...s, visible: false })),
  });
  input.change(answer, before);
  expect(printed(store)).toEqual([]);
  input.end();
  store.openText('Y=(2,4)', 'example');
  input.change(merged, before);
  expect(store.document().handout).toBeUndefined();
});

it('continues to print both halves of a visible solution', async () => {
  const { store } = await fixture('print');
  store.setWriteUp(split);
  expect(printed(store)).toEqual(['Problem', 'Solution', 'Private answer']);
});

const question = 'Find angle ABC.\n';
const original = question + '42°';

async function splitAudience(remove: boolean) {
  const { store } = await start();
  store.setWriteUp(original);
  const snap = handoutSnapshot(store.getSnapshot());
  const draft = prepare(snap, size);
  const [diagram, part] = draft.sections;
  if (!diagram || part?.kind !== 'writing') throw Error('Missing part');
  const [prompt, solution] = splitSection(part, question.length, 3, original);
  const sections = remove ? [prompt, diagram] : [prompt, diagram, { ...solution, visible: false }];
  store.setHandout(saveLayout({ ...draft, sections }, snap.state.doc, original));
  return { store, input: new WriteUpInput(store) };
}

it.each([false, true])(
  'holds a rewritten question spanning an excluded answer for review (removed %s)',
  async (remove) => {
    const { store, input } = await splitAudience(remove);
    const before = input.checkpoint();
    expect(printed(store)).toEqual([question]);
    input.change('Find the angle ABC.\n42°');
    expect(printed(store)).toEqual(['Find the angle ABC.\n']);
    const updated = 'Find the angle ABC.\n42° by symmetry.';
    input.change(updated);
    expect(printed(store)).toEqual([]);
    expect(store.getSnapshot().handoutNotice).toMatch(/hidden/iu);
    const data = printPortable(store.document());
    input.change(original, before);
    expect(printed(store)).toEqual([question]);
    store.openText(data, 'example');
    expect(store.getSnapshot().writeUp).toBe(updated);
    expect(printed(store)).toEqual([]);
  },
);

it('keeps an unchanged question visible while editing its hidden answer', async () => {
  const { store, input } = await splitAudience(false);
  input.change(question + '45° by symmetry.');
  expect(printed(store)).toEqual([question]);
});
