import { renderToStaticMarkup } from 'react-dom/server';
import { expect, it } from 'vitest';
import type { FoundFact } from '@geomira/discovery/types';
import { print } from '@geomira/lang/print';
import { ONE } from '@geomira/num/rational';
import { addFact } from '../src/discovery-actions';
import { FactCard } from '../src/panels/DiscoveryFacts';
import { checked, fact, finder, FIGURE } from './discovery-card-fixture';

function radius(p: number) {
  const row = fact('length', 4, 1, 4, p);
  return { ...row, args: [...row.args, { lit: ONE }] };
}
function render(f: FoundFact) {
  const ctx = finder({ facts: [f] });
  return { ctx, html: renderToStaticMarkup(<FactCard {...ctx} fresh claims={[]} fact={f} />) };
}
it('leads with the new equality, discloses every checked link and adds them in one edit', () => {
  const f: FoundFact = {
    ...checked(radius(2)),
    key: 'radii',
    chain: [radius(2), radius(3)],
    focusLinks: [1],
  };
  const { ctx, html } = render(f);
  expect(html).toContain('class="math">OA = OC</span>');
  expect(html).toContain('<summary>All 2 claims</summary>');
  expect(html).toContain('OA = OB = OC');
  expect(html).toContain('claim OA = OB');
  expect(html).toContain('claim OA = OC');
  expect(html).toContain('Add as claims');
  addFact(ctx, f);
  expect(print(ctx.store.current().doc)).toContain('claim OA = OB\nclaim OA = OC');
  expect(ctx.store.apply({ kind: 'undo' }).state.doc).toBe(FIGURE);
});
it('keeps the complete statement if there is no chosen representative', () => {
  const f: FoundFact = { ...checked(radius(2)), key: 'radii', chain: [radius(2), radius(3)] };
  const { html } = render(f);
  expect(html).toContain('OA = OB = OC');
  expect(html).not.toContain('<summary>All');
});
