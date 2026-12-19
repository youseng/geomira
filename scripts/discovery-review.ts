/** Separate from the frozen goal retrieval benchmark. See discovery-solution-protocol.md. */
import { readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { createRegistry } from '../packages/kernel/src/registry';
import { catalogue, review, type Row } from './discovery-review/review';
import { report, totals } from './discovery-review/report';

function pathFor(flag: string) {
  const i = process.argv.indexOf(flag);
  if (i < 0) return undefined;
  const path = process.argv[i + 1];
  if (!path || path.startsWith('--')) throw new Error('Supply a path after ' + flag);
  return path;
}

const expected = ['isl', 'imo'].flatMap((dir) =>
  readdirSync('examples/' + dir)
    .filter((p) => p.endsWith('.geo'))
    .sort()
    .map((p) => p.slice(0, -4)),
);
const selections = catalogue(
  JSON.parse(readFileSync('docs/benchmarks/solution-steps.json', 'utf8')),
  expected,
);
const all = process.argv.includes('--all');
const panel = pathFor('--panel');
const presentation = pathFor('--presentation');
const out = pathFor('--out');
const registry = createRegistry();
const rows: Row[] = [];
for (const item of selections) {
  const { figure } = item;
  if (!all && !(figure.startsWith('isl-') && Number(figure.slice(4, 8)) <= 2015)) continue;
  const source = readFileSync('examples/' + figure.slice(0, 3) + '/' + figure + '.geo', 'utf8');
  const row = review(source, item, registry);
  if (row.failures.length || row.conflicts.length) process.exitCode = 1;
  rows.push(row);
  if (rows.length % 10 === 0) console.warn('Solution review • ' + String(rows.length) + ' figures');
}
console.warn(totals(rows));
if (out) writeFileSync(out, report(rows));
if (panel)
  writeFileSync(
    panel,
    JSON.stringify(
      rows.map((r) => r.packet),
      null,
      2,
    ) + '\n',
  );
if (presentation) {
  const visibility = rows.map((r) => ({ figure: r.item.figure, presentation: r.presentation }));
  writeFileSync(presentation, JSON.stringify(visibility, null, 2) + '\n');
}
