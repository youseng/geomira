/** ADR-0312. Change team selection tests, return to a paper and present the right board. */
import { expect, test } from '@playwright/test';
import { openApp } from './helpers';
import { canvas, closeBoard } from './present-helpers';

test('change a CTST lesson to a Vietnam problem without disclosing coach notes', async ({
  page,
}) => {
  const errors = await openApp(page, './index.html#examples/walk-chinatst-2026-p23');
  const modal = page.getByRole('dialog', { name: 'Examples' });
  const result = modal.getByRole('listbox').getByRole('option');
  await expect(result).toHaveAttribute('id', 'walk-chinatst-2026-p23');
  const series = modal.getByLabel('Lesson series');
  await expect(series).toHaveValue('lesson-chinatst');
  const search = modal.getByRole('searchbox');
  await search.fill('Iran TST 2015 P18');
  await expect(result).toHaveAttribute('id', 'walk-irantst-2015-p18');
  await expect(series).toHaveValue('lesson-irantst');
  await search.fill('VNTST2018P1');
  await expect(result).toHaveAttribute('id', 'walk-vntst-2018-p1');
  await expect(series).toHaveValue('lesson-vntst');
  await modal.getByRole('button', { name: 'Problem', exact: true }).click();
  await expect(result).toHaveAttribute('id', 'vntst-2018-p1');
  await modal.getByRole('button', { name: 'Statement', exact: true }).click();
  await expect(modal.getByRole('article')).toContainText('Vietnam TST 2018 P1');
  await expect(modal.getByRole('button', { name: 'Present', exact: true })).toHaveCount(0);
  await modal.getByRole('button', { name: 'Guided lesson' }).click();
  await modal.getByRole('button', { name: 'Present', exact: true }).click();
  await expect(canvas(page)).toBeVisible();
  await expect(page.getByRole('status')).toContainText('Why is DU a diameter');
  await expect(page.locator('body')).not.toContainText('making D,U antipodes');
  await closeBoard(page);
  expect(errors).toEqual([]);
});
