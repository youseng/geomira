import { expect, it } from 'vitest';
import { planFetch } from '../src/sw/service-worker';

const scope = 'https://example.org/geomira/';
it('opens the cached documentation index when a shared directory link has no file name', () => {
  const files = new Set(['index.html', 'docs/index.html', 'docs/pdf.html']);
  for (const path of ['docs/', 'docs/?read=1#pick-a-problem-to-work-on', 'docs/index.html']) {
    expect(planFetch({ url: scope + path, method: 'GET', mode: 'navigate' }, scope, files)).toEqual(
      { kind: 'cache', key: 'docs/index.html' },
    );
  }
  expect(
    planFetch({ url: scope + 'docs/pdf.html', method: 'GET', mode: 'navigate' }, scope, files),
  ).toEqual({ kind: 'cache', key: 'docs/pdf.html' });
});
