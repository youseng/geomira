import { expect, test } from '@playwright/test';
import { openApp, tab, text, command, commandInput } from './helpers';

test('a compact welcome leaves room to draw and one result leaves room to read', async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 664 });
  await openApp(page);
  const guide = page.getByRole('region', { name: 'Getting started' });
  await expect(guide).toBeVisible();
  expect(await guide.evaluate((e) => e.clientHeight)).toBeLessThan(120);
  await guide.getByRole('button', { name: 'Create a triangle' }).click();
  await expect(guide).toHaveCount(0);
  await page.getByRole('button', { name: 'Contest Problems' }).click();
  const dialog = page.getByRole('dialog', { name: 'Examples' });
  await dialog.getByRole('searchbox').fill('2022 IMO Problem 4');
  await expect(dialog.getByRole('option').filter({ hasText: 'IMO 2022 P4' })).toHaveCount(1);
  await dialog.getByRole('button', { name: 'Statement', exact: true }).click();
  expect(await dialog.getByRole('listbox').evaluate((e) => e.clientHeight)).toBeLessThan(70);
  expect(await dialog.getByRole('article').evaluate((e) => e.clientHeight)).toBeGreaterThan(260);
});

test('a median follows the constructed point and offers the next tool', async ({ page }) => {
  await openApp(page);
  await command(page, 'A B C isosceles');
  const search = page.getByRole('combobox', { name: 'Find a tool' });
  await search.fill('median');
  await search.press('Enter');
  await tab(page, 'Objects');
  const point = (name: string) =>
    page.getByRole('tabpanel').getByRole('button', { name, exact: true });
  await point('B').click();
  await point('C').click();
  const guide = page.locator('.notice-float');
  await expect(guide).toContainText('A and D');
  await guide.getByRole('button', { name: 'Segment', exact: true }).click();
  await point('A').click();
  await point('D').click();
  expect(await text(page)).toContain('segment(A, D)');
});

test('triangle search stages an editable command and preserves an unfinished one', async ({
  page,
}) => {
  await openApp(page);
  const input = commandInput(page);
  const search = page.getByRole('combobox', { name: 'Find a tool' });
  await search.fill('isosceles triangle');
  await search.press('Enter');
  await expect(input).toBeFocused();
  await expect(input).toHaveValue('A B C isosceles');
  await input.press('Enter');
  await expect(input).toHaveValue('');
  expect(await text(page)).toContain('perp_bisector(B, C)');
  await input.fill('D = ');
  await search.fill('right triangle');
  await search.press('Enter');
  await expect(input).toHaveValue('D = ');
  await expect(page.locator('.notice-float')).toContainText('Finish your current command');
});
