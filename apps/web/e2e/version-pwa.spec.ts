import { readFileSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { expect, test } from '@playwright/test';
import { openApp } from './helpers';
import { serve, offlineReady, controllerBuild } from './pwa-site';

test('the installed worker advertises the release independently of the build SHA', async ({
  page,
}) => {
  const site = await serve();
  try {
    await openApp(page, site.url);
    await offlineReady(page);
    const version = await page.locator('meta[name="application-version"]').getAttribute('content');
    expect(version).toBeTruthy();
    const worker = await page.evaluate(
      () =>
        new Promise<unknown>((resolve) => {
          const channel = new MessageChannel();
          channel.port1.onmessage = (e: MessageEvent<unknown>) => {
            resolve(e.data);
          };
          navigator.serviceWorker.controller?.postMessage({ type: 'version' }, [channel.port2]);
        }),
    );
    expect(worker).toMatchObject({ version, build: await controllerBuild(page) });
    const sw = join(site.dir, 'sw.js');
    if (version === null) throw new Error('Missing release version');
    writeFileSync(sw, readFileSync(sw, 'utf8').replaceAll(version, '9.0.0-beta.7'));
    await page.evaluate(async () => {
      await (await navigator.serviceWorker.getRegistration())?.update();
    });
    const banner = page.getByRole('status', { name: 'New version' });
    await expect(banner).toContainText('Geomira 9.0.0 Beta 7 is available', { timeout: 30_000 });
    await expect(banner).toContainText(
      'This page runs Geomira ' + version.replace('-beta.', ' Beta '),
    );
  } finally {
    await site.stop();
    rmSync(site.dir, { recursive: true, force: true });
  }
});
