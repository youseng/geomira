/** ADR-0310. Keep a coach on the selected IGO level in either direction. */
import { expect, test } from '@playwright/test';
import { openApp } from './helpers';
import { canvas, closeBoard } from './present-helpers';

test('open the Advanced lesson, check its paper, then project the opening question', async ({
  page,
}) => {
  const errors = await openApp(page, './index.html#examples/walk-igo-2026-a1');
  const modal = page.getByRole('dialog', { name: 'Examples' });
  const results = modal.getByRole('listbox').getByRole('option');
  await expect(results).toHaveCount(1);
  await expect(results).toHaveAttribute('id', 'walk-igo-2026-a1');
  const series = modal.getByLabel('Lesson series');
  await expect(series).toHaveValue('lesson-igo-a');
  await expect(series.locator('option:checked')).toHaveText('IGO · Advanced');
  const number = modal.getByLabel('Problem number', { exact: true });
  await expect(number.locator('option:checked')).toHaveText('A1');
  const question = modal.getByRole('article');
  await modal.getByRole('button', { name: 'Statement', exact: true }).click();
  await expect(question).toContainText('IGO 2026 Advanced P1');
  const statement = await question.innerText();
  await modal.getByRole('button', { name: 'Problem', exact: true }).click();
  await expect(results).toHaveAttribute('id', 'igo-2026-a1');
  await expect(modal.getByLabel('Collection', { exact: true })).toHaveValue('igo-a');
  await expect(number.locator('option:checked')).toHaveText('A1');
  await expect(question).toHaveText(statement, { useInnerText: true });
  await expect(modal.getByRole('button', { name: 'Present', exact: true })).toHaveCount(0);
  await modal.getByRole('button', { name: 'Guided lesson' }).click();
  await modal.getByRole('button', { name: 'Present', exact: true }).click();
  await expect(canvas(page)).toBeVisible();
  await expect(page.getByRole('status')).toContainText('splits the segment KC');
  await expect(page.locator('body')).not.toContainText('The perpendicular bisector of KC');
  await closeBoard(page);
  expect(errors).toEqual([]);
});

test('distinguish a regional series from a different paper in the same year', async ({ page }) => {
  const errors = await openApp(page, './index.html#examples/lesson-egmo');
  const modal = page.getByRole('dialog', { name: 'Examples' });
  const results = modal.getByRole('listbox').getByRole('option');
  await expect(results).toHaveCount(22);
  const search = modal.getByRole('searchbox');
  await search.fill('EGMO2026P5');
  await expect(results).toHaveAttribute('id', 'walk-egmo-2026-p5');
  await search.fill('APMO2026P4');
  await expect(results).toHaveAttribute('id', 'walk-apmo-2026-p4');
  await expect(modal.getByLabel('Lesson series')).toHaveValue('lesson-apmo');
  await search.fill('IGO2025E1');
  await expect(results).toHaveAttribute('id', 'walk-igo-2025-e1');
  await expect(modal.getByLabel('Lesson series')).toHaveValue('lesson-igo-e');
  await search.fill('IGO 2025 Intermediate P1');
  await expect(results).toHaveAttribute('id', 'walk-igo-2025-i1');
  await expect(modal.getByLabel('Lesson series')).toHaveValue('lesson-igo-i');
  await search.fill('IGO 2018 E1');
  await expect(results).toHaveCount(0);
  await search.fill('IGO 2025 Free P1');
  await expect(results).toHaveAttribute('id', 'walk-igo-2025-a1');
  await expect(modal.getByLabel('Lesson series')).toHaveValue('lesson-igo-a');
  expect(errors).toEqual([]);
});
