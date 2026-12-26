import { readFileSync, readdirSync } from 'node:fs';
import { expect, it } from 'vitest';
import { browse, catalogue, collectionChange, searchChange } from '../src/example-index';
import { exampleLink, initial, shortlist } from '../src/example-links';
import { REGIONAL_EXAMPLES } from '../src/examples';
import { paperLabel } from '../src/regional-examples';

// Paper positions from the source index, ascending from 2015 through 2026.
// Each letter is a paper, so identical questions at two levels remain accessible.
const positions = [
  ['igo', 'e', '234 12345 235 234 124 234 234 1234 124 235 1245 235'],
  ['igo', 'i', '1234 1245 1245 1235 12345 1234 12345 1235 1234 1235 12345 1235'],
  ['igo', 'a', '12345 12345 1234 1245 12345 12345 1235 12345 12345 12345 12345 12345'],
  ['apmo', 'p', '1 13 2 14 3 1 3 2 3 15 1 4'],
  ['egmo', 'p', '16 24 16 15 34 35 34 16 26 2 34 5'],
  ['rmm', 'p', '4 15 6 16 2 1 1 - 4 5 5 5'],
  ['bmo', 'p', '2 2 2 1 3 1 1 1 2 1 2 3'],
  ['jbmo', 'p', '3 1 3 4 3 2 3 2 4 2 3 4'],
] as const;
const ids = positions
  .flatMap(([key, level, years]) =>
    years
      .split(' ')
      .flatMap((row, i) =>
        (row.match(/\d/gu) ?? []).map((n) => key + '-' + String(2015 + i) + '-' + level + n),
      ),
  )
  .sort();
const entries = catalogue();
function find(q: string, collection = '', year = '', problem = '') {
  return browse(entries, { q, collection, year, problem }).map((e) => e.id);
}

it('indexes every listed paper position exactly once with independent coordinate checks', () => {
  expect(ids).toHaveLength(222);
  expect(REGIONAL_EXAMPLES.map((e) => e.id).sort()).toEqual(ids);
  const here = new URL('./', import.meta.url);
  const checks = readdirSync(here)
    .filter((n) => /^regional-(?:apmo|rmm|egmo|igo-.+|bmo|jbmo)\.test\.ts$/u.test(n))
    .flatMap((n) =>
      Array.from(
        readFileSync(new URL(n, here), 'utf8').matchAll(/^check\('([^']+)'/gmu),
        (m) => m[1],
      ),
    );
  expect(checks.sort()).toEqual(ids);
  const indexed = entries.filter((e) => ids.includes(e.id));
  expect(indexed.map((e) => e.id).sort()).toEqual(ids);
  for (const e of indexed) {
    expect(e.question.startsWith('## ' + e.title + '\n')).toBe(true);
    expect(e.caption.length).toBeGreaterThan(4);
    expect(find(e.id)).toEqual([e.id]);
    expect(find(e.title)).toEqual([e.id]);
  }
});

it('searches by short code, stage, aliases, paper, and words in a question', () => {
  expect(find('IGO2025E1')).toEqual(['igo-2025-e1']);
  expect(find('2025 e 1')).toEqual(['igo-2025-e1']);
  expect(find('Isfahan')).toEqual(['igo-2025-e1']);
  expect(find('iranian geometry olympiad 2023 intermediate p2')).toEqual(['igo-2023-i2']);
  expect(find('IGO 2024 Medium P1')).toEqual(['igo-2024-i1']);
  expect(find('2020 Free P5', 'igo')).toEqual(['igo-2020-a5']);
  expect(find('BMO2022P1')).toEqual(['bmo-2022-p1']);
  expect(find('Balkan MO 2023')).toEqual(['bmo-2023-p2']);
  expect(find('Junior Balkan MO 2023')).toEqual(['jbmo-2023-p4']);
  expect(find('JBMO 2026 P4')).toEqual(['jbmo-2026-p4']);
  expect(find('RMM 2022')).toEqual([]);
  expect(find('EGMO2023P6')).toEqual(['egmo-2023-p6']);
  expect(find('APMO 2016 P3')).toEqual(['apmo-2016-p3']);
  expect(find('IMO2023P6')).toEqual(['imo-2023-p6']);
  expect(find('IMO Shortlist 2023 G8')).toEqual(['isl-2023-g8']);
  expect(find('lesson').filter((id) => id.startsWith('lesson-'))).toHaveLength(6);
  expect(find('lesson').filter((id) => id.startsWith('walk-')).length).toBeGreaterThan(0);
});

it('filters all levels and each individual IGO paper by year and number', () => {
  expect(find('', 'igo')).toHaveLength(148);
  expect(find('', 'igo-e')).toHaveLength(40);
  expect(find('', 'igo-i')).toHaveLength(51);
  expect(find('', 'igo-a')).toHaveLength(57);
  expect(find('', 'igo', '2025', '1')).toEqual(['igo-2025-e1', 'igo-2025-i1', 'igo-2025-a1']);
  expect(find('', 'igo-a', '2025', '1')).toEqual(['igo-2025-a1']);
  expect(find('', 'igo-i', '2026', '4')).toEqual([]);
  expect(find('', 'igo-e', '2023', '1')).toEqual(['igo-2023-e1']);
  expect(find('', 'bmo')).toHaveLength(12);
  expect(find('', 'jbmo')).toHaveLength(12);
});

it('identifies the source correctly, including pages by day and level', () => {
  const ref = (id: string) => REGIONAL_EXAMPLES.find((e) => e.id === id)?.paper;
  expect(ref('egmo-2023-p6')).toContain('/egmo12/paper-day2-English.pdf');
  expect(ref('apmo-2018-p4')).toContain('/apmo2018_prb.pdf');
  expect(ref('igo-2015-i2')).toContain('2015-booklet-reshenia.pdf#page=7');
  expect(ref('igo-2017-e2')).toContain('2017-booklet-reshenia.pdf#page=1');
  expect(ref('igo-2021-i4')).toMatch(/#page=22$/u);
  expect(ref('igo-2023-a5')).toMatch(/#page=26$/u);
  expect(ref('igo-2025-e1')).toContain('4XL3PPOMWESry6dLv8ghDQ.pdf#page=6');
  for (const e of REGIONAL_EXAMPLES.filter((e) => e.collection === 'igo' && e.year < '2026')) {
    expect(paperLabel(e.id)).toMatch(/booklet.*solutions/u);
    expect(e.paper).toMatch(/\.pdf#page=[1-9]\d*$/u);
  }
  expect(ref('igo-2026-a4')).toContain('Prova_IGO_2026.pdf#page=3');
  expect(paperLabel('igo-2026-e2')).toMatch(/Portuguese/u);
  for (const e of REGIONAL_EXAMPLES) expect(paperLabel(e.id)).not.toContain('IMO');
});

it('previews each exact contest link and rejects missing positions or untrusted destinations', () => {
  expect(exampleLink('#shortlist')).toEqual(shortlist);
  expect(exampleLink('#examples/igo-a')).toEqual({ ...initial, collection: 'igo-a' });
  for (const id of ids) {
    const f = exampleLink('#examples/' + id);
    expect(f && browse(entries, f).map((e) => e.id)).toEqual([id]);
  }
  for (const suffix of [
    'igo-2025-e3',
    'igo-2025-p1',
    'rmm-2022-p2',
    'foo',
    'https://example.org',
    '../igo',
    'igo?file=1',
    'igo-2025-e1%0a',
    '',
  ]) {
    expect(exampleLink('#examples/' + suffix)).toBeUndefined();
  }
});

it('switches paper codes without stale year, number or level filters and preserves topic searches', () => {
  const current = { ...initial, collection: 'igo-i', year: '2026', problem: '3' };
  for (const q of ['IGO2025E1', 'IGO 2025 Elementary P1', 'IGO-2025-E1']) {
    const next = { ...current, ...searchChange(q, current) };
    expect(browse(entries, next).map((e) => e.id)).toEqual(['igo-2025-e1']);
    expect(collectionChange('jbmo', next, entries).q).toBe('');
  }
  const topic = { ...initial, q: 'triangle' };
  expect(collectionChange('egmo', topic, entries).q).toBe('triangle');
  for (const [q, id] of [
    ['IMO Shortlist 2023 G8', 'isl-2023-g8'],
    ['IGO2025E1', 'igo-2025-e1'],
    ['JBMO 2026 P4', 'jbmo-2026-p4'],
  ] as const) {
    let f = current;
    for (const c of q) f = { ...f, ...searchChange(f.q + c, f) };
    expect(browse(entries, f).map((e) => e.id)).toEqual([id]);
  }
});

it('preserves paper qualifications that shorter archive transcriptions omitted', () => {
  const prompt = (id: string) => entries.find((e) => e.id === id)?.question ?? '';
  expect(prompt('egmo-2025-p3')).toContain('Suppose triangle $ADE$ is acute');
  expect(prompt('egmo-2025-p3').match(/concyclic and pairwise different/gu)).toHaveLength(2);
  expect(prompt('egmo-2023-p2')).toContain('the point of intersection of its altitudes');
  expect(prompt('rmm-2023-p4')).toContain('Given an acute triangle');
  expect(prompt('rmm-2019-p2')).toContain('is isosceles if');
  expect(prompt('jbmo-2015-p3')).toContain('to the lines $AC$ and $BC$');
  expect(prompt('igo-2025-i5')).toContain('$F$ and $E$ the intersections');
  expect(prompt('igo-2026-i1')).toContain('Let a circle passing through');
});

it('links straight to the regional papers and warns about solutions before opening', () => {
  const ref = (id: string) => REGIONAL_EXAMPLES.find((e) => e.id === id)?.paper;
  for (const e of REGIONAL_EXAMPLES) {
    const url = new URL(e.paper);
    expect(url.protocol).toBe('https:');
    expect(url.pathname).toMatch(/\.pdf$/iu);
  }
  expect(ref('bmo-2021-p1')).toContain('bmo_2021.pdf');
  expect(ref('jbmo-2019-p3')).toContain('JBMO_2019_Problems_English');
  expect(ref('rmm-2018-p6')).toContain('RMM2018-Day2-English.pdf#page=5');
  expect(paperLabel('rmm-2018-p6')).toContain('includes solutions');
  expect(paperLabel('jbmo-2019-p3')).toBe('Contest paper');
});
