import { EXAMPLES, IMO_EXAMPLES, ISL_EXAMPLES, LESSONS, type Example } from './examples';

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
    .replace(/imo\s*shortlist/gu, 'isl')
    .replace(/cent(re|er)s?/gu, 'center')
    .replace(/([gp])\s*(\d+)/gu, '$1$2')
    .replace(/[^a-z0-9\p{L}]+/gu, ' ')
    .trim();
}

function entry(
  e: Example,
  collection: string,
  title: string,
  caption: string,
  year = '',
  problem = '',
) {
  const note = /^@writeup (.*)$/mu.exec(e.text)?.[1];
  const value: unknown = note ? JSON.parse(note) : '';
  const question = typeof value === 'string' ? value : '';
  const index = normalize(
    [title, caption, question, collection === 'isl' ? 'shortlist' : ''].join(' '),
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
    ...IMO_EXAMPLES.map((e) => entry(e, 'imo', e.title, titles[e.id] ?? '', e.year, e.number)),
    ...LESSONS.map((e) => entry(e, 'lesson', documentTitle(e), 'Lesson')),
    ...EXAMPLES.map((e) => entry(e, 'other', documentTitle(e), '')),
  ];
}
export type Entry = ReturnType<typeof catalogue>[number];

export function browse(all: readonly Entry[], f: Filters) {
  const terms = normalize(f.q)
    .replace(/(isl|imo)(?=\d)/gu, '$1 ')
    .replace(/(\d{4})(?=[gp]\d)/gu, '$1 ')
    .split(/\s+/u);
  return all.filter(
    (e) =>
      (!f.collection || e.collection === f.collection) &&
      (!f.year || e.year === f.year) &&
      (!f.problem || e.problem === f.problem) &&
      terms.every((term) => {
        if (/^[gp]\d+$/u.test(term))
          return (
            e.problem === term.slice(1) && e.collection === (term.startsWith('g') ? 'isl' : 'imo')
          );
        if (/^\d{4}$/u.test(term)) return e.year === term;
        if (term === 'imo' || term === 'isl') return e.collection === term;
        return e.index.includes(term);
      }),
  );
}
