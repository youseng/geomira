import { expect, test } from '@playwright/test';
import { command, openApp, tool, clickWorld } from './helpers';

test('constructs from the Points palette and reports an infinite locus after a reload', async ({
  page,
}) => {
  await openApp(page);
  await command(page, 'A = (-2,0)');
  await command(page, 'E = (2,0)');
  await tool(page, 'Point satisfying a condition');
  const dialog = page.getByRole('dialog', { name: 'Point satisfying a condition' });
  await dialog.getByLabel('Condition', { exact: true }).fill('PA = PE');
  await dialog.getByRole('button', { name: 'Construct' }).click();
  await expect(dialog).toHaveCount(0);
  await expect(page.getByText(/P · Infinitely many solutions/)).toBeVisible();
  await command(page, 'M = midpoint(A,P)');
  await expect(page.getByRole('status', { name: 'Local save status' })).toContainText(/saved/i);
  await page.reload();
  await expect(page.getByText(/P · Infinitely many solutions/)).toBeVisible();
});

test('places a point on the chosen component of an infinite solution set', async ({ page }) => {
  await openApp(page);
  await command(page, 'A = (-1,0)');
  await command(page, 'B = (1,0)');
  await command(page, 'P lies on line AB such that ∠APB = 0°');
  const place = page.getByRole('button', { name: 'Place P', exact: true });
  await place.click();
  await clickWorld(page, 0, 1);
  await expect(page.getByText(/Click on the highlighted locus/)).toBeVisible();
  await clickWorld(page, 2, 0);
  await expect(place).toHaveCount(0);
  await expect(page.getByText(/Drag the point along the locus/)).toBeVisible();
  await command(page, 'M = midpoint(P,B)');
  await expect(page.getByRole('status', { name: 'Local save status' })).toContainText(/saved/i);
  await page.reload();
  await expect(page.getByText(/Drag the point along the locus/)).toBeVisible();
});
