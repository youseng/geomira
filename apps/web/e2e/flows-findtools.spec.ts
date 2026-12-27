import { expect, test, type Page } from '@playwright/test';
import { clickWorld, command, expectLines, openApp, tab, text, tool, toolRow } from './helpers';

/**
 * ADR-0089: finding tools. Search by another name (a Kimberling centre's, a recipe's), the
 * tool card and pinning to the quick bar, and building from the selection. Desktop project.
 */

const CLICKS = [
  [0, 0],
  [4, 0],
  [1, 3],
] as const;

function search(page: Page) {
  return page.getByRole('combobox', { name: 'Find a tool' });
}

test('search finds a Kimberling centre by its name and a recipe by its title', async ({ page }) => {
  const errors = await openApp(page);
  await page.keyboard.press('Control+k');
  await search(page).fill('Nagel point');
  const list = page.getByRole('listbox', { name: 'Matching tools' });
  await expect(list.getByRole('option').first()).toContainText('Kimberling center X(8)');
  await search(page).press('Enter');
  await expect(page.getByRole('spinbutton', { name: 'Center number (1–200)' })).toHaveValue('8');
  for (const [x, y] of CLICKS) await clickWorld(page, x, y);
  await expectLines(page, 'X_8 = kimberling(A, B, C, 8)');

  await page.keyboard.press('Control+k');
  await search(page).fill('median');
  await expect(list.getByRole('option').first()).toContainText('Recipe');
  await search(page).press('Enter');
  const tools = page.getByRole('toolbar', { name: 'Tools', exact: true });
  await expect(tools.getByRole('button', { name: 'Midpoint', exact: true })).toHaveAttribute(
    'aria-pressed',
    'true',
  );
  // ADR-0091: the steps float over the canvas and stay until closed.
  await expect(page.locator('.notice-float')).toContainText('1. Midpoint: B and C');
  expect(errors).toEqual([]);
});

test('the tool card shows a tool before it is chosen, and pins it to the quick bar', async ({
  page,
}) => {
  const errors = await openApp(page);
  const tools = page.getByRole('toolbar', { name: 'Tools', exact: true });
  await tools.getByRole('button', { name: 'Midpoint', exact: true }).hover();
  const card = page.getByRole('tooltip');
  await expect(card).toContainText('Second point');
  await expect(card).toContainText('midpoint(A, B)');

  await tools.getByRole('button', { name: 'Line', exact: true }).click();
  // ADR-0315: a used tool stays on its button and in the empty search field, and moves nothing.
  const quick = page.getByRole('toolbar', { name: 'Quick bar' });
  await expect(quick).toHaveCount(0);
  await page.keyboard.press('Control+k');
  await expect(
    page.getByRole('listbox', { name: 'Recent tools' }).getByRole('option').first(),
  ).toContainText('Line');
  await page.keyboard.press('Escape');

  await (await toolRow(page, 'Circumcenter')).click({ button: 'right' });
  const kept = page.getByRole('dialog', { name: 'Circumcenter tool' });
  await kept.getByRole('button', { name: 'Pin to quick bar' }).click();
  await expect(quick.getByRole('button', { name: 'Circumcenter, pinned' })).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(kept).toHaveCount(0);
  await page.keyboard.press('Escape');
  await expect(page.getByRole('menu')).toHaveCount(0);
  await page.reload();
  await expect(quick.getByRole('button', { name: 'Circumcenter, pinned' })).toBeVisible();
  await quick.getByRole('button', { name: 'Circumcenter, pinned' }).click();
  await expect(tools.getByRole('button', { name: 'Circumcenter', exact: true })).toHaveAttribute(
    'aria-pressed',
    'true',
  );
  expect(errors).toEqual([]);
});

test('the selection offers the tools that build from it; one click builds', async ({ page }) => {
  const errors = await openApp(page);
  for (const line of ['A=(0,0)', 'B=(4,0)', 'C=(1,3)']) await command(page, line);
  await tool(page, 'Move');
  await tab(page, 'Objects');
  const objects = page.getByRole('tabpanel');
  await objects.getByRole('button', { name: 'A', exact: true }).click();
  await objects.getByRole('button', { name: 'B', exact: true }).click({ modifiers: ['Shift'] });
  await objects.getByRole('button', { name: 'C', exact: true }).click({ modifiers: ['Shift'] });
  const build = page.getByRole('group', { name: 'Build from the selection' });
  await build.getByRole('button', { name: /more tools/u }).click();
  const circumcenter = build.getByRole('button', { name: 'Build Circumcenter', exact: true });
  await circumcenter.hover();
  await circumcenter.click();
  await expect.poll(async () => text(page)).toMatch(/^O = circumcenter\(ABC\)$/mu);
  await expect(page.getByRole('status', { name: 'Current tool' })).toContainText('Move');
  await expect(page.getByRole('toolbar', { name: 'Selection' })).toContainText('A, B, C');
  await page.getByRole('button', { name: 'Undo', exact: true }).click();
  await expect.poll(async () => text(page)).not.toMatch(/circumcenter/u);
  expect(errors).toEqual([]);
});
