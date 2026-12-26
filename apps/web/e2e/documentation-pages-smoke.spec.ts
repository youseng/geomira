import { expect, test } from '@playwright/test';

/** Exercise the public paths under the deployed Pages base URL, without test-only hooks. */
test('documentation search reaches the contest archive and the built-in lessons', async ({
  page,
}) => {
  const errors: string[] = [];
  page.on('pageerror', (e) => errors.push(e.message));
  await page.goto('./docs/');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Geomira documentation');
  await page.getByRole('button', { name: 'Search documentation' }).click();
  await page.getByRole('searchbox').fill('IGO 2025 E1');
  await page.getByRole('dialog').locator('a[href="archive.html#problem-igo-2025-e1"]').click();
  const problem = page.locator('#problem-igo-2025-e1');
  await expect(problem).toBeInViewport();
  const preview = page.waitForEvent('popup');
  await problem.click();
  const editor = await preview;
  editor.on('pageerror', (e) => errors.push(e.message));
  const dialog = editor.getByRole('dialog', { name: 'Examples' });
  await expect(
    dialog.getByRole('img', { name: 'Preview of IGO 2025 Elementary P1' }),
  ).toBeVisible();
  await dialog.getByRole('button', { name: 'Statement', exact: true }).click();
  await expect(dialog.getByRole('article')).toContainText('Isfahan');
  await dialog.getByLabel('Collection', { exact: true }).selectOption('lesson');
  await dialog.getByLabel('Lesson series', { exact: true }).selectOption('lesson-core');
  await expect(dialog.getByRole('listbox').getByRole('option')).toHaveCount(6);
  await dialog.getByRole('button', { name: 'Present', exact: true }).click();
  await expect(editor.getByRole('status')).toHaveText('Where does H′ lie as A moves?');
  expect(errors).toEqual([]);
  await editor.close();
});
