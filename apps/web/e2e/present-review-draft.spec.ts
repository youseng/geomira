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

test('a valid draft remains unapplied while choosing and presenting a lesson', async ({ page }) => {
  const start = new Date();
  await page.clock.install({ time: start });
  const errors = await prepareBoard(page, 'A=(0,0)');
  const area = await textArea(page);
  await page.clock.pauseAt(new Date(start.getTime() + 60000));
  const draft = 'B=(2,4)';
  await area.fill(draft);
  await boardButton(page, 'Contest Problems').click();
  const examples = page.getByRole('dialog', { name: 'Examples' });
  await examples.getByLabel('Collection', { exact: true }).selectOption({ label: 'Lessons' });
  await page.clock.fastForward(800);
  await examples.getByRole('button', { name: 'Present', exact: true }).click();
  const warning = page.getByRole('dialog', { name: 'Unapplied text' });
  await expect(warning).toContainText('selected example');
  await warning.getByRole('button', { name: 'Present' }).click();
  await expect(canvas(page)).toBeVisible();
  await closeBoard(page);
  await page.clock.fastForward(1000);
  await expect(area).toHaveValue(draft);
  await expect(page.locator('.document-draft')).toHaveAttribute('data-active', 'true');
  expect(errors).toEqual([]);
});

test('releasing a press away from Present lets the normal timer run again', async ({ page }) => {
  const start = new Date();
  await page.clock.install({ time: start });
  const errors = await prepareBoard(page, 'A=(0,0)');
  const area = await textArea(page);
  await page.clock.pauseAt(new Date(start.getTime() + 60000));
  const button = await boardButton(page, 'Present').boundingBox();
  if (!button) throw new Error('Missing Present control');
  await area.fill('B=(2,4)');
  await page.mouse.move(button.x + button.width / 2, button.y + button.height / 2);
  await page.mouse.down();
  await page.clock.fastForward(800);
  const draft = page.locator('.document-draft');
  await expect(draft).toHaveAttribute('data-active', 'true');
  await page.mouse.move(3, 200);
  await page.mouse.up();
  await page.clock.fastForward(800);
  await expect(draft).toHaveAttribute('data-active', 'false');
  await expect(canvas(page)).toHaveCount(0);
  expect(errors).toEqual([]);
});
