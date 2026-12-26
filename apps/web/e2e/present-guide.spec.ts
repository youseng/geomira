import { readFileSync } from 'node:fs';
import { expect, test } from '@playwright/test';
import { boardButton, closeBoard, dragBoard, showBoard } from './present-helpers';

test('the example in the Present guide opens on the question and keeps B through its reveal', async ({
  page,
}) => {
  const guide = readFileSync(new URL('../../../docs/present.md', import.meta.url), 'utf8');
  const sample = guide.split('```text\n')[1]?.split('\n```')[0];
  if (!sample) throw new Error('Missing two-view example in the Present guide');
  await page.emulateMedia({ reducedMotion: 'reduce' });
  const errors = await showBoard(page, sample);
  const prompt = page.getByText('Which point on AB is equally far from A and B?', { exact: true });
  const count = page.getByRole('combobox', { name: 'View' });
  await expect(count).toHaveValue('0');
  await expect(prompt).toBeVisible();
  await dragBoard(page, [3, 0], [2, 0.5]);
  await expect(boardButton(page, 'Reset')).toBeEnabled();
  await page.keyboard.press('ArrowRight');
  await expect(count).toHaveValue('1');
  await expect(prompt).toBeVisible();
  await expect(boardButton(page, 'Reset')).toBeEnabled();
  await page.keyboard.press('r');
  await expect(count).toHaveValue('1');
  await expect(boardButton(page, 'Reset')).toBeDisabled();
  await closeBoard(page);
  expect(errors).toEqual([]);
});
