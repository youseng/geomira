import { readFile } from 'node:fs/promises';
import { expect, test, type Locator, type Page } from '@playwright/test';
import { openApp, selectExample, toolRow, viewAction } from './helpers';

const tools = (page: Page) => page.getByRole('toolbar', { name: 'Tools', exact: true });
const button = (toolbar: Locator, name: string) =>
  toolbar.getByRole('button', { name, exact: true });

async function box(element: Locator) {
  const rect = await element.boundingBox();
  if (rect === null) throw new Error('Missing control');
  return rect;
}

test('no button moves while tools are used', async ({ page }) => {
  await page.setViewportSize({ width: 1366, height: 768 });
  const errors = await openApp(page);
  await button(page.locator('.app'), 'Create a triangle').click();
  const mid = button(tools(page), 'Midpoint');
  const initial = await box(mid);
  const x = initial.x + initial.width / 2;
  const y = initial.y + initial.height / 2;
  await page.mouse.dblclick(x, y);
  await expect(mid).toHaveAttribute('aria-pressed', 'true');
  expect(Math.abs((await box(mid)).y - initial.y)).toBeLessThanOrEqual(1);
  for (const label of ['Foot', 'Line', 'Segment', 'Perpendicular']) {
    const choice = button(tools(page), label);
    const before = await box(choice);
    await choice.click();
    expect(Math.abs((await box(choice)).y - before.y), label).toBeLessThanOrEqual(1);
    await expect(choice).toHaveAttribute('aria-pressed', 'true');
  }
  expect(errors).toEqual([]);
});

test('the held tool card can reveal its matching quick item without changing the tool', async ({
  page,
}) => {
  const errors = await openApp(page);
  const mid = button(tools(page), 'Midpoint');
  await mid.click();
  await mid.click({ button: 'right' });
  const card = page.getByRole('dialog', { name: 'Midpoint tool' });
  await button(card, 'Pin to quick bar').click();
  await button(card, 'Show quick bar').click();
  const pin = page.getByRole('button', { name: 'Midpoint, pinned' });
  await expect(pin).toBeInViewport({ ratio: 1 });
  await expect(pin).toBeFocused();
  await expect(mid).toHaveAttribute('aria-pressed', 'true');
  expect(errors).toEqual([]);
});

test.describe('touch targets', () => {
  test.use({ hasTouch: true });

  test('Show all tools keeps the strip in view on a short phone screen', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 380 });
    const errors = await openApp(page);
    await viewAction(page, 'Show all tools');
    const point = button(tools(page), 'Point');
    await point.scrollIntoViewIfNeeded();
    const before = await box(point);
    await point.tap();
    await expect(point).toHaveAttribute('aria-pressed', 'true');
    await expect(point).toBeInViewport({ ratio: 1 });
    const after = await box(point);
    expect(Math.abs(after.x - before.x)).toBeLessThanOrEqual(1);
    expect(Math.abs(after.y - before.y)).toBeLessThanOrEqual(1);
    expect(errors).toEqual([]);
  });

  test('a tap near the end of the phone strip keeps Conic under the finger', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    const errors = await openApp(page);
    const conic = button(tools(page), 'Conic (5 points)');
    await conic.evaluate((el) => {
      el.scrollIntoView({ inline: 'end', block: 'nearest' });
    });
    await expect(conic).toBeInViewport({ ratio: 1 });
    const before = await box(conic);
    const x = before.x + before.width / 2;
    const y = before.y + before.height / 2;
    await page.touchscreen.tap(x, y);
    await expect(conic).toHaveAttribute('aria-pressed', 'true');
    expect(Math.abs((await box(conic)).x - before.x)).toBeLessThanOrEqual(1);
    // ADR-0315: the second tap opens the button's menu over the strip; the button stays.
    await page.touchscreen.tap(x, y);
    const menu = await box(page.getByRole('menu', { name: 'Conic' }));
    expect(menu.y + menu.height).toBeLessThanOrEqual(before.y);
    await expect(conic).toHaveAttribute('aria-pressed', 'true');
    expect(errors).toEqual([]);
  });

  test('the blank area across from Include write-up cannot grant consent', async ({ page }) => {
    await page.setViewportSize({ width: 820, height: 1180 });
    const errors = await openApp(page);
    await selectExample(page, 'imo-2018-p6');
    await page.getByRole('button', { name: 'Export', exact: true }).tap();
    await page.getByRole('button', { name: 'Share .geo file', exact: true }).tap();
    const dialog = page.getByRole('dialog', { name: 'Share .geo file' });
    const consent = dialog.getByLabel('Include write-up');
    await expect(consent).not.toBeChecked();
    const frame = await box(dialog);
    const check = await box(consent);
    await page.touchscreen.tap(frame.x + frame.width - 32, check.y + check.height / 2);
    await expect(consent).not.toBeChecked();
    const file = async () => {
      const pending = page.waitForEvent('download');
      await button(dialog, 'Download .geo file').tap();
      return readFile(await (await pending).path(), 'utf8');
    };
    expect(await file()).not.toContain('@writeup');
    const label = dialog.getByText('Include write-up', { exact: true });
    expect((await box(label)).height).toBeGreaterThanOrEqual(44);
    await label.tap();
    await expect(consent).toBeChecked();
    expect(await file()).toContain('@writeup');
    expect(errors).toEqual([]);
  });
});

/** The tools whose icon has no accent of its own colour beside the text's. */
const unlit = (buttons: Element[], id: string) => {
  const normal = getComputedStyle(document.body).color;
  return buttons.flatMap((el) => {
    const icon = el.querySelector('svg');
    if (icon === null || getComputedStyle(icon).stroke !== normal) return [el.getAttribute(id)];
    const accent = icon.querySelector('.icon-accent, .icon-accent-line');
    if (accent === null) return [el.getAttribute(id)];
    const style = getComputedStyle(accent);
    const ink = accent.classList.contains('icon-accent') ? style.fill : style.stroke;
    return ink === 'none' || ink === normal ? [el.getAttribute(id)] : [];
  });
};

test('the palette keeps the construction and its result distinct in both colour schemes', async ({
  page,
}) => {
  const errors = await openApp(page);
  for (const colorScheme of ['light', 'dark'] as const) {
    await page.emulateMedia({ colorScheme });
    const failures: (string | null)[] = [];
    // Every tool is a row of a menu, or has a button of its own (ADR-0315).
    failures.push(...(await tools(page).locator('[data-tool]').evaluateAll(unlit, 'data-tool')));
    const menus = await tools(page).locator('button[aria-haspopup="menu"]').all();
    for (const family of menus) {
      await family.click({ button: 'right' });
      const rows = page.locator('[data-variant]');
      await expect(rows.first()).toBeVisible();
      failures.push(...(await rows.evaluateAll(unlit, 'data-variant')));
      await page.keyboard.press('Escape');
    }
    expect(failures, colorScheme).toEqual([]);
  }
  expect(errors).toEqual([]);
});

test('searching for a tangent at a point starts the tangent tool', async ({ page }) => {
  const errors = await openApp(page);
  const find = page.getByRole('combobox', { name: 'Find a tool' });
  await find.fill('tangent at point');
  await find.press('Enter');
  await expect(button(tools(page), 'Tangent')).toHaveAttribute('aria-pressed', 'true');
  expect(errors).toEqual([]);
});

test('the two bisector symbols meet at their vertex at right angles', async ({ page }) => {
  const errors = await openApp(page);
  await toolRow(page, 'Angle bisector');
  const read = async (id: string) =>
    page
      .locator(`[data-variant="${id}"] path.icon-accent-line`)
      .evaluate((path: SVGPathElement) => {
        const p = path.getPointAtLength(0);
        const q = path.getPointAtLength(path.getTotalLength());
        const length = Math.hypot(q.x - p.x, q.y - p.y);
        return { x: p.x, y: p.y, dx: (q.x - p.x) / length, dy: (q.y - p.y) / length };
      });
  const inner = await read('bisector');
  const outer = await read('ext_bisector');
  expect(inner.dx * outer.dx + inner.dy * outer.dy).toBeCloseTo(0, 3);
  const offset = (inner.x - outer.x) * outer.dy - (inner.y - outer.y) * outer.dx;
  expect(offset).toBeCloseTo(0, 2);
  expect(errors).toEqual([]);
});
