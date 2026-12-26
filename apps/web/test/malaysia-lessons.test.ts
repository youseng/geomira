/** ADR-0314. All four Malaysian papers share a menu but keep their own numbers. */
import { expect, it } from 'vitest';
import {
  browse,
  catalogue,
  collectionChange,
  searchChange,
  type Filters,
} from '../src/example-index';
import { exampleLink, initial, shortlist } from '../src/example-links';
import { MALAYSIA_EXAMPLES } from '../src/examples';

const all = catalogue();
const malaysia = { ...initial, collection: 'lesson-malaysia' };
const results = (filters: Filters) => browse(all, filters).map((e) => e.id);
const search = (q: string, filters = malaysia) =>
  results({ ...filters, ...searchChange(q, filters) });

it.each([
  ['malaysia', 30],
  ['mytst', 12],
  ['msst', 5],
  ['jom', 7],
  ['mapmo', 6],
] as const)('has an exact companion for each included %s problem', (series, count) => {
  const papers = MALAYSIA_EXAMPLES.filter(
    (e) => e.id !== 'msst-2025-p7' && (series === 'malaysia' || series === e.collection),
  );
  const link = exampleLink('#examples/lesson-' + series);
  if (!link) throw new Error('Missing series ' + series);
  expect(papers).toHaveLength(count);
  expect(results(link).sort()).toEqual(papers.map((p) => 'walk-' + p.id).sort());
  for (const p of papers) {
    const item = exampleLink('#examples/walk-' + p.id);
    if (!item) throw new Error('Missing companion ' + p.id);
    expect(results(item)).toEqual(['walk-' + p.id]);
    const code = p.id.replaceAll('-', '');
    expect(search(code, initial)).toEqual([p.id]);
    expect(search('lesson ' + code, shortlist)).toEqual(['walk-' + p.id]);
  }
});

it('narrows the combined group to one paper without confusing two 2025 P5s', () => {
  const q = 'Lesson Malaysia contests';
  const filters = { ...shortlist, ...searchChange(q, shortlist), year: '2025', problem: '5' };
  expect(filters.collection).toBe('lesson-malaysia');
  expect(results(filters)).toEqual(['walk-jom-2025-p5', 'walk-mapmo-2025-p5']);
  const camp = collectionChange('lesson-mapmo', filters, all);
  expect(camp.q).toBe(q);
  expect(results(camp)).toEqual(['walk-mapmo-2025-p5']);
  expect(search('APMO Camp 2026 P1', filters)).toEqual(['walk-mapmo-2026-p1']);
  expect(search('APMO 2026 P4', filters)).toEqual(['walk-apmo-2026-p4']);
  expect(search('Malaysia 2025 P5', camp)).toHaveLength(2);
  expect(search('Malaysia contests', initial)).toHaveLength(31);
});

it('does not suggest an unavailable walkthrough or fall back to its statement', () => {
  expect(search('SST 2025 P7', initial)).toEqual(['msst-2025-p7']);
  expect(search('SST 2025 P7')).toEqual([]);
  expect(search('Lesson Squad Selection Test 2025 P7', initial)).toEqual([]);
  expect(search('Malaysia SST 2026')).toEqual([]);
  expect(search('Malaysian IMO TST 2022 P3')).toEqual([]);
  expect(exampleLink('#examples/walk-msst-2025-p7')).toBeUndefined();
  expect(exampleLink('#examples/lesson-malaysian')).toBeUndefined();
});
