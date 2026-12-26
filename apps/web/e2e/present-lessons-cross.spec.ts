import { expect, test, type Page } from '@playwright/test';
import { command, openApp, textArea } from './helpers';
import { boardButton, boardPixel, canvas, closeBoard, dragBoard } from './present-helpers';

async function lessons(page: Page) {
  await boardButton(page, 'Contest Problems').click();
  const dialog = page.getByRole('dialog', { name: 'Examples' });
  const present = dialog.getByRole('button', { name: 'Present', exact: true });
  await expect(present).toHaveCount(0);
  const collection = dialog.getByLabel('Collection', { exact: true });
  await expect(collection.locator('option', { hasText: 'Lessons' })).toHaveCount(1);
  await collection.selectOption({ label: 'Lessons' });
  const choices = dialog.getByRole('listbox').getByRole('option');
  await expect(choices.and(page.locator('[id^="lesson-"]'))).toHaveCount(6);
  await dialog.getByLabel('Lesson series', { exact: true }).selectOption('lesson-core');
  await expect(choices).toHaveCount(6);
  await expect(choices.first()).toHaveAccessibleName(/Reflection of the orthocentre.*Lesson/u);
  await expect(dialog.getByLabel('Year', { exact: true })).toBeDisabled();
  await expect(present).toBeEnabled();
  return { dialog, choices, present };
}

test('Present from Examples keeps the open drawing and undo history through a rehearsal', async ({
  page,
}) => {
  await page.emulateMedia({ colorScheme: 'light', reducedMotion: 'reduce' });
  const errors = await openApp(page, './index.html');
  await command(page, 'Z=(2,4)');
  const area = await textArea(page);
  const before = await area.inputValue();
  await command(page, 'Y=(1,5)');
  const mine = await area.inputValue();
  const { dialog, present } = await lessons(page);
  await present.press('Enter');
  await expect(dialog).toHaveCount(0);
  await expect(canvas(page)).toBeVisible();
  await expect(page.getByRole('status')).toHaveText('Where does H′ lie as A moves?');
  await expect(page.locator('body')).not.toContainText(/Drag A|orthocentre|acute triangle/u);
  const blue = [31, 111, 209];
  await expect.poll(() => boardPixel(page, -3.7, 13.8)).toEqual(blue);
  await dragBoard(page, [-3.7, 13.8], [-2, 12]);
  for (let i = 0; i < 3; i++) await page.keyboard.press('ArrowRight');
  await expect(page.getByRole('combobox', { name: 'View' })).toHaveValue('3');
  await expect.poll(() => boardPixel(page, -2, 12)).toEqual(blue);
  await page.keyboard.press('r');
  await expect.poll(() => boardPixel(page, -3.7, 13.8)).toEqual(blue);
  await expect(page.getByRole('combobox', { name: 'View' })).toHaveValue('3');
  await closeBoard(page);
  await expect(boardButton(page, 'Contest Problems')).toBeFocused();
  await expect(area).toHaveValue(mine);
  await boardButton(page, 'Undo').click();
  await expect(area).toHaveValue(before);
  expect(errors).toEqual([]);
});

test('an unapplied draft stays with its own drawing when presenting a different example', async ({
  page,
}) => {
  const errors = await openApp(page, './index.html');
  const area = await textArea(page);
  const draft = 'Z = broken(';
  await area.fill(draft);
  const { choices, present } = await lessons(page);
  await choices.filter({ hasText: 'Simson line' }).click();
  await present.click();
  const warning = page.getByRole('dialog', { name: 'Unapplied text' });
  await expect(warning).toContainText('selected example');
  await warning.getByRole('button', { name: 'Present', exact: true }).click();
  await expect(page.getByRole('status')).toContainText('perpendiculars from P');
  await closeBoard(page);
  await expect(area).toHaveValue(draft);
  expect(errors).toEqual([]);
});
