import type { Row, Selection } from './review';
import { median, p90 } from '../discovery-benchmark/report';

export function totals(rows: readonly Row[]) {
  const expressed = rows.flatMap((r) => r.reference ?? []);
  const eligible = expressed.filter((s) => s.reason === undefined);
  const ranks = eligible.flatMap((s) => s.above ?? []);
  const checked = eligible.filter((s) => s.diagnostic === undefined && s.value === 'true');
  return {
    drawings: rows.length,
    absent: rows.length - expressed.length,
    excluded: expressed.length - eligible.length,
    eligible: eligible.length,
    checked: checked.length,
    hits: ranks.length,
    checkedHits: checked.filter((s) => s.above !== undefined).length,
    hidden: eligible.filter((s) => s.tier === 5).length,
    folded: eligible.filter((s) => s.tier === 4).length,
    above: [median(ranks) ?? '–', p90(ranks) ?? '–'].join(' / '),
    tested: rows.reduce((a, b) => a + b.tested, 0),
    failures: rows.flatMap((r) => r.failures).length,
    units: rows.reduce((a, b) => a + b.packet.units.length, 0),
  };
}

function cells(parts: (string | number)[]) {
  return (
    '| ' +
    parts.map((p) => String(p).replaceAll('|', '\\|').replaceAll('\n', ' ')).join(' | ') +
    ' |'
  );
}

function summary(label: string, rows: readonly Row[]) {
  const t = totals(rows);
  return cells([
    label,
    t.drawings,
    t.absent,
    t.excluded,
    t.eligible,
    t.hits,
    t.folded,
    t.hidden,
    t.above,
    [t.checkedHits, t.checked].join(' / '),
    t.units,
    [t.failures, t.tested].join(' / '),
  ]);
}

function citation(x: Selection) {
  if (x.page === null) return '[' + x.solution + '](' + x.source + ')';
  return [x.source, 'sol. ' + x.solution, 'p. ' + String(x.page)].join(', ');
}

function detail(row: Row) {
  const { item: x, reference: s } = row;
  const path = '../../examples/' + x.figure.slice(0, 3) + '/' + x.figure + '.geo';
  const found =
    s?.tier === 5
      ? 'hidden'
      : s?.tier === undefined
        ? 'miss'
        : 'T' + String(s.tier) + ' (' + String(s.above) + ')';
  return cells([
    '[' + x.figure + '](' + path + ')',
    citation(x),
    x.step,
    s ? '`' + s.statement + '`' : '–',
    s ? [s.value, s.rung, s.diagnostic ?? '50/50'].filter(Boolean).join(' • ') : '–',
    !s ? 'no expression' : (s.reason ?? found),
    [row.failures.length, row.tested].join(' / '),
    [x.limit, ...row.failures].filter(Boolean).join(' • ') || '–',
  ]);
}

function groups(rows: readonly Row[]) {
  const isl = rows.filter((r) => r.item.figure.startsWith('isl-'));
  const early = (r: Row) => Number(r.item.figure.slice(4, 8)) < 2016;
  return [
    { name: 'Shortlist 2006–2015', set: isl.filter(early) },
    { name: 'Shortlist 2016–2025', set: isl.filter((r) => !early(r)) },
    { name: 'IMO', set: rows.filter((r) => r.item.figure.startsWith('imo-')) },
  ].filter((g) => g.set.length);
}

function byYear(rows: readonly Row[]) {
  const years = new Map<string, Row[]>();
  for (const r of rows) {
    const key = r.item.figure.slice(0, 8);
    const year = years.get(key) ?? [];
    year.push(r);
    years.set(key, year);
  }
  return [...years].map(([key, set]) => summary(key, set));
}

export function report(rows: readonly Row[]) {
  const sets = groups(rows);
  const headings = [
    '<!-- prettier-ignore -->',
    '| Set | Figures | No expression | Unsearched | Eligible | Hits | In fold | Hidden | Above med / p90 | Hits / stable | T1 + T2 units | Failures / links |',
    '| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |',
  ];
  return [
    '# Intermediate steps from published solutions',
    '',
    '[Protocol and sources](discovery-solution-protocol.md) • [Prespecified steps](solution-steps.json)',
    '',
    'Each drawing gets one step from one route to a solution. Hits include listed members of folds. Hidden steps count as misses. Stable is a secondary check on the eligible reference steps that hold here and in 50 independent samples. Failures count only statements returned by the finder.',
    '',
    ...headings,
    ...sets.map((g) => summary(g.name, g.set)),
    summary('All', rows),
    '',
    '## By year',
    '',
    ...headings,
    ...byYear(rows),
    '',
    'Physical page numbers count from the cover. The result column gives the tier with the number of units above in parentheses, or the reason for exclusion. The reference column checks the selected expression independently of the finder.',
    ...sets.flatMap((g) => [
      '',
      '## ' + g.name,
      '',
      '<!-- prettier-ignore -->',
      '| Figure | Source | Step and role | Expression | Reference | Result | Failures / links | Limits |',
      '| --- | --- | --- | --- | --- | --- | --- | --- |',
      ...g.set.map(detail),
    ]),
    '',
  ].join('\n');
}
