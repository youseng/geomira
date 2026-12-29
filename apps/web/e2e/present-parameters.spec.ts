import { expect, test } from '@playwright/test';
import { openApp, tab, text } from './helpers';
import { boardButton, canvas, closeBoard, prepareBoard, showBoard } from './present-helpers';
import { openProjector } from './projector-helpers';

const example = '@version 1\nt=param(0,1,1/3)\nA=(t,0)\nB=(1,0)';
test('the parameter field keeps exact values while a slider drag takes one undo', async ({
  page,
}) => {
  const errors = await prepareBoard(page, example);
  await tab(page, 'Objects');
  const field = page.getByRole('textbox', { name: 'Value of t' });
  await expect(field).toHaveValue('1/3');
  await field.fill('3/2');
  await field.press('Enter');
  await expect(field).toHaveAttribute('aria-invalid', 'true');
  await field.fill('1/7');
  await field.press('Enter');
  const slider = page.getByRole('slider', { name: 'Parameter t' });
  const box = await slider.boundingBox();
  if (!box) throw new Error('Missing slider');
  await page.mouse.move(box.x + box.width / 4, box.y + box.height / 2);
  await page.mouse.down();
  await page.mouse.move(box.x + box.width * 0.8, box.y + box.height / 2, { steps: 9 });
  await page.mouse.up();
  await expect(field).not.toHaveValue('1/7');
  await boardButton(page, 'Undo').click();
  await expect(field).toHaveValue('1/7');
  await boardButton(page, 'Reset t').click();
  await expect(field).toHaveValue('1/3');
  expect(await text(page)).toContain('1/3');
  expect(errors).toEqual([]);
});

test('typing decimals and moving a slider in Present keeps values temporary and keys local', async ({
  page,
}) => {
  const errors = await showBoard(page, example);
  const menu = boardButton(page, 'Board menu');
  await menu.click();
  const field = page.getByRole('textbox', { name: 'Value of t' });
  await field.selectText();
  await field.pressSequentially('0.4');
  await field.press('Enter');
  await expect(field).toHaveValue('0.4');
  await page.getByRole('slider', { name: 'Parameter t' }).press('End');
  await expect(field).toHaveValue('1');
  await menu.click();
  await boardButton(page, 'Reset').click();
  await menu.click();
  await expect(field).toHaveValue('1/3');
  await field.fill('2/7');
  await field.press('Enter');
  await menu.click();
  await closeBoard(page);
  expect(await text(page)).toContain('1/3');
  expect(errors).toEqual([]);
});

test('EGMO teacher sees missing intersections and controls, audience receives neither', async ({
  page,
}) => {
  const errors = await openApp(page, './index.html#examples/walk-egmo-2017-p1');
  const modal = page.getByRole('dialog', { name: 'Examples' });
  await modal.getByRole('button', { name: 'Present', exact: true }).click();
  await expect(canvas(page)).toBeVisible();
  const audience = await openProjector(page);
  await page.keyboard.press('End');
  await boardButton(page, 'Board menu').click();
  const field = page.getByRole('textbox', { name: 'Value of θ' });
  await field.fill('45');
  await field.press('Enter');
  await expect(page.locator('.private-panel')).toContainText('5 unavailable');
  await expect(page.locator('.private-panel')).toContainText('outside the segment');
  await expect(audience.locator('body')).not.toContainText('outside the segment');
  await expect(audience.locator('input')).toHaveCount(0);
  await boardButton(page, 'Reset θ').click();
  await expect(field).toHaveValue('15');
  await expect(page.locator('.private-panel')).not.toContainText('5 unavailable');
  expect(errors).toEqual([]);
});
