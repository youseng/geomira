import { readFile } from 'node:fs/promises';
import { expect, test } from '@playwright/test';
import { expectSavedFigure, openApp } from './helpers';

test('phone file warnings fit and only tapping the notes option grants consent', async ({
  page,
}) => {
  const errors = await openApp(page, './index.html');
  const source = [
    '@version 2',
    '@title "Mobile lesson"',
    '@writeup "WRITING"',
    '@view first [layers=main] [ask="QUESTION"] [note="PRIVATE"]',
    'P = (1, 2)',
    '',
  ].join('\n');
  await expectSavedFigure(page);
  await page.getByLabel('Open .geo file', { exact: true }).setInputFiles({
    name: 'lesson.geo',
    mimeType: 'text/plain',
    buffer: Buffer.from(source),
  });
  const dialog = page.getByRole('dialog', { name: 'Document files' });
  await expect(
    page.getByRole('button', { name: 'File: Mobile lesson', exact: true }),
  ).toBeVisible();
  await expect(dialog).toHaveCount(0);
  const file = page.getByRole('button', { name: /^File: /u });
  await file.tap();
  const menu = page.getByRole('group', { name: 'File menu' });
  await expect(menu.getByText(/Saved files include private notes/u)).toBeInViewport({ ratio: 1 });
  await expect(
    menu.getByRole('button', { name: 'Save As / Duplicate' }),
  ).toHaveAccessibleDescription(/private notes/u);
  await file.tap();
  await page.getByRole('button', { name: 'Export', exact: true }).tap();
  await page.getByRole('button', { name: 'Share .geo file', exact: true }).tap();
  const share = page.getByRole('dialog', { name: 'Share .geo file' });
  const label = share.getByText('Include private notes', { exact: true });
  const option = share.getByLabel('Include private notes');
  await expect(label).toBeInViewport({ ratio: 1 });
  const frame = await share.boundingBox();
  const row = await label.boundingBox();
  if (!frame || !row) throw new Error('Missing consent label');
  expect(row.height).toBeGreaterThanOrEqual(44);
  const x = frame.x + frame.width - 32;
  expect(x).toBeGreaterThan(row.x + row.width);
  await page.touchscreen.tap(x, row.y + row.height / 2);
  await expect(option).not.toBeChecked();
  const copy = async () => {
    const pending = page.waitForEvent('download');
    await share.getByRole('button', { name: 'Download .geo file' }).tap();
    return readFile(await (await pending).path());
  };
  expect((await copy()).includes('PRIVATE')).toBe(false);
  await label.tap();
  await expect(option).toBeChecked();
  await expect(share.getByLabel('Include write-up')).not.toBeChecked();
  const withNotes = await copy();
  expect(withNotes.includes('PRIVATE')).toBe(true);
  expect(withNotes.includes('WRITING')).toBe(false);
  expect(errors).toEqual([]);
});
