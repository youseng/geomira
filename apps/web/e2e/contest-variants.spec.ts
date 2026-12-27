import { expect, test } from '@playwright/test';
import { openApp, text } from './helpers';

test('a different construction keeps the question and opens with its own instructions', async ({
  page,
}) => {
  const errors = await openApp(page, './index.html#examples/isl-2015-g4');
  const dialog = page.getByRole('dialog', { name: 'Examples' });
  const choose = dialog.getByRole('combobox', { name: 'Construction', exact: true });
  await expect(choose).toHaveValue('');
  await dialog.getByRole('button', { name: 'Statement' }).click();
  const article = dialog.getByRole('article');
  await expect(article.getByRole('note')).toContainText('V was placed numerically');
  const question = await article.locator('div').first().textContent();
  await choose.selectOption('isl-2015-g4--locus');
  await expect(article.getByRole('note')).toHaveCount(0);
  expect(await article.locator('div').first().textContent()).toBe(question);
  await dialog.getByRole('button', { name: 'Diagram' }).click();
  await expect(dialog.getByRole('img', { name: 'Preview of ISL 2015 G4' })).toBeVisible();
  await dialog.getByRole('button', { name: 'Open example' }).click();
  await expect(page.locator('.writeup-message')).toContainText('Keep P and Q');
  await expect(page.locator('.placement-note')).toHaveCount(0);
  await expect(page.locator('.writeup-paper')).toHaveAttribute('href', /2015SL\.pdf/u);
  expect(await text(page)).toContain('V = center(ω)');
  await page.getByRole('button', { name: 'Contest Problems', exact: true }).click();
  await expect(choose).toHaveValue('');
  await choose.selectOption('isl-2015-g4--locus');
  await dialog.getByRole('listbox').press('Enter');
  expect(await text(page)).toContain('V = center(ω)');
  expect(errors).toEqual([]);
});
