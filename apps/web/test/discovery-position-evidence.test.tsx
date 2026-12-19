import { renderToStaticMarkup } from 'react-dom/server';
import { expect, it } from 'vitest';
import { DEFAULT_HUNT_BUDGET } from '@geomira/discovery/hunt';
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
  const lines = html.split('aria-label="New facts">')[1]?.split('</ul>')[0]?.split('</li>');
  expect(lines?.[0]).toContain('exact over Q');
  expect(lines?.[1]).toContain('numeric');
  expect(lines?.[1]).not.toContain('exact over Q');
});
