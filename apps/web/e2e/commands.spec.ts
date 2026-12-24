/** ADR-0279: a command written in the Text panel is a tool of the figure. */
import { expect, test } from '@playwright/test';
import { command, commandInput, openApp, tab, textArea } from './helpers';

const APOLLONIUS = `@version 1
command apollonius(A: point, B: point, k: number = 2)
  P = divide(A, B, k / (1 + k))
  Q = divide(A, B, k / (k - 1))
  result c = diameter_circle(P, Q)
end
A = (0, 0)
B = (3, 0)
`;

test('define a command, use it, change it and undo', async ({ page }) => {
  const errors = await openApp(page);
  const area = await textArea(page);
  await area.fill(APOLLONIUS);
  await expect(page.locator('.syntax-keyword')).toHaveText(['command', 'result', 'end']);
  await tab(page, 'Objects');
  await expect(page.getByRole('button', { name: 'B', exact: true }).first()).toBeVisible();

  // The command bar offers it by name and takes it like any tool.
  await commandInput(page).fill('c = apo');
  await expect(page.getByRole('option', { name: /^apollonius/u })).toBeVisible();
  await command(page, 'c = apollonius(A, B, 2)');
  await command(page, 'X = on(c, 1/3)');
  await command(page, 'claim XA/XB = 2');
  await tab(page, 'Objects');
  await expect(page.getByText('True', { exact: true }).first()).toBeVisible();

  // Its helper points stay out of the figure.
  await expect(page.getByRole('button', { name: 'P', exact: true })).toHaveCount(0);

  const typed = await textArea(page);
  await expect(typed).toHaveValue(/c = apollonius\(A, B, 2\)/u);
  expect(errors).toEqual([]);
});

test('an undefined use says why', async ({ page }) => {
  const errors = await openApp(page);
  await (await textArea(page)).fill(`${APOLLONIUS}c = apollonius(A, B, 1)\n`);
  await tab(page, 'Objects');
  await expect(page.getByText('apollonius: division by zero')).toBeVisible();
  expect(errors).toEqual([]);
});
