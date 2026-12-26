import { renderToString } from 'react-dom/server';
import { expect, it } from 'vitest';
import { EditorStore } from '../src/store';
import { SelectionBar } from '../src/SelectionBar';
import { registry } from './helpers';

const storeOn = (lines: string[]) => {
  const store = new EditorStore({ registry }, () => undefined);
  store.openText(['@version 1', ...lines].join('\n'), 'new');
  return store;
};

it('offers ordered view choices only when a view and a selection exist', () => {
  const store = storeOn(['A=(0,0)']);
  const bar = () => renderToString(<SelectionBar store={store} state={store.current()} />);
  const id = store.current().doc.objects[0]?.id ?? -1;
  store.apply({ kind: 'select', ids: [id], mode: 'replace' });
  expect(bar()).not.toContain('Show from view');
  for (const name of ['one', 'two'])
    store.apply({ kind: 'addView', view: { name, layerVisibility: { main: true } } });
  const html = bar();
  expect(html).toContain('aria-label="Show from view…"');
  expect(html).toContain('<option value="one">1. one</option>');
  expect(html).toContain('<option value="two">2. two</option>');
  store.apply({ kind: 'select', ids: [], mode: 'replace' });
  expect(bar()).toBe('');
});
