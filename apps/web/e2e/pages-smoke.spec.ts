import { expandEuler, expectJobs, openDiscovery } from './discovery-browser';
import { selectExample } from './helpers';
import { expect, test } from '@playwright/test';

/**
 * Run 9b: a smoke test of the static site. In every e2e run it checks the built site under its
 * base path; after a deploy, deploy.yml runs it against the GitHub Pages URL itself
 * (GEOMIRA_PAGES_URL, the `pages` project's base URL): the page opens without errors, draws an
 * example, opens a panel and the landing page leads to the app.
 */
test('the site opens, draws an example, and its landing page leads to the app', async ({
  page,
}) => {
  const errors: string[] = [];
  page.on('pageerror', (e) => errors.push(e.message));
  await page.goto('./');
  await expect(page.getByRole('heading', { name: 'Geomira' })).toBeVisible();
  const canvas = page.getByLabel('Geometry canvas');
  await expect(canvas).toBeVisible();
  await selectExample(page, 'euler-line');
  // Something is drawn: dark pixels of the figure on the canvas.
  await expect
    .poll(() =>
      canvas.evaluate((c) => {
        const ctx = (c as HTMLCanvasElement).getContext('2d');
        if (ctx === null) return 0;
        const d = ctx.getImageData(0, 0, (c as HTMLCanvasElement).width, 200).data;
        let dark = 0;
        for (let i = 0; i < d.length; i += 4) if ((d[i] ?? 255) < 100) dark++;
        return dark;
      }),
    )
    .toBeGreaterThan(50);
  await page.getByRole('tab', { name: 'Text', exact: true }).click();
  await expect(page.getByLabel('Text', { exact: true })).toHaveValue(/claim collinear/u);
  await expect(page.getByRole('tab', { name: 'Claims', exact: true })).toHaveCount(0);
  await expect(page.locator('.claim-chips, .verdict')).toHaveCount(0);
  expect(errors).toEqual([]);
  await page.goto('./about.html');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Geomira');
  await page.getByRole('link', { name: 'Open Geomira' }).first().click();
  await expect(page.getByLabel('Geometry canvas')).toBeVisible();
});

/** ADR-0111. Exercise the actual worker asset under the published base path. */
test('the site can search the Euler example and open its configuration', async ({ page }) => {
  const errors = await openDiscovery(page, 'hosted');
  await selectExample(page, 'euler-line');
  await page.getByRole('tab', { name: 'Objects', exact: true }).click();
  const panel = page.getByRole('region', { name: 'Discovery', exact: true });
  await expect(panel.getByRole('button', { name: 'Special positions', exact: true })).toBeEnabled();
  await expectJobs(page, []);
  await panel.getByRole('button', { name: 'What is special?', exact: true }).click();
  const line = await expandEuler(page);
  await expect(line.locator('.verdict-line')).toContainText('exact over Q, 200/200');
  await expectJobs(page, ['find']);
  expect(await page.evaluate(() => window.__discoveryJobs.fallback)).toBe(false);
  expect(errors).toEqual([]);
});
