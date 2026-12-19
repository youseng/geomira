/** ADR-0148. Preserve the engine's order while folding position-only results. */
import { renderToStaticMarkup } from 'react-dom/server';
import { expect, it } from 'vitest';
import { parse } from '@geomira/lang/parse';
import { DiscoverySection } from '../src/panels/DiscoveryPanel';
import { checked, fact, finder } from './discovery-card-fixture';
import { registry } from './helpers';

const doc = parse(
  `@version 2
A=(-5,0)
B=(5,0)
C=(-1,5)
D=(1,-4)
X=intersect(line(A,B),line(C,D))
s=segment(A,B)
w=arc(A,C,B)
P=on(circumcircle(A,B,C),93)
l=line(C,D)`,
  registry,
).doc;
const segment = { ...checked(fact('on', 5, 6)), tier: 1 as const, carrierKnown: true as const };
const arc = { ...checked(fact('on', 8, 7)), tier: 1 as const, carrierKnown: true as const };
const member = { ...checked(fact('on', 5, 9)), tier: 1 as const };
function results(facts: ReturnType<typeof checked>[]) {
  const ctx = finder({ facts }, doc);
  return renderToStaticMarkup(<DiscoverySection {...ctx} state={ctx.store.current()} />);
}
it('leaves a new incidence visible and groups adjacent position checks at their original tier', () => {
  const html = results([member, segment, arc, { ...checked(fact('collinear', 3, 4, 5)), tier: 2 }]);
  const index = html.indexOf('Tier 1 · Positions on segments, rays and arcs (2)');
  expect(index).toBeGreaterThan(html.indexOf('claim on(X, l)'));
  expect(html.indexOf('Long derivation')).toBeGreaterThan(index);
  expect(html).toContain('claim on(X, l)');
  expect(html).not.toContain('claim on(X, s)');
  expect(html).not.toContain('claim on(P, w)');
  expect(html).not.toContain('Tier 5');
  expect(html).not.toContain('Configuration');
});
it('retains single position checks and never combines members across an intervening statement', () => {
  const html = results([segment, member, arc]);
  expect(html.match(/Positions on segments, rays and arcs \(1\)/gu)).toHaveLength(2);
  expect(results([segment])).not.toContain('No fact beyond the construction');
  expect(results([member])).not.toContain('Positions on segments, rays and arcs');
});
