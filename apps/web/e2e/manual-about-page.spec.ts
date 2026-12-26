import { expect, test, type Page } from '@playwright/test';
import { textArea } from './helpers';

const home = './docs/index.html';
async function search(page: Page, query: string) {
  await page.getByRole('button', { name: 'Search documentation' }).click();
  const bar = page.getByRole('searchbox', { name: 'Search documentation' });
  await bar.fill(query);
  return page.getByRole('dialog', { name: 'Search documentation' });
}
test('search from a worked example into the tool, command and centre indexes', async ({ page }) => {
  const errors: string[] = [];
  page.on('pageerror', (e) => errors.push(e.message));
  await page.goto(home);
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Geomira documentation');
  await page.keyboard.press('/');
  await page.getByRole('searchbox').fill('X(8)');
  const result = page.getByRole('dialog').locator('a[href="kimberling.html#x-8"]');
  await expect(result).toContainText('Nagel');
  await result.click();
  await expect(page.locator('#x-8')).toBeInViewport();
  let modal = await search(page, 'perp_bisector');
  await modal.locator('a[href="functions.html#fn-perp_bisector"]').click();
  await expect(page.locator('#fn-perp_bisector')).toBeInViewport();
  modal = await search(page, 'layer from transform');
  await modal.locator('a[href="palette.html#tool-derived_layer"]').click();
  await expect(page.locator('#tool-derived_layer')).toBeInViewport();
  modal = await search(page, 'pdf handout');
  await modal.locator('a[href="pdf.html"]').click();
  await expect(page.getByRole('heading', { level: 1 })).toContainText('PDF');
  const preview = page.locator('main img').first();
  await preview.click();
  await expect(page.locator('dialog[open] img')).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(page.locator('dialog[open]')).toHaveCount(0);
  expect(errors).toEqual([]);
});

test('open the Nagel line, including its write-up, from the PDF instructions', async ({ page }) => {
  await page.goto('./docs/pdf.html');
  const launch = page.getByRole('link', { name: 'Open the Nagel line', exact: true });
  const [fig] = await Promise.all([page.waitForEvent('popup'), launch.click()]);
  await expect(fig.getByLabel('Geometry canvas', { exact: true })).toBeVisible();
  const input = await textArea(fig);
  await expect.poll(() => input.inputValue()).toContain('kimberling(A, B, C, 8)');
  await fig.getByRole('tab', { name: 'Write-up', exact: true }).click();
  await expect(fig.getByRole('textbox', { name: 'Write-up editor' })).toContainText('Nagel');
  expect(await fig.evaluate(() => window.opener === null)).toBe(true);
  await fig.close();
});
test('every documentation page is readable on a small phone and at laptop size', async ({
  page,
}) => {
  test.setTimeout(120000);
  await page.goto(home);
  const urls = await page
    .locator('#directory a[href$=".html"]')
    .evaluateAll((nodes) =>
      nodes.map((n) => n.getAttribute('href') ?? '').filter((v) => !v.startsWith('../')),
    );
  expect(new Set(urls).size).toBeGreaterThanOrEqual(33);
  for (const url of new Set(urls)) {
    await page.goto('./docs/' + url);
    await expect(page.locator('h1'), url).toHaveCount(1);
    await expect(page.locator('#directory a[aria-current="page"]'), url).toHaveCount(1);
    await page.evaluate(async () => {
      for (const image of document.images) {
        image.loading = 'eager';
        await image.decode();
      }
    });
    await expect
      .poll(() => page.evaluate(() => document.documentElement.scrollWidth - innerWidth), {
        message: url,
      })
      .toBeLessThanOrEqual(1);
  }
});

test('publication reference and walkthrough remain connected with scripts off', async ({
  browser,
  baseURL,
}) => {
  const context = await browser.newContext({
    javaScriptEnabled: false,
    ...(baseURL ? { baseURL } : {}),
  });
  try {
    const page = await context.newPage();
    await page.goto('./docs/pdf.html');
    await expect(page.locator('main')).toContainText('Print / Save PDF');
    await page.locator('#directory a[href="inversion.html"]').click();
    await expect(page.locator('main')).toContainText('Layer from transform');
    await expect(page.locator('main a[href="../guide.html#inversion"]').first()).toHaveAttribute(
      'href',
      '../guide.html#inversion',
    );
  } finally {
    await context.close();
  }
});

test('a problem code opens the right archive section and the preview leaves the drawing alone', async ({
  page,
}) => {
  await page.goto(home);
  const modal = await search(page, 'ISL 2008 G3');
  await modal
    .getByRole('link', { name: /ISL 2008 G3/u })
    .first()
    .click();
  const row = page.locator('#problem-isl-2008-g3');
  await expect(row).toBeInViewport();
  const popup = page.waitForEvent('popup');
  await row.click();
  const preview = await popup;
  await expect(
    preview.getByRole('listbox', { name: 'Matching examples' }).getByRole('option'),
  ).toHaveCount(1);
  await expect(preview.getByRole('img', { name: 'Preview of ISL 2008 G3' })).toBeVisible();
  await preview.close();
  await expect(row).toBeVisible();
});
