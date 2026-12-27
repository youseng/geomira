import { expect, test, type Page } from '@playwright/test';
import { selectExample, openApp, tab } from './helpers';

/**
 * Run 9b (ADR-0016 decision 18): the phone layout at 390 × 664: icon-only top bar, the tab
 * row, the tool strip with its group labels, the command line, panels as a drawer, nothing
 * clipped. Mobile project.
 */

async function nine(page: Page): Promise<void> {
  await selectExample(page, 'nine-point-circle');
  await page.evaluate(async () => {
    await document.fonts.ready;
  });
}

/** Every box lies inside the viewport (nothing clipped off the screen). */
async function inside(page: Page, selector: string): Promise<void> {
  const width = page.viewportSize()?.width ?? 0;
  const height = page.viewportSize()?.height ?? 0;
  for (const el of await page.locator(selector).filter({ visible: true }).all()) {
    const b = await el.boundingBox();
    if (b === null) throw new Error(`${selector} has no box`);
    expect(b.x, selector).toBeGreaterThanOrEqual(0);
    expect(b.y, selector).toBeGreaterThanOrEqual(0);
    expect(b.x + b.width, selector).toBeLessThanOrEqual(width + 0.5);
    expect(b.y + b.height, selector).toBeLessThanOrEqual(height + 0.5);
  }
}

test('screenshot baseline: the phone layout', async ({ page }) => {
  const errors = await openApp(page);
  await nine(page);
  await test.info().attach('actual native internal phone', {
    body: await page.screenshot({ animations: 'disabled' }),
    contentType: 'image/png',
  });
  await expect(page).toHaveScreenshot('main-phone.png', { maxDiffPixelRatio: 0.01 });
  expect(errors).toEqual([]);
});

test('nothing is clipped: top bar, tabs, tool strip, command line, drawer', async ({ page }) => {
  await openApp(page);
  await nine(page);
  await inside(page, '.topbar > *');
  await inside(page, '[role="tab"]');
  await inside(page, '.cmdbar');
  await inside(page, '.zoomctl button');
  // The tool strip scrolls sideways; its group labels remain readable.
  const strip = page.locator('.palette');
  await inside(page, '.palette');
  expect(await strip.evaluate((e) => e.scrollWidth > e.clientWidth)).toBe(true);
  await expect(page.getByRole('group', { name: 'Point', exact: true })).toBeVisible();
  const last = page.getByRole('button', { name: 'Distance', exact: true });
  await last.scrollIntoViewIfNeeded();
  await inside(page, '.palette [role="toolbar"] [aria-label="Measure"] .tool');
  // ADR-0074: panels occupy ordinary page flow. Native scrolling reaches their complete
  // controls; opening/closing a sheet changes layout without changing geometry or viewport.
  await tab(page, 'Text');
  const source = await page.getByLabel('Text', { exact: true }).inputValue();
  await page.getByRole('button', { name: 'Hide panels' }).click();
  const board = page.getByLabel('Geometry canvas');
  const canvas = await board.boundingBox();
  const viewport = await board.evaluate((e) => [
    e.dataset['cx'],
    e.dataset['cy'],
    e.dataset['zoom'],
  ]);
  await tab(page, 'Objects');
  await expect(page.getByRole('tabpanel')).toBeVisible();
  await page.locator('.side.open').scrollIntoViewIfNeeded();
  await inside(page, '.side.open');
  // ADR-0275: the sheet shares the screen with the drawing, so nothing needs scrolling.
  await expect(
    page.getByText('Scroll up for the figure; down for tools and the command bar.'),
  ).toBeHidden();
  await inside(page, '.palette');
  await inside(page, '.cmdbar');
  // The drawing is fitted to the space left. The right-click below must not change that view.
  const opened = await board.evaluate((e) => [e.dataset['cx'], e.dataset['cy'], e.dataset['zoom']]);
  const exposed = await board.boundingBox();
  expect(exposed?.height ?? 0).toBeGreaterThanOrEqual(120);
  await board.scrollIntoViewIfNeeded();
  const nativeTarget = await board.evaluate((e) => {
    const r = e.getBoundingClientRect();
    const x = r.right - 12;
    let run = 0;
    let longest = 0;
    for (let y = Math.ceil(Math.max(0, r.top)); y < Math.min(innerHeight, r.bottom); y++) {
      run = document.elementFromPoint(x, y) === e ? run + 1 : 0;
      longest = Math.max(longest, run);
    }
    return { x, y: r.top + r.height / 2, longest };
  });
  // Retained claim badges can occupy the left side; the right-hand drawing stripe is real.
  expect(nativeTarget.longest).toBeGreaterThanOrEqual(120);
  await page.mouse.click(nativeTarget.x, nativeTarget.y, { button: 'right' });
  await expect(page.getByRole('dialog')).toHaveCount(0);
  expect(
    await board.evaluate((e) => [e.dataset['cx'], e.dataset['cy'], e.dataset['zoom']]),
  ).toEqual(opened);
  await page.getByRole('button', { name: 'Hide panels' }).click();
  await expect(page.getByRole('tabpanel')).toBeHidden();
  const restored = await board.boundingBox();
  expect(restored).toEqual(canvas);
  expect(
    await board.evaluate((e) => [e.dataset['cx'], e.dataset['cy'], e.dataset['zoom']]),
  ).toEqual(viewport);
  await tab(page, 'Text');
  await expect(page.getByLabel('Text', { exact: true })).toHaveValue(source);
  await page.getByRole('button', { name: 'Hide panels' }).click();
  // Icon buttons keep their accessible names on the phone.
  for (const name of ['Undo', 'Redo', 'View', 'Export', 'More actions'])
    await expect(page.getByRole('button', { name, exact: true })).toBeVisible();
});

test('the export menu fits on a phone', async ({ page }) => {
  await openApp(page);
  await page.getByRole('button', { name: 'Export', exact: true }).click();
  await inside(page, '.menu');
  await expect(page.getByRole('button', { name: 'Share .geo file', exact: true })).toBeVisible();
  await expect(page.getByRole('button', { name: 'Share link', exact: true })).toHaveCount(0);
});
