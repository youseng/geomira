import { createHash } from 'node:crypto';
import { expect, test } from '@playwright/test';
import app from '../package.json' with { type: 'json' };

test('the public offline download and release manifest identify the deployed build', async ({
  request,
}) => {
  const [manifest, html, install, about] = await Promise.all([
    request.get('./release.json'),
    request.get('./geomira.html'),
    request.get('./manifest.webmanifest'),
    request.get('./about.html'),
  ]);
  expect(manifest.ok()).toBe(true);
  expect(html.ok()).toBe(true);
  expect(install.ok()).toBe(true);
  expect(about.ok()).toBe(true);
  expect(await install.json()).toMatchObject({ version: app.version });
  const meta = `name="application-version" content="${app.version}"`;
  expect(await about.text()).toContain(meta);
  const bytes = await html.body();
  const release: unknown = await manifest.json();
  expect(release).toMatchObject({
    mode: 'public',
    version: app.version,
    files: { 'geomira.html': createHash('sha256').update(bytes).digest('hex') },
  });
  if (
    typeof release !== 'object' ||
    !release ||
    !('source' in release) ||
    typeof release.source !== 'string'
  )
    throw new Error('Missing source revision');
  expect(release.source).toMatch(/^[a-f\d]{40}$/u);
  const deployed = process.env['GEOMIRA_PAGES_URL'] && process.env['GITHUB_SHA'];
  if (deployed) expect(release.source).toBe(deployed);
  expect(bytes.includes(release.source)).toBe(true);
  expect(bytes.includes(meta)).toBe(true);
});
