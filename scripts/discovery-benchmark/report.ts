import type { Figure } from './measure';

export function median(xs: readonly number[]): number | undefined {
  const s = [...xs].sort((a, b) => a - b);
  const middle = Math.floor(s.length / 2);
  const high = s[middle];
  const low = s[middle - 1];
  return high === undefined || low === undefined || s.length % 2 !== 0 ? high : (high + low) / 2;
}

export function p90(xs: readonly number[]): number | undefined {
  return [...xs].sort((a, b) => a - b)[Math.ceil(xs.length * 0.9) - 1];
}

export function summary(name: string, figures: readonly Figure[]): string {
  const scores = figures.flatMap((f) => f.scores);
  const eligible = scores.filter((s) => s.reason === undefined);
  const ranks = eligible.flatMap((s) => (s.above === undefined ? [] : [s.above]));
  const folded = eligible.filter((s) => s.tier === 4).length;
  const hidden = eligible.filter((s) => s.tier === 5).length;
  const times = figures.map((f) => f.ms);
  const tested = figures.reduce((n, f) => n + f.tested, 0);
  const failures = figures.flatMap((f) => f.failures).length;
  const rate =
    eligible.length === 0 ? '–' : `${((100 * ranks.length) / eligible.length).toFixed(1)}%`;
  return [
    `${name} | ${String(figures.length)} figures, ${String(scores.length)} claims`,
    `${String(ranks.length)}/${String(eligible.length)} eligible found (${rate}), ${String(folded)} folded, ${String(hidden)} hidden`,
    `above median ${String(median(ranks) ?? '–')}, p90 ${String(p90(ranks) ?? '–')}`,
    `${String(failures)}/${String(tested)} audit failures`,
    `median ${median(times)?.toFixed(1) ?? '–'} ms, max ${Math.max(...times).toFixed(1)} ms`,
  ].join(' | ');
}

function cell(s: string): string {
  return s.replaceAll('|', '\\|').replaceAll('\n', ' ');
}

function rows(f: Figure) {
  const caps = f.caps.map(cell).join('<br>') || '–';
  const failures = f.failures.map(cell).join('<br>') || '0';
  return f.scores
    .map((s) => {
      const status = s.reason === undefined ? 'yes' : `${s.kind} • ${s.reason}`;
      const row = [
        f.name,
        cell(s.statement),
        cell(status),
        s.tier ?? 'miss',
        s.above ?? '–',
        f.counts.join('/'),
        f.ms.toFixed(1),
        f.steps,
        `${failures} / ${String(f.tested)}`,
        caps,
      ];
      return `| ${row.join(' | ')} |`;
    })
    .join('\n');
}

export function table(name: string, figures: readonly Figure[]) {
  return [
    `## ${name}`,
    '',
    summary(name, figures),
    '',
    '<!-- prettier-ignore -->',
    '| Figure | Claim | Eligible or reason | Tier | Above | Units 1/2/3/4/5 | ms | Steps | Failures / checked | Limits reached |',
    '| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |',
    ...figures.map(rows),
  ].join('\n');
}
