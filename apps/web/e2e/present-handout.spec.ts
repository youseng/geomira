import { expect, test, type Page } from '@playwright/test';
import { openApp, selectExample, text } from './helpers';
import { boardButton } from './present-helpers';

async function compose(page: Page) {
  await boardButton(page, 'Export').click();
  await boardButton(page, 'PDF handout…').click();
  const dialog = page.getByRole('dialog', { name: 'PDF handout' });
  const pages = dialog.locator('.pdf-pages');
  const add = dialog.getByRole('button', { name: 'Add all views', exact: true });
  await expect(add).toBeVisible();
  return { dialog, pages, add };
}

test('the six-view lesson prints four drawings with every question and no coach notes', async ({
  page,
}) => {
  const errors = await openApp(page, './index.html');
  await selectExample(page, 'lesson-01-reflection');
  await expect(boardButton(page, 'File: Reflection of the orthocentre')).toBeVisible();
  const source = await text(page);
  expect(source).toContain('Drag A');
  const { dialog, pages, add } = await compose(page);
  await add.click();
  const figs = pages.locator('figure');
  await expect(figs).toHaveCount(4);
  const q1 = 'Where does H′ lie as A moves?';
  const q2 = 'Why? Which angles does the reflection make equal?';
  const q3 = 'How is ∠BHC related to ∠BAC?';
  await expect(pages.locator('figcaption')).toHaveText([
    'Figure 1. ' + q1,
    'Figure 2. ' + q1 + ' ' + q2,
    'Figure 3. ' + q2 + ' ' + q3,
    'Figure 4. ' + q3,
  ]);
  for (let i = 0; i < 4; i++) {
    const figure = figs.nth(i);
    await expect(figure.locator('[data-name="w"]')).toHaveCount(i >= 1 ? 1 : 0);
    await expect(figure.locator('[data-name="atH"]')).toHaveCount(i >= 2 ? 1 : 0);
    await expect(figure.locator('[data-name="atA"]')).toHaveCount(i >= 3 ? 1 : 0);
  }
  expect(await dialog.innerHTML()).not.toMatch(/Drag A|acute triangle|becomes obtuse/u);
  await expect(dialog.getByRole('button', { name: 'Print / Save PDF…' })).toBeEnabled();
  await dialog.getByLabel('Edit section').selectOption({ label: '2. Diagram' });
  const caption = dialog.getByLabel('Figure caption');
  await expect(caption).toHaveValue(q1 + '\n' + q2);
  await caption.fill('Keep this edit');
  await dialog.getByRole('button', { name: 'Close', exact: true }).click();
  expect(await text(page)).toBe(source);
  await compose(page);
  await expect(figs).toHaveCount(4);
  await expect(pages).toContainText('Keep this edit');
  expect(errors).toEqual([]);
});
