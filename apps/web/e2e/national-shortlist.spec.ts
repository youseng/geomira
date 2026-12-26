import { expect, test } from '@playwright/test';
import { openApp, tab, text } from './helpers';

test('selection tests appear by team and number with the correct linked statement', async ({
  page,
}) => {
  const errors = await openApp(page, './index.html#shortlist');
  const dialog = page.getByRole('dialog', { name: 'Examples' });
  const search = dialog.getByRole('searchbox');
  const collection = dialog.getByLabel('Collection', { exact: true });
  const list = dialog.getByRole('listbox').getByRole('option');
  for (const [q, code, count] of [
    ['USA TST', 'usatst', 17],
    ['USA TSTST', 'tstst', 27],
    ['USOMO', 'usamo', 1],
    ['VN TST 2026', 'vntst', 2],
    ['Iran TST 2016 P11', 'irantst', 1],
    ['CTST2017P28', 'chinatst', 1],
  ] as const) {
    await search.fill(q);
    await expect(collection).toHaveValue(code);
    await expect(list).toHaveCount(count);
  }
  await expect(list).toHaveText(/China TST 2017 P28/u);
  await expect(dialog.getByRole('img', { name: 'Preview of China TST 2017 P28' })).toBeVisible();
  await dialog.getByRole('button', { name: 'Statement', exact: true }).click();
  const statement = dialog.getByRole('article');
  await expect(statement).toContainText('The moving chord');
  await expect(statement).not.toContainText('Test 5, Day 2');
  await dialog.getByRole('button', { name: 'Open example' }).click();
  await tab(page, 'Write-up');
  await expect(page.locator('.writeup-paper')).toHaveAttribute('href', /c6h1430767p8068093$/u);
  await expect(page.locator('.writeup-paper')).toContainText('solutions');
  await expect(page.getByText('Test 5, Day 2, Problem 4.')).toBeVisible();
  const file = page.getByRole('button', { name: 'File: China TST 2017 P28', exact: true });
  const label = file.locator('.document-name');
  for (const width of [320, 390, 768, 1024, 1280]) {
    await page.setViewportSize({ width, height: 690 });
    await expect(label).toContainText('2017 P28', { useInnerText: true });
    expect(
      await label.evaluate(
        (el) => el.scrollWidth > el.clientWidth + 1 || el.scrollHeight > el.clientHeight + 1,
      ),
      String(width),
    ).toBe(false);
  }
  expect(await text(page)).toContain('circle(');
  expect(errors).toEqual([]);
});

test('a two-digit CMO position gives the sitting date and remains editable offline', async ({
  page,
}) => {
  const errors = await openApp(page, './index.html#examples/cmo-2027-p10');
  const dialog = page.getByRole('dialog', { name: 'Examples' });
  await expect(dialog.getByLabel('Year', { exact: true })).toHaveValue('2027');
  await page.context().setOffline(true);
  const numbers = dialog.getByLabel('Problem number', { exact: true });
  await expect(numbers).toHaveValue('10');
  await numbers.selectOption({ label: 'P4' });
  const row = dialog.getByRole('listbox').getByRole('option');
  await expect(row).toHaveText(/CMO 2027 P4/u);
  await numbers.selectOption({ label: 'P10' });
  await expect(row).toContainText('Held in 2026');
  await dialog.getByRole('button', { name: 'Statement', exact: true }).click();
  await expect(dialog.getByRole('article')).toContainText(
    'three side lengths are pairwise distinct',
  );
  // A plain hosted tab has no service worker here. Only the local HTML bundles
  // the lazy live editor. The PWA has its own cold, offline launch test.
  if (!page.url().startsWith('file:')) await page.context().setOffline(false);
  await dialog.getByRole('button', { name: 'Open example' }).click();
  await tab(page, 'Write-up');
  await expect(page.getByText(/held in November 2026.+tie-break/iu)).toBeVisible();
  await expect(page.getByRole('textbox', { name: 'Write-up editor' })).toContainText(
    'three side lengths are pairwise distinct',
  );
  expect(await text(page)).toContain('circle(');
  expect(errors).toEqual([]);
});

test('the number selector distinguishes a general position from a shortlist code', async ({
  page,
}) => {
  const errors = await openApp(page, './index.html#examples/chinatst');
  const dialog = page.getByRole('dialog', { name: 'Examples' });
  const collection = dialog.getByLabel('Collection', { exact: true });
  const numbers = dialog.getByLabel('Problem number', { exact: true });
  await expect(numbers.getByRole('option', { name: 'P28' })).toHaveCount(1);
  await collection.selectOption('');
  await expect(numbers.getByRole('option', { name: 'No. 28' })).toHaveCount(1);
  await collection.selectOption('isl');
  await expect(numbers.getByRole('option', { name: 'G10' })).toHaveCount(1);
  await expect(numbers.getByRole('option', { name: 'G28' })).toHaveCount(0);
  expect(errors).toEqual([]);
});
