/** See docs/benchmarks/discovery-metrics.md. A normal invocation only touches development. */
import { readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { createRegistry } from '../packages/kernel/src/registry';
import { createRng } from '../packages/num/src/rng';
import { measure, type Figure } from './discovery-benchmark/measure';
import { summary, table } from './discovery-benchmark/report';

function population(holdout: boolean) {
  const roots = holdout ? ['imo', 'isl'] : ['isl'];
  return roots
    .flatMap((dir) =>
      readdirSync(`examples/${dir}`).flatMap((name) => {
        if (!name.endsWith('.geo')) return [];
        if (dir === 'isl') {
          const year = Number(/^isl-(\d{4})-/u.exec(name)?.[1]);
          if (!(year >= 2006 && year <= 2025)) throw new Error(`Unexpected year in ${name}`);
          if (year >= 2016 !== holdout) return [];
        }
        return [`examples/${dir}/${name}`];
      }),
    )
    .sort();
}

function panel(figures: readonly Figure[]): string {
  const shuffled = [...figures];
  const rng = createRng(41207);
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = rng.nextInt(i + 1);
    const a = shuffled[i],
      b = shuffled[j];
    if (a === undefined || b === undefined) throw new Error('Shuffle index');
    shuffled[i] = b;
    shuffled[j] = a;
  }
  return (
    shuffled
      .slice(0, 20)
      .map((f, i) => {
        const source = readFileSync(f.name, 'utf8');
        const facts = f.top.map((text, k) => `${String(k + 1)}. ${text}`);
        return [`## ${String(i + 1)}`, '', '~~~', source.trimEnd(), '~~~', '', ...facts].join('\n');
      })
      .join('\n\n') + '\n'
  );
}

function pathFor(flag: string) {
  const i = process.argv.indexOf(flag);
  if (i < 0) return undefined;
  const path = process.argv[i + 1];
  if (path === undefined || path.startsWith('--')) throw new Error(`Expected a path after ${flag}`);
  return path;
}

const out = pathFor('--out');
const review = pathFor('--panel');
const all = process.argv.includes('--all');
if (review !== undefined && !all) throw new Error('Panel needs --all at a checkpoint');
const registry = createRegistry();
const sections = ['# Discovery benchmark', '[Metric definitions](discovery-metrics.md)'];
for (const holdout of all ? [false, true] : [false]) {
  const name = holdout ? 'Hold-out' : 'Development';
  const figures: Figure[] = [];
  for (const path of population(holdout)) {
    const f = measure(readFileSync(path, 'utf8'), path, registry);
    if (f === undefined) continue;
    figures.push(f);
    if (f.failures.length > 0) process.exitCode = 1;
    if (!holdout && process.argv.includes('--verbose')) console.warn(table(name, [f]));
    if (figures.length % 10 === 0) console.warn(`${name} • ${String(figures.length)} figures`);
  }
  if (figures.length === 0) throw new Error(`No figures in ${name}`);
  console.warn(summary(name, figures));
  sections.push(table(name, figures));
  if (holdout && review !== undefined) writeFileSync(review, panel(figures));
}
if (out !== undefined) writeFileSync(out, sections.join('\n\n') + '\n');
