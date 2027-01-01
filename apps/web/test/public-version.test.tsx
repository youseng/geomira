import { renderToStaticMarkup } from 'react-dom/server';
import { expect, it } from 'vitest';
import app from '../package.json' with { type: 'json' };
import { AboutSection } from '../src/about';
import { reportOf } from '../src/page';
import { EditorStore } from '../src/store';
import { registry } from './helpers';

it('identifies the running app by release and build in Help and the debug report', () => {
  const html = renderToStaticMarkup(<AboutSection />);
  expect(html).toContain('Geomira ' + app.version.replace('-beta.', ' Beta '));
  expect(html).toContain('data-testid="build">dev');
  const store = new EditorStore({ registry }, () => undefined);
  expect(reportOf(store)).toContain('app version: ' + app.version + ' (build dev)');
});
