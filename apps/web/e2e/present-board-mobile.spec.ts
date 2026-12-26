import { expect, test } from '@playwright/test';
import { textArea } from './helpers';
import {
  boardButton,
  boardPixel,
  boardPoint,
  canvas,
  closeBoard,
  prepareBoard,
  showBoard,
} from './present-helpers';

test('one phone pill navigates, opens the tool choices, blanks the board and returns safely', async ({
  page,
}) => {
  const errors = await prepareBoard(page);
  await expect(boardButton(page, 'Present')).toHaveCount(0);
  await boardButton(page, 'View').tap();
  await boardButton(page, 'Present').tap();
  await expect(canvas(page)).toBeVisible();
  await expect(boardButton(page, 'Move')).toHaveCount(0);
  await boardButton(page, 'Next').tap();
  await expect(page.getByRole('combobox', { name: 'View', exact: true })).toHaveValue('1');
  await page.keyboard.press('Space');
  await expect(page.getByText('Why? Which angles does the reflection make equal?')).toBeVisible();
  await boardButton(page, 'Board menu').tap();
  await boardButton(page, 'Move').tap();
  await expect(page.getByRole('main', { name: 'Presentation board' })).toBeFocused();
  await boardButton(page, 'Board menu').tap();
  await boardButton(page, 'Exit').tap();
  await expect(page.locator('body')).not.toContainText('PRIVATE_');
  await boardButton(page, 'Back to the board').tap();
  await closeBoard(page);
  await expect(boardButton(page, 'View')).toBeFocused();
  expect(errors).toEqual([]);
});

test('a two-contact pinch, finger drag and pen all land on the scaled drawing', async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  const errors = await showBoard(page);
  const controller = await page.context().newCDPSession(page);
  const zoom = async () => Number(await canvas(page).getAttribute('data-zoom'));
  const start = await zoom();
  await controller.send('Input.dispatchTouchEvent', {
    type: 'touchStart',
    touchPoints: [
      { id: 1, x: 155, y: 332 },
      { id: 2, x: 235, y: 332 },
    ],
  });
  await controller.send('Input.dispatchTouchEvent', {
    type: 'touchMove',
    touchPoints: [
      { id: 1, x: 115, y: 332 },
      { id: 2, x: 275, y: 332 },
    ],
  });
  await controller.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
  await expect.poll(zoom).toBeCloseTo(2 * start);
  await page.keyboard.press('0');
  await expect.poll(zoom).toBeCloseTo(start);
  const a = await boardPoint(page, -3.7, 13.8);
  const b = await boardPoint(page, -2, 12);
  for (const type of ['touchStart', 'touchMove', 'touchEnd'] as const)
    await controller.send('Input.dispatchTouchEvent', {
      type,
      touchPoints: type === 'touchEnd' ? [] : [{ id: 3, ...(type === 'touchStart' ? a : b) }],
    });
  await expect.poll(() => boardPixel(page, -2, 12)).toEqual([31, 111, 209]);
  await boardButton(page, 'Reset').tap();
  await expect.poll(() => boardPixel(page, -3.7, 13.8)).toEqual([31, 111, 209]);
  for (const type of ['mousePressed', 'mouseMoved', 'mouseReleased'] as const)
    await controller.send('Input.dispatchMouseEvent', {
      type,
      pointerType: 'pen',
      button: 'left',
      buttons: type === 'mouseReleased' ? 0 : 1,
      ...(type === 'mousePressed' ? a : b),
    });
  await expect.poll(() => boardPixel(page, -2, 12)).toEqual([31, 111, 209]);
  await page.keyboard.press('r');
  await expect(boardButton(page, 'Reset')).toBeDisabled();
  await closeBoard(page);
  expect(errors).toEqual([]);
});

test('opening the phone View menu holds a valid draft until Present takes over', async ({
  page,
}) => {
  const start = new Date();
  await page.clock.install({ time: start });
  const errors = await prepareBoard(page);
  const area = await textArea(page);
  await page.clock.pauseAt(new Date(start.getTime() + 60000));
  const draft = (await area.inputValue()).replace(
    'Where does H′ lie as A moves?',
    'Draft question',
  );
  await area.fill(draft);
  await boardButton(page, 'View').tap();
  await page.clock.fastForward(800);
  await boardButton(page, 'Present').tap();
  await page
    .getByRole('dialog', { name: 'Unapplied text' })
    .getByRole('button', { name: 'Present' })
    .tap();
  await expect(page.getByText('Where does H′ lie as A moves?')).toBeVisible();
  await closeBoard(page);
  await page.clock.fastForward(800);
  await expect(area).toHaveValue(draft);
  await expect(page.locator('.document-draft')).toHaveAttribute('data-active', 'true');
  expect(errors).toEqual([]);
});
