import { expect, test } from '@playwright/test';
import {
  clickWorld,
  command,
  dragWorld,
  expectLines,
  openApp,
  tab,
  tool,
  toolRow,
} from './helpers';

/**
 * The Projective menu (ADR-0086, ADR-0315): its tools; the signed, ordered cross
 * ratio of four concyclic points with its generated name (2 for the unit square in order, 1/2
 * with the last two swapped, undefined while a vertex is off the circle and back when it
 * returns); the line at infinity as an object of the panel; generated names kept by a reload.
 * Desktop project.
 */

const TOOLS = [
  'Pole',
  'Polar',
  'Harmonic conjugate (points)',
  'Harmonic conjugate (lines)',
  'Cross ratio (points)',
  'Cross ratio (lines)',
  'Line at infinity',
];

test('the Projective menu holds its tools', async ({ page }) => {
  const errors = await openApp(page);
  await toolRow(page, 'Pole');
  const group = page.getByRole('menu', { name: 'Projective', exact: true });
  await expect(group).toBeVisible();
  for (const name of TOOLS)
    await expect(group.getByRole('menuitemradio', { name, exact: true })).toBeVisible();
  await page.keyboard.press('Escape');
  // ADR-0091: the projective map and sending a line to infinity are maps.
  await toolRow(page, 'Reflect');
  const maps = page.getByRole('menu', { name: 'Transform', exact: true });
  for (const name of ['Projective map (4 → 4 points)', 'Send line to infinity'])
    await expect(maps.getByRole('menuitemradio', { name, exact: true })).toBeVisible();
  expect(errors).toEqual([]);
});

test('cross ratio of the unit square: 2 in order, 1/2 swapped, undefined off the circle, named cr_ABCD', async ({
  page,
}) => {
  await openApp(page);
  for (const l of ['A = (0, 0)', 'B = (1, 0)', 'C = (1, 1)', 'D = (0, 1)']) await command(page, l);
  await tool(page, 'Cross ratio (points)');
  for (const [x, y] of [
    [0, 0],
    [1, 0],
    [1, 1],
    [0, 1],
  ] as const)
    await clickWorld(page, x, y);
  await tool(page, 'Cross ratio (points)');
  for (const [x, y] of [
    [0, 0],
    [1, 0],
    [0, 1],
    [1, 1],
  ] as const)
    await clickWorld(page, x, y);
  await expectLines(
    page,
    'cr_ABCD = cross_ratio(A, B, C, D) [show]',
    'cr_ABDC = cross_ratio(A, B, D, C) [show]',
  );
  await tab(page, 'Objects');
  const measures = page.getByRole('region', { name: 'Measurements' }).or(page.locator('body'));
  await expect(measures.getByText('2.00', { exact: false }).first()).toBeVisible();
  await expect(measures.getByText('0.50', { exact: false }).first()).toBeVisible();
  // C off the circle through A, B, D: undefined, with the reason; back on it: 2 again.
  await tool(page, 'Move');
  await dragWorld(page, [1, 1], [1.4, 1.3]);
  await expect(page.getByText(/not collinear or concyclic|concyclic/u).first()).toBeVisible();
  await page.getByRole('button', { name: 'Undo', exact: true }).click();
  await expect(measures.getByText('2.00', { exact: false }).first()).toBeVisible();
  // The names are kept by a reload (the local save).
  await expect(page.getByRole('status', { name: 'Local save status' })).toContainText(
    'Saved locally',
  );
  await page.reload();
  await expectLines(
    page,
    'cr_ABCD = cross_ratio(A, B, C, D) [show]',
    'cr_ABDC = cross_ratio(A, B, D, C) [show]',
  );
});

test('Line at infinity: built when chosen, listed (not drawn), reused when chosen again', async ({
  page,
}) => {
  await openApp(page);
  await tool(page, 'Line at infinity');
  await expectLines(page, 'l_inf = line_at_infinity()');
  await tool(page, 'Line at infinity');
  await tab(page, 'Text');
  const text = await page.getByLabel('Text', { exact: true }).inputValue();
  expect(text.match(/line_at_infinity\(\)/gu)?.length).toBe(1);
  await tab(page, 'Objects');
  await expect(page.getByText('the line at infinity (not drawn)').first()).toBeVisible();
});

test('a pencil of four concurrent lines equals a transversal; four non-concurrent lines are refused', async ({
  page,
}) => {
  await openApp(page);
  for (const l of [
    'O = (0, 0)',
    'A = (1, 0)',
    'B = (2, 1)',
    'E = (3, 3)',
    'G = (1, 2)',
    'a = line(O, A)',
    'b = line(O, B)',
    'e = line(O, E)',
    'g = line(O, G)',
    'k = line((0, 1), (1, 1))',
    'P = cross_ratio(a, b, e, g) [show]',
    // a ∥ k: its point on k is at infinity, taken by the limit.
    'Q = cross_ratio(intersect(a, k), intersect(b, k), intersect(e, k), intersect(g, k)) [show]',
    'R = cross_ratio(a, b, e, k) [show]',
  ])
    await command(page, l);
  await tab(page, 'Objects');
  const value = (def: RegExp) =>
    page
      .getByRole('button')
      .filter({ hasText: def })
      .first()
      .or(page.getByText(def).first().locator('..'));
  await expect(value(/cross_ratio\(a, b, e, g\)/u)).toContainText('1.50');
  await expect(value(/cross_ratio\(intersect\(a, k\)/u)).toContainText('1.50');
  await expect(value(/cross_ratio\(a, b, e, k\)/u)).toContainText(/concurrent/u);
});
