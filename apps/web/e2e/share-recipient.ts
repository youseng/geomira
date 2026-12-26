import { expectSavedFigure } from './helpers';
import { readFile } from 'node:fs/promises';
import { expect, type Page } from '@playwright/test';

/** Open the recipient on this run's hosted artifact, including for files produced offline. */
export function hostedRecipient(): string {
  const port =
    process.env['GEOMIRA_PREVIEW_PORT'] ??
    (process.env['GEOMIRA_ENGINE_E2E'] === '1' ? '4174' : '4173');
  return `http://localhost:${port}${process.env['GEOMIRA_BASE'] ?? '/'}`;
}

export async function downloadSharedGeo(page: Page) {
  await page.getByRole('button', { name: 'Export', exact: true }).click();
  await expect(page.getByRole('button', { name: 'Share link', exact: true })).toHaveCount(0);
  await page.getByRole('button', { name: 'Share .geo file', exact: true }).click();
  const dialog = page.getByRole('dialog', { name: 'Share .geo file' });
  await expect(dialog.getByRole('textbox')).toHaveCount(0);
  await expect(dialog.getByRole('button', { name: 'Copy link' })).toHaveCount(0);
  const pending = page.waitForEvent('download');
  await dialog.getByRole('button', { name: 'Download .geo file', exact: true }).click();
  const download = await pending;
  expect(download.suggestedFilename()).toMatch(/\.geo$/u);
  return {
    name: download.suggestedFilename(),
    mimeType: 'text/plain',
    buffer: await readFile(await download.path()),
  };
}

export async function openSharedGeo(
  page: Page,
  file: Awaited<ReturnType<typeof downloadSharedGeo>>,
  existingTitle?: string,
) {
  await expectSavedFigure(page, existingTitle);
  await page.getByLabel('Open .geo file', { exact: true }).setInputFiles(file);
  if (existingTitle !== undefined)
    await page
      .getByRole('dialog', { name: 'Document files' })
      .getByRole('button', { name: 'Continue' })
      .click();
  await expect(page.getByRole('dialog', { name: 'Document files' })).toHaveCount(0);
}
