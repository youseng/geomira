import { papers } from './regional-sources';

export const collections = [
  ['igo', 'IGO · All levels'],
  ['apmo', 'APMO'],
  ['rmm', 'RMM'],
  ['egmo', 'EGMO'],
  ['bmo', 'Balkan MO'],
  ['jbmo', 'Junior Balkan MO'],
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
  if (contest === 'igo' && (year === '2025' || year === '2026')) {
    const url =
      year === '2025'
        ? 'https://igo-official.com/wp-content/uploads/2025/12/IGO_2025_English.pdf'
        : 'https://www.obm.org.br/content/uploads/2026/11/Prova_IGO_2026.pdf';
    return url + '#page=' + String('eia'.indexOf(kind) + 1);
  }
  const ref = papers[id];
  if (!ref) throw new Error('Missing source for ' + id);
  return ref.startsWith('https://') ? ref : 'https://artofproblemsolving.com/community/' + ref;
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
  if (papers[id]?.startsWith('c')) return 'AoPS discussion (includes solutions)';
  return 'Contest paper';
}
