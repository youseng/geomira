/** ADR-0294. The guide has real editor examples. It also works below a Pages subpath. */
import { expect, test, type Page } from '@playwright/test';
import { command, openApp, tab, textArea } from './helpers';

const guide = './guide.html';
async function contents(page: Page) {
  const toggle = page.getByRole('button', { name: 'Contents' });
  if (await toggle.isVisible()) await toggle.click();
  return page.getByRole('navigation', { name: 'Guide chapters' });
}

test('reach the olympiad guide from a draft or About without navigating away from the draft', async ({
  page,
}) => {
  const errors = await openApp(page);
  await command(page, 'T = (2, 4)');
  const area = await textArea(page);
  const draft = (await area.inputValue()) + '\nX = midpoint(T,';
  await area.fill(draft);
  await page.getByRole('button', { name: 'More actions', exact: true }).click();
  const link = page.getByRole('link', { name: 'Documentation', exact: true });
  await expect(link).toHaveAttribute('href', 'docs/index.html');
  const [reader] = await Promise.all([page.waitForEvent('popup'), link.click()]);
  await expect(reader.getByRole('heading', { level: 1 })).toHaveText('Geomira documentation');
  await reader.getByRole('link', { name: 'Olympiad walkthroughs', exact: true }).first().click();
  await expect(
    reader.getByRole('heading', { name: 'Invert a whole figure', exact: true }),
  ).toBeVisible();
  expect(await reader.evaluate(() => window.opener === null)).toBe(true);
  await reader.close();
  await page.keyboard.press('Escape');
  await expect(area).toHaveValue(draft);
  await tab(page, 'Help');
  await expect(
    page.getByRole('tabpanel').getByRole('link', { name: 'Documentation' }),
  ).toHaveAttribute('href', 'docs/index.html');
  await page.goto('./about.html');
  await page.getByRole('link', { name: 'Docs', exact: true }).first().click();
  await expect(page).toHaveURL(/\/docs\/index\.html$/u);
  await page.getByRole('link', { name: 'Olympiad walkthroughs', exact: true }).first().click();
  await expect(page).toHaveURL(/\/guide\.html$/u);
  expect(errors).toEqual([]);
});

test('compare inversion layers and read the real controls at narrow widths', async ({ page }) => {
  const errors: string[] = [];
  page.on('pageerror', (e) => errors.push(e.message));
  await page.goto(guide);
  const plate = page.getByRole('group', { name: 'Compare inversion layers' });
  for (const [label, caption] of [
    ['Both', 'B*'],
    ['Source', 'secant'],
    ['Image', 'midpoint'],
  ] as const) {
    const b = plate.getByRole('button', { name: label, exact: true });
    await b.click();
    await expect(b).toHaveAttribute('aria-pressed', 'true');
    await expect(plate.locator('figcaption:visible')).toContainText(caption);
    const shot = plate.getByRole('img');
    await expect(shot).toHaveCount(1);
    await expect
      .poll(() => shot.evaluate((el) => el instanceof HTMLImageElement && el.naturalWidth))
      .toBe(1020);
  }
  await plate.getByRole('link').click();
  const large = page.getByRole('dialog');
  await expect(large.getByRole('img')).toHaveAccessibleName(/midpoint/iu);
  await page.keyboard.press('Escape');
  await expect(large).toHaveCount(0);
  for (const width of [320, 390, 768, 1024, 1280]) {
    await page.setViewportSize({ width, height: 720 });
    await expect
      .poll(() => page.evaluate(() => document.documentElement.scrollWidth - innerWidth))
      .toBeLessThanOrEqual(0);
  }
  expect(errors).toEqual([]);
});

test('find a GeoGebra equivalent, return by hash and recover from an empty search', async ({
  page,
}) => {
  await page.goto(guide);
  const sidebar = await contents(page);
  const box = page.getByRole('searchbox', { name: 'Find in the guide' });
  await box.fill('nonexistententry');
  await expect(sidebar.getByRole('link')).toHaveCount(0);
  await expect(page.getByText(/No chapters match/u)).toBeVisible();
  await box.press('Escape');
  await expect(box).toHaveValue('');
  await box.fill('ggb');
  await sidebar.getByRole('link', { name: /From GeoGebra/iu }).click();
  await expect(page).toHaveURL(/#geogebra$/u);
  await expect(page.locator('#geogebra h2')).toBeInViewport();
  await page.reload();
  await expect(page.locator('#geogebra h2')).toBeInViewport();
  await contents(page);
  await box.fill('locus');
  await sidebar.getByRole('link', { name: /Trace a locus/iu }).click();
  await expect(page.locator('#trace h2')).toBeInViewport();
  await page.goBack();
  await expect(page.locator('#geogebra h2')).toBeInViewport();
});

test('the six worked examples open editable documents, each with its own construction', async ({
  page,
}) => {
  await page.goto(guide);
  const cases = [
    ['Open starter', 'w = circle(O, 3)'],
    ['Open result', '@layer image = image(f, main)'],
    ['Open arc example', 'other(A)'],
    ['Open two positions', 'M = midpoint(A, B)'],
    ['Open ratio tool', 'command apollonius'],
    ['Open two-step lesson', '@view predict'],
  ] as const;
  for (const [label, line] of cases) {
    const link = page.getByRole('link', { name: label, exact: true });
    await expect(link).toHaveAttribute('href', /^\.\/#s=/u);
    const [editor] = await Promise.all([page.waitForEvent('popup'), link.click()]);
    await expect(editor.getByLabel('Geometry canvas')).toBeVisible();
    const input = await textArea(editor);
    await expect.poll(() => input.inputValue()).toContain(line);
    await editor.close();
  }
});

test('every local chapter and screenshot works with JavaScript disabled', async ({
  browser,
  baseURL,
}) => {
  if (!baseURL) throw new Error('The hosted guide requires a preview URL');
  const page = await browser.newPage({ baseURL, javaScriptEnabled: false });
  try {
    await page.goto(guide);
    const chapters = page.locator('main section[id]');
    const ids = await chapters.evaluateAll((items) => items.map((i) => i.id));
    expect(ids.length).toBeGreaterThanOrEqual(9);
    const links = await page
      .locator('nav[aria-label="Guide chapters"] a')
      .evaluateAll((anchors) => anchors.map((a) => a.getAttribute('href')));
    expect(links).toEqual(ids.map((id) => '#' + id));
    expect(await page.locator('main img').count()).toBeGreaterThanOrEqual(14);
    await page.locator('#archive details summary').click();
    for (const photo of await page.locator('main img').all()) {
      await photo.scrollIntoViewIfNeeded();
      expect(await photo.getAttribute('alt')).toBeTruthy();
      await expect
        .poll(() =>
          photo.evaluate(
            (el) => el instanceof HTMLImageElement && el.complete && el.naturalWidth > 0,
          ),
        )
        .toBe(true);
    }
  } finally {
    await page.close();
  }
});
