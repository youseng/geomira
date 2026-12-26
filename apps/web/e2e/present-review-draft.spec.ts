import { expect, test } from '@playwright/test';
import { textArea } from './helpers';
import { boardButton, canvas, closeBoard, prepareBoard } from './present-helpers';

test('a press that spans the draft deadline still presents the last applied question', async ({
  page,
}) => {
  const start = new Date();
  await page.clock.install({ time: start });
  const errors = await prepareBoard(page, '@view ask [layers=main] [ask="Which line?"]\nA=(0,0)');
  const area = await textArea(page);
  const draft = (await area.inputValue()).replace('Which line?', 'The perpendicular bisector.');
  const button = await boardButton(page, 'Present').boundingBox();
  if (!button) throw new Error('Missing Present control');
  await page.clock.pauseAt(new Date(start.getTime() + 60000));
  await area.fill(draft);
  await page.clock.fastForward(420);
  await page.mouse.move(button.x + button.width / 2, button.y + button.height / 2);
  await page.mouse.down();
  await page.clock.fastForward(150);
  await page.mouse.up();
  const warning = page.getByRole('dialog', { name: 'Unapplied text' });
  await expect(warning).toContainText('last valid figure');
  await warning.getByRole('button', { name: 'Present' }).click();
  await expect(canvas(page)).toBeVisible();
  await expect(page.getByText('Which line?')).toBeVisible();
  await expect(page.locator('body')).not.toContainText('perpendicular bisector');
  await closeBoard(page);
  await page.clock.fastForward(600);
  await expect(area).toHaveValue(draft);
  await expect(page.locator('.document-draft')).toHaveAttribute('data-active', 'true');
  expect(errors).toEqual([]);
});
