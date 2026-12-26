import { expect, test } from '@playwright/test';
import { showBoard } from './present-helpers';

test('a short two-line question with a fraction keeps the board type size', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 720 });
  const ask = 'Which ratio?\nCompare $$\\frac{AB}{AC}$$.';
  const errors = await showBoard(
    page,
    `@view ask [layers=main] [ask=${JSON.stringify(ask)}]
A=(0,0)
B=(3,0)
C=(0,4)`,
  );
  const question = page.getByRole('main', { name: 'Presentation board' }).getByRole('status');
  await expect(question.locator('math mfrac')).toBeVisible();
  await page.evaluate(() => document.fonts.ready.then(() => undefined));
  await expect(question).toHaveCSS('font-size', '32px');
  expect(errors).toEqual([]);
});
