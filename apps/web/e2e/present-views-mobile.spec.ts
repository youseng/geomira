import { expect, test, type Locator, type Page } from '@playwright/test';
import { command, openApp, screenOf, tab, text } from './helpers';

async function centre(row: Locator) {
  const box = await row.locator('canvas').boundingBox();
  if (!box) throw new Error('No view drawing');
  return { x: box.x + box.width / 2, y: box.y + box.height / 2 };
}

async function drag(page: Page, from: Locator, to: Locator) {
  const cdp = await page.context().newCDPSession(page);
  const a = await centre(from);
  const b = await centre(to);
  await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [a] });
  for (let i = 1; i <= 8; i++) {
    const p = { x: a.x + ((b.x - a.x) * i) / 8, y: a.y + ((b.y - a.y) * i) / 8 };
    await cdp.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: [p] });
  }
  await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
  await cdp.detach();
}

test('touch can reorder, edit and toggle a layer in the compact panel without horizontal scrolling', async ({
  page,
}) => {
  const errors = await openApp(page);
  await tab(page, 'Layers');
  await expect(
    page.getByText('Save a view for each moment of the lesson. Present shows them in order.'),
  ).toBeVisible();
  for (const line of [
    'A=(0,0)',
    'B=(1,0)',
    '@view start [layers=main] [ask="What?"]',
    '@view next [layers=main] [ask="Why?"]',
  ])
    await command(page, line);
  await tab(page, 'Layers');
  const a = page.getByRole('button', { name: 'Show view start', exact: true });
  const b = page.getByRole('button', { name: 'Show view next', exact: true });
  await b.scrollIntoViewIfNeeded();
  await expect(a).toBeInViewport();
  await drag(page, a, b);
  await expect(
    page.getByRole('button', { name: 'Move view start down', exact: true }),
  ).toBeDisabled();
  await a.tap();
  await expect(page.getByRole('textbox', { name: 'Question', exact: true })).toHaveValue('What?');
  await page.getByRole('textbox', { name: 'Private note', exact: true }).fill('Wait.');
  await page.getByRole('switch', { name: 'Show layer main in view start' }).tap();
  await expect(page.getByText('This view is empty.')).toBeVisible();
  const panel = page.getByRole('tabpanel', { name: 'Layers panel' });
  expect(await panel.evaluate((p) => p.scrollWidth <= p.clientWidth)).toBe(true);
  for (const control of await panel
    .locator('.view-list button, .view-list label:has([role="switch"])')
    .all()) {
    const rect = await control.boundingBox();
    expect(rect?.height).toBeGreaterThanOrEqual(44);
    expect(rect?.width).toBeGreaterThanOrEqual(44);
  }
  const script = await text(page);
  expect(script.indexOf('@view next')).toBeLessThan(script.indexOf('@view start'));
  expect(script).toContain('@view start [layers=-main] [ask="What?"] [note="Wait."]');
  expect(errors).toEqual([]);
});

test('the selection bar can move a tapped point to a later view on a phone', async ({ page }) => {
  const errors = await openApp(page);
  for (const line of ['A=(0,0)', '@view start [layers=main]', '@view end [layers=main]'])
    await command(page, line);
  const point = await screenOf(page, 0, 0);
  await page.touchscreen.tap(point.x, point.y);
  const menu = page.getByRole('combobox', { name: 'Show from view…' });
  await menu.scrollIntoViewIfNeeded();
  await expect(menu).toBeInViewport({ ratio: 1 });
  expect((await menu.boundingBox())?.height).toBeGreaterThanOrEqual(44);
  await menu.selectOption('end');
  const script = await text(page);
  expect(script).toContain('A = (0, 0) [layers=layer1]');
  expect(script).toContain('@view start [layers=main,-layer1]');
  expect(script).toContain('@view end [layers=main,layer1]');
  expect(errors).toEqual([]);
});

test('a thumbnail can be tapped, and dragging it cancels native scrolling without blocking other rows', async ({
  page,
}) => {
  const errors = await openApp(page);
  for (const line of ['A=(0,0)', '@view first [layers=main]', '@view second [layers=main]'])
    await command(page, line);
  await tab(page, 'Layers');
  const row = page.getByRole('button', { name: 'Show view first', exact: true });
  const thumbnail = row.locator('canvas');
  await thumbnail.tap();
  await expect(row).toHaveAttribute('aria-expanded', 'true');
  await thumbnail.tap();
  await expect(row).toHaveAttribute('aria-expanded', 'false');
  const scrolls = (target: Locator) =>
    target.evaluate((el) =>
      el.dispatchEvent(new TouchEvent('touchmove', { bubbles: true, cancelable: true })),
    );
  expect(await scrolls(row.locator('.view-title'))).toBe(true);
  expect(await scrolls(thumbnail)).toBe(false);
  expect(errors).toEqual([]);
});
