import { expect, test } from '@playwright/test';
import { showBoard, closeBoard } from './present-helpers';

test('a linked contest question waits until the coach returns', async ({ page }) => {
  const errors = await showBoard(page);
  await page.evaluate(() => {
    location.hash = '#examples/jbmo-2026-p4';
  });
  await expect.poll(() => page.evaluate(() => location.hash)).toBe('');
  await expect(page.getByRole('dialog')).toHaveCount(0);
  await expect(page.locator('body')).not.toContainText('JBMO');
  await closeBoard(page);
  const review = page.getByRole('dialog', { name: 'Open after Present?' });
  await review.getByRole('button', { name: 'Open link 1' }).click();
  const dialog = page.getByRole('dialog', { name: 'Examples' });
  await expect(dialog.getByRole('listbox').getByRole('option')).toHaveCount(1);
  await expect(dialog.getByRole('img', { name: 'Preview of JBMO 2026 P4' })).toBeVisible();
  expect(errors).toEqual([]);
});
