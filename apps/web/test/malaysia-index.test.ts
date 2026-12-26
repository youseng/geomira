/** ADR-0308. The four papers use their own numbering, even within the same year. */
import { expect, it } from 'vitest';
import { browse, catalogue, collectionChange, searchChange } from '../src/example-index';
import { exampleLink, initial, shortlist } from '../src/example-links';
import { CONTEST_EXAMPLES, problemForWriteUp } from '../src/examples';
import { paperLabel } from '../src/regional-examples';

const all = catalogue();
const malaysia = { ...initial, collection: 'malaysia' };
const papers = {
  mytst: { 2022: [1, 6], 2023: [3, 5], 2024: [1, 6], 2025: [4, 8, 12], 2026: [2, 7, 12] },
  msst: { 2023: [2, 6], 2024: [1, 8], 2025: [2, 7] },
  jom: { 2023: [3], 2024: [1], 2025: [1, 5], 2026: [2, 5, 8] },
  mapmo: { 2023: [3], 2024: [2, 5], 2025: [3, 5], 2026: [1] },
};
const ids = Object.entries(papers).flatMap(([code, years]) =>
  Object.entries(years).flatMap(([year, positions]: [string, number[]]) =>
    positions.map((n) => code + '-' + year + '-p' + String(n)),
  ),
);
it('previews every published position once, under Malaysia and under its own contest', () => {
  expect(exampleLink('#examples/malaysia')).toEqual(malaysia);
  expect(ids).toHaveLength(31);
  expect(
    browse(all, malaysia)
      .map((e) => e.id)
      .sort(),
  ).toEqual(ids.slice().sort());
  for (const id of ids) {
    const f = exampleLink('#examples/' + id);
    if (!f) throw new Error('Missing preview for ' + id);
    const rows = browse(all, f);
    expect(rows.map((e) => e.id)).toEqual([id]);
    const [e] = rows;
    if (!e) throw new Error('Missing entry for ' + id);
    expect(e.question.startsWith('## ' + e.title + '\n\n')).toBe(true);
    expect(e.collection).toBe(id.split('-')[0]);
    const source = CONTEST_EXAMPLES.find((row) => row.id === id);
    expect(source?.paper).toMatch(/^https:\/\//u);
    expect(problemForWriteUp(e.question)?.id).toBe(id);
    expect(paperLabel(id)).toContain('may include solutions');
  }
  expect(exampleLink('#examples/msst-2026-p1')).toBeUndefined();
});
it.each([
  ['Malaysian IMO TST 2022 P1', 'mytst-2022-p1'],
  ['Malaysia TST 2023 P5', 'mytst-2023-p5'],
  ['MY TST 2023 P3', 'mytst-2023-p3'],
  ['Malaysian IMO Team Selection Test 2025 P12', 'mytst-2025-p12'],
  ['MYTST2026P7', 'mytst-2026-p7'],
  ['Malaysian Squad Selection Test 2025 P7', 'msst-2025-p7'],
  ['Malaysia SST 2025 P2', 'msst-2025-p2'],
  ['MSST2024P8', 'msst-2024-p8'],
  ['Squad selection 2023 P6', 'msst-2023-p6'],
  ['JOM2026P8', 'jom-2026-p8'],
  ['Junior Olympiad of Mathematics 2023 P3', 'jom-2023-p3'],
  ['Malaysian APMO Camp Selection Test 2025 P3', 'mapmo-2025-p3'],
  ['Malaysia APMO 2026 P1', 'mapmo-2026-p1'],
  ['APMO camp 2024 P5', 'mapmo-2024-p5'],
  ['MAPMO2023P3', 'mapmo-2023-p3'],
])('finds %s from an incompatible shortlist selection', (q, id) => {
  const before = { ...shortlist, year: '2008', problem: '4' };
  const after = { ...before, ...searchChange(q, before) };
  expect(browse(all, after).map((e) => e.id)).toEqual([id]);
});
it('keeps APMO and IMO distinct from Malaysian selection papers', () => {
  for (const q of ['APMO', 'IMO']) {
    const result = browse(all, { ...initial, q });
    expect(result.length).toBeGreaterThan(10);
    expect(result.every((e) => e.collection === q.toLowerCase())).toBe(true);
  }
});
it('switches from a family to a paper without discarding a compatible position', () => {
  const q = 'Malaysia contests';
  const f = { ...shortlist, ...searchChange(q, shortlist), year: '2025', problem: '5' };
  expect(
    browse(all, f)
      .map((e) => e.id)
      .sort(),
  ).toEqual(['jom-2025-p5', 'mapmo-2025-p5']);
  const jom = collectionChange('jom', f, all);
  expect(browse(all, jom).map((e) => e.id)).toEqual(['jom-2025-p5']);
  expect(browse(all, collectionChange('msst', jom, all))).toHaveLength(6);
  const mixed = { ...f, ...searchChange('MSST 2025 P7', f) };
  expect(browse(all, mixed).map((e) => e.id)).toEqual(['msst-2025-p7']);
});
