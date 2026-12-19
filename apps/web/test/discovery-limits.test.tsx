/** ADR-0154. Keep results and caps readable on small screens. */
import { renderToStaticMarkup } from 'react-dom/server';
import { expect, it } from 'vitest';
import { DiscoverySection } from '../src/panels/DiscoveryPanel';
import { finder } from './discovery-card-fixture';

it('keeps the reached caps visible and folds the run limits separately', () => {
  const fields = {
    caps: ['Stopped after 12 checks.'],
    limits: ['24 base triangles', '200 samples per test'],
  };
  const ctx = finder(fields);
  const html = renderToStaticMarkup(<DiscoverySection {...ctx} state={ctx.store.current()} />);
  expect(html).toContain(
    '<ul class="caps" aria-label="Caps"><li>Stopped after 12 checks.</li></ul>',
  );
  expect(html).toContain('<details class="search-limits"><summary>Search limits</summary>');
  expect(html).toContain('24 base triangles');
  expect(html).toContain('200 samples per test');
});
