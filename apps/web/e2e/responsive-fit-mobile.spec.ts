import { expect, test, type Page } from '@playwright/test';
import { command, openApp } from './helpers';

async function drawing(page: Page, width: number, height: number) {
  await page.setViewportSize({ width, height });
  const errors = await openApp(page);
  await command(page, 'A=(-1,3); B=(-3,-1); C=(3,-1); w=circumcircle(ABC)');
  await page.getByRole('button', { name: 'Fit', exact: true }).tap();
  return errors;
}

// The circle through these three points is centered at the origin, radius sqrt(10).
function camera(page: Page) {
  return page.getByLabel('Geometry canvas').evaluate((canvas) => {
    const zoom = Number(canvas.getAttribute('data-zoom'));
    const { width, height } = canvas.getBoundingClientRect();
    const visible = 2 * Math.sqrt(10) * zoom <= Math.min(width, height);
    return { zoom, width, height, visible };
  });
}

test('a phone Fit survives rotation into a wide layout and respects a later manual zoom', async ({
  page,
}) => {
  const errors = await drawing(page, 390, 844);
  const portrait = await camera(page);
  expect(portrait.visible).toBe(true);
  await page.setViewportSize({ width: 844, height: 390 });
  await expect.poll(async () => (await camera(page)).height).toBeLessThan(portrait.height);
  await expect.poll(async () => (await camera(page)).visible).toBe(true);
  await page.setViewportSize({ width: 390, height: 844 });
  await expect.poll(() => camera(page)).toEqual(portrait);

  await page.getByRole('button', { name: 'Zoom in', exact: true }).tap();
  const manual = await camera(page);
  expect(manual.zoom).toBeGreaterThan(portrait.zoom);
  await page.setViewportSize({ width: 844, height: 390 });
  await expect.poll(async () => (await camera(page)).height).toBeLessThan(portrait.height);
  await expect.poll(async () => (await camera(page)).zoom).toBe(manual.zoom);
  expect(errors).toEqual([]);
});

test('a fitted diagram stays in view when a tablet panel takes half the canvas', async ({
  page,
}) => {
  const errors = await drawing(page, 820, 1180);
  const full = await camera(page);
  await page.getByRole('button', { name: 'Figure panels', exact: true }).tap();
  await expect.poll(async () => (await camera(page)).width).toBeLessThan(full.width);
  await expect.poll(async () => (await camera(page)).visible).toBe(true);
  await page.getByRole('button', { name: 'Hide panels', exact: true }).tap();
  await expect.poll(() => camera(page)).toEqual(full);
  expect(errors).toEqual([]);
});
