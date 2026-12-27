import { readFileSync, readdirSync } from 'node:fs';
import { expect, it } from 'vitest';
import { IMO_EXAMPLES } from '../src/examples';
import { browse, catalogue } from '../src/example-index';
import { exampleLink } from '../src/example-links';
import { viewportFor } from '../src/figure';
import { reopen } from './imo-geometry';

// Published plane-geometry positions by year. A dash denotes no eligible
// problem in 1971 and 1972, and no competition in 1980.
const years = [
  '45 347 245 56 3 3 5 26 14 1 4', // 1959–1969
  '1 - - 14 2 3 1 1 4 3', // 1970–1979
  '- 15 25 2 45 15 24 2 15 24', // 1980–1989
  '1 15 4 24 2 15 25 2 15 5', // 1990–1999
  '16 15 2 34 15 15 16 24 16 24', // 2000–2009
  '24 6 15 34 34', // 2010–2014
]
  .join(' ')
  .split(' ');
const positions = years
  .map((s, i) => (s.match(/\d/gu) ?? []).map((n) => 'imo-' + String(i + 1959) + '-p' + n))
  .reverse()
  .flat();
const old = IMO_EXAMPLES.filter((e) => e.year < '2015');

it('includes every listed early position in contest order and checks each configuration', () => {
  expect(positions).toHaveLength(87);
  expect(IMO_EXAMPLES).toHaveLength(104);
  expect(old.map((e) => e.id)).toEqual(positions);
  const here = new URL('./', import.meta.url);
  const cases = readdirSync(here)
    .filter((name) => /^regional-imo-.*\.test\.ts$/u.test(name))
    .flatMap((name) =>
      Array.from(
        readFileSync(new URL(name, here), 'utf8').matchAll(/^check\('([^']+)'/gmu),
        (m) => m[1],
      ),
    );
  expect(cases.sort()).toEqual([...positions].sort());
});

it('opens a unique captioned preview for every historical link, title and compact code', () => {
  const all = catalogue();
  for (const e of old) {
    const f = exampleLink('#examples/' + e.id);
    if (!f) throw new Error(e.title);
    const match = browse(all, f);
    expect(match.map((o) => o.id)).toEqual([e.id]);
    expect(match[0]?.caption).toBe(e.caption);
    expect(e.caption.length).toBeGreaterThan(5);
    for (const q of [e.id, e.title, e.title.replaceAll(' ', '')]) {
      expect(browse(all, { q, year: '', problem: '', collection: '' }).map((o) => o.id)).toEqual([
        e.id,
      ]);
    }
  }
});

it('links the two 1966 questions to opposite pages of the English paper', () => {
  const issue = 'https://www.imo-official.org/problems/1966/eng.pdf#page=';
  expect(old.find((e) => e.id === 'imo-1966-p2')?.paper).toBe(issue + '1');
  expect(old.find((e) => e.id === 'imo-1966-p6')?.paper).toBe(issue + '2');
});

it('uses the PDF page where the problem starts even if both days share a page', () => {
  const pageTwo = new Set([
    '1960-p7',
    '1966-p6',
    '1986-p4',
    '1988-p5',
    '1989-p4',
    '1996-p5',
    '1998-p5',
    '1999-p5',
    '2001-p5',
    '2006-p6',
    '2007-p4',
    '2008-p6',
    '2009-p4',
    '2010-p4',
    '2011-p6',
    '2012-p5',
    '2013-p4',
    '2014-p4',
  ]);
  for (const e of old) {
    const u = new URL(e.paper);
    expect(u.origin).toBe('https://www.imo-official.org');
    expect(u.pathname).toContain('/' + e.year + '/');
    expect(u.hash, e.title).toBe(pageTwo.has(e.id.slice(4)) ? '#page=2' : '#page=1');
  }
});

it('keeps the search caption with every downloaded question and commands in Text', () => {
  for (const e of IMO_EXAMPLES) {
    expect(e.caption.length, e.id).toBeGreaterThan(5);
    expect(e.text.split('\n')[3]).toBe('# ' + e.caption);
    expect(e.caption).not.toContain('numerical position');
    expect(e.guide).not.toMatch(/Move \S+ such that/u);
  }
});

it('explains selected instances and hidden layers without leaking construction comments', () => {
  const entry = (id: string) => old.find((e) => e.id === 'imo-' + id);
  expect(entry('1960-p3')?.guide).toContain('five equal parts');
  expect(entry('1963-p3')?.guide).toContain('six sides');
  expect(entry('1973-p1')?.guide).toContain('five unit vectors');
  expect(entry('1984-p5')?.guide).toContain('n = 6');
  expect(entry('1986-p4')?.guide).toContain('n = 5');
  expect(entry('1993-p4')?.guide).not.toContain('m(ABC)');
  expect(entry('2006-p6')?.guide).toContain('Switch sides in Layers.');
  const excircles = entry('2013-p3');
  expect(excircles?.guide).toContain('Switch on the excircles');
  expect(excircles?.guide).not.toContain('numerically');
  expect(excircles?.guide).not.toContain('Move A');
  expect(excircles?.moved).toBe('A');
  expect(excircles?.multiple).toBe(false);
});

it.each(IMO_EXAMPLES)('$title keeps distinct dots apart even when all circles fit', ({ title }) => {
  const f = reopen(title);
  const zoom = Math.min(
    viewportFor(f, { width: 390, height: 664 }, 40).zoom,
    viewportFor(f, { width: 720, height: 480 }, 40).zoom,
  );
  const points = f.scene.primitives.flatMap(({ name, shape, style }) =>
    shape.kind === 'point' ? [{ name, ...shape.at, radius: style.width }] : [],
  );
  for (const [i, a] of points.entries()) {
    for (const b of points.slice(0, i)) {
      const gap = zoom * Math.hypot(a.x - b.x, a.y - b.y) - a.radius - b.radius;
      expect(gap, a.name + ' and ' + b.name).toBeGreaterThan(2);
    }
  }
});

it('keeps the original qualifications in the 2015–26 English papers', () => {
  const phrases = {
    '2015-p3': 'are all different, and lie on',
    '2015-p4': 'are different and intersect at the point',
    '2016-p1': 'is a parallelogram (where',
    '2017-p4': 'be different points on a circle',
    '2018-p1': '(or are the same line)',
    '2018-p6': 'A convex quadrilateral',
    '2019-p2': 'Prove that points',
    '2019-p6': 'meet on the line through',
    '2020-p1': 'the following three lines meet in a point',
    '2021-p3': 'be an interior point of the acute triangle',
    '2021-p4': 'be a circle with centre',
    '2022-p4': 'lie on a circle.',
    '2023-p2': 'on the internal angle bisector of',
    '2023-p6': 'is scalene, then the three circumcircles',
    '2024-p4': 'be a triangle with',
    '2025-p2': 'the point of intersection of its altitudes',
    '2026-p2': 'be chosen strictly inside',
  };
  for (const [id, phrase] of Object.entries(phrases)) {
    const item = IMO_EXAMPLES.find((e) => e.id === 'imo-' + id);
    expect(item?.text, id).toContain(phrase);
  }
});
