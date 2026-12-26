/** ADR-0293. These are contest positions in the paper, including ties and repeated days. */
import { readFileSync, readdirSync } from 'node:fs';
import { expect, it } from 'vitest';
import { browse, catalogue, collectionChange, searchChange } from '../src/example-index';
import { exampleLink, initial, shortlist } from '../src/example-links';
import { NATIONAL_EXAMPLES, problemForWriteUp } from '../src/examples';
import { nationalCollections } from '../src/national-examples';
import { paperLabel } from '../src/regional-examples';

// Ascending from 2015. A dash means the paper had no eligible position.
// CMO uses its printed archive year, including the November 2026 competition.
const positions = {
  usamo: '2 3,5 3 5 2 1 1,6 - 1,6 5 4 3,5',
  usatst: '1,6 2,6 2,5 5 1,6 2,6 2 - 2 2 3,4 5',
  tstst: '2 2,6 1,5 3,5,9 2,5,9 2,6 1,6,8 2,6,7 1,6,8 4,8 9 1,6',
  cmo: '2 2,5 2 4 3,4 2 4 1,5 2 5 2 2 4,10',
  chinatst:
    '1,9,13 1,5,7,12,15 5,9,14,20,28 3,7,13,17,21 1,7,11,17,19 2 5,7,12,20,23 1,4,8,13,20 1,8,15,16,19 2,6,8,17,22 2,8,16,21 2,11,13,23',
  irantst:
    '2,6,8,10,13,18 3,5,7,10,11,14,17 3,5,7,14,16,18 3,4,11,13,18 3,4,8,15,16 2,9,10 1,6,11 3,4,8 2,6,10 2,7,12 5,7,12 3,5,10',
  vntst: '2,5 3,4 3,4 1,6 3,5 2,6 3,5 3,4 3,5 3,5 2 3,4',
};
const all = catalogue();
const ids = (q: string) => browse(all, { ...initial, q }).map((e) => e.id);
const numbers = Object.entries(positions).flatMap(([code, years]) =>
  years
    .split(' ')
    .map((year, i) =>
      (year.match(/\d+/gu) ?? []).map((n) => code + '-' + String(2015 + i) + '-p' + n),
    )
    .reverse()
    .flat(),
);

it('preserves the paper numbers in numerical order and checks each construction independently', () => {
  expect(NATIONAL_EXAMPLES.map((e) => e.id).sort()).toEqual([...numbers].sort());
  expect(new Set(numbers).size).toBe(numbers.length);
  for (const [key] of nationalCollections) {
    const link = exampleLink('#examples/' + key);
    if (!link) throw new Error('Missing collection ' + key);
    expect(browse(all, link).map((e) => e.id)).toEqual(
      numbers.filter((id) => id.startsWith(key + '-')),
    );
  }
  const dir = new URL('./', import.meta.url);
  const checked = readdirSync(dir)
    .filter((name) => name.startsWith('regional-') && name.endsWith('.test.ts'))
    .flatMap((name) =>
      Array.from(
        readFileSync(new URL(name, dir), 'utf8').matchAll(/^check\('([\w-]+)'/gmu),
        (m) => m[1],
      ),
    );
  for (const id of numbers) expect(checked, id).toContain(id);
});

it('selects the exact problem from every national title, compact code, identifier and link', () => {
  for (const e of NATIONAL_EXAMPLES) {
    for (const q of [e.title, e.title.replaceAll(' ', ''), e.id]) expect(ids(q), q).toEqual([e.id]);
    const link = exampleLink('#examples/' + e.id);
    if (!link) throw new Error('Missing preview for ' + e.title);
    expect(browse(all, link).map((x) => x.id)).toEqual([e.id]);
    expect(e.guide).not.toMatch(/https?:\/\/|Move .+ such that/u);
    expect(paperLabel(e.id)).toMatch(/solutions/u);
    const pasted = '## ' + e.title + '\n\nA\n# Source: https://invalid.example/other';
    expect(problemForWriteUp(pasted)?.paper).toBe(e.paper);
  }
  for (const key of ['usatst-2020-p01', 'usamo-2022-p2', 'cmo-2027-p10#note', 'vntst-2024-p3/..'])
    expect(exampleLink('#examples/' + key)).toBeUndefined();
});

it('finds team year and round despite spaces in the name or a stale search filter', () => {
  const queries = [
    ['USAMO2020P1', 'usamo-2020-p1'],
    ['USOMO 2020 P1', 'usamo-2020-p1'],
    ['US TST 2015 P6', 'usatst-2015-p6'],
    ['TSTST 2018 P9', 'tstst-2018-p9'],
    ['USA TSTST 2023 P8', 'tstst-2023-p8'],
    ['China TST 2017 P28', 'chinatst-2017-p28'],
    ['CTST2017P28', 'chinatst-2017-p28'],
    ['CMO 2027 P10', 'cmo-2027-p10'],
    ['Vietnam TST 2026 P4', 'vntst-2026-p4'],
    ['VN TST 2026 P4', 'vntst-2026-p4'],
    ['Iran TST2016 P 11', 'irantst-2016-p11'],
  ];
  for (const [q, id] of queries) {
    if (!q || !id) throw new Error('Expected a query and an example');
    let f = { ...shortlist, year: '2019', problem: '2' };
    for (const letter of q) f = { ...f, ...searchChange(f.q + letter, f) };
    expect(
      browse(all, f).map((e) => e.id),
      q,
    ).toEqual([id]);
    expect(collectionChange('igo', f, all).q).toBe('');
  }
  expect(ids('USOMO')).toEqual(['usamo-2020-p1']);
  expect(ids('USA TST')).toHaveLength(17);
  expect(ids('USA TSTST')).toHaveLength(27);
  expect(ids('China TST 2017 P2')).toEqual([]);
  expect(ids('USA TST 2022')).toEqual([]);
});

it('keeps issue dates, tie breaks and alternate numbering outside the contest statement', () => {
  const get = (id: string) => NATIONAL_EXAMPLES.find((e) => e.id === id);
  expect(get('vntst-2018-p1')?.guide).toContain('switch between part_a and part_b');
  expect(get('vntst-2018-p1')?.moved).toBe('P');
  expect(get('irantst-2016-p11')?.guide).toContain('problem 7');
  expect(get('chinatst-2017-p28')?.guide).toContain('Test 5, Day 2, Problem 4');
  expect(get('cmo-2027-p10')?.guide).toContain('November 2026');
  expect(get('cmo-2027-p10')?.guide).toContain('tie-break');
  expect(browse(all, { ...initial, q: 'CMO 2027' }).map((e) => e.caption)).toEqual([
    expect.stringContaining('Held in 2026'),
    expect.stringContaining('Held in 2026'),
  ]);
});
