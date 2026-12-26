/** ADR-0310. A lesson request always remains in the requested series. */
import { expect, it } from 'vitest';
import { browse, catalogue, searchChange } from '../src/example-index';
import { exampleLink, initial, shortlist } from '../src/example-links';
import { NATIONAL_EXAMPLES, REGIONAL_EXAMPLES, WALKTHROUGHS } from '../src/examples';

const all = catalogue();
const lessons = { ...initial, collection: 'lesson' };
function ids(q: string, filters = lessons) {
  return browse(all, { ...filters, ...searchChange(q, filters) }).map((item) => item.id);
}

it.each([
  ['igo', 57],
  ['apmo', 15],
  ['egmo', 22],
  ['rmm', 13],
  ['bmo', 12],
  ['jbmo', 12],
  ['usamo', 15],
  ['usatst', 17],
  ['tstst', 27],
] as const)('covers the regional selection for %s', (code, count) => {
  const papers = [...REGIONAL_EXAMPLES, ...NATIONAL_EXAMPLES].filter(
    (e) => e.collection === code && (code !== 'igo' || e.level === 'Advanced'),
  );
  const expected = papers.map((e) => 'walk-' + e.id).sort();
  const link = exampleLink('#examples/lesson-' + (code === 'igo' ? 'igo-a' : code));
  if (!link) throw new Error('Missing lesson series ' + code);
  expect(expected).toHaveLength(count);
  expect(
    browse(all, link)
      .map((e) => e.id)
      .sort(),
  ).toEqual(expected);
  for (const item of papers) {
    const compact = item.id.replaceAll('-', '');
    expect(ids(compact)).toEqual(['walk-' + item.id]);
    expect(ids(compact, shortlist)).toEqual([item.id]);
    expect(ids('lesson ' + compact, shortlist)).toEqual(['walk-' + item.id]);
  }
});

it('distinguishes the US team tests and recognises the 2020 paper name', () => {
  expect(ids('USA TST 2026 P5')).toEqual(['walk-usatst-2026-p5']);
  expect(ids('USOMO 2020 P1')).toEqual(['walk-usamo-2020-p1']);
  expect(ids('USAMO 2020 P1')).toEqual(['walk-usamo-2020-p1']);
  expect(ids('USA TSTST 2021 P1')).toEqual(['walk-tstst-2021-p1']);
});

it('keeps the three IGO levels separate when moving between an exercise and a lesson', () => {
  expect(ids('IGO2025A1')).toEqual(['walk-igo-2025-a1']);
  expect(ids('IGO 2025 Advanced P1')).toEqual(['walk-igo-2025-a1']);
  expect(ids('IGO 2025 Free P1')).toEqual(['walk-igo-2025-a1']);
  expect(ids('Iranian Geometry Olympiad 2025 A1')).toEqual(['walk-igo-2025-a1']);
  expect(ids('IGO2025E1')).toEqual(['walk-igo-2025-e1']);
  expect(ids('IGO 2025 Intermediate P1')).toEqual(['walk-igo-2025-i1']);
  expect(ids('IGO2025E1', shortlist)).toEqual(['igo-2025-e1']);
  expect(exampleLink('#examples/walk-igo-2025-e1')?.collection).toBe('lesson-igo-e');
  expect(exampleLink('#examples/walk-igo-2025-i1')?.collection).toBe('lesson-igo-i');
  const paper = exampleLink('#examples/igo-2025-a1');
  if (!paper) throw new Error('Missing 2025 paper');
  expect(paper.collection).toBe('igo-a');
  expect(browse(all, paper).map((e) => e.id)).toEqual(['igo-2025-a1']);
  expect(ids('lesson IGO2025A1', { ...paper, collection: 'igo-e' })).toEqual(['walk-igo-2025-a1']);
});

it('searches regional paper names and neither exposes notes nor invents a companion', () => {
  expect(ids('European Girls Mathematical Olympiad 2026 P5')).toEqual(['walk-egmo-2026-p5']);
  expect(ids('Asian Pacific Mathematics Olympiad 2026 P4')).toEqual(['walk-apmo-2026-p4']);
  expect(ids('Malaysian APMO Camp 2026')).toEqual(['walk-mapmo-2026-p1']);
  expect(ids('Lesson SST 2025', shortlist)).toEqual(['walk-msst-2025-p2']);
  expect(ids('Malaysian APMO Camp 2022')).toEqual([]);
  expect(ids('Lesson SST 2025 P7', shortlist)).toEqual([]);
  expect(ids('The perpendicular bisector of KC passes through B')).toEqual([]);
  for (const e of WALKTHROUGHS) {
    const link = exampleLink('#examples/' + e.id.slice(5));
    if (!link) throw new Error('Missing companion for ' + e.id);
    const entries = browse(all, link);
    expect(entries.map((p) => 'walk-' + p.id)).toEqual([e.id]);
  }
});
