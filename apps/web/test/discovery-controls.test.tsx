import { renderToString } from 'react-dom/server';
import { expect, it, vi } from 'vitest';
import { DiscoveryRuns } from '../src/discovery-runs';
import { DiscoverySection } from '../src/panels/DiscoveryPanel';
import { EditorStore } from '../src/store';
import { registry } from './helpers';

it('keeps focused search buttons in tab order and names progress and cancellation', () => {
  const host = { startDiscovery: vi.fn(() => 1), cancel: vi.fn(), stop: vi.fn() };
  const discovery = new DiscoveryRuns(host, () => vi.fn(), vi.fn());
  const store = new EditorStore({ registry }, vi.fn());
  const state = store.current();
  const render = () => renderToString(<DiscoverySection {...{ discovery, store, state }} />);
  discovery.find(state.doc);
  discovery.hunt(state.doc);
  const html = render();
  for (const kind of ['find', 'hunt']) {
    expect(html).toContain(`data-discovery-start="${kind}" aria-disabled="true"`);
    expect(html).not.toContain(`data-discovery-start="${kind}" disabled=""`);
  }
  for (const label of ['Search', 'Special positions'])
    expect(html).toContain(`<progress aria-label="${label}"`);
  expect(html.match(/role="status"/gu)).toHaveLength(2);
  discovery.cancelFind();
  discovery.cancelHunt();
  const after = render();
  expect(after).not.toContain('<progress');
  expect(after).not.toContain('aria-disabled="true"');
  expect(after.match(/role="status"/gu)).toHaveLength(2);
  expect(after.match(/canceled/gu)).toHaveLength(2);
});
