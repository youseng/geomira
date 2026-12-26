import { expect, test } from '@playwright/test';
import { tab, text, openApp, selectExample } from './helpers';
import { boardButton, closeBoard, prepareBoard, present } from './present-helpers';

test('Present starts on the chosen question when two views share the same drawing', async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  const errors = await prepareBoard(page);
  await tab(page, 'Layers');
  const row = boardButton(page, 'Show view askReflection');
  await row.click();
  const question = page.getByRole('textbox', { name: 'Question', exact: true });
  const note = page.getByRole('textbox', { name: 'Private note', exact: true });
  const ask = 'What stays the same when H moves?';
  await question.fill(ask);
  await note.fill('ReadThisOnlyOnMyScreen');
  await present(page);
  const count = page.getByRole('combobox', { name: 'View', exact: true });
  const prompt = page.getByText(ask, { exact: true });
  await expect(count).toHaveValue('2');
  await expect(prompt).toBeVisible();
  await expect(page.locator('body')).not.toContainText('ReadThisOnlyOnMyScreen');

  await page.keyboard.press('ArrowLeft');
  await expect(count).toHaveValue('1');
  await expect(page.getByText('Where does H′ lie as A moves?', { exact: true })).toBeVisible();
  await page.keyboard.press('ArrowRight');
  await page.keyboard.press('ArrowRight');
  await expect(count).toHaveValue('3');
  await expect(prompt).toBeVisible();
  await closeBoard(page);

  await expect(row).toHaveAttribute('aria-expanded', 'true');
  await expect(note).toHaveValue('ReadThisOnlyOnMyScreen');
  await expect(question).toHaveValue(ask);
  await boardButton(page, 'Undo').click();
  const after = await text(page);
  expect(after).toContain('[note="PRIVATE_askReflection"]');
  expect(after).toContain('[ask="' + ask + '"]');
  expect(after).not.toContain('ReadThisOnlyOnMyScreen');
  expect(errors).toEqual([]);
});

test('adding Present keeps a typical document title readable on a classroom laptop', async ({
  page,
}) => {
  await page.setViewportSize({ width: 1280, height: 720 });
  const errors = await openApp(page);
  await selectExample(page, 'nine-point-circle');
  const bar = page.getByRole('banner');
  await expect(bar.getByRole('button', { name: 'Present', exact: true })).toBeInViewport();
  const title = bar.locator('.document-name');
  await expect(title).toHaveText('Nine-point circle');
  await page.evaluate(() => document.fonts.ready);
  expect(await title.evaluate((node) => node.scrollWidth - node.clientWidth)).toBeLessThanOrEqual(
    1,
  );
  expect(errors).toEqual([]);
});
