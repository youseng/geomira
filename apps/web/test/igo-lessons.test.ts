/** ADR-0313. An IGO number alone does not identify the class or its paper. */
import { expect, it } from 'vitest';
import { browse, catalogue, collectionChange, searchChange } from '../src/example-index';
import { exampleLink, initial } from '../src/example-links';

const all = catalogue();
const lessons = { ...initial, collection: 'lesson' };

function links(key: string) {
  const filters = exampleLink('#examples/' + key);
  if (!filters) throw new Error('Missing IGO link ' + key);
  return browse(all, filters).map((e) => e.id);
}

it.each([
  ['e', 40],
  ['i', 51],
  ['a', 57],
] as const)('pairs every paper at level %s with one exact deep link', (level, count) => {
  const paper = 'igo-' + level;
  const expected = links(paper).map((id) => 'walk-' + id);
  expect(expected).toHaveLength(count);
  expect(links('lesson-' + paper).sort()).toEqual(expected.sort());
  for (const id of expected) {
    expect(links(id)).toEqual([id]);
    expect(exampleLink('#examples/' + id)?.collection).toBe('lesson-' + paper);
    const query = id.slice('walk-'.length).replaceAll('-', '');
    const filters = { ...lessons, ...searchChange(query, lessons) };
    expect(browse(all, filters).map((e) => e.id)).toEqual([id]);
  }
});

it('retains both the level-free search and the exact class for a named paper', () => {
  const current = { ...initial, collection: 'lesson-igo-i', year: '2020', problem: '2' };
  const matches = (q: string) =>
    browse(all, { ...current, ...searchChange(q, current) }).map((e) => e.id);
  expect(matches('IGO 2019 P2').sort()).toEqual([
    'walk-igo-2019-a2',
    'walk-igo-2019-e2',
    'walk-igo-2019-i2',
  ]);
  expect(matches('IGO 2019 Free P2')).toEqual(['walk-igo-2019-a2']);
  expect(matches('IGO 2019 Medium P2')).toEqual(['walk-igo-2019-i2']);
  expect(matches('IGO 2019 Elementary P2')).toEqual(['walk-igo-2019-e2']);
  expect(matches('IGO 2018 E1')).toEqual([]);
  expect(links('lesson-igo')).toHaveLength(148);
  expect(links('lesson-igo')).toEqual(links('igo').map((id) => 'walk-' + id));
  expect(exampleLink('#examples/lesson-igo-z')).toBeUndefined();
  expect(exampleLink('#examples/walk-igo-2018-e1')).toBeUndefined();
});

it('shows the paper once for a shared topic and finds a teaching title on its own', () => {
  const results = (q: string) => browse(all, { ...initial, q }).map((e) => e.id);
  expect(results('Isfahan')).toEqual(['igo-2025-e1']);
  expect(results('lesson Isfahan')).toEqual(['walk-igo-2025-e1']);
  expect(results('unfold a billiard shot')).toEqual(['walk-igo-2019-e1']);
  expect(browse(all, { ...lessons, q: 'Isfahan' }).map((e) => e.id)).toEqual(['walk-igo-2025-e1']);
});

it('clears a conflicting level when changing series and keeps a shared topic', () => {
  const filters = { ...initial, collection: 'lesson-igo-e', q: 'IGO2019E2' };
  expect(collectionChange('lesson-igo-i', filters, all).q).toBe('');
  const topic = { ...filters, q: 'circle' };
  expect(collectionChange('lesson-igo-i', topic, all).q).toBe('circle');
});
