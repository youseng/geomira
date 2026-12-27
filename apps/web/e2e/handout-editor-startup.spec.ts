import { readFile } from 'node:fs/promises';
import { expect, test } from '@playwright/test';
import { expectSavedFigure, openApp, tab } from './helpers';

test('Undo and Redo still reach typing done before the write-up editor loaded', async ({
  page,
}) => {
  let resume: (() => void) | undefined;
  const held = new Promise<void>((resolve) => {
    resume = resolve;
  });
  await page.route(/\/writeup-live(?:-[^/]+\.js|\.ts)(?:\?.*)?$/u, async (route) => {
    await held;
    await route.continue();
  });
  const errors = await openApp(page, './index.html');
  await expectSavedFigure(page);
  await tab(page, 'Write-up');
  await page.getByRole('button', { name: 'Source', exact: true }).click();
  const temporary = page.locator('textarea[aria-label="Write-up source"]');
  await temporary.fill('First claim\n---\nSecond claim');
  await temporary.press('End');
  await temporary.press('Enter');
  await page.keyboard.insertText('Answer');
  await temporary.blur();
  resume?.();
  const source = page.locator('[contenteditable="true"][aria-label="Write-up source"]');
  await expect(source).toContainText('Answer');
  await source.press('Control+z');
  const download = page.waitForEvent('download');
  await page.getByRole('button', { name: 'Download .md', exact: true }).click();
  const path = await (await download).path();
  if (!path) throw new Error('Missing write-up source download');
  expect(await readFile(path, 'utf8')).toBe('');
  await source.press('Control+Shift+z');
  await expect(source).toContainText('First claim');
  await expect(source).toContainText('Answer');
  expect(errors).toEqual([]);
});
