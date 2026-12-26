import { expect, test } from '@playwright/test';
import { textArea } from './helpers';
import { boardButton, closeBoard, prepareBoard } from './present-helpers';

test('the phone View trigger protects a draft from the start of a press', async ({ page }) => {
  const start = new Date();
  await page.clock.install({ time: start });
  const errors = await prepareBoard(page, '@view ask [layers=main] [ask="Which line?"]\nA=(0,0)');
  const area = await textArea(page);
  const draft = (await area.inputValue()).replace('Which line?', 'A draft answer.');
  const button = await boardButton(page, 'View').boundingBox();
  if (!button) throw new Error('Missing View control');
  await page.clock.pauseAt(new Date(start.getTime() + 60000));
  await area.fill(draft);
  await page.clock.fastForward(420);
  await page.mouse.move(button.x + button.width / 2, button.y + button.height / 2);
  await page.mouse.down();
  await page.clock.fastForward(150);
  await page.mouse.up();
  await page.clock.fastForward(800);
  await boardButton(page, 'Present').tap();
  const warning = page.getByRole('dialog', { name: 'Unapplied text' });
  await expect(warning).toContainText('last valid figure');
  await warning.getByRole('button', { name: 'Present' }).tap();
  await expect(page.getByText('Which line?')).toBeVisible();
  await closeBoard(page);
  await expect(area).toHaveValue(draft);
  expect(errors).toEqual([]);
});
