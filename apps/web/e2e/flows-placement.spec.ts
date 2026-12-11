import { expect, test, type Page } from '@playwright/test';
import { clickWorld, command, openApp, textArea, tool } from './helpers';

async function beginPlacement(page: Page) {
  await openApp(page, './index.html');
  await command(page, 'A=(-1,0); B=(1,0)');
  await command(page, 'P lies on line AB such that ∠APB = 0°');
  await page.getByRole('button', { name: 'Place P', exact: true }).click();
  await expect(page.getByRole('button', { name: 'Cancel placement' })).toBeVisible();
}

async function confirmReplacement(page: Page) {
  const dialog = page.getByRole('dialog', { name: 'Document files' });
  await dialog.getByRole('button', { name: 'Continue', exact: true }).click();
  await expect(dialog).toHaveCount(0);
}

test('starting a new document during placement releases the canvas for the Point tool', async ({
  page,
}) => {
  await beginPlacement(page);
  await page.getByRole('button', { name: /^File: /u }).click();
  await page.getByRole('button', { name: 'New document', exact: true }).click();
  await confirmReplacement(page);
  await tool(page, 'Point');
  await clickWorld(page, 0, 0);
  await expect(await textArea(page)).toHaveValue(/^A = \(/mu);
});

test('undoing the condition releases placement and redo requires a fresh placement choice', async ({
  page,
}) => {
  await beginPlacement(page);
  await page.getByRole('button', { name: 'Undo', exact: true }).click();
  await page.getByRole('button', { name: 'Redo', exact: true }).click();
  const place = page.getByRole('button', { name: 'Place P', exact: true });
  await expect(place).toBeVisible();
  await place.click();
  await clickWorld(page, 2, 0);
  await expect(page.getByText(/Drag the point along the locus/u)).toBeVisible();
});

test('unrelated edits leave the same unplaced member available on its live locus', async ({
  page,
}) => {
  await beginPlacement(page);
  await command(page, 'Q=(1,2)');
  await expect(page.getByRole('button', { name: 'Cancel placement' })).toBeVisible();
  await clickWorld(page, 0, 1);
  await expect(page.getByText(/Click on the highlighted locus/u)).toBeVisible();
  await clickWorld(page, 2, 0);
  await expect(page.getByText(/Drag the point along the locus/u)).toBeVisible();
});

test('reopening the same figure requires a new placement choice', async ({ page }) => {
  await beginPlacement(page);
  const downloading = page.waitForEvent('download');
  await page.getByRole('button', { name: /^File: /u }).click();
  await page.getByRole('button', { name: 'Save / Download .geo', exact: true }).click();
  const path = await (await downloading).path();
  if (!path) throw new Error('Missing downloaded figure');
  await page.getByLabel('Open .geo file', { exact: true }).setInputFiles(path);
  await confirmReplacement(page);
  await expect(page.getByRole('button', { name: 'Place P', exact: true })).toBeVisible();
});

test('removing the family in source releases the canvas for the next construction', async ({
  page,
}) => {
  await beginPlacement(page);
  const source = await textArea(page);
  await source.fill('A=(-1,0)\nB=(1,0)');
  await source.press('ControlOrMeta+Enter');
  await tool(page, 'Point');
  await clickWorld(page, 0, 1);
  await expect(source).toHaveValue(/^C = \(/mu);
});
