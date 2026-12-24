/** ADR-0280: making, keeping, using and changing the user's own tools. */
import { expect, test, type Page } from '@playwright/test';
import { clickWorld, command, expectLines, openApp, tab, text } from './helpers';

const RATIO = `command ratio_circle(A: point, B: point, k: number = 2)
  P = divide(A, B, k / (1 + k))
  Q = divide(A, B, k / (k - 1))
  result c = diameter_circle(P, Q)
end`;

const mine = (page: Page) => page.getByRole('toolbar', { name: 'My tools' });
const dialog = (page: Page) => page.getByRole('dialog', { name: 'My tools' });

/** Opens the list of tools from the ⋯ menu, which every screen has. */
async function openList(page: Page) {
  await page.getByRole('button', { name: 'More actions' }).click();
  const menu = page.getByRole('group', { name: 'More actions menu' });
  await menu.getByRole('button', { name: 'My tools' }).click();
  await expect(dialog(page)).toBeVisible();
}

/** A new tool from its text. */
async function writeTool(page: Page, source: string) {
  await openList(page);
  await dialog(page).getByRole('button', { name: 'Start with an empty form' }).click();
  await dialog(page).getByRole('group', { name: 'Edit as' }).getByText('Text').click();
  await dialog(page).getByLabel('The tool as text').fill(source);
  await dialog(page).getByRole('button', { name: 'Save tool' }).click();
  await expect(dialog(page)).toBeHidden();
}

test('a tool made from a drawing is saved, used by clicking, and there after a reload', async ({
  page,
}) => {
  const errors = await openApp(page);
  for (const line of ['A=(-3,0)', 'B=(3,0)', 'M=midpoint(A,B)', 'c=circle(M,A)'])
    await command(page, line);
  await openList(page);
  const made = dialog(page).getByRole('group', { name: 'What the tool makes' });
  await made.getByRole('button', { name: 'c', exact: true }).click();
  await dialog(page).getByRole('button', { name: 'Make the tool' }).click();
  await expect(dialog(page).getByLabel('Name of input 1')).toHaveValue('A');
  await expect(dialog(page).getByLabel('Name of input 2')).toHaveValue('B');
  await expect(dialog(page).getByRole('checkbox', { name: 'Result' })).toHaveCount(2);
  await dialog(page).getByLabel('Name', { exact: true }).fill('circle on two');
  await dialog(page).getByRole('button', { name: 'Save tool' }).click();
  await expect(dialog(page)).toBeHidden();

  await expect(mine(page).getByRole('button', { name: 'circle_on_two' })).toHaveAttribute(
    'aria-pressed',
    'true',
  );
  await clickWorld(page, -3, 0);
  await clickWorld(page, 3, 0);
  expect(await text(page)).toMatch(/= circle_on_two\(A, B\)/u);
  expect(await text(page)).toContain('command circle_on_two(A: point, B: point)');

  await page.reload();
  await expect(mine(page).getByRole('button', { name: 'circle_on_two' })).toBeVisible();
  expect(errors).toEqual([]);
});

test('a number the tool asks for has a field, and the search finds the tool', async ({ page }) => {
  await openApp(page);
  await writeTool(page, RATIO);
  await command(page, 'A=(-2,0)');
  await command(page, 'B=(1,0)');
  const search = page.getByRole('combobox', { name: 'Find a tool' });
  await search.fill('ratio circle');
  await search.press('Enter');
  await page.getByRole('textbox', { name: 'k', exact: true }).fill('3');
  await clickWorld(page, -2, 0);
  await clickWorld(page, 1, 0);
  expect(await text(page)).toMatch(/= ratio_circle\(A, B, 3\)/u);
});

test('a saved tool can be typed in a new figure, and brings its definition', async ({ page }) => {
  await openApp(page);
  await writeTool(page, RATIO);
  expect(await text(page)).not.toContain('command');
  await command(page, 'A=(-2,0)');
  await command(page, 'B=(1,0)');
  await command(page, 'd = ratio_circle(A, B, 2)');
  await expectLines(page, 'd = ratio_circle(A, B, 2)');
  expect(await text(page)).toContain('command ratio_circle(');
});

test('changing a tool changes the figure in one undo; deleting it keeps the figure', async ({
  page,
}) => {
  await openApp(page);
  await writeTool(page, RATIO);
  for (const line of ['A=(-2,0)', 'B=(1,0)', 'd = ratio_circle(A, B, 2)'])
    await command(page, line);
  await openList(page);
  await dialog(page).getByRole('button', { name: 'Change', exact: true }).click();
  await dialog(page).getByLabel('Name', { exact: true }).fill('two_to_one');
  await dialog(page).getByRole('button', { name: 'Save tool' }).click();
  await expectLines(page, 'd = two_to_one(A, B, 2)');
  await page.getByRole('button', { name: 'Undo', exact: true }).click();
  await expectLines(page, 'd = ratio_circle(A, B, 2)');
  await page.getByRole('button', { name: 'Redo', exact: true }).click();

  await openList(page);
  await dialog(page).getByRole('button', { name: 'Delete two_to_one from my tools' }).click();
  await dialog(page).getByRole('button', { name: 'Delete two_to_one', exact: true }).click();
  await expect(dialog(page).getByText('In this figure only')).toBeVisible();
  await page.keyboard.press('Escape');
  await expectLines(page, 'd = two_to_one(A, B, 2)');
});

test("a figure's tool can be kept, and one use written out as its steps", async ({ page }) => {
  await openApp(page);
  const area = page.getByRole('textbox', { name: 'Text', exact: true });
  await tab(page, 'Text');
  await area.fill(`@version 1\n${RATIO}\nA = (-2, 0)\nB = (1, 0)\nd = ratio_circle(A, B, 2)\n`);
  await openList(page);
  await dialog(page).getByRole('button', { name: 'Keep in my tools' }).click();
  await expect(dialog(page).getByText('In this figure only')).toHaveCount(0);
  await page.keyboard.press('Escape');

  await tab(page, 'Objects');
  await page.getByRole('button', { name: /^d\b/u }).first().click();
  await page.getByRole('button', { name: 'Expand to steps' }).click();
  await expectLines(page, 'd = diameter_circle(P, Q)');
});

test('a tool that cannot be saved says why, and the text of a wrong tool is not saved', async ({
  page,
}) => {
  await openApp(page);
  await writeTool(page, RATIO);
  await openList(page);
  await dialog(page).getByRole('button', { name: 'Start with an empty form' }).click();
  const save = dialog(page).getByRole('button', { name: 'Save tool' });
  await expect(save).toBeDisabled();
  await dialog(page).getByRole('group', { name: 'Edit as' }).getByText('Text').click();
  await dialog(page).getByLabel('The tool as text').fill('command x(A: point)\n  result');
  await expect(save).toBeDisabled();
  await expect(dialog(page).locator('.maker-problem').first()).toBeVisible();
});

test('the bar beside a selected object makes a tool from it, with a helper asked for instead', async ({
  page,
}) => {
  await openApp(page);
  for (const line of ['A=(-3,0)', 'B=(3,0)', 'M=midpoint(A,B)', 'c=circle(M,A)'])
    await command(page, line);
  await tab(page, 'Objects');
  await page.getByRole('button', { name: /^c\b/u }).first().click();
  await page.getByTitle('Make a tool that builds this').click();
  await expect(dialog(page).getByRole('img')).toBeVisible();
  await dialog(page).getByRole('button', { name: 'Ask for M instead' }).click();
  await expect(dialog(page).getByLabel('Name of input 1')).toHaveValue('A');
  await expect(dialog(page).getByLabel('Name of input 2')).toHaveValue('M');
  await expect(dialog(page).getByLabel('Name of input 3')).toHaveCount(0);
  await dialog(page).getByRole('button', { name: 'Cancel' }).click();
  await expect(dialog(page)).toBeHidden();
  expect(await text(page)).not.toContain('command');
});

test('an example is added, used and changed (ADR-0281)', async ({ page }) => {
  await openApp(page);
  await openList(page);
  const examples = dialog(page).getByRole('region', { name: 'Examples' });
  await expect(examples.getByRole('listitem')).toHaveCount(6);
  await examples.getByRole('button', { name: 'Add Circle of Apollonius' }).click();
  await expect(
    examples.getByRole('button', { name: 'Circle of Apollonius is in your tools' }),
  ).toBeDisabled();
  await page.keyboard.press('Escape');
  for (const line of ['A=(-2,0)', 'B=(1,0)', 'l = apollonius(A, B, 1)']) await command(page, line);
  await expectLines(page, 'l = apollonius(A, B, 1)');
  await expect(page.getByText('division by zero')).toHaveCount(0);
});

test('steps can be repeated, and a step can have something else to make (ADR-0281)', async ({
  page,
}) => {
  await openApp(page);
  await openList(page);
  await dialog(page).getByRole('button', { name: 'Start with an empty form' }).click();
  await dialog(page).getByRole('button', { name: 'Ask for a point' }).click();
  await dialog(page).getByRole('button', { name: 'Ask for a point' }).click();
  await dialog(page).getByLabel('Name', { exact: true }).fill('nearer');
  await dialog(page).getByLabel('Name of input 1').fill('P');
  await dialog(page).getByLabel('Name of input 2').fill('B');
  await dialog(page).getByLabel('Add a step').selectOption({ label: 'Midpoint' });
  await dialog(page).getByLabel('Name of step 1').fill('P');
  await dialog(page).getByLabel('Construction of P').fill('midpoint(P, B)');
  // A name can be taken again only in a repeat.
  await expect(dialog(page).getByRole('button', { name: 'Save tool' })).toBeDisabled();
  await dialog(page).getByRole('checkbox', { name: 'Repeat' }).check();
  await dialog(page).getByLabel('How many times').fill('4');
  await dialog(page).getByRole('button', { name: 'If it does not exist…' }).click();
  await expect(dialog(page).getByRole('button', { name: 'Save tool' })).toBeDisabled();
  await dialog(page).getByLabel('Construction of P').fill('otherwise(midpoint(P, B), B)');
  await dialog(page).getByRole('button', { name: 'Save tool' }).click();
  await clickWorld(page, -3, 0);
  await clickWorld(page, 3, 0);
  const source = await text(page);
  expect(source).toContain('  repeat 4\n    result P = otherwise(midpoint(P, B), B)\n  end');
  expect(source).toMatch(/nearer\.P_4\(A, B\)/u);
});

test('tools are saved to a file and added from one (ADR-0281)', async ({ page }) => {
  await openApp(page);
  await writeTool(page, RATIO);
  await openList(page);
  const [file] = await Promise.all([
    page.waitForEvent('download'),
    dialog(page).getByRole('button', { name: 'Save my tools to a file' }).click(),
  ]);
  expect(file.suggestedFilename()).toBe('my-tools.geo');
  await dialog(page).getByRole('button', { name: 'Delete ratio_circle from my tools' }).click();
  await dialog(page).getByRole('button', { name: 'Delete ratio_circle', exact: true }).click();
  const input = dialog(page).getByLabel('Add tools from a file', { exact: true });
  await input.setInputFiles(await file.path());
  await expect(dialog(page).getByText('Added ratio_circle.')).toBeVisible();
  const none = Buffer.from('@version 1\nA = (0, 0)\n');
  await input.setInputFiles({ name: 'a.geo', mimeType: 'text/plain', buffer: none });
  await expect(dialog(page).getByText('a.geo has no tools.')).toBeVisible();
});
