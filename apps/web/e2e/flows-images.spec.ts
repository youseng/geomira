/** Changing an image setting must not silently discard constructions or claims. */
import { expect, test, type Page } from '@playwright/test';
import { openApp, tab, text, textArea } from './helpers';

const FIGURE = [
  '@version 1',
  '@layer image = image(f, main)',
  '@layer aux',
  '@view images [layers=-main,image,-aux]',
  'O=(0,0)',
  'C=(0,4)',
  'Q=(2,2)',
  'f=inversion(O,9)',
  'style Q* [hidden]',
  'M=midpoint(C*, Q*) [layers=image]',
  'P=apply(inverse(f),M)',
  'assume dist(O,C*) < dist(O,Q*)',
  'claim collinear(C*,M,Q*)',
].join('\n');

async function setup(page: Page) {
  const errors = await openApp(page);
  const area = await textArea(page);
  await area.fill(FIGURE);
  await area.press('Control+Enter');
  await tab(page, 'Objects');
  await expect(page.getByRole('button', { name: 'M', exact: true })).toBeVisible();
  const before = await text(page);
  return { errors, before };
}

const button = (page: Page, name: string) => page.getByRole('button', { name, exact: true });

async function restore(page: Page, before: string) {
  await button(page, 'Undo').click();
  expect(await text(page)).toBe(before);
}

test('the image checkbox waits for consent and Escape leaves the style card open', async ({
  page,
}) => {
  const { errors, before } = await setup(page);
  await tab(page, 'Objects');
  await button(page, 'Q').click({ button: 'right' });
  const card = page.getByRole('dialog', { name: 'Style of Q' });
  await card.getByText('More', { exact: true }).click();
  const exclude = page.getByLabel('No image in derived layers (noimage)');
  await exclude.click();
  const dialog = page.getByRole('dialog', { name: 'Remove images of Q?' });
  await expect(dialog).toBeVisible();
  await expect(dialog).toContainText('M, P');
  await expect(dialog).toContainText('1 claim');
  await expect(dialog).toContainText('1 assumption');
  await page.keyboard.press('Control+z');
  await expect(dialog).toBeVisible();
  await page.keyboard.press('Tab');
  await expect(dialog.getByRole('button', { name: 'Cancel' })).toBeFocused();
  await page.keyboard.press('Escape');
  await expect(dialog).toHaveCount(0);
  await expect(card).toBeVisible();
  await expect(exclude).not.toBeChecked();
  await exclude.click();
  await dialog.getByRole('button', { name: 'Remove images', exact: true }).click();
  await expect(exclude).toBeChecked();
  await page.keyboard.press('Escape');
  const after = await text(page);
  expect(after).toContain('[noimage]');
  expect(after).not.toMatch(/^(M =|P =|claim |assume )/mu);
  await restore(page, before);
  await button(page, 'Redo').click();
  expect(await text(page)).toBe(after);
  expect(errors).toEqual([]);
});

test('removing an image layer names dependent objects and affected views before deletion', async ({
  page,
}) => {
  const { errors, before } = await setup(page);
  await tab(page, 'Layers');
  const remove = button(page, 'Remove layer 2');
  await remove.click();
  const dialog = page.getByRole('dialog', { name: 'Remove layer image?' });
  await expect(dialog).toContainText('M, P');
  await expect(dialog).toContainText('No layers will be visible in the saved view images.');
  await dialog.getByRole('button', { name: 'Cancel' }).click();
  expect(await text(page)).toBe(before);
  await tab(page, 'Layers');
  await remove.click();
  await dialog.getByRole('button', { name: 'Remove layer', exact: true }).click();
  expect(await text(page)).not.toMatch(/^(@layer image|M =|P =|claim |assume )/mu);
  await restore(page, before);
  expect(errors).toEqual([]);
});

test('moving a source to another layer reviews the same cascade from both controls', async ({
  page,
}) => {
  const { errors, before } = await setup(page);
  await tab(page, 'Objects');
  await button(page, 'Q').click();
  await tab(page, 'Layers');
  await button(page, 'Move the selection to layer 3').click();
  const dialog = page.getByRole('dialog', { name: 'Move selected objects?' });
  await expect(dialog).toContainText('M, P');
  await dialog.getByRole('button', { name: 'Cancel' }).click();
  await page
    .getByLabel('Move the selection to a layer', { exact: true })
    .selectOption({ label: 'aux' });
  await expect(dialog).toContainText('Q*');
  await dialog.getByRole('button', { name: 'Move objects', exact: true }).click();
  expect(await text(page)).toContain('Q = (2, 2) [layers=aux]');
  await restore(page, before);
  expect(errors).toEqual([]);
});
