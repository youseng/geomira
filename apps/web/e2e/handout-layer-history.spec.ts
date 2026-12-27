import { expect, test } from '@playwright/test';
import { expectSavedFigure, openApp, tab } from './helpers';

test('undoing a layer removal restores the handout drawing and respects later caption edits', async ({
  page,
}) => {
  const errors = await openApp(page, './index.html');
  await expectSavedFigure(page);
  const source = [
    '@version 1',
    '@title "Exercise"',
    '@layer given',
    'O=(0,0) [layers=given]',
    'A=(2,0) [layers=given]',
    'k=circle(O,A) [layers=given]',
  ];
  await page.getByLabel('Open .geo file', { exact: true }).setInputFiles({
    name: 'exercise.geo',
    mimeType: 'text/plain',
    buffer: Buffer.from(source.join('\n')),
  });
  await expectSavedFigure(page, 'Exercise');
  const button = (name: string) => page.getByRole('button', { name, exact: true });
  const dialog = page.getByRole('dialog', { name: 'PDF handout' });
  const circle = dialog.locator('.pdf-pages [data-name="k"]');
  const open = async () => {
    await button('Export').click();
    await button('PDF handout…').click();
    await expect(dialog).toBeVisible();
  };
  const close = async () => {
    await dialog.getByRole('button', { name: 'Close', exact: true }).click();
    await expectSavedFigure(page, 'Exercise');
  };
  await open();
  await dialog.getByLabel('Layer main', { exact: true }).uncheck();
  await expect(circle).toHaveCount(1);
  await close();
  await tab(page, 'Layers');
  await button('Remove layer 2').click();
  const confirm = page.getByRole('dialog', { name: 'Remove layer given?' });
  await expect(confirm).toContainText('No layers will be selected in handout section 1');
  await confirm.getByRole('button', { name: 'Remove layer', exact: true }).click();
  await open();
  await dialog.getByLabel('Figure caption').fill('The given circle');
  await expect(circle).toHaveCount(0);
  await close();
  await button('Undo').click();
  await open();
  await expect(dialog.getByLabel('Layer given', { exact: true })).toBeChecked();
  await expect(dialog.getByLabel('Layer main', { exact: true })).not.toBeChecked();
  await expect(dialog.getByLabel('Figure caption')).toHaveValue('The given circle');
  await expect(circle).toHaveCount(1);
  expect(errors).toEqual([]);
});
