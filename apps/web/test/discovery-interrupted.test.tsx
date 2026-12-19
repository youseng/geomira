/** ADR-0234. A time limit can interrupt exclusion of construction facts. */
import { renderToStaticMarkup } from 'react-dom/server';
import { expect, it } from 'vitest';
import type { FoundFact } from '@geomira/discovery/types';
import { fromInteger } from '@geomira/num/rational';
import { DiscoverySection } from '../src/panels/DiscoveryPanel';
import { FactCard } from '../src/panels/DiscoveryFacts';
import { checked, fact, finder } from './discovery-card-fixture';

const earlier: FoundFact = { ...checked(fact('collinear', 4, 5, 6)), tier: 1 };
const later: FoundFact = {
  ...checked(fact('collinear', 2, 3, 7)),
  tier: 1,
  rankingIncomplete: true,
};
const length = fact('length', 2, 7, 3, 7);
const companion: FoundFact = {
  ...checked({ ...length, args: [...length.args, { lit: fromInteger(1) }] }),
  tier: 1,
  rankingIncomplete: true,
};

it('keeps completed rankings in place and discloses checks interrupted before comparison', () => {
  const ctx = finder({
    facts: [earlier, later, companion],
    stopped: true,
    caps: ['stopped at the time budget'],
  });
  const html = renderToStaticMarkup(<DiscoverySection {...ctx} state={ctx.store.current()} />);
  expect(html).toContain('claim collinear(O, H, G)');
  expect(html).toContain('stopped at the time budget');
  expect(html.indexOf('Ranking incomplete (2)')).toBeGreaterThan(
    html.indexOf('Tier 1 · Unexplained'),
  );
  expect(html).not.toContain('claim collinear(B, C, M)');
  expect(html).not.toContain('Tier 5');
  const opened = renderToStaticMarkup(<FactCard {...ctx} fresh claims={[]} fact={later} />);
  expect(opened).toContain('claim collinear(B, C, M)');
  expect(opened).toContain('exact over Q, 200/200');
  expect(opened).toContain('Add as claim');
  expect(opened).toContain('The time limit interrupted');
  expect(opened).not.toContain('Unexplained');
});

it('does not fold a finished comparison if time ran out later during listing', () => {
  const ctx = finder({ facts: [earlier], stopped: true });
  const html = renderToStaticMarkup(<DiscoverySection {...ctx} state={ctx.store.current()} />);
  expect(html).toContain('claim collinear(O, H, G)');
  expect(html).not.toContain('Ranking incomplete');
});
