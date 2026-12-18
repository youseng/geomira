import { rmSync } from 'node:fs';
import { test, expect } from '@playwright/test';
import { command, openApp, selectExample, tab } from './helpers';
import { offlineReady, serve } from './pwa-site';

test('a first visit caches the examples, Write-up renderer and claim evaluator', async ({
  page,
  context,
}) => {
  const site = await serve();
  try {
    const errors = await openApp(page, site.url);
    await offlineReady(page);
    await site.stop();
    await context.setOffline(true);
    await page.reload();
    await selectExample(page, 'imo-2018-p6');
    const editor = page.getByRole('textbox', { name: 'Write-up editor', exact: true });
    await expect(editor).toContainText('IMO 2018 P6');
    await expect(page.getByText(/X was placed numerically/u)).toBeVisible();
    await expect(editor.locator('math').first()).toBeVisible();
    await tab(page, 'Objects');
    const claims = page.getByRole('region', { name: 'Claims', exact: true });
    await expect(claims.locator('strong')).toHaveText(['True']);
    await expect(claims).toContainText('∠BXA + ∠DXC = 180');
    await command(page, 'claim angle XAB = angle XCD; claim angle XBC = angle XDA');
    await expect(claims.locator('strong')).toHaveText(['True', 'True', 'True']);
    expect(errors).toEqual([]);
  } finally {
    await site.stop();
    rmSync(site.dir, { recursive: true, force: true });
  }
});
