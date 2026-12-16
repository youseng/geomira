import { expect, test, type Page } from '@playwright/test';
import {
  command,
  commandInput,
  dragWorld,
  expectLines,
  openApp,
  selectExample,
  tab,
  textArea,
} from './helpers';
import { failWrites, holdConnections } from './recovery-helpers';

const canLeave = (page: Page) =>
  page.evaluate(() => window.dispatchEvent(new Event('beforeunload', { cancelable: true })));
const status = (page: Page) => page.getByRole('status', { name: 'Local save status' });

test('an ordinary reload guards geometry until commit and then restores the newest point', async ({
  page,
}) => {
  const errors = await openApp(page, './index.html');
  await command(page, 'A=(1,2)');
  await expect(status(page)).toContainText('Saved locally');
  expect(await canLeave(page)).toBe(true);
  await holdConnections(page);
  await command(page, 'B=(2,3)');
  await expect(status(page)).toContainText('Saving');
  expect(await canLeave(page)).toBe(false);
  await expectLines(page, 'A = (1, 2)', 'B = (2, 3)');
  await page.evaluate(() => window.dispatchEvent(new Event('release-storage')));
  await expect(status(page)).toContainText('Saved locally');
  expect(await canLeave(page)).toBe(true);
  await page.reload();
  await expectLines(page, 'A = (1, 2)', 'B = (2, 3)');
  expect(errors).toEqual([]);
});

test('a blocked save stays guarded until a successful retry', async ({ page }) => {
  await openApp(page, './index.html');
  await command(page, 'A=(1,2)');
  await expect(status(page)).toContainText('Saved locally');
  await failWrites(page, 'put');
  await command(page, 'B=(2,3)');
  await expect(status(page)).toContainText('Not saved');
  expect(await canLeave(page)).toBe(false);
  await page.evaluate(() => window.dispatchEvent(new Event('allow-storage')));
  await page.getByRole('button', { name: 'Retry local save', exact: true }).click();
  await expect(status(page)).toContainText('Saved locally');
  expect(await canLeave(page)).toBe(true);
});

test('cancelling navigation leaves unrun commands and unapplied Text intact', async ({ page }) => {
  await openApp(page, './index.html');
  await command(page, 'B=(2,3)');
  await expect(status(page)).toContainText('Saved locally');
  const draft = 'M = midpoint(B,';
  const input = commandInput(page);
  await input.fill(draft);
  expect(await canLeave(page)).toBe(false);
  await expect(input).toHaveValue(draft);
  await input.press('Escape');
  expect(await canLeave(page)).toBe(true);
  const text = await textArea(page);
  const raw = 'B=(2,3)\n' + draft;
  await text.fill(raw);
  await text.blur();
  expect(await canLeave(page)).toBe(false);
  await expect(text).toHaveValue(raw);
  await page.getByRole('button', { name: 'Revert text', exact: true }).click();
  expect(await canLeave(page)).toBe(true);
});

test('reloading a file opened over a shared link keeps the file', async ({ page }) => {
  const hash = '#s=AvYQAINwpgTgzglg9gOwAQEYBQBBJBeJAKFAGiQCYBKNIA';
  await openApp(page, './index.html' + hash);
  await expectLines(page, 'A = (1, 2)');
  expect(new URL(page.url()).hash).toBe(hash);
  await page.getByLabel('Open .geo file', { exact: true }).setInputFiles({
    name: 'new.geo',
    mimeType: 'text/plain',
    buffer: Buffer.from('C=(7,8)'),
  });
  await page
    .getByRole('dialog', { name: 'Document files' })
    .getByRole('button', { name: 'Continue', exact: true })
    .click();
  await expectLines(page, 'C = (7, 8)');
  await expect(status(page)).toContainText('Saved locally');
  expect(new URL(page.url()).hash).toBe('');
  await page.reload();
  await expectLines(page, 'C = (7, 8)');
});

test('phone Objects fits an edited IMO figure while preserving an explicit zoom', async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await openApp(page, './index.html');
  await selectExample(page, 'imo-2018-p6');
  const canvas = page.getByLabel('Geometry canvas');
  const height = () => canvas.evaluate((el) => el.clientHeight);
  await expect.poll(height).toBeGreaterThan(320);
  await expect(status(page)).toContainText('Browsing');
  await dragWorld(page, [-0.5289, 1.2892], [0, 1]);
  await expect(status(page)).toContainText('Saved locally');
  await tab(page, 'Objects');
  await expect.poll(height).toBeLessThan(250);
  await expect
    .poll(() =>
      canvas.evaluate((el) => {
        const y = Number(el.getAttribute('data-cy'));
        const zoom = Number(el.getAttribute('data-zoom'));
        // The y extent of A, B and C is [-1, 4].
        return Math.max(Math.abs(y - 4), Math.abs(y + 1)) * zoom < el.clientHeight / 2;
      }),
    )
    .toBe(true);
  const fitted = await canvas.getAttribute('data-zoom');
  await page.getByRole('button', { name: 'Zoom in', exact: true }).click();
  await expect(canvas).not.toHaveAttribute('data-zoom', fitted ?? '');
  const zoom = await canvas.getAttribute('data-zoom');
  await page.getByRole('button', { name: 'Hide panels', exact: true }).click();
  await expect.poll(height).toBeGreaterThan(320);
  await expect(canvas).toHaveAttribute('data-zoom', zoom ?? '');
});
