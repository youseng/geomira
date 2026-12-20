/** Special positions complement the local tests. A reported relation holds at one placement. */
import { readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { createRegistry } from '../packages/kernel/src/registry';
import { readFigure } from './discovery-benchmark/measure';
import { positionCounts } from './discovery-review/positions';

const all = process.argv.includes('--all');
const index = process.argv.indexOf('--out');
const out = index < 0 ? undefined : process.argv[index + 1];
if (index >= 0 && (!out || out.startsWith('--'))) throw Error('Supply a path after --out');
const registry = createRegistry();
const rows = [];
const sets = ['Shortlist 2006–2015', 'Shortlist 2016–2025', 'IMO'];
for (const dir of all ? ['isl', 'imo'] : ['isl']) {
  for (const name of readdirSync('examples/' + dir).sort()) {
    if (!name.endsWith('.geo')) continue;
    const group = dir === 'imo' ? 2 : Number(name.slice(4, 8)) <= 2015 ? 0 : 1;
    if (!all && group !== 0) continue;
    const text = readFileSync('examples/' + dir + '/' + name, 'utf8');
    const { doc } = readFigure(text, registry);
    const result = positionCounts(doc, registry);
    if (result.failures.length) process.exitCode = 1;
    rows.push({ figure: name.slice(0, -4), group, ...result });
    if (rows.length % 10 === 0)
      console.warn('Special positions • ' + String(rows.length) + ' drawings');
  }
}
const description = [
  '# Special positions on contest drawings',
  '',
  'Run `pnpm discovery:positions --all --out report.md` at a checkpoint. Omit `--all` to check development drawings only. Use the default search limits, seed 12035 and no time interruption. Strip the saved claims and descriptive text before searching.',
  '',
  'A shortlisted target is a candidate for solving. The search can reach its limit of 12 positions before trying every target. One confirmed position can have several statements.',
  '',
  'For each suggested position, require every reported relation to be false on the original drawing. Add all the new statements to the rounded placement, print the document, reopen it and check every statement and its evidence label. Check the assumptions, the number of objects, their availability and whether a finite point went to infinity. The checks concern the suggested placement alone. The [solution review](discovery-solutions.md) measures relations under motion.',
  '',
];
const table = [
  '<!-- prettier-ignore -->',
  '| Set | Drawings | With positions | Shortlisted | Positions | Statements | Errors |',
  '| --- | --- | --- | --- | --- | --- | --- |',
];
for (const [i, label] of [...sets, 'All'].entries()) {
  const part = rows.filter((r) => i === sets.length || r.group === i);
  if (!part.length) continue;
  const sum = (key: 'targets' | 'positions' | 'facts') => part.reduce((n, r) => n + r[key], 0);
  const counts = [
    label,
    part.length,
    part.filter((r) => r.positions).length,
    sum('targets'),
    sum('positions'),
    sum('facts'),
    part.flatMap((r) => r.failures).length,
  ];
  const line = '| ' + counts.join(' | ') + ' |';
  console.warn(line);
  table.push(line);
}
const details = [
  '',
  '## Per drawing',
  '',
  '<!-- prettier-ignore -->',
  '| Drawing | Shortlisted | Positions | Statements | Errors |',
  '| --- | --- | --- | --- | --- |',
];
for (const r of rows)
  details.push(
    '| ' +
      [r.figure, r.targets, r.positions, r.facts, r.failures.join(', ') || 0].join(' | ') +
      ' |',
  );
const report = [...description, ...table, ...details, ''].join('\n');
if (out) writeFileSync(out, report);
else process.stdout.write(report);
