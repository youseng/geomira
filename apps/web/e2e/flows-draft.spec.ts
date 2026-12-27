import { expect, test, type Page } from '@playwright/test';
import { toggleDiscovery } from './discovery-setting';
import { expectSavedFigure, openApp, screenOf, tab } from './helpers';

const drawing = [
  '@version 1',
  '@title "Finding the bisector"',
  'A = (-1, 6)',
  'B = (-5, 0)',
  'C = (5, 0)',
  'abc = polygon(A, B, C)',
  'P = on(segment(B, C), 3/5)',
  'X = foot(P, line(A, B))',
  'Y = foot(P, line(A, C))',
  'l = segment(A, P) [color=purple]',
  'm = segment(P, X) [color=teal]',
  'n = segment(P, Y) [color=teal]',
  'u = dist(P, X) [show]',
  'v = dist(P, Y) [show]',
  'claim perpendicular(m, n)',
].join('\n');

async function replaySeed(page: Page) {
  // Replay a reported result. Only choose the next search seed, leaving the real
  // worker to find the position and evaluate its claims.
  await page.evaluate(() => {
    const native = crypto.getRandomValues.bind(crypto);
    crypto.getRandomValues = <T extends ArrayBufferView>(values: T): T => {
      if (!(values instanceof Uint32Array && values.length === 1)) return native(values);
      Reflect.deleteProperty(crypto, 'getRandomValues');
      values[0] = 1522166120;
      return values;
    };
  });
}

async function fitDraft(page: Page) {
  await page.getByRole('button', { name: 'Fit', exact: true }).click();
  const board = await page.getByLabel('Geometry canvas').boundingBox();
  if (!board) throw new Error('Missing drawing');
  const c = await screenOf(page, 5.9, 1.4);
  expect(c.x).toBeLessThan(board.x + board.width);
  expect(c.x).toBeGreaterThan(board.x);
  expect(c.y).toBeLessThan(board.y + board.height);
  expect(c.y).toBeGreaterThan(board.y);
}

test('special positions show the draft verdict and measurements together, then restore the original', async ({
  page,
}) => {
  test.setTimeout(240_000);
  const errors = await openApp(page);
  await expectSavedFigure(page);
  await page.getByLabel('Open .geo file', { exact: true }).setInputFiles({
    name: 'bisector.geo',
    mimeType: 'text/plain',
    buffer: Buffer.from(drawing),
  });
  await expectSavedFigure(page, 'Finding the bisector');
  await toggleDiscovery(page, true);
  await tab(page, 'Objects');
  const values = page.locator('.measurement-value');
  const claim = page.locator('.object-claims');
  await expect(claim.locator('strong')).toHaveText('False');
  await expect(values).toHaveCount(2);
  const original = await values.allTextContents();
  const region = page.getByRole('region', { name: 'Discovery' });
  await replaySeed(page);
  await region.getByRole('button', { name: 'Special positions', exact: true }).click();
  const card = region
    .locator('.position')
    .filter({ hasText: /5\.9|59\s*\/\s*10/u })
    .first();
  await expect(card).toBeVisible({ timeout: 120_000 });
  const view = card.getByRole('button', { name: 'View', exact: true });
  await view.click();
  await expect(claim).toContainText('In this draft');
  await expect(claim.locator('strong')).toHaveText('True');
  await expect(values).not.toHaveText(original);
  const draft = await values.allTextContents();
  await fitDraft(page);
  await page.getByRole('button', { name: 'Close view' }).click();
  await expect(claim).toContainText('In this figure');
  await expect(claim.locator('strong')).toHaveText('False');
  await expect(values).toHaveText(original);
  await view.click();
  await card.getByRole('button', { name: 'Open as new figure' }).click();
  await expect(page.locator('.view-banner')).toHaveCount(0);
  await expect(claim).toContainText('In this figure');
  await expect(claim.locator('strong')).toHaveText('True');
  await expect(values).toHaveText(draft);
  expect(errors).toEqual([]);
});
