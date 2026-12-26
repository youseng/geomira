import { readFileSync } from 'node:fs';
import { expect, test } from '@playwright/test';
import { boardButton, canvas, showBoard } from './present-helpers';
import { openProjector } from './projector-helpers';
import { pinSceneFont } from './scene-font';

const reflection = readFileSync(
  new URL('../../../examples/lessons/lesson-01-reflection.geo', import.meta.url),
  'utf8',
);

test('Present screenshot baseline with private notes, preview and live audience', async ({
  page,
}, info) => {
  await page.emulateMedia({ colorScheme: 'light', reducedMotion: 'reduce' });
  const fontReady = await pinSceneFont(page);
  const errors = await showBoard(page, reflection);
  await fontReady();
  const audience = await openProjector(page);
  await boardButton(page, 'Next').click();
  await boardButton(page, 'Next').click();
  await expect(
    audience.getByText('Why? Which angles does the reflection make equal?', { exact: true }),
  ).toBeVisible();
  await expect(canvas(page)).toBeVisible();
  await expect(page.getByText(/B and C stay put/u)).toBeVisible();
  await expect(page.getByRole('img', { name: 'Next view' })).toBeVisible();
  const timer = page.getByRole('timer');
  await expect(timer).toBeVisible();
  await page.mouse.move(1, 1);
  const clock = { mask: [timer], maskColor: '#e0e5eb' };
  await info.attach('present-coach native viewport', {
    body: await page.screenshot({ animations: 'disabled', ...clock }),
    contentType: 'image/png',
  });
  await expect(page).toHaveScreenshot('present-coach.png', { ...clock, maxDiffPixelRatio: 0.005 });
  expect(errors).toEqual([]);
});
