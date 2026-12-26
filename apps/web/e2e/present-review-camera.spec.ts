import { expect, test } from '@playwright/test';
import { boardPoint, canvas, closeBoard, showBoard } from './present-helpers';
import { confirmProjector, startProjector } from './projector-helpers';

test('zooming out on the coach screen also zooms out on a wider projector', async ({ page }) => {
  await page.setViewportSize({ width: 1024, height: 768 });
  await page.emulateMedia({ reducedMotion: 'reduce' });
  const errors = await showBoard(page);
  const audience = await startProjector(page);
  await audience.setViewportSize({ width: 1280, height: 720 });
  await confirmProjector(page, audience);
  await expect(canvas(audience)).toHaveAttribute('data-scale', '1.6');
  const local = async () => Number(await canvas(page).getAttribute('data-zoom'));
  const projected = async () => Number(await canvas(audience).getAttribute('data-zoom'));
  const before = await local();
  const initial = await projected();
  await page.mouse.move(358, 384);
  await page.mouse.wheel(0, 48);
  await expect.poll(local).toBeLessThan(before);
  await expect.poll(projected).not.toBe(initial);
  expect.soft(await projected()).toBeLessThan(initial);
  expect.soft((await boardPoint(audience, -3.7, 13.8)).y).toBeGreaterThan(0);
  await closeBoard(page);
  expect(errors).toEqual([]);
});
