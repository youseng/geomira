import { expect, test } from '@playwright/test';
import { canvas, showBoard } from './present-helpers';
import { pinSceneFont } from './scene-font';

// Capture the open question and the reveal on both classroom and touch layouts.
// Each test starts in a fresh context so page and board preferences cannot leak.
for (const scheme of ['light', 'dark'] as const) {
  test(`Present screenshot baseline on ${scheme} paper`, async ({ page }, info) => {
    await page.emulateMedia({ colorScheme: scheme, reducedMotion: 'reduce' });
    const fontReady = await pinSceneFont(page);
    const errors = await showBoard(page);
    await fontReady();
    for (let i = 0; i < (scheme === 'light' ? 2 : 3); i += 1)
      await page.keyboard.press('ArrowRight');
    await expect(
      page.getByText('Why? Which angles does the reflection make equal?', { exact: true }),
    ).toBeVisible();
    await expect(canvas(page)).toBeVisible();
    await page.mouse.move(1, 1);
    const name = `present-${scheme}`;
    await info.attach(`${name} native viewport`, {
      body: await page.screenshot({ animations: 'disabled' }),
      contentType: 'image/png',
    });
    await expect(page).toHaveScreenshot(`${name}.png`, { maxDiffPixelRatio: 0.005 });
    expect(errors).toEqual([]);
  });
}
