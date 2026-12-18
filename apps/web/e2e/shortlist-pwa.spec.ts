import { rmSync } from 'node:fs';
import { expect, test } from '@playwright/test';
import { tab } from './helpers';
import { offlineReady, serve } from './pwa-site';

test('the About link, catalogue, statements and figures work offline after the first visit', async ({
  page,
  context,
}) => {
  const site = await serve();
  try {
    const errors: string[] = [];
    page.on('pageerror', (e) => errors.push(e.message));
    await page.goto(site.url);
    await offlineReady(page);
    const about = new URL('about.html', site.url).href;
    await page.goto(about);
    await site.stop();
    await context.setOffline(true);
    await page.getByRole('link', { name: /Browse IMO Shortlist/u }).click();
    const browser = page.getByRole('dialog', { name: 'Examples' });
    await browser.getByRole('searchbox').fill('2016 G7');
    await browser.getByRole('button', { name: 'Statement', exact: true }).click();
    await expect(browser.getByRole('article').locator('math').first()).toBeVisible();
    await browser.getByRole('button', { name: 'Open example' }).click();
    const editor = page.getByRole('textbox', { name: 'Write-up editor', exact: true });
    await expect(editor).toContainText('ISL 2016 G7');
    await expect(editor).toContainText('non-equilateral');
    await tab(page, 'Objects');
    const claims = page.getByRole('region', { name: 'Claims', exact: true });
    await expect(claims.locator('strong')).toHaveText(['True', 'True']);
    await expect(claims).toContainText('∠XIY = 120°');
    expect(errors).toEqual([]);
  } finally {
    await site.stop();
    rmSync(site.dir, { recursive: true, force: true });
  }
});
