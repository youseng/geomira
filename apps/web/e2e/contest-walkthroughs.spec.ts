/** ADR-0309. The same problem has an independent teaching path. */
import { expect, test } from '@playwright/test';
import { command, openApp, tab, text } from './helpers';
import { canvas, closeBoard } from './present-helpers';

test('walk from an archive preview into a lesson without overwriting the working figure', async ({
  page,
}) => {
  const errors = await openApp(page);
  await command(page, 'Z = (1, 4)');
  const before = await text(page);
  await page.getByRole('button', { name: 'Contest Problems', exact: true }).click();
  const modal = page.getByRole('dialog', { name: 'Examples' });
  const results = modal.getByRole('listbox').getByRole('option');
  await modal.getByRole('searchbox').fill('IMO2022P4');
  await expect(results).toHaveCount(1);
  await expect(results).toHaveAttribute('id', 'imo-2022-p4');
  await expect(modal.getByRole('button', { name: 'Present', exact: true })).toHaveCount(0);
  await modal.getByRole('button', { name: 'Statement', exact: true }).click();
  const statement = await modal.getByRole('article').innerText();
  expect(statement).toContain('convex pentagon');
  const action = modal.getByRole('button', { name: 'Guided lesson', exact: true });
  await expect(action).toBeInViewport({ ratio: 1 });
  await action.click();
  await expect(modal.getByLabel('Collection', { exact: true })).toHaveValue('lesson');
  await expect(modal.getByLabel('Lesson series')).toHaveValue('lesson-imo');
  await expect(results).toHaveAttribute('id', 'walk-imo-2022-p4');
  await expect(modal.getByRole('article')).toHaveText(statement, { useInnerText: true });
  await modal.getByRole('button', { name: 'Problem', exact: true }).click();
  await expect(results).toHaveAttribute('id', 'imo-2022-p4');
  await action.click();
  await modal.getByRole('button', { name: 'Present', exact: true }).click();
  await expect(canvas(page)).toBeVisible();
  const prompt = page.getByRole('status');
  const checks = [
    'Which three pairs of lengths',
    'SSS gives',
    'The equal angles',
    'TB/TQ',
    'TC·TQ',
    'At C,',
    'P and S see',
  ];
  for (const [i, q] of checks.entries()) {
    if (i > 0) await page.keyboard.press('ArrowRight');
    await expect(prompt).toContainText(q);
    await expect(page.locator('body')).not.toContainText('Converse power');
    await expect(page.locator('body')).not.toContainText('Ask for the target first');
  }
  await closeBoard(page);
  await expect.poll(() => text(page)).toBe(before);
  expect(errors).toEqual([]);
});

test('filter a lesson series from a direct link and open its editable copy', async ({ page }) => {
  const errors = await openApp(page, './index.html#examples/lesson');
  const modal = page.getByRole('dialog', { name: 'Examples' });
  const series = modal.getByLabel('Lesson series');
  await series.selectOption('lesson-isl');
  await modal.getByLabel('Year', { exact: true }).selectOption('2022');
  await modal.getByLabel('Problem number', { exact: true }).selectOption('1');
  const row = modal.getByRole('listbox').getByRole('option');
  await expect(row).toHaveCount(1);
  await expect(row).toHaveAttribute('id', 'walk-isl-2022-g1');
  await expect(row).toContainText('7 steps');
  await modal.getByRole('button', { name: 'Open example' }).click();
  const source = await text(page);
  expect(source.match(/^@view /gmu)).toHaveLength(7);
  expect(source).toContain('@title "ISL 2022 G1 ·');
  expect(source).not.toContain('@writeup');
  await tab(page, 'Write-up');
  await expect(page.locator('.writeup-surface .cm-content')).toBeVisible();
  await page.getByRole('button', { name: 'Source', exact: true }).click();
  await expect(page.getByRole('textbox', { name: 'Write-up source' })).toContainText(
    /^## ISL 2022 G1\s*Let .*convex pentagon/u,
  );
  expect(source).toContain('Ask for the target first');
  expect(errors).toEqual([]);
});
