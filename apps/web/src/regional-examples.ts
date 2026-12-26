import { malaysiaCollections, nationalCollections } from './national-examples';
import { igoPaper, includesSolutions, papers } from './regional-sources';

export const collections = [
  ['igo', 'IGO · All'],
  ['igo-e', 'Elementary'],
  ['igo-i', 'Intermediate'],
  ['igo-a', 'Advanced'],
  ['apmo', 'APMO'],
  ['rmm', 'RMM'],
  ['egmo', 'EGMO'],
  ['bmo', 'Balkan MO'],
  ['jbmo', 'JBMO'],
  ...nationalCollections,
  ['malaysia', 'Malaysia contests'],
  ...malaysiaCollections,
] as const;

const aliases: Readonly<Record<string, string>> = {
  igo: 'Iranian Geometry Olympiad',
  apmo: 'Asian Pacific Mathematics Olympiad',
  rmm: 'Romanian Master of Mathematics',
  egmo: "European Girls' Mathematical Olympiad",
  bmo: 'Balkan Mathematical Olympiad',
  jbmo: 'Junior Balkan Mathematical Olympiad',
};
const levels: Readonly<Record<string, string>> = {
  e: 'Elementary',
  i: 'Intermediate',
  a: 'Advanced',
};

function source(id: string, contest: string, year: string, kind: string, number: string) {
  if (contest === 'apmo')
    return 'https://apmo-official.org/static/problems/apmo' + year + '_prb.pdf';
  if (contest === 'egmo') {
    const edition = String(Number(year) - 2011);
    const day = Number(number) <= 3 ? '1' : '2';
    return 'https://www.egmo.org/egmos/egmo' + edition + '/paper-day' + day + '-English.pdf';
  }
  if (contest === 'igo') return igoPaper(year, kind);
  const ref = papers[id];
  if (!ref) throw new Error('Missing source for ' + id);
  return ref;
}

export function regionalDetails(id: string) {
  const [, collection, year, kind, number] =
    /^(igo|apmo|rmm|egmo|bmo|jbmo)-(\d{4})-([peia])([1-6])$/u.exec(id) ?? [];
  if (!collection || !year || !kind || !number || (collection === 'igo') === (kind === 'p'))
    throw new Error('Unexpected contest file ' + id);
  const level = levels[kind] ?? '';
  const title = [collection.toUpperCase(), year, level, 'P' + number].filter(Boolean).join(' ');
  const keywords = [
    aliases[collection],
    kind === 'a' ? 'Free Open' : '',
    kind === 'i' ? 'Medium' : '',
    kind + number,
  ].join(' ');
  const paper = source(id, collection, year, kind, number);
  return { id, title, collection, year, number, level, keywords, paper };
}

export function paperLabel(id: string) {
  if (id.startsWith('isl-')) return 'Official IMO shortlist (includes solutions)';
  if (id.startsWith('imo-')) return 'Official IMO paper';
  if (id.startsWith('igo-2026-')) return 'IGO paper (Portuguese)';
  if (id.startsWith('igo-')) return 'IGO booklet (includes solutions)';
  if ([...nationalCollections, ...malaysiaCollections].some(([code]) => id.startsWith(code + '-')))
    return 'Contest source (may include solutions)';
  if (includesSolutions.has(id)) return 'Contest paper (includes solutions)';
  return 'Contest paper';
}
