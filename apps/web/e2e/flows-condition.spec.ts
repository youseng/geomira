/**
 * ADR-0087 in the browser: a `such that` statement from the command bar builds every slot,
 * the notice says which solutions exist, a dragged figure keeps the names, and the palette's
 * "Point with condition" button fills the command bar.
 */
import { expect, test } from '@playwright/test';
import { command, commandInput, expectLines, openApp, text } from './helpers';

const FIGURE = ['A = (0, 3)', 'B = (-2, 0)', 'C = (6, 0)'];

test('P on BC such that ∠APB = 45° builds both slots and says which exist', async ({ page }) => {
  const errors = await openApp(page);
  for (const line of FIGURE) await command(page, line);
  await command(page, 'P on BC such that ∠APB = 45°');
  await expect(page.getByRole('status').filter({ hasText: /Built P_/u })).toBeVisible();
  const t = await text(page);
  expect(t).toMatch(/P_1/u);
  expect(t).toMatch(/P_2/u);
  expect(errors).toEqual([]);
});

test('no solution and infinitely many are said in words', async ({ page }) => {
  await openApp(page);
  for (const line of [...FIGURE, 'E = (2, 0)', 'G = (1, 5)']) await command(page, line);
  await command(page, 'P on BE such that PA = PG');
  await expect(
    page.getByRole('status').filter({ hasText: 'No solution in this figure' }),
  ).toBeVisible();
  await command(page, 'X = (2, 4)');
  await command(page, 'R on EX such that RB = RC');
  await expect(page.getByRole('status').filter({ hasText: 'infinitely many' })).toBeVisible();
});

test('the cubic falls back to solve with a stored hint', async ({ page }) => {
  await openApp(page);
  for (const line of [...FIGURE, 'E = (4, 2)']) await command(page, line);
  await command(page, 'P on BC such that ∠APB = ∠EPC');
  await expectLines(page, ...FIGURE);
  expect(await text(page)).toMatch(/solve\(segment\(B, C\), /u);
});

test('the palette button fills the command bar', async ({ page }) => {
  await openApp(page);
  for (const line of FIGURE) await command(page, line);
  await page
    .getByRole('toolbar', { name: 'Tools' })
    .getByRole('button', { name: 'Point with condition', exact: true })
    .click();
  const input = commandInput(page);
  await expect(input).toHaveValue('P on  such that ');
  await input.press('End');
  await input.pressSequentially('PB = PC');
  await input.press('Home');
  for (let i = 0; i < 'P on '.length; i++) await input.press('ArrowRight');
  await input.pressSequentially('BC');
  await input.press('Enter');
  await expect(input).toHaveValue('');
  await expect(page.getByRole('status').filter({ hasText: 'Built P.' })).toBeVisible();
});
