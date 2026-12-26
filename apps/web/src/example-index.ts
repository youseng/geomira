import {
  EXAMPLES,
  IMO_EXAMPLES,
  ISL_EXAMPLES,
  LESSONS,
  MALAYSIA_EXAMPLES,
  NATIONAL_EXAMPLES,
  REGIONAL_EXAMPLES,
  WALKTHROUGHS,
  type Example,
  type PlacementInfo,
} from './examples';

import { malaysiaEvent } from './national-examples';
import { collections } from './regional-examples';

export interface Filters {
  readonly collection: string;
  readonly year: string;
  readonly problem: string;
  readonly q: string;
}

function normalize(s: string) {
  return s
    .toLowerCase()
    .replace(/\b(?:walkthroughs?|lessons?)\b/gu, 'lesson')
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
    .replace(/\b(?:malaysian?|my) (?:imo )?(?:tst|team selection test)\b/gu, 'mytst')
    .replace(/\b(?:(?:malaysian?|my) )?(?:squad selection(?: test)?|sst)\b/gu, 'msst')
    .replace(/\b(?:malaysian?|my) apmo(?: camp)?(?: selection test)?\b/gu, 'mapmo')
    .replace(/\bapmo camp(?: selection test)?\b/gu, 'mapmo')
    .replace(/\b(?:(?:malaysian?|my) )?(?:jom|junior olympiad of mathematics)\b/gu, 'jom')
    .replace(/\bmalaysian?(?: contests?)?\b/gu, 'malaysia')
    .replace(/\busomo\b/gu, 'usamo 2020')
    .replace(/\b([gpeia]) +(\d{1,2})\b/gu, '$1$2')
    .trim();
}

function entry(
  e: Example & PlacementInfo,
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
    ...IMO_EXAMPLES.map((e) => entry(e, 'imo', e.title, e.caption, e.year, e.number)),
    ...[...REGIONAL_EXAMPLES, ...NATIONAL_EXAMPLES, ...MALAYSIA_EXAMPLES].map((e) =>
      entry(e, e.collection, e.title, e.caption, e.year, e.number, e.keywords),
    ),
    ...LESSONS.map((e) => entry(e, 'lesson', documentTitle(e), 'Lesson')),
    ...WALKTHROUGHS.map((e) =>
      entry(
        e,
        'lesson-' + e.family,
        documentTitle(e),
        'Lesson · ' + String(e.steps) + ' steps',
        e.year,
        e.number,
        e.keywords,
      ),
    ),
    ...EXAMPLES.map((e) => entry(e, 'other', documentTitle(e), '')),
  ];
}
export type Entry = ReturnType<typeof catalogue>[number];

const contests = new Set<string>(['isl', 'imo', ...collections.map(([id]) => id)]);

export function lessonCollection(key: string) {
  return key === 'lesson' || key.startsWith('lesson-');
}

const lessonFamilies = new Set(WALKTHROUGHS.map((e) => e.family));

export function inCollection(e: Entry, key: string) {
  if (!key || e.collection === key) return true;
  if (key === 'lesson') return lessonCollection(e.collection);
  if (key === 'lesson-core') return e.collection === 'lesson';
  if (key === 'malaysia') return malaysiaEvent(e.collection);
  return (
    key.startsWith('igo-') &&
    e.collection === 'igo' &&
    e.id.endsWith('-' + key.slice(4) + e.problem)
  );
}

/** A family name stays meaningful inside one of its subcollections. */
function compatible(collection: string, code: string) {
  if (lessonCollection(collection))
    return collection === 'lesson' || collection === 'lesson-' + code;
  return collection.split('-')[0] === code || (code === 'malaysia' && malaysiaEvent(collection));
}

/** An explicit contest code also works from the initial Shortlist selection. */
export function searchChange(q: string, filters: Filters): Partial<Filters> {
  const terms = normalize(q).split(' ');
  const { collection, year, problem } = filters;
  const explicit = terms.includes('lesson');
  const code = terms.find((t) => t !== 'lesson');
  if (!code || !contests.has(code)) {
    if (explicit && !lessonCollection(collection))
      return { q, collection: 'lesson', year: '', problem: '' };
    return { q };
  }
  const inLessons = explicit || lessonCollection(collection);
  // A missing lesson must never turn a request for teaching material into a problem file.
  if (inLessons && !lessonFamilies.has(code))
    return { q, collection: 'lesson', year: '', problem: '' };
  const target = inLessons ? 'lesson-' + code : code;
  const conflict = terms.some(
    (word) =>
      (year && /^\d{4}$/u.test(word) && year !== word) ||
      (problem && /^[gpeia]\d+$/u.test(word) && problem !== word.slice(1)) ||
      (collection.startsWith('igo-') &&
        /^(?:[eia]\d+|elementary|intermediate|advanced)$/u.test(word) &&
        word[0] !== collection.slice(-1)),
  );
  if (
    !conflict &&
    (collection === target || (!inLessons && (!collection || compatible(collection, code))))
  )
    return { q };
  return { q, collection: target, year: '', problem: '' };
}

/** Keep a topic search while changing papers. Discard an incompatible explicit code. */
export function collectionChange(
  collection: string,
  filters: Filters,
  all: readonly Entry[],
): Filters {
  const { year, problem, q } = filters;
  const terms = normalize(q).split(' ');
  const code = terms.find((t) => t !== 'lesson');
  const keep = all.some(
    (e) =>
      inCollection(e, collection) &&
      (!year || e.year === year) &&
      (!problem || e.problem === problem),
  );
  const conflict =
    (terms.includes('lesson') && !lessonCollection(collection)) ||
    (code && contests.has(code) && collection && !compatible(collection, code));
  return { collection, year: keep ? year : '', problem: keep ? problem : '', q: conflict ? '' : q };
}

function match(e: Entry, term: string) {
  if (term === 'lesson') return lessonCollection(e.collection);
  if (contests.has(term)) return inCollection(e, term) || e.collection === 'lesson-' + term;
  if (/^\d{4}$/u.test(term)) return e.year === term;
  if (/^[gpeia]\d+$/u.test(term)) {
    if (e.problem !== term.slice(1)) return false;
    if (term.startsWith('p')) return e.collection !== 'isl' && e.collection !== 'lesson-isl';
    return e.id.endsWith('-' + term);
  }
  return e.index.includes(term);
}

export function browse(all: readonly Entry[], f: Filters) {
  const terms = normalize(f.q).split(/\s+/u);
  // A contest code in All examples still takes the student straight to the statement.
  const archiveOnly =
    !f.collection &&
    !terms.includes('lesson') &&
    terms.some((t) => contests.has(t) || /^[gpeia]\d+$/u.test(t));
  return all.filter(
    (e) =>
      (!archiveOnly || !lessonCollection(e.collection)) &&
      inCollection(e, f.collection) &&
      (!f.year || e.year === f.year) &&
      (!f.problem || e.problem === f.problem) &&
      terms.every((term) => match(e, term)),
  );
}
