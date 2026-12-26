import { expect, it } from 'vitest';
import { browse, catalogue } from '../src/example-index';
import { openExample } from '../src/page';
import { EditorStore } from '../src/store';
import { registry } from './helpers';
import { MemoryRevisions } from './memory-revisions';
import { installStorage, removeStorage } from './fake-storage';
import { printPortable } from '@geomira/lang/portable';

it('finds six labelled lessons in teaching order without indexing private instructions', () => {
  const entries = catalogue();
  const find = (q: string, collection = '') =>
    browse(entries, { collection, q, year: '', problem: '' });
  const lessons = find('', 'lesson-core');
  expect(lessons.map((e) => e.title)).toEqual([
    'Reflection of the orthocentre',
    'Nine-point circle',
    'Euler line',
    'Simson line',
    'Miquel point',
    'Radical axes',
  ]);
  expect(find('Lesson')).toEqual(find('', 'lesson'));
  expect(find('Lesson', 'lesson-core')).toEqual(lessons);
  expect(find('lesson orthocenter', 'lesson-core')).toEqual(lessons.slice(0, 1));
  expect(find('drag', 'lesson-core')).toEqual([]);
  expect(find('euler line', 'other').map((e) => e.id)).toEqual(['euler-line']);
  for (const entry of lessons) {
    expect(entry).toMatchObject({ year: '', problem: '', caption: 'Lesson' });
    expect(entries.filter((e) => e.id === entry.id)).toHaveLength(1);
  }
});

it('opens lessons for editing without replacing the last saved work until an edit', async () => {
  installStorage();
  try {
    const storage = new MemoryRevisions();
    const store = new EditorStore({ registry }, () => undefined, storage);
    await store.autosave.initialize();
    const mine = '@version 1\nA = (3, 5)\n';
    store.openText(mine, 'new');
    await store.autosave.save(mine);
    const runs = { clear: () => undefined };
    const lessons = catalogue().filter((e) => e.collection === 'lesson');
    expect(lessons).toHaveLength(6);
    for (const e of lessons) {
      expect(openExample(store, runs, e.id)).toBe(true);
      const opened = printPortable(store.current().doc);
      expect(opened).toBe(e.text);
      await store.autosave.save(opened);
      expect(storage.state.revisions.at(-1)?.text).toBe(mine);
    }
    store.command('W = (1, 3)');
    const edited = printPortable(store.current().doc);
    await store.autosave.save(edited);
    expect(storage.state.revisions.at(-1)?.text).toBe(edited);
    expect(storage.state.revisions.map((r) => r.text)).toContain(mine);
  } finally {
    removeStorage();
  }
});
