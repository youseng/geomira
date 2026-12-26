import { readFile } from 'node:fs/promises';
import { expect, test, type Page } from '@playwright/test';
import { clickWorld, dragWorld, openApp, screenOf, textArea } from './helpers';

async function fileAction(page: Page, name: string) {
  await page.getByRole('button', { name: /^File: /u }).click();
  await page.getByRole('button', { name, exact: true }).click();
}
async function downloadSource(page: Page) {
  const saving = page.waitForEvent('download');
  await fileAction(page, 'Save / Download .geo');
  return readFile(await (await saving).path(), 'utf8');
}
const strokeLines = (source: string) => source.match(/^[\t ]*@stroke\b.*$/gmu) ?? [];
async function selectDraw(page: Page) {
  const search = page.getByPlaceholder('Find a tool');
  await search.fill('Draw');
  await search.press('Enter');
  await expect(page.getByRole('group', { name: 'Draw settings' })).toBeVisible();
}
async function pixel(page: Page, x: number, y: number) {
  const at = await screenOf(page, x, y);
  return page.locator('canvas.board').evaluate((c: HTMLCanvasElement, p) => {
    const box = c.getBoundingClientRect();
    const data = c
      .getContext('2d')
      ?.getImageData(
        Math.floor(((p.x - box.left) * c.width) / box.width),
        Math.floor(((p.y - box.top) * c.height) / box.height),
        1,
        1,
      ).data;
    return Array.from(data ?? []).slice(0, 3);
  }, at);
}

test('lecture strokes keep their colour, width and position through undo, autosave and a portable file', async ({
  page,
}) => {
  const errors = await openApp(page, './index.html');
  await selectDraw(page);
  await page.getByRole('button', { name: 'Red pen' }).click();
  await page.getByRole('combobox', { name: 'Width', exact: true }).selectOption('8');
  await dragWorld(page, [-1, 0], [1, 0]);
  await expect.poll(() => pixel(page, 0, 0)).toEqual([199, 37, 55]);
  await page.getByRole('button', { name: 'Blue pen' }).click();
  await page.getByRole('combobox', { name: 'Width', exact: true }).selectOption('12');
  if (test.info().project.use.hasTouch) {
    const at = await screenOf(page, 0, 0.5);
    await page.touchscreen.tap(at.x, at.y);
  } else await clickWorld(page, 0, 0.5);
  await expect.poll(() => pixel(page, 0, 0.5)).toEqual([33, 93, 204]);
  await page.getByRole('button', { name: 'Zoom in', exact: true }).click();
  await expect.poll(() => pixel(page, 0, 0.5)).toEqual([33, 93, 204]);
  await page.getByRole('button', { name: 'Undo', exact: true }).click();
  await expect.poll(() => pixel(page, 0, 0.5)).not.toEqual([33, 93, 204]);
  await expect.poll(() => pixel(page, 0, 0)).toEqual([199, 37, 55]);
  await page.getByRole('button', { name: 'Redo', exact: true }).click();
  await expect(page.getByRole('status', { name: 'Local save status' })).toContainText(
    'Saved locally',
  );
  await page.reload();
  const area = await textArea(page);
  expect(strokeLines(await area.inputValue())).toEqual([]);
  await expect.poll(() => pixel(page, 0, 0)).toEqual([199, 37, 55]);
  await expect.poll(() => pixel(page, 0, 0.5)).toEqual([33, 93, 204]);
  const strokes = strokeLines(await downloadSource(page));
  expect(strokes).toHaveLength(2);
  expect(strokes[0]).toMatch(/^@stroke "#c72537" 8 /u);
  expect(strokes[1]).toMatch(/^@stroke "#215dcc" 12 /u);
  await area.fill((await area.inputValue()).trimEnd() + '\nA = (2, 2)\n');
  await page.getByRole('button', { name: 'Apply text', exact: true }).click();
  await expect.poll(() => pixel(page, 0, 0)).toEqual([199, 37, 55]);
  await expect.poll(() => pixel(page, 0, 0.5)).toEqual([33, 93, 204]);
  const savedText = await area.inputValue();
  expect(strokeLines(savedText)).toEqual([]);
  const source = await downloadSource(page);
  expect(source).toMatch(/^A = \(2, 2\)$/mu);
  expect(strokeLines(source)).toEqual(strokes);
  await fileAction(page, 'New document');
  const confirm = page
    .getByRole('dialog', { name: 'Document files' })
    .getByRole('button', { name: 'Continue', exact: true });
  await confirm.click();
  await expect(area).not.toHaveValue(/^A = /mu);
  await expect.poll(() => pixel(page, 0, 0)).not.toEqual([199, 37, 55]);
  await page
    .getByLabel('Open .geo file', { exact: true })
    .setInputFiles({ name: 'lecture.geo', mimeType: 'text/plain', buffer: Buffer.from(source) });
  // New document has already protected the previous ink. The new blank page opens directly.
  await expect(area).toHaveValue(savedText);
  await expect(confirm).toHaveCount(0);
  expect(strokeLines(await area.inputValue())).toEqual([]);
  await expect.poll(() => pixel(page, 0, 0)).toEqual([199, 37, 55]);
  await expect.poll(() => pixel(page, 0, 0.5)).toEqual([33, 93, 204]);
  expect(strokeLines(await downloadSource(page))).toEqual(strokes);
  expect(errors).toEqual([]);
});

test('escaping an unfinished stroke leaves the document alone', async ({ page }) => {
  await openApp(page, './index.html');
  await selectDraw(page);
  const start = await screenOf(page, 0, 0);
  await page.mouse.move(start.x, start.y);
  await page.mouse.down();
  await page.mouse.move(start.x + 18, start.y + 10, { steps: 3 });
  await expect(page.locator('.ink-preview polyline')).toHaveAttribute('points', /\d/u);
  await page.keyboard.press('Escape');
  await page.mouse.up();
  expect(strokeLines(await (await textArea(page)).inputValue())).toEqual([]);
  expect(strokeLines(await downloadSource(page))).toEqual([]);
});
