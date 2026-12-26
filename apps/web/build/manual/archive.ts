/** One directory entry per editable contest drawing. Keep the long statements in the editor. */
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { escape } from './reference';
import type { Result } from './pages';

const collections = [
  ['imo', 'International Mathematical Olympiad'],
  ['isl', 'IMO Shortlist'],
  ['igo', 'Iranian Geometry Olympiad'],
  ['apmo', 'Asian Pacific Mathematical Olympiad'],
  ['rmm', 'Romanian Master of Mathematics'],
  ['egmo', 'European Girls’ Mathematical Olympiad'],
  ['bmo', 'Balkan Mathematical Olympiad'],
  ['jbmo', 'Junior Balkan Mathematical Olympiad'],
  ['usamo', 'USA Mathematical Olympiad'],
  ['usatst', 'USA Team Selection Tests'],
  ['tstst', 'USA Team Selection Test Selection Tests'],
  ['chinatst', 'China Team Selection Tests'],
  ['cmo', 'China Mathematical Olympiad'],
  ['vntst', 'Vietnam Team Selection Tests'],
  ['irantst', 'Iran Team Selection Tests'],
  ['mytst', 'Malaysian IMO Team Selection Test'],
  ['msst', 'Malaysian Squad Selection Test'],
  ['jom', 'Malaysia · Junior Olympiad of Mathematics'],
  ['mapmo', 'Malaysian APMO Camp Selection Test'],
] as const;

function readEntry(folder: string, file: string) {
  const id = file.slice(0, -4);
  const source = readFileSync(join(folder, file), 'utf8');
  const title = /^@title "([^"]+)"$/mu.exec(source)?.[1];
  const caption = /^# (?!Source: )(.+)$/mu.exec(source)?.[1];
  const parts = /^[a-z]+-(\d{4})-([a-z])(\d+)$/u.exec(id);
  if (!title || !caption || !parts) throw new Error('Missing documentation entry for ' + file);
  return { title, id, caption, year: Number(parts[1]), level: parts[2], number: Number(parts[3]) };
}

function problem(entry: ReturnType<typeof readEntry>, group: string, search: Result[]) {
  const { title, id, caption } = entry;
  const anchor = 'problem-' + id;
  search.push({
    title,
    group: 'Contest archive',
    href: 'archive.html#' + anchor,
    words: [caption, group, id, id.replaceAll('-', '')].join(' '),
  });
  return `<a id="${anchor}" href="../#examples/${id}"><strong>${escape(title)}</strong><span>${escape(caption)}</span></a>`;
}

export function archive(root: string, search: Result[]) {
  const sections: string[] = [];
  for (const [series, name] of collections) {
    const folder = join(root, '../../examples', series);
    const entries = readdirSync(folder)
      .filter((file) => file.endsWith('.geo'))
      .map((file) => readEntry(folder, file))
      .sort((a, b) => b.year - a.year || a.number - b.number);
    const levels = series === 'igo' ? ['Elementary', 'Intermediate', 'Advanced'] : [''];
    for (const level of levels) {
      const rows = entries.filter((e) => !level || e.level === level[0]?.toLowerCase());
      const heading = level ? name + ' · ' + level : name;
      const links = rows.map((row) => problem(row, heading, search)).join('');
      sections.push(
        `<details class="contest-list"><summary>${escape(heading)} <span>${String(rows.length)}</span></summary>${links}</details>`,
      );
    }
  }
  return sections.join('');
}
