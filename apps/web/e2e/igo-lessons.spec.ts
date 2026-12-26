/** ADR-0313. The same year and number can belong to three IGO classes. */
import { expect, test } from '@playwright/test';
import { openApp } from './helpers';
import { canvas, closeBoard } from './present-helpers';

test('move between three IGO classes, the matching paper and a projected prompt', async ({
  page,
}) => {
  const errors = await openApp(page, './index.html#examples/walk-igo-2019-i2');
  const modal = page.getByRole('dialog', { name: 'Examples' });
  const series = modal.getByLabel('Lesson series');
  const number = modal.getByLabel('Problem number', { exact: true });
  const results = modal.getByRole('listbox').getByRole('option');
  await expect(series).toHaveValue('lesson-igo-i');
  await expect(number.locator('option:checked')).toHaveText('I2');
  await expect(results).toHaveAttribute('id', 'walk-igo-2019-i2');
  await series.selectOption('lesson-igo');
  await expect(results).toHaveCount(3);
  await series.selectOption('lesson-igo-a');
  await expect(results).toHaveAttribute('id', 'walk-igo-2019-a2');
  await series.selectOption('lesson-igo-e');
  await expect(number.locator('option:checked')).toHaveText('E2');
  await expect(results).toHaveAttribute('id', 'walk-igo-2019-e2');
  await modal.getByRole('button', { name: 'Problem', exact: true }).click();
  await expect(results).toHaveAttribute('id', 'igo-2019-e2');
  await expect(modal.getByRole('button', { name: 'Present', exact: true })).toHaveCount(0);
  await modal.getByRole('button', { name: 'Guided lesson' }).click();
  await expect(results).toHaveAttribute('id', 'walk-igo-2019-e2');
  await modal.getByRole('button', { name: 'Present', exact: true }).click();
  await expect(canvas(page)).toBeVisible();
  await expect(page.getByRole('status')).toContainText('these halfway heights');
  await expect(page.locator('body')).not.toContainText('Drop a perpendicular from each');
  await closeBoard(page);
  expect(errors).toEqual([]);
});
