import { expect, test } from '@playwright/test';

test('a contest link stays in view when the earlier screenshots arrive late', async ({ page }) => {
  let release: () => void = () => undefined;
  const gate = new Promise<void>((resolve) => {
    release = resolve;
  });
  await page.route('**/*.png', async (route) => {
    await gate;
    await route.continue();
  });
  try {
    await page.goto('./docs/archive.html#problem-isl-2008-g3', { waitUntil: 'domcontentloaded' });
    const row = page.locator('#problem-isl-2008-g3');
    await expect(row).toBeInViewport();
    const shots = page.locator('main figure img');
    const heights = () =>
      shots.evaluateAll((images) => images.map((i) => i.getBoundingClientRect().height));
    const before = await heights();
    release();
    await shots.evaluateAll(async (images) => {
      for (const img of images) {
        if (!(img instanceof HTMLImageElement)) throw new Error('Expected a screenshot');
        img.loading = 'eager';
        await img.decode();
      }
    });
    const after = await heights();
    expect(before.length).toBeGreaterThan(0);
    expect(after).toHaveLength(before.length);
    for (const [i, h] of before.entries()) {
      expect(h).toBeGreaterThan(0);
      expect(Math.abs(h - (after[i] ?? 0))).toBeLessThan(4);
    }
    await expect(row).toBeInViewport();
  } finally {
    release();
  }
});
