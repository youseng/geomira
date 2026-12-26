import { readFile } from 'node:fs/promises';
import { expect, test } from '@playwright/test';
import { expectSavedFigure, openApp, selectExample, tab } from './helpers';

test('composes two layer-specific figures between claims and preserves the source document', async ({
  page,
}) => {
  const errors = await openApp(page, './index.html');
  await selectExample(page, 'reflection-layer');
  await tab(page, 'Write-up');
  const raw =
    '## Claim 1\n\n$AB=CD$.\n\n## Claim 2\n\nSecond observation.\n\n## Claim 3\n\nLast observation.';
  await page.getByRole('textbox', { name: 'Write-up editor', exact: true }).fill(raw);
  await page.getByRole('button', { name: 'Export', exact: true }).click();
  await page.getByRole('button', { name: 'PDF handout…' }).click();
  const dialog = page.getByRole('dialog', { name: 'PDF handout' });
  const pages = dialog.locator('.pdf-pages');
  await expect(pages.locator('math')).toHaveCount(1);
  await dialog.getByLabel('Include author').check();
  await dialog.getByLabel('Author name').fill('Ada');
  await expect(pages).toContainText('Ada');
  await dialog.getByLabel('Include date').uncheck();
  await pages.getByRole('heading', { name: 'Claim 3' }).click();
  const editor = dialog.getByLabel('Section Markdown');
  await expect(editor).toBeFocused();
  await expect
    .poll(() => editor.evaluate((el: HTMLTextAreaElement) => el.selectionStart))
    .toBe(raw.indexOf('## Claim 3'));
  await dialog.getByRole('button', { name: 'Insert diagram at cursor' }).click();
  await dialog.getByLabel('Layer main', { exact: true }).uncheck();
  const figures = pages.locator('figure');
  await expect(figures).toHaveCount(2);
  await expect(figures.first().locator('[data-name="A"]')).toHaveCount(1);
  await expect(figures.nth(1).locator('[data-name="A"]')).toHaveCount(0);
  await expect(figures.nth(1).locator('[data-name="A*"]')).toHaveCount(1);
  await dialog.getByLabel('Figure caption').fill('After reflection');
  await expect(pages).toContainText(/Claim 2[\s\S]*Figure 2\. After reflection[\s\S]*Claim 3/u);
  await dialog.getByRole('button', { name: 'Close', exact: true }).click();
  await page.getByRole('button', { name: 'Source', exact: true }).click();
  const downloading = page.waitForEvent('download');
  await page.getByRole('button', { name: 'Download .md' }).click();
  expect(await readFile(await (await downloading).path(), 'utf8')).toBe(raw);
  expect(errors).toEqual([]);
});

test('frames each diagram independently and applies saved inversion views and content filters', async ({
  page,
}) => {
  await openApp(page, './index.html');
  await expectSavedFigure(page);
  const geo = [
    '@version 1',
    '@title "Inversion exercise"',
    '@author "Geometry circle"',
    '@layer inv = image(f, main) [suffix=*]',
    '@view inverted [layers=inv,-main] [viewport=0,0,30]',
    'O = (0,0)',
    'A = (2,0)',
    'w = circle(O,A) [noimage]',
    'f = inversion(w)',
    'P = (1,1)',
    'note = text((0,1), "Area $$x^2$$") [box, noimage]',
    '@stroke "#334455" 3 0 0 1 1',
  ].join('\n');
  await page
    .getByLabel('Open .geo file', { exact: true })
    .setInputFiles({ name: 'inversion.geo', mimeType: 'text/plain', buffer: Buffer.from(geo) });
  await expect(
    page.getByRole('button', { name: 'File: Inversion exercise', exact: true }),
  ).toBeVisible();
  await expect(page.getByRole('dialog', { name: 'Document files' })).toHaveCount(0);
  await page.getByRole('button', { name: 'Export', exact: true }).click();
  await page.getByRole('button', { name: 'PDF handout…' }).click();
  const dialog = page.getByRole('dialog', { name: 'PDF handout' }),
    pages = dialog.locator('.pdf-pages');
  await expect(pages.locator('.pdf-title-block')).toContainText('Geometry circle');
  const fig = pages.locator('figure').first(),
    point = fig.locator('[data-name="P"] circle');
  await expect(fig.locator('.pdf-box math')).toHaveCount(1);
  await dialog.getByLabel('Diagram text boxes').uncheck();
  await expect(fig.locator('.pdf-box')).toHaveCount(0);
  await expect(fig.locator('[data-name="Stroke 1"]')).toHaveCount(1);
  await dialog.getByLabel('Freehand drawing').uncheck();
  await expect(fig.locator('[data-name="Stroke 1"]')).toHaveCount(0);
  await dialog.getByLabel('Labels', { exact: true }).uncheck();
  await expect(fig.locator('text[data-id]')).toHaveCount(0);
  const initial = await point.getAttribute('cx');
  await fig.focus();
  await fig.press('ArrowRight');
  await expect(point).not.toHaveAttribute('cx', initial ?? '');
  await dialog.getByRole('button', { name: 'Reset framing' }).click();
  await expect(point).toHaveAttribute('cx', initial ?? '');
  await dialog.getByRole('button', { name: 'Add diagram' }).click();
  await dialog.getByRole('combobox', { name: 'Apply saved view' }).selectOption('inverted');
  const second = pages.locator('figure').nth(1);
  await expect(second.locator('[data-name="P"]')).toHaveCount(0);
  await expect(second.locator('[data-name="P*"]')).toHaveCount(1);
  await expect(second.locator('[data-name="Stroke 1"]')).toHaveCount(1);
  await dialog.getByLabel('Include diagram').uncheck();
  await expect(pages.locator('figure')).toHaveCount(1);
  await expect(point).toHaveAttribute('cx', initial ?? '');
});
