import { expect, test } from '@playwright/test';
import { command, openApp, tab, text } from './helpers';

test('shortlist preview leaves work alone, opening a diagram preserves recovery', async ({
  page,
}) => {
  const errors = await openApp(page, './index.html');
  await command(page, 'Z=(3, 2)');
  const more = page.getByRole('button', { name: 'More actions', exact: true });
  const open = async () => {
    await more.click();
    await page.getByRole('button', { name: 'Browse examples' }).click();
  };
  await open();
  const dialog = page.getByRole('dialog', { name: 'Examples' });
  const search = dialog.getByRole('searchbox');
  await search.fill('imo shortlist 2025 g1');
  await expect(dialog.getByRole('listbox').getByRole('option')).toHaveCount(1);
  await expect(dialog.getByRole('img', { name: /ISL 2025 G1/u })).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(dialog).toHaveCount(0);
  expect(await text(page)).toContain('Z = (3, 2)');
  await open();
  await search.fill('unlikelyword');
  await expect(dialog.getByRole('button', { name: 'Open example' })).toBeDisabled();
  await dialog.getByRole('button', { name: 'Clear filters' }).click();
  await dialog.getByLabel('Collection', { exact: true }).selectOption('isl');
  await dialog.getByLabel('Year', { exact: true }).selectOption('2006');
  await expect(dialog.getByRole('option', { name: /ISL 2006 G10/u })).toBeVisible();
  await dialog.getByLabel('Problem number', { exact: true }).selectOption('2');
  await expect(dialog.getByRole('img', { name: /ISL 2006 G2/u })).toBeVisible();
  await dialog.getByRole('button', { name: 'Open example' }).click();
  await expect(dialog).toHaveCount(0);
  await tab(page, 'Write-up');
  await expect(page.getByRole('textbox', { name: 'Write-up editor', exact: true })).toContainText(
    'ISL 2006 G2',
  );
  await expect(page.getByRole('link', { name: /Official IMO shortlist/u })).toHaveAttribute(
    'href',
    /IMO2006SL.pdf#page=37$/u,
  );
  await page.reload();
  expect(await text(page)).toContain('Z = (3, 2)');
  expect(errors).toEqual([]);
});

test('read the statement first and resume at the last selection', async ({ page }) => {
  const errors = await openApp(page, './index.html');
  const dialog = page.getByRole('dialog', { name: 'Examples' });
  const browse = async () => {
    await page.getByRole('button', { name: 'More actions', exact: true }).click();
    await page.getByRole('button', { name: 'Browse examples' }).click();
  };
  await browse();
  const search = dialog.getByRole('searchbox');
  await search.fill('ISL 2010');
  await dialog.getByRole('button', { name: 'Statement', exact: true }).click();
  await expect(dialog.getByRole('article').locator('math').first()).toBeVisible();
  await search.press('ArrowDown');
  const list = dialog.getByRole('listbox');
  await expect(list).toHaveAttribute('aria-activedescendant', 'isl-2010-g2');
  await list.press('End');
  await expect(dialog.getByRole('article')).toContainText('ISL 2010 G7');
  await expect(dialog.getByRole('article')).toContainText('Three circular arcs');
  await dialog.getByRole('button', { name: 'Diagram', exact: true }).click();
  await expect(dialog.getByRole('img', { name: /ISL 2010 G7/u })).toBeVisible();
  await list.press('Enter');
  await expect(dialog).toHaveCount(0);
  await tab(page, 'Write-up');
  await expect(page.getByText(/O_1, O_2 and O_3 were placed numerically/u)).toBeVisible();
  const editor = page.getByRole('textbox', { name: 'Write-up editor', exact: true });
  await expect(editor).toContainText('Three circular arcs');
  await expect(editor.locator('.writeup-error')).toHaveCount(0);
  const board = page.getByLabel('Geometry canvas');
  const box = await board.boundingBox();
  if (!box) throw new Error('No canvas');
  // AC should span at least half the available width. Full supporting circles extend far below it.
  await expect
    .poll(async () => Number(await board.getAttribute('data-zoom')) * 12)
    .toBeGreaterThan(Math.min(box.width, box.height) / 2);
  await browse();
  await expect(search).toHaveValue('ISL 2010');
  await expect(list).toHaveAttribute('aria-activedescendant', 'isl-2010-g7');
  await search.fill('2025G7');
  await search.press('Enter');
  await expect(dialog).toHaveCount(0);
  await tab(page, 'Write-up');
  await expect(editor).toContainText('ISL 2025 G7');
  await expect(editor).toContainText('coastal');
  expect(errors).toEqual([]);
});

test('the shortlist link opens a preview without replacing the workspace', async ({ page }) => {
  const errors: string[] = [];
  page.on('pageerror', (e) => errors.push(e.message));
  await page.goto('./index.html#shortlist');
  const browser = page.getByRole('dialog', { name: 'Examples' });
  await expect(browser.getByLabel('Collection', { exact: true })).toHaveValue('isl');
  await expect(browser.getByRole('listbox').getByRole('option')).toHaveCount(152);
  await browser.getByRole('button', { name: 'Close examples' }).click();
  await expect(page).not.toHaveURL(/#shortlist$/u);
  await command(page, 'T=(2, 4)');
  await page.goto('./index.html#shortlist');
  await expect(browser).toBeVisible();
  await page.keyboard.press('Escape');
  expect(await text(page)).toContain('T = (2, 4)');
  expect(errors).toEqual([]);
});

test('a layer guide stays outside the original statement and both figures are editable', async ({
  page,
}) => {
  const errors = await openApp(page, './index.html');
  await page.getByRole('button', { name: 'More actions', exact: true }).click();
  await page.getByRole('button', { name: 'Browse examples' }).click();
  const search = page.getByRole('dialog', { name: 'Examples' }).getByRole('searchbox');
  await search.fill('2015 G8');
  await search.press('Enter');
  await tab(page, 'Write-up');
  const guide = 'Switch between the two triangulations in Layers.';
  await expect(page.getByText(guide, { exact: true })).toBeVisible();
  const editor = page.getByRole('textbox', { name: 'Write-up editor', exact: true });
  await expect(editor).toContainText('Thaiangulation');
  await expect(editor).not.toContainText(guide);
  await expect(page.getByRole('link', { name: /Official IMO shortlist/u })).toContainText(
    'includes solutions',
  );
  await tab(page, 'Layers');
  const first = page.getByLabel('first', { exact: true });
  const second = page.getByLabel('second', { exact: true });
  await expect(first).toBeChecked();
  await expect(second).not.toBeChecked();
  await first.uncheck();
  await second.check();
  const source = await text(page);
  expect(source).toContain('@layer first [visible=false]');
  expect(source).toMatch(/^@layer second$/mu);
  expect(errors).toEqual([]);
});
