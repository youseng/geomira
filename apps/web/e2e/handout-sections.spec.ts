/** New page is a layout operation. Only the same rendered sheets can reach the printer. */
import { expect, test, type Page } from '@playwright/test';
import { expectSavedFigure, openApp } from './helpers';

const original = 'Claim 1\n---\nClaim 2';

async function openHandout(page: Page, writeUp: string) {
  const errors = await openApp(page, './index.html');
  await expectSavedFigure(page);
  const source = [
    '@version 2',
    '@title "Two claims"',
    '@writeup ' + JSON.stringify(writeUp),
    '@layer inv = image(f, main) [suffix=*]',
    '@view inverted [layers=inv,-main] [viewport=0,0,30]',
    'O = (0,0)',
    'A = (2,0)',
    'w = circle(O,A) [noimage]',
    'f = inversion(w)',
    'P = (1,1)',
  ].join('\n');
  await page.getByLabel('Open .geo file', { exact: true }).setInputFiles({
    name: 'claims.geo',
    mimeType: 'text/plain',
    buffer: Buffer.from(source),
  });
  await expectSavedFigure(page, 'Two claims');
  await page.getByRole('button', { name: 'Export', exact: true }).click();
  await page.getByRole('button', { name: 'PDF handout…' }).click();
  const dialog = page.getByRole('dialog', { name: 'PDF handout' });
  const list = dialog.getByLabel('Edit section', { exact: true });
  const pages = dialog.locator('.pdf-pages');
  const sheets = pages.locator('article');
  const button = (name: string) => dialog.getByRole('button', { name, exact: true });
  const choose = (label: string) => list.selectOption({ label });
  await expect(list).toHaveRole('listbox');
  await expect(list).toBeInViewport();
  return { errors, dialog, list, pages, sheets, choose, button };
}

async function compose(page: Page) {
  const handout = await openHandout(page, original);
  await expect(handout.list.locator('option')).toHaveText([
    '1. Diagram',
    '2. Write-up: Claim 1',
    '3. Write-up: Claim 2',
  ]);
  return handout;
}

test('inserts an inverted diagram and a new page between claims, with identical preview and print', async ({
  page,
}, info) => {
  const { errors, dialog, list, pages, sheets, button } = await compose(page);
  await button('Remove section').click();
  await button('Add diagram').click();
  await dialog.getByLabel('Apply saved view').selectOption('inverted');
  await dialog.getByLabel('Figure caption').fill('After inversion');
  await button('New page').click();
  await expect(list.locator('option')).toHaveText([
    '1. Write-up: Claim 1',
    '2. Diagram',
    '3. New page',
    '4. Write-up: Claim 2',
  ]);
  await expect(sheets).toHaveCount(2);
  await expect(sheets.first()).toContainText(/Claim 1[\s\S]*Figure 1\. After inversion/u);
  await expect(sheets.first().locator('[data-name="P*"]')).toHaveCount(1);
  await expect(sheets.first().locator('[data-name="P"]')).toHaveCount(0);
  await expect(sheets.last()).toContainText('Claim 2');
  await expect(sheets.first()).not.toContainText('Claim 2');
  await expect(pages).not.toContainText(/---|New page|Section break/u);
  await expect(button('Print / Save PDF…')).toBeEnabled();
  const same = await pages.evaluate((preview) => {
    window.dispatchEvent(new Event('beforeprint'));
    const matches = document.querySelector('#pdf-print')?.innerHTML === preview.innerHTML;
    window.dispatchEvent(new Event('afterprint'));
    return matches;
  });
  expect(same).toBe(true);
  const pdf = await page.pdf({ preferCSSPageSize: true, path: info.outputPath('two-claims.pdf') });
  expect(pdf.toString('latin1').match(/\/Type \/Page\b/gu)).toHaveLength(2);
  await expect(page.locator('#pdf-print')).toHaveCount(0);
  expect(errors).toEqual([]);
});

test('leading, trailing, doubled, hidden and removed page breaks never create an empty sheet', async ({
  page,
}) => {
  const { dialog, sheets, button, choose } = await compose(page);
  await button('Remove section').click();
  await button('New page').click();
  await expect(sheets).toHaveCount(2);
  await button('Move up').click();
  await expect(sheets).toHaveCount(1);
  await choose('3. Write-up: Claim 2');
  await button('New page').click();
  await expect(sheets).toHaveCount(1);
  await choose('2. Write-up: Claim 1');
  await button('New page').click();
  await button('New page').click();
  await expect(sheets).toHaveCount(2);
  await button('Add write-up').click();
  await expect(dialog.getByLabel('Section Markdown')).toHaveValue('');
  await expect(sheets).toHaveCount(2);
  await choose('4. New page');
  const include = dialog.getByLabel('Include new page');
  await include.uncheck();
  await expect(sheets).toHaveCount(2);
  await choose('3. New page');
  await include.uncheck();
  await expect(sheets).toHaveCount(1);
  await include.check();
  await expect(sheets).toHaveCount(2);
  await button('Remove section').click();
  await expect(sheets).toHaveCount(1);
  await expect(sheets.first()).toContainText(/Claim 1[\s\S]*Claim 2/u);
  // With only breaks and empty writing left there is no printable sheet at all.
  await dialog.getByLabel('Include title').uncheck();
  await dialog.getByLabel('Include date').uncheck();
  await choose('2. Write-up: Claim 1');
  await dialog.getByLabel('Include write-up').uncheck();
  await choose('5. Write-up: Claim 2');
  await dialog.getByLabel('Include write-up').uncheck();
  await expect(sheets).toHaveCount(0);
  await expect(button('Print / Save PDF…')).toBeDisabled();
});

test('a page break after an exactly full sheet advances only once, including beside a diagram', async ({
  page,
}) => {
  const { dialog, sheets, button, choose } = await compose(page);
  await button('Remove section').click();
  await dialog.getByLabel('Include title').uncheck();
  await dialog.getByLabel('Include date').uncheck();
  await page.addStyleTag({
    content: '.pdf-slot:first-child .pdf-content > p:first-child { height: 100%; margin: 0; }',
  });
  await button('New page').click();
  await button('Add diagram').click();
  await expect(button('Print / Save PDF…')).toBeEnabled();
  await expect(sheets).toHaveCount(2);
  const first = sheets.first().locator('.pdf-content');
  expect(
    await first.evaluate((node) => node.firstElementChild?.clientHeight === node.clientHeight),
  ).toBe(true);
  await expect(first).toHaveText('Claim 1');
  await expect(sheets.last().locator('figure')).toHaveCount(1);
  await expect(sheets.last()).toContainText('Claim 2');
  await choose('3. Diagram');
  await button('New page').click();
  await expect(sheets).toHaveCount(3);
  await expect(sheets.nth(1).locator('figure')).toHaveCount(1);
  await expect(sheets.last()).toContainText('Claim 2');
});

test('edits a new writing section in place and resets the layout only after confirmation', async ({
  page,
}) => {
  const { dialog, list, pages, button, choose } = await compose(page);
  await choose('2. Write-up: Claim 1');
  await button('Add write-up').click();
  await dialog.getByLabel('Section Markdown').fill('A short observation');
  await expect(pages).toContainText(/Claim 1[\s\S]*A short observation[\s\S]*Claim 2/u);
  await button('Move down').click();
  await expect(list.locator('option').last()).toHaveText('4. Write-up: A short observation');
  await dialog.getByLabel('Include write-up').uncheck();
  await expect(pages).not.toContainText('A short observation');
  await button('Reset layout').click();
  const confirm = page.getByRole('dialog', { name: 'Reset layout?' });
  await expect(confirm).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(confirm).toHaveCount(0);
  await expect(list.locator('option').last()).toContainText('A short observation');
  await button('Reset layout').click();
  await confirm.getByRole('button', { name: 'Reset layout', exact: true }).click();
  await expect(confirm).toHaveCount(0);
  await expect(list.locator('option')).toHaveText([
    '1. Diagram',
    '2. Write-up: Claim 1',
    '3. Write-up: Claim 2',
  ]);
  await expect(dialog.getByLabel('Figure caption')).toBeVisible();
});

test('a refused insertion at the section limit keeps the selected editor usable', async ({
  page,
}) => {
  const source = Array.from({ length: 255 }, (_, i) => 'Claim ' + String(i + 1)).join('\n---\n');
  const { dialog, list, button } = await openHandout(page, source);
  const options = list.locator('option');
  await expect(options).toHaveCount(256);
  await button('New page').click();
  await expect(dialog.getByRole('status')).toContainText(/cannot save|limit|too many/iu);
  await expect(options).toHaveCount(256);
  await expect(dialog.getByLabel('Figure caption')).toBeVisible();
  await button('Remove section').click();
  await expect(options).toHaveCount(255);
  await button('New page').click();
  await expect(options).toHaveCount(256);
  await expect(dialog.getByLabel('Include new page')).toBeChecked();
});

test('browser print cannot expose hidden answers when the handout is not printable', async ({
  page,
}) => {
  const { dialog, list, button, choose } = await openHandout(page, 'Hidden solution');
  await dialog.getByLabel('Include title').uncheck();
  await dialog.getByLabel('Include date').uncheck();
  await dialog.getByLabel('Include diagram').uncheck();
  await choose('2. Write-up: Hidden solution');
  await dialog.getByLabel('Include write-up').uncheck();
  await expect(button('Print / Save PDF…')).toBeDisabled();
  await expect(list).toContainText('Hidden solution');
  await page.evaluate(() => {
    window.dispatchEvent(new Event('beforeprint'));
  });
  await page.emulateMedia({ media: 'print' });
  await expect(page.locator('#pdf-print')).toHaveCount(0);
  await expect(page.locator('.pdf-settings')).toBeHidden();
  await expect(page.locator('#root')).toBeHidden();
  const message = await page.evaluate(() => getComputedStyle(document.body, '::before').content);
  expect(message).toContain('not ready to print');
  await page.emulateMedia({ media: 'screen' });
  await page.evaluate(() => {
    window.dispatchEvent(new Event('afterprint'));
  });
  await expect(list).toBeVisible();
});
