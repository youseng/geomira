import {
  EXAMPLES,
  IMO_EXAMPLES,
  ISL_EXAMPLES,
  LESSONS,
  NATIONAL_EXAMPLES,
  REGIONAL_EXAMPLES,
  type Example,
} from './examples';

import { collections } from './regional-examples';

export interface Filters {
  readonly collection: string;
  readonly year: string;
  readonly problem: string;
  readonly q: string;
}

const titles: Readonly<Record<string, string>> = {
  'imo-2026-p2': 'Two interior points and a circumcentre',
  'imo-2025-p2': 'Two intersecting circles and an orthocentre',
  'imo-2024-p4': 'Midpoints and the incentre',
  'imo-2023-p6': 'Three points on the medians',
  'imo-2023-p2': 'A point on the circumcircle',
  'imo-2022-p4': 'A convex pentagon',
  'imo-2021-p4': 'Two equal perimeters',
  'imo-2021-p3': 'Two circumcentres and a common point',
  'imo-2020-p1': 'Bisectors in a quadrilateral',
  'imo-2019-p6': 'The incentre and a perpendicular',
  'imo-2019-p2': 'Four points on one circle',
  'imo-2018-p6': 'A quadrilateral and two angle conditions',
  'imo-2018-p1': 'Parallel or coincident lines',
  'imo-2017-p4': 'A tangent from a second intersection',
  'imo-2016-p1': 'Three lines in a right triangle',
  'imo-2015-p4': 'An intersection on the line of centres',
  'imo-2015-p3': 'Two circles through K',
};

function normalize(s: string) {
  return s
    .toLowerCase()
    .replace(/\bimo\s*shortlist/gu, 'isl')
    .replace(/\bjunior balkan (?:mo|(?:mathematical )?olympiad)\b/gu, 'jbmo')
    .replace(/\bbalkan (?:mo|(?:mathematical )?olympiad)\b/gu, 'bmo')
    .replace(/cent(re|er)s?/gu, 'center')
    .replace(/[^a-z0-9\p{L}]+/gu, ' ')
    .replace(/\b([a-z]+)(?=\d{4})/gu, '$1 ')
    .replace(/(\d{4})(?=[gpeia]\d)/gu, '$1 ')
    .replace(/\busa? ?tstst\b/gu, 'tstst')
    .replace(/\busa? ?tst\b/gu, 'usatst')
    .replace(/\b(?:ctst|china ?tst)\b/gu, 'chinatst')
    .replace(/\b(?:vn|vietnam) ?tst\b/gu, 'vntst')
    .replace(/\bir(?:an)? ?tst\b/gu, 'irantst')
    .replace(/\busomo\b/gu, 'usamo 2020')
    .replace(/\b([gpeia]) +(\d{1,2})\b/gu, '$1$2')
    .trim();
}

function entry(
  e: Example,
  collection: string,
  title: string,
  caption: string,
  year = '',
  problem = '',
  keywords = '',
) {
  const note = /^@writeup (.*)$/mu.exec(e.text)?.[1];
  const value: unknown = note ? JSON.parse(note) : '';
  const question = typeof value === 'string' ? value : '';
  const index = normalize(
    [title, caption, question, keywords, collection === 'isl' ? 'shortlist' : ''].join(' '),
  );
  return { ...e, collection, title, caption, year, problem, index, question };
}

function documentTitle(e: Example) {
  return /^@title "(.+)"$/mu.exec(e.text)?.[1] ?? e.id.replaceAll('-', ' ');
}

/** Build an index on opening the browser, without evaluating any constructions. */
export function catalogue() {
  return [
    ...ISL_EXAMPLES.map((e) => entry(e, 'isl', e.title, e.caption, e.year, e.number)),
    ...IMO_EXAMPLES.map((e) =>
      entry(e, 'imo', e.title, titles[e.id] ?? e.caption, e.year, e.number),
    ),
    ...[...REGIONAL_EXAMPLES, ...NATIONAL_EXAMPLES].map((e) =>
      entry(e, e.collection, e.title, e.caption, e.year, e.number, e.keywords),
    ),
    ...LESSONS.map((e) => entry(e, 'lesson', documentTitle(e), 'Lesson')),
    ...EXAMPLES.map((e) => entry(e, 'other', documentTitle(e), '')),
  ];
}
export type Entry = ReturnType<typeof catalogue>[number];

const contests = new Set<string>(['isl', 'imo', ...collections.map(([id]) => id)]);

export function inCollection(e: Entry, key: string) {
  if (!key || e.collection === key) return true;
  return (
    key.startsWith('igo-') &&
    e.collection === 'igo' &&
    e.id.endsWith('-' + key.slice(4) + e.problem)
  );
}

/** An explicit contest code also works from the initial Shortlist selection. */
export function searchChange(q: string, filters: Filters): Partial<Filters> {
  const terms = normalize(q).split(' ');
  const code = terms[0];
  if (!code || !contests.has(code)) return { q };
  const { collection, year, problem } = filters;
  const conflict = terms.some(
    (word) =>
      (year && /^\d{4}$/u.test(word) && year !== word) ||
      (problem && /^[gpeia]\d+$/u.test(word) && problem !== word.slice(1)) ||
      (collection.startsWith('igo-') &&
        /^(?:[eia]\d+|elementary|intermediate|advanced)$/u.test(word) &&
        word[0] !== collection.slice(-1)),
  );
  if (!conflict && (!collection || collection.split('-')[0] === code)) return { q };
  return { q, collection: code, year: '', problem: '' };
}

/** Keep a topic search while changing papers. Discard an incompatible explicit code. */
export function collectionChange(
  collection: string,
  filters: Filters,
  all: readonly Entry[],
): Filters {
  const { year, problem, q } = filters;
  const code = normalize(q).split(' ')[0];
  const keep = all.some(
    (e) =>
      inCollection(e, collection) &&
      (!year || e.year === year) &&
      (!problem || e.problem === problem),
  );
  const conflict = code && contests.has(code) && collection && collection.split('-')[0] !== code;
  return { collection, year: keep ? year : '', problem: keep ? problem : '', q: conflict ? '' : q };
}

function match(e: Entry, term: string) {
  if (contests.has(term)) return e.collection === term;
  if (/^\d{4}$/u.test(term)) return e.year === term;
  if (/^[gpeia]\d+$/u.test(term)) {
    if (e.problem !== term.slice(1)) return false;
    if (term.startsWith('p')) return e.collection !== 'isl';
    return e.id.endsWith('-' + term);
  }
  return e.index.includes(term);
}

export function browse(all: readonly Entry[], f: Filters) {
  const terms = normalize(f.q).split(/\s+/u);
  return all.filter(
    (e) =>
      inCollection(e, f.collection) &&
      (!f.year || e.year === f.year) &&
      (!f.problem || e.problem === f.problem) &&
      terms.every((term) => match(e, term)),
  );
}
