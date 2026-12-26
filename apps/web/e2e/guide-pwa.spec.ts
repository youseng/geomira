import { rmSync } from 'node:fs';
import { expect, test } from '@playwright/test';
import { openApp, text } from './helpers';
import { offlineReady, serve } from './pwa-site';

test('the installed editor includes the guide, screenshots and worked examples offline', async ({
  page,
  context,
}) => {
  const site = await serve();
  try {
    const errors = await openApp(page, site.url);
    await offlineReady(page);
    await site.stop();
    await context.setOffline(true);
    const reader = await context.newPage();
    await reader.goto(site.url + 'docs/index.html');
    await reader.getByRole('button', { name: 'Search documentation' }).click();
    await reader.getByRole('searchbox').fill('Nagel');
    await reader.getByRole('dialog').locator('a[href="kimberling.html#x-8"]').click();
    await expect(reader.locator('#x-8')).toBeInViewport();
    await reader.goto(site.url + 'docs/pdf.html');
    await expect(reader.locator('main')).toContainText('Print / Save PDF');
    await reader.goto(site.url + 'guide.html#trace');
    await expect(reader.getByRole('heading', { name: 'Trace a locus' })).toBeInViewport();
    const shot = reader.locator('#trace img');
    await expect
      .poll(() => shot.evaluate((el) => el instanceof HTMLImageElement && el.naturalWidth))
      .toBe(1146);
    const arc = await reader.getByRole('link', { name: 'Open arc example' }).getAttribute('href');
    if (!arc) throw new Error('Missing link');
    const reading = await openApp(reader, new URL(arc, site.url).href);
    expect(await text(reader)).toContain('other(A)');
    expect([...errors, ...reading]).toEqual([]);
  } finally {
    await site.stop();
    rmSync(site.dir, { recursive: true, force: true });
  }
});
