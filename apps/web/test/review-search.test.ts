import { expect, it } from 'vitest';
import {
  browse,
  catalogue,
  collectionChange,
  searchChange,
  type Filters,
} from '../src/example-index';
import { shortlist } from '../src/example-links';
import { searchHits } from '../src/tool-search';

const all = catalogue();
function search(q: string, filters: Filters = shortlist) {
  return browse(all, { ...filters, ...searchChange(q, filters) }).map((e) => e.id);
}

it('finds each archive paper year first from the default Shortlist', () => {
  for (const paper of all.filter((e) => e.year && !e.collection.startsWith('lesson'))) {
    const [event, year, number] = paper.id.split('-');
    const q = [year, event, number].join(' ');
    expect(search(q), q).toContain(paper.id);
  }
});

it('matches bare and spelled out problem numbers without searching the statement for digits', () => {
  const stale = { ...shortlist, year: '2025', problem: '1' };
  for (const q of [
    '2022 IMO P4',
    'P4 IMO 2022',
    '2022 problem 4 IMO',
    'IMO 2022 Problem 4',
    'IMO 2022 4',
  ]) {
    expect(search(q, stale)).toEqual(['imo-2022-p4']);
  }
  expect(search('ISL 2025 2')).toEqual(['isl-2025-g2']);
  expect(search('2025 ISL Problem 2', stale)).toEqual(['isl-2025-g2']);
  expect(search('2022 IMO P4', { ...shortlist, collection: 'lesson' })).toEqual([
    'walk-imo-2022-p4',
  ]);
  expect(collectionChange('isl', { ...shortlist, q: '2022 IMO P4' }, all).q).toBe('');
});

it('offers editable triangle commands in tool search', () => {
  expect(searchHits('isosceles triangle')[0]).toMatchObject({
    kind: 'command',
    command: 'A B C isosceles',
  });
  expect(searchHits('right triangle')[0]).toMatchObject({
    kind: 'command',
    command: 'A B C right',
  });
  expect(searchHits('angle bisector')[0]).toMatchObject({ kind: 'tool' });
});
