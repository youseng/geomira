/** ADR-0308. Keep the four Malaysian papers together and their tasks separate. */
import { expect, test } from '@playwright/test';
import { openApp, tab, text } from './helpers';

test('open a statement-only construction from Malaysia contests', async ({ page }) => {
  const errors = await openApp(page, './index.html#examples/malaysia');
  const dialog = page.getByRole('dialog', { name: 'Examples' });
  const collection = dialog.getByLabel('Collection', { exact: true });
  const rows = dialog.getByRole('listbox').getByRole('option');
  await expect(collection).toHaveValue('malaysia');
  await expect(rows).toHaveCount(31);
  for (const [code, count] of [
    ['mytst', 12],
    ['msst', 6],
    ['jom', 7],
    ['mapmo', 6],
  ] as const) {
    await collection.selectOption(code);
    await expect(rows).toHaveCount(count);
  }
  const search = dialog.getByRole('searchbox');
  const title = 'Malaysian Squad Selection Test 2025 P7';
  await search.fill('Malaysia SST 2025 P7');
  await expect(collection).toHaveValue('msst');
  await expect(rows).toHaveCount(1);
  await expect(rows).toContainText(title);
  await expect(dialog.getByRole('img', { name: 'Preview of ' + title })).toBeVisible();
  await dialog.getByRole('button', { name: 'Statement', exact: true }).click();
  const statement = dialog.getByRole('article');
  await expect(statement).toContainText('Quack the duck has a special compass');
  await expect(statement).toContainText('Can you help him do so?');
  await expect(statement.locator('li')).toHaveCount(3);
  await expect(statement).not.toContainText(/hint|solution|[Ss]tep \d/u);
  await dialog.getByRole('button', { name: 'Open example' }).click();
  await tab(page, 'Write-up');
  await expect(page.locator('.writeup-paper')).toHaveAttribute('href', /c4978959$/u);
  await expect(page.getByRole('textbox', { name: 'Write-up editor' })).toContainText('Quack');
  const source = await text(page);
  expect(source.match(/^\w+ = /gmu)).toEqual(['A = ', 'G = ']);
  expect(source).not.toMatch(/^(@layer|@view|claim) /mu);
  expect(errors).toEqual([]);
});

test('search from the shortlist and distinguish the camp from APMO', async ({ page }) => {
  const errors = await openApp(page, './index.html#shortlist');
  const dialog = page.getByRole('dialog', { name: 'Examples' });
  for (const [code, title] of [
    ['MYTST2025P12', 'Malaysian IMO TST 2025 P12'],
    ['JOM 2026 P2', 'JOM 2026 P2'],
    ['APMO camp 2025 P5', 'Malaysian APMO Camp Selection Test 2025 P5'],
  ] as const) {
    await dialog.getByRole('searchbox').fill(code);
    const list = dialog.getByRole('listbox').getByRole('option');
    await expect(list).toHaveCount(1);
    await expect(list).toContainText(title);
    await expect(dialog.getByRole('img', { name: 'Preview of ' + title })).toBeVisible();
  }
  await dialog.getByRole('button', { name: 'Statement', exact: true }).click();
  await expect(dialog.getByRole('article')).toContainText('indices modulo');
  await expect(dialog.getByRole('article').locator('math').first()).toBeVisible();
  await dialog.getByRole('button', { name: 'Open example' }).click();
  await tab(page, 'Write-up');
  await expect(page.locator('.writeup-paper')).toHaveAttribute('href', /c4250311$/u);
  expect(errors).toEqual([]);
});
