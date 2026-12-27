import { expect, test } from '@playwright/test';
import { expectSavedFigure, openApp, tab } from './helpers';

test('a student handout keeps a hidden answer out across a broken divider, blur and Undo', async ({
  page,
}) => {
  const errors = await openApp(page, './index.html');
  await expectSavedFigure(page);
  const original = 'First claim\n---\nHidden solution';
  const source = [
    '@version 2',
    '@title "Class notes"',
    '@writeup ' + JSON.stringify(original),
    'A=(0,0)',
    'B=(3,4)',
    'c=circle(A,B)',
  ];
  await page.getByLabel('Open .geo file', { exact: true }).setInputFiles({
    name: 'notes.geo',
    mimeType: 'text/plain',
    buffer: Buffer.from(source.join('\n')),
  });
  await expectSavedFigure(page, 'Class notes');
  const dialog = page.getByRole('dialog', { name: 'PDF handout' });
  const preview = dialog.locator('.pdf-pages');
  const list = dialog.getByLabel('Edit section', { exact: true });
  const include = dialog.getByLabel('Include write-up', { exact: true });
  const open = async () => {
    await page.getByRole('button', { name: 'Export', exact: true }).click();
    await page.getByRole('button', { name: 'PDF handout…' }).click();
    await expect(dialog).toBeVisible();
    await expect(preview.locator('article')).not.toHaveCount(0);
  };
  const close = async () => {
    await dialog.getByRole('button', { name: 'Close', exact: true }).click();
    await expect(dialog).toBeHidden();
    await expectSavedFigure(page, 'Class notes');
  };
  await open();
  await list.selectOption({ index: 2 });
  await include.uncheck();
  await expect(preview).not.toContainText('Hidden solution');
  await close();
  await tab(page, 'Write-up');
  await page.getByRole('button', { name: 'Source', exact: true }).click();
  const editor = page.getByRole('textbox', { name: 'Write-up source' });
  await expect(editor).toContainText('Hidden solution');
  await editor.press('Control+Home');
  await editor.press('ArrowDown');
  await editor.press('Delete');
  await expectSavedFigure(page, 'Class notes');
  await open();
  await expect(list.locator('option')).toHaveCount(2);
  await expect(preview).not.toContainText('Hidden solution');
  await close();
  await editor.press('Control+z');
  await expectSavedFigure(page, 'Class notes');
  await open();
  await expect(list.locator('option')).toHaveCount(3);
  await list.selectOption({ index: 2 });
  await expect(include).not.toBeChecked();
  await expect(preview).toContainText('First claim');
  await expect(preview).not.toContainText('Hidden solution');
  await close();
  expect(errors).toEqual([]);
});
