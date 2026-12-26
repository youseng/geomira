import { expect, test } from '@playwright/test';
import {
  boardButton,
  boardPixel,
  boardPoint,
  closeBoard,
  dragBoard,
  showBoard,
} from './present-helpers';
import { openProjector } from './projector-helpers';

const markers = `@version 1
@view prediction [layers=main] [note="PRIVATE_markers"]
A=(-3,0) [color=blue]
B=(3,0) [color=blue]
C=(0,4)
s=segment(A,B)`;

test('the audience receives live pen strokes and laser positions in its own camera, including a freeze', async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: 'reduce', colorScheme: 'light' });
  const errors = await showBoard(page, markers);
  const audience = await openProjector(page);
  const pen = [199, 37, 55];
  const start = await boardPoint(page, -2, 2);
  const end = await boardPoint(page, 2, 2);
  await page.keyboard.press('p');
  await page.mouse.move(start.x, start.y);
  await page.mouse.down();
  await page.mouse.move(end.x, end.y, { steps: 4 });
  await expect.poll(() => boardPixel(audience, 0, 2)).toEqual(pen);
  await page.mouse.up();
  await boardButton(page, 'Freeze').click();
  await page.keyboard.press('Control+z');
  expect(await boardPixel(page, 0, 2)).not.toEqual(pen);
  expect(await boardPixel(audience, 0, 2)).toEqual(pen);
  await page.keyboard.press('l');
  await page.mouse.move(start.x, start.y);
  await expect(page.locator('.present-laser circle')).toBeVisible();
  const laser = audience.locator('.present-laser circle');
  await expect(laser).toHaveCount(0);
  await boardButton(page, 'Unfreeze').press('Enter');
  await expect(laser).toBeVisible();
  const point = await boardPoint(audience, -2, 2);
  const dot = await laser.boundingBox();
  if (!dot) throw new Error('Missing laser dot');
  expect(Math.abs(dot.x + dot.width / 2 - point.x)).toBeLessThan(2);
  expect(Math.abs(dot.y + dot.height / 2 - point.y)).toBeLessThan(2);
  expect(await boardPixel(audience, 0, 2)).not.toEqual(pen);
  await boardButton(page, 'Freeze').press('Enter');
  await page.mouse.move(end.x, end.y);
  await page.keyboard.press('v');
  await expect(page.locator('.present-laser')).toHaveCount(0);
  expect(await laser.boundingBox()).toEqual(dot);
  await boardButton(page, 'Unfreeze').click();
  await expect(laser).toHaveCount(0);
  await closeBoard(page);
  expect(errors).toEqual([]);
});

test('the projected comparison and focus stay in a frozen frame until the coach releases it', async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: 'reduce', colorScheme: 'light' });
  const errors = await showBoard(page, markers);
  const audience = await openProjector(page);
  const blue = [31, 111, 209];
  const paper = await boardPixel(audience, 0, 1);
  await boardButton(page, 'Board menu').click();
  await page.getByLabel('Ghost', { exact: true }).check();
  await boardButton(page, 'Board menu').click();
  await dragBoard(page, [-3, 0], [-3, 2]);
  await expect.poll(() => boardPixel(audience, -3, 2)).toEqual(blue);
  const ghost = await boardPixel(audience, 0, 0);
  expect(ghost).not.toEqual(paper);
  await page.keyboard.press('f');
  const a = await boardPoint(page, -3, 2);
  await page.mouse.click(a.x, a.y);
  expect(await boardPixel(audience, -3, 2)).toEqual(blue);
  const dim = await boardPixel(audience, 3, 0);
  expect(dim).not.toEqual(blue);
  expect(dim).not.toEqual(paper);
  const held = await boardPixel(audience, 0, 0);
  await boardButton(page, 'Freeze').click();
  await page.keyboard.press('r');
  await expect.poll(() => boardPixel(page, -3, 0)).toEqual(blue);
  expect(await boardPixel(audience, 3, 0)).toEqual(dim);
  expect(await boardPixel(audience, 0, 0)).toEqual(held);
  await boardButton(page, 'Unfreeze').click();
  await expect.poll(() => boardPixel(audience, -3, 0)).toEqual(blue);
  expect(await boardPixel(audience, 3, 0)).toEqual(blue);
  expect(await boardPixel(audience, 0, 1)).toEqual(paper);
  await closeBoard(page);
  expect(errors).toEqual([]);
});
