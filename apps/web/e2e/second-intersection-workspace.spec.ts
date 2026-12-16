import { expect, test } from '@playwright/test';
import { clickWorld, command, openApp, tab, text, tool } from './helpers';

test('Second intersection keeps the two curves after an incorrect point on the canvas', async ({
  page,
}) => {
  await page.setViewportSize({ width: 1300, height: 860 });
  const errors = await openApp(page, './index.html');
  await command(page, 'A=(0,0); B=(4,0); C=(0,4); l=bisector(B,A,C); w=circle(A,B,C)');
  await tool(page, 'Second intersection');
  await tab(page, 'Objects');
  const objects = page.getByRole('tabpanel');
  for (const name of ['l', 'w']) await objects.getByRole('button', { name, exact: true }).click();
  await clickWorld(page, 4, 0);
  await expect(page.getByText(/Choose a point on both curves/u)).toBeVisible();
  await expect(objects.getByRole('button', { name: 'D', exact: true })).toHaveCount(0);
  await clickWorld(page, 0, 0);
  await expect(objects.getByRole('button', { name: 'D', exact: true })).toBeVisible();
  expect(await text(page)).toContain('other(l, w, A)');
  await page.getByRole('button', { name: 'Undo', exact: true }).click();
  expect(await text(page)).not.toContain('other(');
  expect(errors).toEqual([]);
});
