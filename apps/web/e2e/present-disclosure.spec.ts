import { expect, test, type Page } from '@playwright/test';
import { expectSavedFigure, openApp, textArea } from './helpers';
import { canvas, closeBoard, present } from './present-helpers';
import { pinSceneFont } from './scene-font';

const given = [
  'A = (-3, 0)',
  'B = (3, 0)',
  'M = midpoint(A, B)',
  's = segment(A, B)',
  'D = (0, -2)',
];
const clean = [
  '@version 1',
  '@view plainRowMarker [layers=main] [ask="What do you notice?"]',
  ...given,
].join('\n');
const privateSource = [
  '@version 1',
  '@title "PrivateWorkbook"',
  '@layer future',
  '@view privateRow [layers=main] [ask="What do you notice?"] [note="PrivateReminder"]',
  ...given,
  'C = (1, 2) [label="FutureLabel", layers=future]',
  'arc = circle(M, B) [layers=future]',
  'x = line(A, A)',
  'claim AM = MB [name=privateResult]',
  '@stroke "#ff0000" 8 -3 0 0 2 3 0',
].join('\n');

async function openFile(page: Page, source: string, name: string, replace = false) {
  if (!replace) await expectSavedFigure(page);
  await page.getByLabel('Open .geo file', { exact: true }).setInputFiles({
    name,
    mimeType: 'text/plain',
    buffer: Buffer.from(source),
  });
  const dialog = page.getByRole('dialog', { name: 'Document files' });
  if (replace) await dialog.getByRole('button', { name: 'Continue', exact: true }).click();
  await expect(dialog).not.toBeVisible();
  await expect(await textArea(page)).toHaveValue(
    source === clean ? /@view plainRowMarker/u : /note="PrivateReminder"/u,
  );
}

async function capture(page: Page, ready: () => Promise<void>) {
  await present(page);
  await expect(canvas(page)).toBeVisible();
  await expect(canvas(page)).toHaveAttribute('data-zoom', /[1-9]/u);
  await expect(page.getByText('What do you notice?', { exact: true })).toBeVisible();
  await ready();
  await page.mouse.move(1, 1);
  const board = page.getByRole('main', { name: 'Presentation board' });
  await expect(board).toBeVisible();
  const marker =
    /PrivateWorkbook|PrivateFile|privateRow|PrivateReminder|FutureLabel|privateResult|plainRowMarker/u;
  // Include hidden siblings and native fields whose current value is not an HTML attribute.
  const body = page.locator('body');
  expect(await body.evaluate((node) => node.outerHTML)).not.toMatch(marker);
  const fields = page.locator('input, textarea, select');
  expect(
    await fields.evaluateAll(
      (items: (HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement)[]) =>
        items.map((el) => el.value).join('\n'),
    ),
  ).not.toMatch(marker);
  expect(await body.ariaSnapshot()).not.toMatch(marker);
  expect(await page.title()).not.toMatch(marker);
  return page.screenshot({ animations: 'disabled' });
}

test('author metadata, a future layer, claim, invalid line and saved ink change no board pixel', async ({
  page,
}) => {
  await page.emulateMedia({ colorScheme: 'light', reducedMotion: 'reduce' });
  const ready = await pinSceneFont(page);
  const errors = await openApp(page, './index.html');
  await openFile(page, clean, 'Plain.geo');
  const visible = await capture(page, ready);
  await closeBoard(page);
  await openFile(page, privateSource, 'PrivateFile.geo', true);
  const actual = await capture(page, ready);
  if (!visible.equals(actual)) {
    await test.info().attach('Plain board', { body: visible, contentType: 'image/png' });
    await test.info().attach('Board with hidden data', { body: actual, contentType: 'image/png' });
  }
  expect(actual.equals(visible), 'the entire native viewport matches the clean figure').toBe(true);
  expect(errors).toEqual([]);
});
