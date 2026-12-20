/** Independent audit of the reasons for hiding a statement and direct restatements. */
import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { createRegistry } from '../packages/kernel/src/registry';
import { readFigure, run } from './discovery-benchmark/measure';
import { directKinds } from './discovery-review/direct';
import { auditReasons, counts } from './discovery-review/explanations';

const all = process.argv.includes('--all');
const index = process.argv.indexOf('--out');
const out = index < 0 ? undefined : process.argv[index + 1];
if (index >= 0 && (!out || out.startsWith('--'))) throw Error('Supply a path after --out');
const registry = createRegistry();
type Row = ReturnType<typeof auditReasons> & { group: number };
const rows: Row[] = [];
const sets = ['Shortlist 2006–2015', 'Shortlist 2016–2025', 'IMO'];
for (const dir of all ? ['isl', 'imo'] : ['isl']) {
  for (const name of readdirSync('examples/' + dir).sort()) {
    if (!name.endsWith('.geo')) continue;
    const group = dir === 'imo' ? 2 : Number(name.slice(4, 8)) <= 2015 ? 0 : 1;
    if (!all && group !== 0) continue;
    const { doc } = readFigure(readFileSync('examples/' + dir + '/' + name, 'utf8'), registry);
    const audit = auditReasons(doc, registry, run(doc, registry).result);
    if (audit.errors.length) {
      process.exitCode = 1;
      console.error(name, audit.errors);
    }
    rows.push({ group, ...audit });
    if (rows.length % 10 === 0) console.warn('Explanations • ' + String(rows.length) + ' drawings');
  }
}

function cells(...fields: (number | string)[]) {
  return '| ' + fields.join(' | ') + ' |';
}

type Rows = readonly Row[];
function summary(label: string, subset: Rows) {
  const checked = subset.reduce((n, r) => n + r.checked, 0);
  const errors = subset.reduce((n, r) => n + r.errors.length, 0);
  return cells(label, subset.length, checked, errors);
}

const tiers = ['upper', 'identification', 'standard', 'hidden'] as const;
const names = {
  upper: 'Tiers 1 and 2',
  identification: 'Identifications',
  standard: 'Configurations in folds',
  hidden: 'Hidden',
};
function detail(label: string, subset: Rows) {
  return tiers.map((group) => {
    const sum = counts();
    for (const row of subset) {
      const item = row.groups[group];
      sum.links += item.links;
      for (const kind of directKinds) sum[kind] += item[kind];
    }
    return cells(label, names[group], sum.links, ...directKinds.map((k) => sum[k]));
  });
}

const groups = sets
  .map((label, i) => ({ label, subset: rows.filter((r) => r.group === i) }))
  .filter((g) => g.subset.length);
groups.push({ label: 'All', subset: rows });
const report = [
  '# Explanations and direct restatements',
  '',
  'Run `pnpm discovery:audit --all --out report.md` with the same inputs, seed and defaults as the [goal benchmark](discovery-metrics.md). The audit includes drawings without a saved goal. Omit `--all` for development only.',
  '',
  '## Explanations',
  '',
  'Check every long derivation, every item in a standard fold and every hidden entry, including later pages. Rebuild a construction reason if needed. Check that each trace cites available inputs, uses its premises and ends at the requested statement. A standard group can depend only on earlier findings. A construction entry has no displayed premises. A listed consequence must use its owner and no later premise. Hidden entries must fall below the long derivation threshold. Re-evaluate each conclusion in the original drawing.',
  '',
  'These are checks of references and current values. [The solution review](discovery-solutions.md) separately checks every displayed link on 50 fresh placements. Opening an individual hidden entry runs the local test before showing it.',
  '',
  '<!-- prettier-ignore -->',
  '| Set | Drawings | Explanations checked | Errors |',
  '| --- | --- | --- | --- |',
  ...groups.map((g) => summary(g.label, g.subset)),
  '',
  '## Direct restatements',
  '',
  'Count individual printed links, including those in classes. Check for equal halves of a named midpoint, collinearity with its endpoints, two radii of a named circle, four or more points already on one named circle, and pairs of supplementary angles subtending the same chord of a known cyclic quadrilateral. Check both endpoint orders. The last test needs four distinct points and an explicit sum of 180°. A new cyclic quadrilateral can itself be useful.',
  '',
  'The independent [scanner](../../scripts/discovery-review/direct.ts) uses named inputs and exact literals. It distinguishes a center and radius from a three-point circle. It checks named diameters, explicit centers and incidences through gliders or intersections. It also remembers cyclicity from the construction list and from earlier findings and their consequences. It misses inline equivalents and longer chains. A match calls for review. See the [simulated readings](discovery-readings/README.md) for a broader judgement of what solvers may already know.',
  '',
  '<!-- prettier-ignore -->',
  '| Set | Location | Links | Equal halves | Midpoint on line | Radii | Same circle | Known cyclic supplements |',
  '| --- | --- | --- | --- | --- | --- | --- | --- |',
  ...groups.flatMap((g) => detail(g.label, g.subset)),
  '',
];
for (const line of report) if (line.startsWith('| All |')) console.warn(line);
if (out) writeFileSync(out, report.join('\n'));
