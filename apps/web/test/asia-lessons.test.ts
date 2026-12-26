/** ADR-0312. A team selection problem must resolve to the right paper and the right lesson. */
import { expect, it } from 'vitest';
import { browse, catalogue, searchChange } from '../src/example-index';
import { exampleLink, initial, shortlist } from '../src/example-links';
import { NATIONAL_EXAMPLES } from '../src/examples';

const all = catalogue();
const lessons = { ...initial, collection: 'lesson' };
function ids(q: string, filters = lessons) {
  return browse(all, { ...filters, ...searchChange(q, filters) }).map((e) => e.id);
}

it.each([
  ['chinatst', 52],
  ['cmo', 17],
  ['vntst', 23],
  ['irantst', 50],
] as const)('pairs every archived %s paper with a unique lesson', (code, count) => {
  const link = exampleLink('#examples/lesson-' + code);
  if (!link) throw new Error('Missing lesson series ' + code);
  const papers = NATIONAL_EXAMPLES.filter((e) => e.collection === code);
  expect(papers).toHaveLength(count);
  expect(
    browse(all, link)
      .map((e) => e.id)
      .sort(),
  ).toEqual(papers.map((e) => 'walk-' + e.id).sort());
  for (const paper of papers) {
    const short = paper.id.replaceAll('-', '');
    expect(ids(short, shortlist)).toEqual([paper.id]);
    expect(ids(short)).toEqual(['walk-' + paper.id]);
    expect(ids('lesson ' + short, initial)).toEqual(['walk-' + paper.id]);
  }
});

it('changes series, year and problem for an explicit contest code, including double digits', () => {
  const old = exampleLink('#examples/walk-imo-2022-p4');
  if (!old) throw new Error('Missing starting lesson');
  expect(ids('CTST2026P23', old)).toEqual(['walk-chinatst-2026-p23']);
  expect(ids('China TST 2016 P7', old)).toEqual(['walk-chinatst-2016-p7']);
  expect(ids('Vietnam TST 2018 P1', old)).toEqual(['walk-vntst-2018-p1']);
  expect(ids('IR TST 2015 P18', old)).toEqual(['walk-irantst-2015-p18']);
  expect(ids('CMO 2027 P10', old)).toEqual(['walk-cmo-2027-p10']);
  expect(ids('CMO 2026 P10', old)).toEqual([]);
});

it('leaves the special compass question in the problem archive and omits unreleased SST papers', () => {
  expect(ids('SST 2025 P7', shortlist)).toEqual(['msst-2025-p7']);
  expect(exampleLink('#examples/walk-msst-2025-p7')).toBeUndefined();
  expect(ids('SST 2026', shortlist)).toEqual([]);
  expect(ids('SST 2026')).toEqual([]);
});
