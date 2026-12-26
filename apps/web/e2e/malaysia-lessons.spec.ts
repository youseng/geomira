/** ADR-0314. A change of series must not reveal answers in the contest archive. */
import { expect, test } from '@playwright/test';
import { openApp } from './helpers';
import { canvas, closeBoard } from './present-helpers';

test('distinguish two Malaysian P5s and present the chosen team selection lesson', async ({
  page,
}) => {
  const errors = await openApp(page, './index.html#examples/lesson-malaysia');
  const modal = page.getByRole('dialog', { name: 'Examples' });
  const series = modal.getByLabel('Lesson series');
  const results = modal.getByRole('listbox').getByRole('option');
  const search = modal.getByRole('searchbox');
  await expect(series).toHaveValue('lesson-malaysia');
  await expect(results).toHaveCount(30);
  await search.fill('Malaysia 2025 P5');
  await expect(results).toHaveCount(2);
  await series.selectOption('lesson-jom');
  await expect(results).toHaveAttribute('id', 'walk-jom-2025-p5');
  await series.selectOption('lesson-mapmo');
  await expect(results).toHaveAttribute('id', 'walk-mapmo-2025-p5');
  await search.fill('Malaysian IMO TST 2026 P12');
  await expect(series).toHaveValue('lesson-mytst');
  await expect(results).toHaveAttribute('id', 'walk-mytst-2026-p12');
  await modal.getByRole('button', { name: 'Problem', exact: true }).click();
  await expect(results).toHaveAttribute('id', 'mytst-2026-p12');
  await expect(modal.getByRole('button', { name: 'Present', exact: true })).toHaveCount(0);
  await modal.getByRole('button', { name: 'Guided lesson' }).click();
  await modal.getByRole('button', { name: 'Present', exact: true }).click();
  await expect(canvas(page)).toBeVisible();
  await expect(page.getByRole('status')).toContainText('The condition mentions four circles');
  await expect(page.locator('body')).not.toContainText('try X with T');
  await closeBoard(page);
  expect(errors).toEqual([]);
});

test('keep the special compass paper free of lesson actions', async ({ page }) => {
  const errors = await openApp(page, './index.html#examples/msst-2025-p7');
  const modal = page.getByRole('dialog', { name: 'Examples' });
  await modal.getByRole('button', { name: 'Statement', exact: true }).click();
  await expect(modal.getByRole('article')).toContainText('Quack the duck has a special compass');
  await expect(modal.getByRole('button', { name: 'Guided lesson' })).toHaveCount(0);
  await expect(modal.getByRole('button', { name: 'Present', exact: true })).toHaveCount(0);
  expect(errors).toEqual([]);
});
