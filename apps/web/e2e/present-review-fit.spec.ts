import { expect, test } from '@playwright/test';
import { boardButton, boardPoint, canvas, closeBoard, showBoard } from './present-helpers';
import { confirmProjector, startProjector } from './projector-helpers';

test('Fit keeps A and its reflected orthocentre inside the projector as well as the laptop', async ({
  page,
}) => {
  await page.setViewportSize({ width: 1280, height: 720 });
  await page.emulateMedia({ reducedMotion: 'reduce' });
  const errors = await showBoard(page);
  const audience = await startProjector(page);
  await audience.setViewportSize({ width: 1280, height: 720 });
  await confirmProjector(page, audience);
  await expect(canvas(audience)).toHaveAttribute('data-scale', '1.6');
  const top = () => boardPoint(audience, -3.7, 13.8);
  const bottom = () => boardPoint(audience, -3.7, -(100 - 3.7 ** 2) / 13.8);
  expect((await top()).y).toBeGreaterThan(0);
  expect((await bottom()).y).toBeLessThan(720);
  await boardButton(page, 'Board menu').click();
  await boardButton(page, 'Fit').click();
  await expect(boardButton(page, 'Reset')).toBeEnabled();
  expect((await boardPoint(page, -3.7, 13.8)).y).toBeGreaterThan(0);
  expect.soft((await top()).y).toBeGreaterThan(0);
  expect.soft((await bottom()).y).toBeLessThan(720);
  await closeBoard(page);
  expect(errors).toEqual([]);
});
