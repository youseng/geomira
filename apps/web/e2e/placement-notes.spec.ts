import { readFileSync } from 'node:fs';
import { expect, test, type Locator } from '@playwright/test';
import { expectSavedFigure, openApp, selectExample, tab } from './helpers';

async function check(note: Locator, points: string) {
  await expect(note).toBeVisible();
  await expect(note).toContainText(points + ' placed numerically');
  await expect(note).toContainText('Conditions → Move such that');
  await expect(note.locator('kbd')).toHaveText('+');
  await expect(note).toContainText('dragging can break the conditions');
  await expect(note).toContainText('Snap back');
  expect(await note.evaluate((n) => n.scrollWidth <= n.clientWidth)).toBe(true);
}

test('the same guidance accompanies the IMO preview and write-up, separately from the paper', async ({
  page,
}) => {
  const errors = await openApp(page, './index.html#examples/imo-2018-p6');
  const browser = page.getByRole('dialog', { name: 'Examples' });
  await browser.getByRole('button', { name: 'Statement', exact: true }).click();
  const preview = browser.getByRole('article').getByRole('note');
  await check(preview, 'X was');
  const guidance = await preview.textContent();
  await browser.getByRole('button', { name: 'Open example' }).click();
  await tab(page, 'Write-up');
  const note = page.getByRole('tabpanel').getByRole('note');
  await check(note, 'X was');
  expect(await note.textContent()).toBe(guidance);
  await page.getByRole('button', { name: 'Source', exact: true }).click();
  await expect(page.getByRole('textbox', { name: /Write-up/u })).not.toContainText(
    'Move such that',
  );
  const download = page.waitForEvent('download');
  await page.getByRole('button', { name: 'Download .md' }).click();
  const paper = readFileSync(await (await download).path(), 'utf8');
  expect(paper).toContain('A convex quadrilateral');
  expect(paper).not.toContain('Move such that');
  await tab(page, 'Objects');
  await page.keyboard.press('+');
  const tool = page.getByRole('dialog', { name: 'Move such that' });
  await expect(tool).toBeVisible();
  await tool.getByLabel('Free point').selectOption('X');
  await page.keyboard.press('Escape');
  await expect(tool).toHaveCount(0);
  await selectExample(page, 'isl-2008-g3');
  await tab(page, 'Write-up');
  await expect(note).toHaveCount(0);
  expect(errors).toEqual([]);
});

test('a downloaded shortlist diagram keeps its two-point guidance on file open', async ({
  page,
}) => {
  const errors = await openApp(page, './index.html');
  await expectSavedFigure(page);
  await page.getByLabel('Open .geo file', { exact: true }).setInputFiles({
    name: 'copy.geo',
    mimeType: 'text/plain',
    buffer: readFileSync(new URL('../../../examples/isl/isl-2014-g5.geo', import.meta.url)),
  });
  await expect(page.getByRole('button', { name: 'File: ISL 2014 G5' })).toBeVisible();
  await tab(page, 'Write-up');
  await check(page.getByRole('tabpanel').getByRole('note'), 'S and T were');
  expect(errors).toEqual([]);
});
