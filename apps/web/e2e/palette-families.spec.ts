import { expect, test, type Locator, type Page } from '@playwright/test';
import {
  clickWorld,
  command,
  expectLines,
  familyButton,
  openApp,
  screenOf,
  tool,
  toolRow,
} from './helpers';

/**
 * ADR-0315: the palette is twenty family buttons with menus. They all fit a laptop's window, no
 * way of choosing a tool moves them, and a menu never takes the next pick.
 */
const tools = (page: Page) => page.getByRole('toolbar', { name: 'Tools', exact: true });
const menu = (page: Page) => page.getByRole('menu');
const status = (page: Page) => page.getByRole('status', { name: 'Current tool' });

async function box(l: Locator) {
  const b = await l.boundingBox();
  if (b === null) throw new Error('not drawn');
  return b;
}

test.describe('on a computer', () => {
  test.use({ viewport: { width: 1366, height: 768 }, hasTouch: false });

  // A 1366 × 768 screen leaves about 630 px to the page under the browser's own bars.
  for (const height of [768, 630])
    test(`the whole palette is in view at 1366 × ${String(height)}`, async ({ page }) => {
      await page.setViewportSize({ width: 1366, height });
      const errors = await openApp(page);
      const palette = page.getByRole('navigation', { name: 'Tool palette' });
      await expect(tools(page).getByRole('button')).toHaveCount(20);
      for (const b of await palette.getByRole('button').all())
        await expect(b).toBeInViewport({ ratio: 1 });
      expect(await palette.evaluate((e) => e.scrollHeight <= e.clientHeight)).toBe(true);
      expect(errors).toEqual([]);
    });

  test('the arrow, a second click and a right click open the menu beside the palette', async ({
    page,
  }) => {
    const errors = await openApp(page);
    const circle = familyButton(page, 'Arc (3 points)');
    const right =
      (await box(page.locator('.palette'))).x + (await box(page.locator('.palette'))).width;
    await circle.locator('.menu-arrow').click();
    await expect(menu(page).getByRole('menuitemradio')).toHaveCount(6);
    expect((await box(menu(page))).x).toBeGreaterThanOrEqual(right);
    await expect(circle).toHaveAttribute('aria-expanded', 'true');
    // The arrow only opens the menu: the tool in use stays.
    await expect(status(page)).toContainText('Move');
    await circle.locator('.menu-arrow').click();
    await expect(menu(page)).toHaveCount(0);

    await circle.click();
    await expect(menu(page)).toHaveCount(0);
    await expect(status(page)).toContainText('Circle (center, point)');
    await circle.click();
    await expect(menu(page)).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(menu(page)).toHaveCount(0);
    await expect(circle).toBeFocused();
    await expect(status(page)).toContainText('Circle (center, point)');

    await (await toolRow(page, 'Arc (3 points)')).click();
    await expect(menu(page)).toHaveCount(0);
    await expect(circle).toHaveAccessibleName('Arc (3 points)');
    await expect(circle).toHaveAttribute('aria-pressed', 'true');
    expect(errors).toEqual([]);
  });

  test('the mouse resting on a button opens the menu: one click takes a tool of it', async ({
    page,
  }) => {
    const errors = await openApp(page);
    // A left button: the way to its menu crosses the right column.
    const centers = familyButton(page, 'Incenter');
    const field = page.getByLabel('Command', { exact: true });
    await field.fill('A = (0, 0)');
    const arrow = await box(centers.locator('.menu-arrow'));
    const y = arrow.y + arrow.height / 2;
    // Passing over the buttons opens nothing.
    await page.mouse.move(arrow.x - 200, y);
    await page.mouse.move(arrow.x + 400, y, { steps: 12 });
    await page.waitForTimeout(300);
    await expect(menu(page)).toHaveCount(0);

    await page.mouse.move(arrow.x + arrow.width / 2, y);
    await expect(menu(page)).toBeVisible();
    // It takes no focus from what is being typed, and starts no tool.
    await expect(field).toBeFocused();
    await expect(status(page)).toContainText('Move');
    const row = page.getByRole('menuitemradio', { name: 'Incenter', exact: true });
    const at = await box(row);
    await page.mouse.move(at.x + 40, at.y + at.height / 2, { steps: 15 });
    await expect(menu(page)).toHaveAccessibleName('Triangle centers');
    // Resting on a row shows the tool's card, beside the menu.
    const card = page.getByRole('tooltip');
    await expect(card).toContainText('Incenter');
    const m = await box(menu(page));
    expect((await box(card)).x).toBeGreaterThanOrEqual(m.x + m.width);
    await page.mouse.down();
    await page.mouse.up();
    await expect(menu(page)).toHaveCount(0);
    await expect(status(page)).toContainText('Incenter');
    expect(errors).toEqual([]);
  });

  test('a menu the mouse opened closes when it leaves; a click on the arrow keeps it', async ({
    page,
  }) => {
    const errors = await openApp(page);
    const circle = familyButton(page, 'Arc (3 points)');
    // A click starts the tool and opens nothing while the mouse stays on the button.
    await circle.click();
    await page.waitForTimeout(700);
    await expect(menu(page)).toHaveCount(0);
    const board = await box(page.getByLabel('Geometry canvas'));
    const away = () => page.mouse.move(board.x + board.width - 40, board.y + 60);
    await circle.locator('.menu-arrow').hover();
    await expect(menu(page)).toBeVisible();
    await away();
    await expect(menu(page)).toHaveCount(0);

    await circle.hover();
    await expect(menu(page)).toBeVisible();
    await circle.locator('.menu-arrow').click();
    await expect(page.getByRole('menuitemradio', { name: 'Circle (center, point)' })).toBeFocused();
    await away();
    await page.waitForTimeout(700);
    await expect(menu(page)).toBeVisible();
    // Resting on another arrow goes to that menu.
    await familyButton(page, 'Ray').locator('.menu-arrow').hover();
    await expect(menu(page).getByRole('menuitemradio')).toHaveCount(2);
    await familyButton(page, 'Ray').locator('.menu-arrow').click();
    await expect(menu(page)).toHaveCount(0);
    await page.waitForTimeout(300);
    await expect(menu(page)).toHaveCount(0);
    expect(errors).toEqual([]);
  });

  test('a press on the canvas with the menu open closes it and is the pick', async ({ page }) => {
    const errors = await openApp(page);
    for (const l of ['A = (0, 0)', 'B = (4, 0)']) await command(page, l);
    await tool(page, 'Midpoint');
    await familyButton(page, 'Ray').locator('.menu-arrow').click();
    await expect(menu(page)).toBeVisible();
    const at = await screenOf(page, 0, 0);
    await page.mouse.click(at.x, at.y);
    await expect(menu(page)).toHaveCount(0);
    await clickWorld(page, 4, 0);
    await expectLines(page, 'C = midpoint(A, B)');
    expect(errors).toEqual([]);
  });

  test('the keyboard opens, walks and leaves the menu', async ({ page }) => {
    const errors = await openApp(page);
    const centers = familyButton(page, 'Incenter');
    await tools(page).locator('button[tabindex="0"]').focus();
    while (!(await centers.evaluate((e) => e === document.activeElement)))
      await page.keyboard.press('ArrowDown');
    await page.keyboard.press('ArrowRight');
    const row = (name: string) => page.getByRole('menuitemradio', { name, exact: true });
    await expect(row('Circumcenter')).toBeFocused();
    await expect(row('Circumcenter')).toHaveAttribute('aria-checked', 'true');
    await page.keyboard.press('ArrowLeft');
    await expect(menu(page)).toHaveCount(0);
    await expect(centers).toBeFocused();
    await page.keyboard.press('Shift+F10');
    await page.keyboard.press('End');
    await expect(row('Kimberling center')).toBeFocused();
    await page.keyboard.press('Home');
    await page.keyboard.press('ArrowDown');
    await page.keyboard.press('Enter');
    await expect(menu(page)).toHaveCount(0);
    await expect(centers).toBeFocused();
    await expect(centers).toHaveAccessibleName('Incenter');
    await expect(centers).toHaveAttribute('aria-pressed', 'true');
    // A shortcut while a menu is open chooses its tool and closes the menu.
    await page.keyboard.press('ArrowRight');
    await expect(menu(page)).toBeVisible();
    await page.keyboard.press('4');
    await expect(menu(page)).toHaveCount(0);
    await expect(centers).toHaveAccessibleName('Orthocenter');
    expect(errors).toEqual([]);
  });

  test('a card kept from a menu row pins the tool; Escape closes the card, then the menu', async ({
    page,
  }) => {
    const errors = await openApp(page);
    await (await toolRow(page, 'Excircle')).click({ button: 'right' });
    const card = page.getByRole('dialog', { name: 'Excircle tool' });
    await card.getByRole('button', { name: 'Pin to quick bar' }).click();
    await expect(page.getByRole('button', { name: 'Excircle, pinned' })).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(card).toHaveCount(0);
    await expect(menu(page)).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(menu(page)).toHaveCount(0);
    await toolRow(page, 'Excircle');
    await page.getByRole('menuitemradio', { name: 'Excircle' }).click({ button: 'right' });
    await card.getByRole('button', { name: 'Use tool' }).click();
    await expect(menu(page)).toHaveCount(0);
    await expect(status(page)).toContainText('Excircle');
    expect(errors).toEqual([]);
  });
});

test('a key, a search and a menu set what the button shows, over a reload; nothing moves', async ({
  page,
}) => {
  const errors = await openApp(page);
  const buttons = tools(page).getByRole('button');
  const places = async () =>
    buttons.evaluateAll((all) =>
      all.map((e) => {
        const r = e.getBoundingClientRect();
        const bar = e.closest('[role="toolbar"]')?.getBoundingClientRect();
        return [r.left - (bar?.left ?? 0), r.top - (bar?.top ?? 0)].map(Math.round);
      }),
    );
  const before = await places();
  const canvas = page.getByLabel('Geometry canvas');
  await page.evaluate(() => {
    if (document.activeElement instanceof HTMLElement) document.activeElement.blur();
  });
  await page.keyboard.press('k');
  await expect(familyButton(page, 'Circle (3 points)')).toHaveAccessibleName('Circle (3 points)');
  if ((page.viewportSize()?.width ?? 0) > 760) {
    await page.keyboard.press('Control+k');
    await page.getByRole('combobox', { name: 'Find a tool' }).fill('radical axis');
    await page.keyboard.press('Enter');
    await expect(familyButton(page, 'Radical axis')).toHaveAccessibleName('Radical axis');
  } else await tool(page, 'Radical axis');
  for (const name of ['Homothety', 'Polar', 'Parabola', 'Trace', 'Area', 'Segment mark', 'Ray'])
    await tool(page, name);
  await tool(page, 'Move');
  await expect(canvas).toBeVisible();
  expect(await places()).toEqual(before);
  await page.reload();
  for (const name of ['Circle (3 points)', 'Radical axis', 'Homothety', 'Trace', 'Ray'])
    await expect(familyButton(page, name)).toHaveAccessibleName(name);
  expect(errors).toEqual([]);
});

test.describe('on a phone', () => {
  test.use({ viewport: { width: 390, height: 664 }, hasTouch: true });

  test('a second tap opens the menu over the strip, inside the screen', async ({ page }) => {
    const errors = await openApp(page);
    const transform = familyButton(page, 'Rotate');
    await transform.scrollIntoViewIfNeeded();
    await transform.tap();
    await expect(status(page)).toContainText('Reflect');
    await expect(menu(page)).toHaveCount(0);
    await transform.tap();
    const strip = await box(page.locator('.palette'));
    const sheet = await box(menu(page));
    expect(sheet.x).toBeGreaterThanOrEqual(0);
    expect(sheet.x + sheet.width).toBeLessThanOrEqual(390);
    expect(sheet.y).toBeGreaterThanOrEqual(0);
    expect(sheet.y + sheet.height).toBeLessThanOrEqual(strip.y);
    for (const row of await menu(page).getByRole('menuitemradio').all())
      expect((await box(row)).height).toBeGreaterThanOrEqual(44);
    await page.getByRole('menuitemradio', { name: 'Rotate', exact: true }).tap();
    await expect(menu(page)).toHaveCount(0);
    await expect(status(page)).toContainText('Rotate');
    expect(errors).toEqual([]);
  });
});
