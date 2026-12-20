import { renderToStaticMarkup } from 'react-dom/server';
import { expect, it } from 'vitest';
import { parse } from '@geomira/lang/parse';
import { registry } from './helpers';
import { DEFAULT_HUNT_BUDGET, runHunt } from '@geomira/discovery/hunt';
import { DiscoverySection } from '../src/panels/DiscoveryPanel';
import { fact, finder, FIGURE } from './discovery-card-fixture';

it('associates every special-position claim with its own evidence', () => {
  const ctx = finder();
  ctx.discovery.hunt(ctx.store.current().doc);
  const request = ctx.jobs.at(-1);
  if (!request || request.job.kind !== 'hunt') throw Error('missing position request');
  const target = { ...fact('collinear', 1, 4, 7), rung: 'exact over Q' };
  const numeric = { ...fact('collinear', 1, 5, 8), rung: 'numeric' };
  request.cb.result({
    kind: 'positions',
    seed: request.job.seed,
    budget: DEFAULT_HUNT_BUDGET,
    positions: [
      { doc: FIGURE, object: 1, path: [], target, facts: [target, numeric], rung: target.rung },
    ],
    targets: 2,
    falseCandidates: 2,
    stopped: false,
    skipped: { hypotheses: 0, degenerate: 0, notFound: 0, repeated: 0 },
  });
  const html = renderToStaticMarkup(<DiscoverySection {...ctx} state={ctx.store.current()} />);
  expect(html).toContain('Shortlisted 2 of 2 candidates');
  expect(html).toContain('1 confirmed position.');
  const lines = html.split('aria-label="New facts">')[1]?.split('</ul>')[0]?.split('</li>');
  expect(lines?.[0]).toContain('exact over Q');
  expect(lines?.[1]).toContain('numeric');
  expect(lines?.[1]).not.toContain('exact over Q');
});

it('reports a shortlist without implying any solver work on an early stop', () => {
  const doc = parse('A=(1,5)\nB=(-3,0)\nC=(4,1)\n', registry).doc;
  const ctx = finder({}, doc);
  ctx.discovery.hunt(doc);
  const request = ctx.jobs.at(-1);
  if (!request || request.job.kind !== 'hunt') throw Error('missing position request');
  const search = runHunt(request.job, { registry });
  let step = search.next();
  while (!step.done && step.value.phase !== 'checking the original positions') {
    expect(step.value.phase).not.toMatch(/^solving/);
    step = search.next();
  }
  expect(step.done).toBe(false);
  const end = search.next('stop');
  if (!end.done || end.value.kind !== 'positions') throw Error('missing partial positions');
  expect(end.value).toMatchObject({ stopped: true, targets: 4, falseCandidates: 4, positions: [] });
  request.cb.result(end.value);
  const html = renderToStaticMarkup(<DiscoverySection {...ctx} state={ctx.store.current()} />);
  expect(html).not.toContain('solved for');
  expect(html).toContain('Shortlisted 4 of 4 candidates');
  expect(html).toContain('0 confirmed positions');
  expect(html).toContain('stopped at the time budget');
  expect(html).toContain('up to 24 targets');
  expect(html).toContain('up to 12 positions');
  expect(html).toContain('4,000 candidates');
  expect(html).toContain('200,000 tuples');
  expect(html).toContain('20 seconds');
});
