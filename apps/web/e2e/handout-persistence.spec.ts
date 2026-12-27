import { readFile } from 'node:fs/promises';
import { expect, test, type Page } from '@playwright/test';
import { expectSavedFigure, openApp, tab } from './helpers';

const drawing = [
  '@version 1',
  '@title "Two claims"',
  '@layer inv = image(f, main) [suffix=*]',
  '@view inverted [layers=inv,-main] [viewport=0,0,30]',
  'O = (0,0)',
  'A = (2,0)',
  'w = circle(O,A) [noimage]',
  'f = inversion(w)',
  'P = (1,1)',
  'Q = (-1,2)',
  's = segment(P,Q)',
].join('\n');
const marker = 'Hint for the coach';

async function write(page: Page, source: string) {
  await tab(page, 'Write-up');
  await page.getByRole('button', { name: 'Source', exact: true }).click();
  await page.getByRole('textbox', { name: 'Write-up source' }).fill(source);
  await expectSavedFigure(page, 'Two claims');
}

async function handout(page: Page) {
  await page.getByRole('button', { name: 'Export', exact: true }).click();
  await page.getByRole('button', { name: 'PDF handout…' }).click();
  const dialog = page.getByRole('dialog', { name: 'PDF handout', exact: true });
  const list = dialog.getByLabel('Edit section', { exact: true });
  const button = (name: string) => dialog.getByRole('button', { name, exact: true });
  const close = async () => {
    await button('Close').click();
    await expect(dialog).toHaveCount(0);
    await expectSavedFigure(page, 'Two claims');
  };
  await expect(list).toBeVisible();
  return { dialog, button, list, close };
}

async function inspect(page: Page, claim: string) {
  const { dialog, list, close } = await handout(page);
  await expect(list.locator('option')).toHaveText([
    '1. Write-up: Claim 1',
    '2. Diagram',
    '3. New page',
    '4. Write-up: ' + claim,
  ]);
  await list.selectOption({ label: '2. Diagram' });
  await expect(dialog.getByLabel('Figure caption')).toHaveValue(marker);
  await expect(dialog.getByLabel('Layer inv', { exact: true })).toBeChecked();
  await expect(dialog.getByLabel('Layer main', { exact: true })).not.toBeChecked();
  const pages = dialog.locator('.pdf-pages article');
  await expect(pages).toHaveCount(2);
  await expect(pages.first()).toContainText('Claim 1');
  await expect(pages.first().locator('[data-name="P*"]')).toHaveCount(1);
  await expect(pages.last()).toContainText(claim);
  await close();
}

async function save(page: Page) {
  await page.getByRole('button', { name: 'File: Two claims' }).click();
  const pending = page.waitForEvent('download');
  await page.getByRole('button', { name: 'Save / Download .geo', exact: true }).click();
  return readFile(await (await pending).path(), 'utf8');
}

async function load(page: Page, text: string) {
  await page.getByLabel('Open .geo file', { exact: true }).setInputFiles({
    name: 'claims.geo',
    mimeType: 'text/plain',
    buffer: Buffer.from(text),
  });
}

test('an inverted handout survives source corrections, reload, private save and reopen', async ({
  page,
}) => {
  const errors = await openApp(page, './index.html');
  await expectSavedFigure(page);
  await load(page, drawing);
  await expectSavedFigure(page, 'Two claims');
  await write(page, 'Claim 1\n---\nClam 2');
  const { button, dialog, close } = await handout(page);
  await button('Remove section').click();
  await button('Add diagram').click();
  await dialog.getByLabel('Apply saved view').selectOption('inverted');
  await dialog.getByLabel('Figure caption').fill(marker);
  await button('New page').click();
  await close();
  await inspect(page, 'Clam 2');
  await write(page, 'Claim 1\n---\nClaim 2');
  await inspect(page, 'Claim 2');
  await page.reload();
  await expectSavedFigure(page, 'Two claims');
  await inspect(page, 'Claim 2');
  const saved = await save(page);
  expect(saved).toContain('@version 3');
  expect(saved).toContain('@handout ');
  expect(saved).toContain(marker);
  expect(saved.match(/Claim 2/gu)).toHaveLength(1);
  expect(saved).not.toContain('Clam 2');
  await write(page, 'Replace this text');
  await load(page, saved);
  const confirm = page.getByRole('dialog', { name: 'Document files' });
  await confirm.getByRole('button', { name: 'Continue', exact: true }).click();
  await expect(confirm).toHaveCount(0);
  await inspect(page, 'Claim 2');
  expect(errors).toEqual([]);
});

test('opening a preview is clean and sharing an export-only answer requires consent', async ({
  page,
}) => {
  await openApp(page, './index.html');
  await expectSavedFigure(page);
  await load(page, drawing);
  await expectSavedFigure(page, 'Two claims');
  const initial = await save(page);
  await (await handout(page)).close();
  expect(await save(page)).toBe(initial);
  const { button, dialog, close } = await handout(page);
  await button('Add write-up').click();
  await dialog.getByLabel('Section Markdown').fill(marker);
  await close();
  await page.getByRole('button', { name: 'Export', exact: true }).click();
  await page.getByRole('button', { name: 'Share .geo file', exact: true }).click();
  const share = page.getByRole('dialog', { name: 'Share .geo file' });
  const include = share.getByLabel('Include write-up');
  await expect(include).not.toBeChecked();
  const download = async () => {
    const pending = page.waitForEvent('download');
    await share.getByRole('button', { name: 'Download .geo file', exact: true }).click();
    return readFile(await (await pending).path(), 'utf8');
  };
  expect(await download()).not.toMatch(/@handout|Hint for the coach|@writeup/u);
  await include.check();
  expect(await download()).toContain(marker);
  await include.uncheck();
  expect(await download()).toBe(initial);
});

test('an export edit lasts until its own claim changes and the dialog explains the replacement', async ({
  page,
}) => {
  await openApp(page, './index.html');
  await expectSavedFigure(page);
  await load(page, drawing);
  await expectSavedFigure(page, 'Two claims');
  await write(page, 'One\n---\nTwo');
  const first = await handout(page);
  await first.list.selectOption({ label: '2. Write-up: One' });
  await first.dialog.getByLabel('Section Markdown').fill(marker);
  await first.close();
  await write(page, 'One\n---\nSecond');
  const next = await handout(page);
  await expect(next.dialog.locator('.pdf-pages')).toContainText(marker);
  await next.close();
  await write(page, 'First\n---\nSecond');
  const changed = await handout(page);
  await expect(changed.dialog.getByRole('status')).toContainText(/replaced/u);
  await expect(changed.dialog.locator('.pdf-pages')).not.toContainText(marker);
  await expect(changed.list.locator('option')).toHaveText([
    '1. Diagram',
    '2. Write-up: First',
    '3. Write-up: Second',
  ]);
});

test('the recovered handout stays out of debug reports and PNG metadata', async ({ page }) => {
  await openApp(page, './index.html');
  await expectSavedFigure(page);
  await load(page, drawing);
  await expectSavedFigure(page, 'Two claims');
  await write(page, 'Solution in the editor');
  const { button, dialog, close } = await handout(page);
  await dialog.getByLabel('Figure caption').fill('Solution in the caption');
  await button('Add write-up').click();
  await dialog.getByLabel('Section Markdown').fill(marker);
  await close();
  await page.reload();
  await expectSavedFigure(page, 'Two claims');
  const privateCopy = await save(page);
  for (const field of ['@handout', 'Solution in the editor', 'Solution in the caption', marker])
    expect(privateCopy).toContain(field);
  const privateFields = /@handout|@writeup|Solution in the|Hint for the coach/u;

  await page.getByRole('button', { name: 'More actions', exact: true }).click();
  await page.getByRole('button', { name: 'Debug report', exact: true }).click();
  const report = page.getByRole('dialog', { name: 'Debug report' });
  const text = await report.getByRole('textbox').inputValue();
  expect(text).toContain('s = segment(P, Q)');
  expect(text).not.toMatch(privateFields);
  await page.keyboard.press('Escape');
  await expect(report).toHaveCount(0);

  await page.getByRole('button', { name: 'Export', exact: true }).click();
  await page.getByRole('button', { name: 'PNG', exact: true }).click();
  const pending = page.waitForEvent('download');
  await page.getByRole('button', { name: /^Download .*\.png$/u }).click();
  const png = await readFile(await (await pending).path(), 'utf8');
  expect(png).toContain('GEOMIRA');
  expect(png).toContain('s = segment(P, Q)');
  expect(png).not.toMatch(privateFields);
});

test('a selection replacement can clear the editor before reinserting a retained claim', async ({
  page,
}) => {
  await openApp(page, './index.html');
  await expectSavedFigure(page);
  await load(page, drawing);
  await expectSavedFigure(page, 'Two claims');
  await write(page, 'One\n---\nTwo');
  const first = await handout(page);
  await first.list.selectOption({ label: '2. Write-up: One' });
  await first.dialog.getByLabel('Section Markdown').fill(marker);
  await first.close();
  await tab(page, 'Write-up');
  await page.getByRole('button', { name: 'Source', exact: true }).click();
  const area = page.getByRole('textbox', { name: 'Write-up source' });
  await area.press('ControlOrMeta+a');
  await area.press('Backspace');
  await expect(area).not.toContainText('One');
  await area.fill('One\n---\nReplacement');
  await expectSavedFigure(page, 'Two claims');
  const current = await handout(page);
  await expect(current.list.locator('option')).toHaveText([
    '1. Diagram',
    '2. Write-up: ' + marker,
    '3. Write-up: Replacement',
  ]);
  await expect(current.dialog.locator('.pdf-pages')).toContainText(marker);
  await current.close();
  const output = await save(page);
  expect(output).toContain(marker);
  expect(output).toContain('@writeup ' + JSON.stringify('One\n---\nReplacement'));
});
