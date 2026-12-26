import { expect, test, type Page } from '@playwright/test';
import {
  boardButton,
  boardPixel,
  boardPoint,
  canvas,
  closeBoard,
  showBoard,
} from './present-helpers';

const source = `@view one [layers=main] [viewport=0,0,40]
A = (-2,0) [color=blue]
B = (2,0) [color=blue]`;

async function checkTouchTargets(page: Page) {
  for (const name of [
    'Move',
    'Pen',
    'Laser',
    'Focus',
    'Red pen',
    'Blue pen',
    'Green pen',
    'Undo drawing',
  ]) {
    const button = boardButton(page, name);
    await expect(button).toBeInViewport({ ratio: 1 });
    const r = await button.boundingBox();
    expect(r?.width).toBeGreaterThanOrEqual(44);
    expect(r?.height).toBeGreaterThanOrEqual(44);
  }
}

test('a phone offers the teaching tools, pen colours and undo in its single menu', async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: 'reduce', colorScheme: 'light' });
  const errors = await showBoard(page, source);
  const menu = boardButton(page, 'Board menu');
  const pen = boardButton(page, 'Pen');
  await expect(pen).toHaveCount(0);
  await menu.tap();
  await pen.tap();
  await expect(pen).toHaveCount(0);
  await menu.tap();
  await checkTouchTargets(page);
  await boardButton(page, 'Blue pen').tap();
  const client = await page.context().newCDPSession(page);
  const touch = async (
    type: 'touchStart' | 'touchMove' | 'touchEnd' | 'touchCancel',
    xs: number[],
  ) => {
    const touchPoints = xs.map((x, i) => ({ x, y: 252, id: i + 1 }));
    await client.send('Input.dispatchTouchEvent', { type, touchPoints });
  };
  const pixel = () => expect.poll(() => boardPixel(page, 0, 2));
  await touch('touchStart', [95]);
  await touch('touchMove', [295]);
  await pixel().toEqual([33, 93, 204]);
  await touch('touchStart', [295, 155]);
  await touch('touchEnd', []);
  await pixel().toEqual([251, 251, 248]);
  await expect(boardButton(page, 'Reset')).toBeDisabled();
  await touch('touchStart', [95]);
  await touch('touchMove', [295]);
  await touch('touchEnd', []);
  await pixel().toEqual([33, 93, 204]);
  // The first tap after a fast stroke must reach the menu even on a touch browser.
  await menu.tap();
  await expect(menu).toHaveAttribute('aria-expanded', 'true');
  await boardButton(page, 'Undo drawing').tap();
  await pixel().toEqual([251, 251, 248]);
  await menu.tap();
  await boardButton(page, 'Focus').tap();
  const a = await boardPoint(page, -2, 0);
  await page.touchscreen.tap(a.x, a.y);
  const blue = [31, 111, 209];
  await expect.poll(() => boardPixel(page, -2, 0)).toEqual(blue);
  await expect.poll(() => boardPixel(page, 2, 0)).not.toEqual(blue);
  await page.touchscreen.tap(a.x, a.y);
  await expect.poll(() => boardPixel(page, 2, 0)).toEqual(blue);
  await closeBoard(page);
  expect(errors).toEqual([]);
});

test('a stylus and a finger leave no Laser dot on hover, lift, cancellation, blur or blank', async ({
  page,
}) => {
  const errors = await showBoard(page, source);
  await boardButton(page, 'Board menu').tap();
  await boardButton(page, 'Laser').tap();
  const dot = page.locator('.present-laser circle');
  const client = await page.context().newCDPSession(page);
  const finger = { x: 135, y: 332, id: 3 };
  for (const type of ['touchEnd', 'touchCancel'] as const) {
    await client.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [finger] });
    await expect(dot).toBeVisible();
    await client.send('Input.dispatchTouchEvent', { type, touchPoints: [] });
    await expect(dot).toHaveCount(0);
  }
  const stylus = (type: 'mouseMoved' | 'mousePressed' | 'mouseReleased', buttons: number) =>
    client.send('Input.dispatchMouseEvent', {
      type,
      pointerType: 'pen',
      button: 'left',
      buttons,
      x: 135,
      y: 332,
    });
  await stylus('mouseMoved', 0);
  await expect(dot).toHaveCount(0);
  await stylus('mousePressed', 1);
  await expect(dot).toBeVisible();
  await stylus('mouseReleased', 0);
  await expect(dot).toHaveCount(0);
  await stylus('mousePressed', 1);
  await expect(dot).toBeVisible();
  await page.evaluate(() => window.dispatchEvent(new Event('blur')));
  await expect(dot).toHaveCount(0);
  await stylus('mouseReleased', 0);
  await stylus('mousePressed', 1);
  await expect(dot).toBeVisible();
  await page.keyboard.press('.');
  await expect(canvas(page)).toHaveCount(0);
  await page.keyboard.press('.');
  await stylus('mouseReleased', 0);
  await expect(dot).toHaveCount(0);
  await expect(boardButton(page, 'Reset')).toBeDisabled();
  await closeBoard(page);
  expect(errors).toEqual([]);
});
