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

it('keeps every reached limit and omitted kind visible, grouping shared explanations', () => {
  const notSearched = [
    { kind: 'similar', reason: 'Common construction.' },
    { kind: 'ratio', reason: 'Eight points.' },
    { kind: 'similar_direct', reason: 'Common construction.' },
  ];
  const ctx = finder({
    notSearched,
    caps: [
      'checked 20 of 45 length candidates: budget',
      ...notSearched.map(({ kind, reason }) => `${kind} not searched: ${reason}`),
      'stopped at the time budget',
    ],
  });
  const html = renderToStaticMarkup(<DiscoverySection {...ctx} state={ctx.store.current()} />);
  expect(html).toContain(
    '<li>checked 20 of 45 length candidates: budget</li><li>stopped at the time budget</li>',
  );
  expect(html).toMatch(
    /<summary>Not searched[^<]*<span>similar, ratio, similar_direct<\/span><\/summary>/u,
  );
  expect(html.match(/Common construction\./gu)).toHaveLength(1);
  expect(html).toContain('<dt>similar, similar_direct</dt><dd>Common construction.</dd>');
  expect(html).toContain('<dt>ratio</dt><dd>Eight points.</dd>');
  expect(html).not.toContain(' not searched: ');
});
