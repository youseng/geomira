import { rmSync } from 'node:fs';
import { expect, test } from '@playwright/test';
import { openApp, text } from './helpers';
import { offlineReady, serve } from './pwa-site';

test('a fresh offline tab can edit a guided lesson never opened online', async ({
  page,
  context,
}) => {
  const site = await serve();
  try {
    const first = await openApp(page, site.url);
    await offlineReady(page);
    await site.stop();
    await context.setOffline(true);
    const cold = await context.newPage();
    const errors = await openApp(cold, site.url + '#examples/walk-egmo-2017-p1');
    const modal = cold.getByRole('dialog', { name: 'Examples' });
    await modal.getByRole('button', { name: 'Open example' }).click();
    expect(await text(cold)).toContain('@view step_6');
    expect([...first, ...errors]).toEqual([]);
  } finally {
    await site.stop();
    rmSync(site.dir, { recursive: true, force: true });
  }
});
