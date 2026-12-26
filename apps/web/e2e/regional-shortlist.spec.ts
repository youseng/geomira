import { expect, test } from '@playwright/test';
import { command, openApp, tab, text } from './helpers';

test('a contest code finds its paper across collections and opens the full editable question', async ({
  page,
}) => {
  const errors = await openApp(page, './index.html');
  await page.getByRole('button', { name: 'Contest Problems', exact: true }).click();
  const browser = page.getByRole('dialog', { name: 'Examples' });
  const search = browser.getByRole('searchbox');
  const rows = browser.getByRole('listbox').getByRole('option');
  await search.pressSequentially('IGO2025E1');
  await expect(rows).toHaveCount(1);
  await browser.getByLabel('Collection', { exact: true }).selectOption('jbmo');
  await expect(search).toHaveValue('');
  await expect(rows).toHaveCount(12);
  await search.fill('IGO2025E1');
  await expect(rows).toHaveCount(1);
  await expect(rows.first()).toContainText('IGO 2025 Elementary P1');
  await expect(
    browser.getByRole('img', { name: 'Preview of IGO 2025 Elementary P1' }),
  ).toBeVisible();
  await browser.getByRole('button', { name: 'Statement', exact: true }).click();
  const statement = browser.getByRole('article');
  await expect(statement).toContainText('A piece of tilework from a mosque in the city of Isfahan');
  await expect(statement).toContainText('Find the measures of the marked angles.');
  await browser.getByRole('button', { name: 'Open example' }).click();
  await tab(page, 'Write-up');
  const editor = page.getByRole('textbox', { name: 'Write-up editor', exact: true });
  await expect(editor).toContainText('the two other angles are equal as well');
  await expect(page.locator('.writeup-paper')).toHaveAttribute(
    'href',
    /4XL3PPOMWESry6dLv8ghDQ\.pdf#page=6$/u,
  );
  await expect(
    page.getByRole('button', { name: 'File: IGO 2025 Elementary P1', exact: true }),
  ).toBeVisible();
  expect(await text(page)).toContain('polygon(');
  expect(errors).toEqual([]);
});

test('a level link respects paper availability and closing leaves the drawing alone', async ({
  page,
}) => {
  const errors = await openApp(page, './index.html');
  await command(page, 'Z=(4,3)');
  await page.goto('./index.html#examples/igo-i');
  const browser = page.getByRole('dialog', { name: 'Examples' });
  const rows = browser.getByRole('listbox').getByRole('option');
  await expect(rows).toHaveCount(51);
  const year = browser.getByLabel('Year', { exact: true });
  await year.selectOption('2026');
  await expect(rows).toHaveCount(4);
  const number = browser.getByLabel('Problem number', { exact: true });
  await expect(number.locator('option[value="4"]')).toBeDisabled();
  await number.selectOption('5');
  await expect(rows).toHaveCount(1);
  await expect(rows.first()).toContainText('IGO 2026 Intermediate P5');
  const collection = browser.getByLabel('Collection', { exact: true });
  await collection.selectOption('igo');
  await expect(rows).toHaveCount(3);
  await collection.selectOption('jbmo');
  await expect(rows).toHaveCount(12);
  await expect(rows.first()).toContainText('JBMO 2026 P4');
  await page.keyboard.press('Escape');
  await expect(page).not.toHaveURL(/#examples/u);
  expect(await text(page)).toContain('Z = (4, 3)');
  expect(errors).toEqual([]);
});

test('an exact contest link previews the right family offline and on a narrow phone', async ({
  page,
}) => {
  await page.setViewportSize({ width: 320, height: 664 });
  const errors = await openApp(page, './index.html#examples/bmo-2023-p2');
  const browser = page.getByRole('dialog', { name: 'Examples' });
  const rows = browser.getByRole('listbox').getByRole('option');
  await expect(rows).toHaveCount(1);
  await expect(rows.first()).toContainText('BMO 2023 P2');
  await expect(browser.getByRole('img')).toBeVisible();
  await expect(browser.getByRole('button', { name: 'Open example' })).toBeInViewport({ ratio: 1 });
  expect(await browser.evaluate((e) => e.scrollWidth <= e.clientWidth)).toBe(true);
  await browser.getByRole('button', { name: 'Open example' }).click();
  await tab(page, 'Write-up');
  await expect(page.locator('.writeup-paper')).not.toContainText('Official IMO');
  await expect(page.getByText(/A was placed numerically/u)).toBeVisible();
  const editor = page.getByRole('textbox', { name: 'Write-up editor', exact: true });
  await expect(editor).toContainText('the incircle touches sides');
  await expect(editor.locator('math').first()).toBeVisible();
  expect(errors).toEqual([]);
});
