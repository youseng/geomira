import { expect, test, type Page } from '@playwright/test';
import { command, commandInput, openApp, tab, tool } from './helpers';

function panelButton(page: Page, name: string) {
  return page.getByRole('button', { name, exact: true });
}

async function fittedCircle(page: Page, width: number, height: number) {
  await page.setViewportSize({ width, height });
  const errors = await openApp(page);
  await command(page, 'A=(-1,3); B=(-3,-1); C=(3,-1); w=circumcircle(ABC)');
  await panelButton(page, 'Fit').tap();
  await page.getByRole('tab', { name: 'Objects', exact: true }).tap();
  return errors;
}

function sheetHeight(page: Page) {
  return page.getByRole('tabpanel').evaluate((e) => e.clientHeight);
}

test('the known point prompt and both picked curves fit on a narrow phone', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 648 });
  const errors = await openApp(page);
  await command(page, 'A=(0,0); B=(4,0); C=(0,4); l_AE=bisector(B,A,C); w=circle(A,B,C)');
  await tool(page, 'Second intersection');
  await tab(page, 'Objects');
  const objects = page.getByRole('tabpanel');
  for (const name of ['l_AE', 'w']) await objects.getByRole('button', { name, exact: true }).tap();
  const prompt = page.getByRole('status', { name: 'Current tool' });
  await expect(prompt).toContainText('Picked: l_AE, w');
  await expect
    .poll(() => prompt.evaluate((e) => e.scrollHeight - e.clientHeight))
    .toBeLessThanOrEqual(1);
  expect(errors).toEqual([]);
});

// Each of A, B and C is sqrt(10) from the origin.
function diameter(page: Page) {
  return page
    .getByLabel('Geometry canvas')
    .evaluate((e) => Math.round(2 * Math.sqrt(10) * Number(e.getAttribute('data-zoom'))));
}

async function exposed(page: Page) {
  await expect
    .poll(() => page.locator('.app').evaluate((e) => e.scrollHeight - e.clientHeight))
    .toBe(0);
  await expect(commandInput(page)).toBeInViewport({ ratio: 1 });
  await expect(page.getByRole('combobox', { name: 'Find a tool' })).toBeInViewport({ ratio: 1 });
  await expect.poll(() => diameter(page)).toBeGreaterThanOrEqual(40);
}

test('expanding Objects leaves a usable circle and gives the panel more room', async ({ page }) => {
  const errors = await fittedCircle(page, 390, 844);
  await expect.poll(() => diameter(page)).toBe(112);
  const compact = await sheetHeight(page);
  await panelButton(page, 'Expand panel').tap();
  await expect.poll(() => sheetHeight(page)).toBeGreaterThan(compact);
  await expect.poll(() => diameter(page)).toBeLessThan(112);
  await expect.poll(() => diameter(page)).toBeGreaterThanOrEqual(72);
  await exposed(page);
  await panelButton(page, 'Compact panel').tap();
  await expect.poll(() => sheetHeight(page)).toBe(compact);
  await expect.poll(() => diameter(page)).toBe(112);
  expect(errors).toEqual([]);
});

test('the double header leaves the command and search controls reachable in both sheet sizes', async ({
  page,
}) => {
  const errors = await fittedCircle(page, 320, 648);
  await exposed(page);
  const compact = await sheetHeight(page);
  await panelButton(page, 'Expand panel').tap();
  await expect.poll(() => sheetHeight(page)).toBeGreaterThan(compact);
  await exposed(page);
  await commandInput(page).tap();
  await page.keyboard.insertText('M=midpoint(B,C)');
  await page.keyboard.press('Enter');
  await expect(page.getByRole('button', { name: 'Hide M', exact: true })).toHaveCount(1);
  await panelButton(page, 'Compact panel').tap();
  await expect.poll(() => sheetHeight(page)).toBe(compact);
  await exposed(page);
  expect(errors).toEqual([]);
});
