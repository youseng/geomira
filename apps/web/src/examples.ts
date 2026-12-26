/// <reference types="vite/client" />
/** Built into the web app and the offline file. Browsing never needs a network request. */
import type { Scene } from '@geomira/scene/types';
import { nationalDetails } from './national-examples';
import { regionalDetails } from './regional-examples';
import { stressText } from './stress';

const files = import.meta.glob<string>('../../../examples/*.geo', {
  query: '?raw',
  import: 'default',
  eager: true,
});
const lessons = import.meta.glob<string>('../../../examples/lessons/*.geo', {
  query: '?raw',
  import: 'default',
  eager: true,
});
const walks = import.meta.glob<string>('../../../examples/walkthroughs/*.geo', {
  query: '?raw',
  import: 'default',
  eager: true,
});
const problems = import.meta.glob<string>('../../../examples/imo/*.geo', {
  query: '?raw',
  import: 'default',
  eager: true,
});

export interface Example {
  /** The file name without the extension, or the generated stress figure. */
  readonly id: string;
  readonly text: string;
}

function fileId(path: string) {
  return path.replace(/^.*\/|\.geo$/gu, '');
}

function documents(files: Record<string, string>): readonly Example[] {
  return Object.entries(files)
    .map(([path, text]) => ({ id: fileId(path), text }))
    .sort((a, b) => a.id.localeCompare(b.id));
}

/** Lesson file numbers put the reflection first in both builds. */
export const LESSONS = documents(lessons);

/** The classic examples sorted by name, then the 300-object stress figure. */
export const EXAMPLES: readonly Example[] = [
  ...documents(files),
  { id: 'stress-300', text: stressText(300) },
];

/** Text includes the command to rerun for each numerical placement. */
function placements(text: string) {
  const names = Array.from(text.matchAll(/^# Move (\S+) such that /gmu), (m) => m[1] ?? '');
  const multiple = names.length > 1;
  const moved = multiple
    ? names.slice(0, -1).join(', ') + ' and ' + (names.at(-1) ?? '')
    : names[0];
  return { moved, multiple };
}

/** Classic drawings and foundation lessons have no placement guidance. */
export interface PlacementInfo {
  readonly moved?: string | undefined;
  readonly multiple?: boolean;
}

// On the older scans both contest days can share a page, and a single day
// can span two pages. The entries below are the earlier starts on page two.
const olderSecondPages = new Set([
  'imo-1960-p7',
  'imo-1986-p4',
  'imo-1988-p5',
  'imo-1989-p4',
  'imo-1996-p5',
  'imo-1998-p5',
  'imo-1999-p5',
  'imo-2001-p5',
]);
function imoPaper(year: string, number: string, id: string) {
  const second = year < '2006' ? olderSecondPages.has(id) : Number(number) > 3;
  const prefix = 'https://www.imo-official.org/';
  const path =
    year === '1966' || year === '1997'
      ? 'problems/' + year + '/eng.pdf'
      : 'assets/documents/problems/' + year + '/' + year + '_eng.pdf';
  return prefix + path + (second ? '#page=2' : '#page=1');
}

function problem([path, text]: [string, string]) {
  const id = fileId(path);
  const match = /^imo-(\d{4})-p([1-7])$/u.exec(id);
  if (!match?.[1] || !match[2]) throw new Error('Unexpected IMO example name ' + path);
  const [, year, number] = match;
  const title = 'IMO ' + year + ' P' + number;
  const paper = imoPaper(year, number, id);
  // The opening comment block describes the diagram and its controls.
  // Comments in the construction itself may describe intermediate calculations.
  const block = text.match(/^# .+(?:\n# .+)*/mu)?.[0] ?? '';
  const [caption = '', ...notes] = block.split('\n').map((line) => line.slice(2));
  const guide = notes.join(' ');
  return { id, text, title, paper, caption, ...placements(text), year, number, guide };
}

/** Recent contests first, in problem order within the year. */
export const IMO_EXAMPLES = Object.entries(problems)
  .map(problem)
  .sort((a, b) => b.year.localeCompare(a.year) || a.number.localeCompare(b.number));

// The printed page number and the PDF page number often differ. Index by G number.
const pages: Readonly<Record<string, readonly number[]>> = {
  2006: [36, 37, 39, 40, 41, 43, 46, 47, 49, 52],
  2007: [40, 42, 43, 44, 45, 47, 50, 53],
  2008: [30, 32, 33, 35, 37, 38, 41],
  2009: [10, 10, 10, 10, 10, 10, 10, 11],
  2010: [45, 47, 51, 53, 55, 57, 61],
  2011: [9, 9, 9, 9, 9, 10, 10, 10],
  2012: [6, 6, 6, 6, 6, 6, 6, 6],
  2013: [6, 6, 6, 6, 6, 6],
  2014: [9, 9, 9, 9, 9, 9, 9],
  2015: [7, 7, 7, 7, 7, 7, 7, 7],
  2016: [10, 10, 10, 10, 10, 11, 11, 11],
  2017: [10, 10, 10, 10, 10, 10, 10, 10],
  2018: [8, 8, 8, 8, 8, 8, 8],
  2019: [10, 10, 10, 10, 10, 10, 10, 10],
  2020: [10, 10, 10, 10, 10, 10, 11, 11, 11],
  2021: [8, 8, 8, 8, 8, 8, 9, 9],
  2022: [8, 8, 8, 8, 8, 8, 8, 8],
  2023: [9, 9, 9, 9, 9, 9, 10, 10],
  2024: [9, 9, 9, 9, 9, 9, 10, 10],
  2025: [8, 8, 8, 8, 8, 9, 9],
};
const shortlist = import.meta.glob<string>('../../../examples/isl/*.geo', {
  query: '?raw',
  import: 'default',
  eager: true,
});

function shortlisted([file, text]: [string, string]) {
  const id = fileId(file);
  // The first comment is the caption. Further comments describe controls or
  // the selected instance. Numerical placements have their own notice.
  const [caption, ...notes] = Array.from(text.matchAll(/^# (.+)$/gmu), (m) => m[1]);
  const placement = placements(text);
  const guide = placement.moved ? '' : notes.join(' ');
  const [, year, number] = /^isl-(\d{4})-g(\d+)$/u.exec(id) ?? [];
  const page = year ? pages[year]?.[Number(number) - 1] : undefined;
  if (!year || !number || !page || !caption) throw new Error('Missing shortlist details for ' + id);
  const title = 'ISL ' + year + ' G' + number;
  const paper =
    'https://www.imo-official.org/assets/documents/problems/' +
    year +
    '/IMO' +
    year +
    'SL.pdf#page=' +
    String(page);
  return { id, title, paper, text, year, number, caption, guide, ...placement };
}

export const ISL_EXAMPLES = Object.entries(shortlist)
  .map(shortlisted)
  .sort((a, b) => b.year.localeCompare(a.year) || Number(a.number) - Number(b.number));

const regional = import.meta.glob<string>('../../../examples/{igo,apmo,rmm,egmo,bmo,jbmo}/*.geo', {
  query: '?raw',
  import: 'default',
  eager: true,
});

const national = import.meta.glob<string>(
  '../../../examples/{usamo,usatst,tstst,chinatst,cmo,vntst,irantst}/*.geo',
  {
    query: '?raw',
    import: 'default',
    eager: true,
  },
);

const malaysia = import.meta.glob<string>('../../../examples/{mytst,msst,jom,mapmo}/*.geo', {
  query: '?raw',
  import: 'default',
  eager: true,
});

function archiveEntry([file, text]: [string, string], details: ReturnType<typeof regionalDetails>) {
  const block = text.match(/^# .+(?:\n+# .+)*/mu)?.[0] ?? '';
  const [topic, ...notes] = Array.from(block.matchAll(/^# (?!Source: )(.+)$/gmu), (m) => m[1]);
  if (!topic) throw new Error('Missing caption for ' + file);
  const held = details.collection === 'cmo' && /held in (?:\w+ )?(\d{4})\./u.exec(block)?.[1];
  const caption = held ? 'Held in ' + held + ' · ' + topic : topic;
  const placement = placements(text);
  const guide = notes.filter((line) => !/^Move \S+ such that /u.test(line ?? '')).join(' ');
  return { ...details, text, caption, guide, ...placement };
}
const levelOrder = ['', 'Elementary', 'Intermediate', 'Advanced'];
export const REGIONAL_EXAMPLES = Object.entries(regional)
  .map((entry) => archiveEntry(entry, regionalDetails(fileId(entry[0]))))
  .sort(
    (a, b) =>
      a.collection.localeCompare(b.collection) ||
      b.year.localeCompare(a.year) ||
      levelOrder.indexOf(a.level) - levelOrder.indexOf(b.level) ||
      Number(a.number) - Number(b.number),
  );

function nationalEntries(files: Record<string, string>) {
  return Object.entries(files)
    .map((entry) => archiveEntry(entry, nationalDetails(fileId(entry[0]), entry[1])))
    .sort(
      (a, b) =>
        a.collection.localeCompare(b.collection) ||
        b.year.localeCompare(a.year) ||
        Number(a.number) - Number(b.number),
    );
}

export const NATIONAL_EXAMPLES = nationalEntries(national);
export const MALAYSIA_EXAMPLES = nationalEntries(malaysia);

export const CONTEST_EXAMPLES = [
  ...IMO_EXAMPLES,
  ...ISL_EXAMPLES,
  ...REGIONAL_EXAMPLES,
  ...NATIONAL_EXAMPLES,
  ...MALAYSIA_EXAMPLES,
];

/** Walkthroughs reuse the archive's year and numbering without replacing a single problem. */
function pairWalkthroughs() {
  const problems = new Map(CONTEST_EXAMPLES.map((e) => [e.id, e]));
  return documents(walks)
    .map((e) => {
      const id = e.id.slice('walk-'.length);
      const source = problems.get(id);
      const family = id.split('-')[0];
      if (!family || !source) throw new Error('Missing walkthrough problem ' + e.id);
      const steps = e.text.match(/^@view /gmu)?.length ?? 0;
      return {
        ...e,
        ...placements(e.text),
        family,
        level: 'level' in source && typeof source.level === 'string' ? source.level : '',
        keywords:
          'keywords' in source && typeof source.keywords === 'string' ? source.keywords : family,
        year: source.year,
        number: source.number,
        steps,
      };
    })
    .sort(
      (a, b) =>
        b.year.localeCompare(a.year) ||
        a.family.localeCompare(b.family) ||
        levelOrder.indexOf(a.level) - levelOrder.indexOf(b.level) ||
        Number(a.number) - Number(b.number),
    );
}

export const WALKTHROUGHS = pairWalkthroughs();

/** The chooser, typed searches and links must agree on groups as well as individual papers. */
export const LESSON_SERIES: ReadonlySet<string> = new Set([
  'lesson-malaysia',
  'lesson-igo-e',
  'lesson-igo-i',
  'lesson-igo-a',
  ...WALKTHROUGHS.map((e) => 'lesson-' + e.family),
]);

/** A trusted link from the catalogue. Never activate a link from the note itself. */
export function problemForWriteUp(source: string) {
  return CONTEST_EXAMPLES.find((example) => source.startsWith('## ' + example.title + '\n'));
}

// Only bounds for the initial viewport. Draw every primitive, including these
// circles. Fit remains available to see the full supporting circles of arcs.
const frameWithout: Readonly<Record<string, readonly string[]>> = {
  'IMO 2023 P6': ['a', 'b', 'c'],
  'ISL 2023 G8': ['a', 'b', 'c'],
  'ISL 2010 G7': ['γ_1', 'γ_2', 'γ_3'],
};
export function openingScene(title: string | undefined, scene: Scene): Scene {
  // The companion's title appends its teaching question after the same paper code.
  const code = title?.split(' · ', 1)[0];
  const circles = code && Object.hasOwn(frameWithout, code) ? frameWithout[code] : undefined;
  if (!circles) return scene;
  const primitives = scene.primitives.filter(
    (p) => p.shape.kind !== 'circle' || !circles.includes(p.name),
  );
  return primitives.length === 0 ? scene : { ...scene, primitives };
}
