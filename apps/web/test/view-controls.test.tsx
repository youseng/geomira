import { renderToString } from 'react-dom/server';
import { expect, it } from 'vitest';
import { EditorStore } from '../src/store';
import { LayersPanel } from '../src/panels/LayersPanel';
import { registry } from './helpers';

const storeOn = (lines: string[]) => {
  const store = new EditorStore({ registry }, () => undefined);
  store.openText(['@version 1', ...lines].join('\n'), 'new');
  return store;
};

it('the list shows the effective question and never substitutes a private note', () => {
  const store = storeOn([
    'A=(0,0)',
    '@view a [layers=main] [ask="Where?"]',
    '@view b [layers=main] [note="PRIVATE"]',
  ]);
  const html = renderToString(<LayersPanel store={store} state={store.current()} coincident={0} />);
  expect(html).toContain('Show view b');
  expect(html).toContain('Move view b up');
  expect(html.match(/<canvas/gu)).toHaveLength(2);
  expect(html).not.toContain('PRIVATE');
  expect(html).toContain('Same drawing and question as view 1.');
});

it('does not mark a row shown while an unlisted layer is visible on the canvas', () => {
  const store = storeOn(['@layer extra', 'A=(0,0) [layers=extra]', '@view start [layers=main]']);
  const html = renderToString(<LayersPanel store={store} state={store.current()} coincident={0} />);
  expect(html).toContain('aria-label="Show view start" aria-pressed="false"');
});
