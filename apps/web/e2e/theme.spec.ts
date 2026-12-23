/** ADR-0277: the choice of light or dark, over the device's scheme. */
import { expect, test, type Page } from '@playwright/test';
import { command, openApp } from './helpers';

const DARK = [0x15, 0x18, 0x1b, 255];
const LIGHT = [0xfb, 0xfb, 0xf8, 255];

const paper = (page: Page) =>
  page
    .getByLabel('Geometry canvas')
    .evaluate((c: HTMLCanvasElement) => [
      ...(c.getContext('2d')?.getImageData(3, 3, 1, 1).data ?? []),
    ]);
const token = (page: Page, name: string) =>
  page.evaluate((n) => getComputedStyle(document.documentElement).getPropertyValue(n).trim(), name);
const theme = (page: Page) => page.getByRole('combobox', { name: 'Theme', exact: true });

async function choose(page: Page, value: string) {
  if (!(await theme(page).isVisible()))
    await page.getByRole('button', { name: 'View', exact: true }).click();
  await theme(page).selectOption(value);
}

test('Dark and Light win over the device, and System follows it again', async ({ page }) => {
  await page.emulateMedia({ colorScheme: 'light' });
  const errors = await openApp(page);
  await command(page, 'A = (0, 0)');
  await choose(page, 'Dark');
  await expect.poll(() => paper(page)).toEqual(DARK);
  expect(await token(page, '--canvas')).toBe('#15181b');
  // The menu stays open, so the reader can compare.
  await expect(theme(page)).toHaveValue('dark');

  await page.emulateMedia({ colorScheme: 'dark' });
  await choose(page, 'Light');
  await expect.poll(() => paper(page)).toEqual(LIGHT);
  expect(await token(page, '--canvas')).toBe('#fbfbf8');

  await choose(page, 'System');
  await expect.poll(() => paper(page)).toEqual(DARK);
  await page.emulateMedia({ colorScheme: 'light' });
  await expect.poll(() => paper(page)).toEqual(LIGHT);
  expect(await token(page, '--canvas')).toBe('#fbfbf8');
  expect(errors).toEqual([]);
});

test('the choice is kept, reaches the first paint, other tabs and the About page', async ({
  page,
  context,
}) => {
  await page.emulateMedia({ colorScheme: 'light' });
  const errors = await openApp(page);
  const other = await context.newPage();
  await other.emulateMedia({ colorScheme: 'light' });
  await openApp(other);
  await choose(page, 'Dark');
  await expect.poll(() => paper(other)).toEqual(DARK);

  // Without the app's own code only the script in the page's head can have set it.
  await page.route('**/assets/*.js', (route) => route.abort());
  await page.reload({ waitUntil: 'domcontentloaded' });
  await expect(page.locator('html')).toHaveAttribute('data-scheme', 'dark');
  await expect.poll(() => token(page, '--canvas')).toBe('#15181b');
  await page.unroute('**/assets/*.js');

  await page.goto('./about.html');
  await expect.poll(() => token(page, '--paper')).toBe('#121928');
  await openApp(page);
  await expect.poll(() => paper(page)).toEqual(DARK);
  await choose(page, 'System');
  await expect.poll(() => paper(other)).toEqual(LIGHT);
  expect(errors).toEqual([]);
});

test('print stays light with Dark chosen', async ({ page }) => {
  await page.emulateMedia({ colorScheme: 'light' });
  await openApp(page);
  await choose(page, 'Dark');
  await expect.poll(() => token(page, '--panel')).toBe('#1a1d20');
  await page.emulateMedia({ media: 'print' });
  await expect.poll(() => token(page, '--panel')).toBe('#ffffff');
});
