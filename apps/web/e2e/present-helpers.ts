import { readFileSync } from 'node:fs';
import { expect, type Page } from '@playwright/test';
import { openApp, textArea } from './helpers';

export const sixViews = readFileSync(
  new URL('./fixtures/present-six.geo', import.meta.url),
  'utf8',
);

export const boardButton = (page: Page, name: string) =>
  page.getByRole('button', { name, exact: true });

export const canvas = (page: Page) => page.getByLabel('Presentation figure', { exact: true });

export async function present(page: Page) {
  if ((page.viewportSize()?.width ?? 1280) <= 760) await boardButton(page, 'View').click();
  await boardButton(page, 'Present').click();
}

export async function prepareBoard(page: Page, source = sixViews) {
  const errors = await openApp(page, './index.html');
  const area = await textArea(page);
  await area.fill(source);
  await area.press('Control+Enter');
  await expect(page.locator('.document-draft')).toHaveAttribute('data-active', 'false');
  return errors;
}

export async function showBoard(page: Page, source = sixViews) {
  const errors = await prepareBoard(page, source);
  await present(page);
  await expect(canvas(page)).toBeVisible();
  await expect(canvas(page)).toHaveAttribute('data-zoom', /[1-9]/u);
  return errors;
}

export async function closeBoard(page: Page) {
  await boardButton(page, 'Board menu').click();
  await boardButton(page, 'Exit').click();
  await expect(canvas(page)).toHaveCount(0);
  await boardButton(page, 'Return to editor').click();
  await expect(page.getByLabel('Geometry canvas')).toBeVisible();
}

/** The board publishes the CSS-pixel zoom, already multiplied by its logical scale. */
export async function boardPoint(page: Page, x: number, y: number) {
  return canvas(page).evaluate(
    (element, [wx, wy]: [number, number]) => {
      const r = element.getBoundingClientRect();
      const zoom = Number(element.getAttribute('data-zoom'));
      return {
        x: r.x + r.width / 2 + (wx - Number(element.getAttribute('data-cx'))) * zoom,
        y: r.y + r.height / 2 - (wy - Number(element.getAttribute('data-cy'))) * zoom,
      };
    },
    [x, y] as [number, number],
  );
}

export async function dragBoard(
  page: Page,
  from: readonly [number, number],
  to: readonly [number, number],
) {
  const a = await boardPoint(page, ...from);
  const b = await boardPoint(page, ...to);
  await page.mouse.move(a.x, a.y);
  await page.mouse.down();
  await page.mouse.move(b.x, b.y, { steps: 8 });
  await page.mouse.up();
}

/** Colour at a world point, sampled from the actual board raster at any pixel ratio. */
export async function boardPixel(page: Page, x: number, y: number) {
  const p = await boardPoint(page, x, y);
  return canvas(page).evaluate((c: HTMLCanvasElement, point) => {
    const r = c.getBoundingClientRect();
    const data = c
      .getContext('2d')
      ?.getImageData(
        Math.floor(((point.x - r.x) * c.width) / r.width),
        Math.floor(((point.y - r.y) * c.height) / r.height),
        1,
        1,
      ).data;
    return Array.from(data ?? []).slice(0, 3);
  }, p);
}
