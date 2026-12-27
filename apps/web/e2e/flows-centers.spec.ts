import { expect, test } from '@playwright/test';
import { clickWorld, command, expectLines, openApp, text, tool, toolRow } from './helpers';

/**
 * ADR-0016 decisions 21, 23: the Triangle group (ADR-0091) and its circles, built by clicks: the
 * circumcenter from an empty canvas (the clicks create A, B, C), then the incircle on the
 * same three points, each under its olympiad name (O, ω). The text is the one the command
 * bar writes. Desktop project.
 */

const CLICKS = [
  [0, 0],
  [4, 0],
  [1, 3],
] as const;

test('places just the selected Kimberling center and reloads its numbered construction', async ({
  page,
}) => {
  const errors = await openApp(page);
  await tool(page, 'Kimberling center');
  await page.getByRole('spinbutton', { name: 'Center number (1–200)' }).fill('200');
  for (const [x, y] of CLICKS) await clickWorld(page, x, y);
  await expectLines(page, 'X_200 = kimberling(A, B, C, 200)');
  expect((await text(page)).match(/= kimberling\(/gu)).toHaveLength(1);
  await expect(page.getByRole('status', { name: 'Local save status' })).toContainText(/saved/i);
  await page.reload();
  await expectLines(page, 'X_200 = kimberling(A, B, C, 200)');
  expect(errors).toEqual([]);
});

test('the circumcenter O and the incircle ω by clicks; the same text as by command', async ({
  page,
  browser,
}) => {
  const errors = await openApp(page);
  // ADR-0315: the centers are in one menu and the triangle's circles in the next.
  await toolRow(page, 'Circumcenter');
  const centers = page.getByRole('menu', { name: 'Triangle centers', exact: true });
  for (const name of [
    'Centroid',
    'Circumcenter',
    'Incenter',
    'Orthocenter',
    'Nine-point center',
    'Excenter',
  ])
    await expect(centers.getByRole('menuitemradio', { name, exact: true })).toBeVisible();
  await page.keyboard.press('Escape');
  await toolRow(page, 'Circumcircle');
  const circles = page.getByRole('menu', { name: 'Triangle circles', exact: true });
  for (const name of ['Circumcircle', 'Incircle', 'Excircle', 'Nine-point circle'])
    await expect(circles.getByRole('menuitemradio', { name, exact: true })).toBeVisible();
  await page.keyboard.press('Escape');

  await tool(page, 'Circumcenter');
  for (const [x, y] of CLICKS) await clickWorld(page, x, y);
  await expectLines(page, 'A = (0, 0)', 'B = (4, 0)', 'C = (1, 3)', 'O = circumcenter(ABC)');
  await tool(page, 'Incircle');
  for (const [x, y] of CLICKS) await clickWorld(page, x, y);
  await expectLines(page, 'ω = incircle(ABC)');
  const byMouse = await text(page);

  const other = await (await browser.newContext()).newPage();
  await openApp(other);
  for (const line of [
    'A = (0, 0)',
    'B = (4, 0)',
    'C = (1, 3)',
    'O = circumcenter(A, B, C)',
    'ω = incircle(A, B, C)',
  ])
    await command(other, line);
  await expectLines(other, 'ω = incircle(ABC)');
  expect(byMouse).toBe(await text(other));
  expect(errors).toEqual([]);
});

test('the center tools have their keys: 2 is the circumcenter, Shift+N the nine-point circle', async ({
  page,
}) => {
  await openApp(page);
  await page.getByLabel('Geometry canvas').focus();
  await page.keyboard.press('2');
  await expect(page.getByRole('button', { name: 'Circumcenter', exact: true })).toHaveAttribute(
    'aria-pressed',
    'true',
  );
  await page.keyboard.press('Shift+N');
  await expect(
    page.getByRole('button', { name: 'Nine-point circle', exact: true }),
  ).toHaveAttribute('aria-pressed', 'true');
  await page.keyboard.press('n');
  await expect(page.getByRole('button', { name: 'Angle bisector', exact: true })).toHaveAttribute(
    'aria-pressed',
    'true',
  );
});
