import { expect, test, type Locator, type Page } from '@playwright/test';
import { clickWorld, command, openApp, tab, text } from './helpers';

const show = (page: Page, name: string) =>
  page.getByRole('button', { name: `Show view ${name}`, exact: true });
async function setup(page: Page, ...lines: string[]) {
  const errors = await openApp(page);
  for (const line of lines) await command(page, line);
  await tab(page, 'Layers');
  return errors;
}

function pixels(row: Locator) {
  return row.locator('canvas').evaluate((c: HTMLCanvasElement) => {
    const ctx = c.getContext('2d');
    if (!ctx) throw new Error('Missing drawing');
    const rgba = ctx.getImageData(0, 0, c.width, c.height).data;
    const colours = new Set(new Uint32Array(rgba.buffer));
    if (colours.size < 2) throw new Error('Empty drawing');
    return c.toDataURL();
  });
}

test('a new circle stays outside previews until explicitly listed, and the panel warns', async ({
  page,
}) => {
  const errors = await setup(
    page,
    'A=(0,0)',
    'B=(1,0)',
    '@view start [layers=main] [viewport=0,0,55] [frame=400,300] [ask="Where?"]',
    '@view next [layers=main] [viewport=0,0,55] [frame=400,300] [ask="Why?"]',
  );
  const first = show(page, 'start');
  const second = show(page, 'next');
  const drawing = await pixels(first);
  expect(await pixels(second)).toBe(drawing);
  await command(page, '@layer late');
  await command(page, 'w=circle(A,B) [layers=late]');
  await tab(page, 'Layers');
  const warning = page.getByText('Unlisted layer late stays hidden in Present.');
  await expect(warning).toHaveCount(2);
  expect(await pixels(first)).toBe(drawing);
  expect(await pixels(second)).toBe(drawing);
  await second.click();
  await expect(page.getByLabel('late', { exact: true })).not.toBeChecked();
  await page.getByRole('switch', { name: 'Show layer late in view next' }).check();
  await expect(page.getByLabel('late', { exact: true })).toBeChecked();
  await expect(warning).toHaveCount(1);
  expect(await pixels(first)).toBe(drawing);
  expect(await pixels(second)).not.toBe(drawing);
  expect(errors).toEqual([]);
});

test('warnings describe the question students see and never block editing', async ({ page }) => {
  const errors = await setup(
    page,
    '@layer guides',
    'A=(0,0)',
    'B=(3,0)',
    'l=line(A,B) [layers=guides]',
    'P=on(l,2)',
    '@view start [layers=main,-guides] [ask="Where?"]',
    '@view same [layers=main,-guides] [note="Only the author"]',
    '@view empty [layers=-main,-guides]',
  );
  await expect(page.getByText('Dragging P can reveal hidden line l.')).toHaveCount(2);
  await expect(page.getByText('This view is empty.')).toBeVisible();
  const same = show(page, 'same');
  await expect(same).toContainText('Where?');
  await expect(page.getByText('Only the author')).toHaveCount(0);
  const repeated = page.getByText('Same drawing and question as view 1.');
  await expect(repeated).toBeVisible();
  await show(page, 'start').click();
  await expect(page.getByRole('button', { name: 'Ask first' })).toBeDisabled();
  await same.click();
  await expect(page.getByRole('button', { name: 'Ask first' })).toBeDisabled();
  await page.getByRole('textbox', { name: 'Question', exact: true }).fill('How?');
  await expect(repeated).toHaveCount(0);
  await expect(page.getByRole('button', { name: 'Ask first' })).toBeEnabled();
  await page.getByRole('switch', { name: 'Show layer guides in view same' }).check();
  await expect(page.getByText('Dragging P can reveal hidden line l.')).toHaveCount(1);
  expect(errors).toEqual([]);
});

test('Show from view explains both kinds of unsafe move and keeps the document', async ({
  page,
}) => {
  const errors = await setup(
    page,
    'A=(0,0)',
    'B=(2,0)',
    't=reflect(B)',
    '@layer inv=image(t,main)',
    '@view a [layers=main,-inv]',
    '@view b [layers=main,inv]',
  );
  const before = await text(page);
  const menu = page.getByRole('combobox', { name: 'Show from view…' });
  await clickWorld(page, 0, 0);
  await menu.selectOption('b');
  await expect(page.getByText(/source layer for inv/u)).toBeVisible();
  expect(await text(page)).toBe(before);
  await clickWorld(page, 4, 0);
  await menu.selectOption('a');
  await expect(page.getByText(/A\* belongs to the derived layer inv/u)).toBeVisible();
  expect(await text(page)).toBe(before);
  expect(errors).toEqual([]);
});

test('unicode limits use complete characters and refocusing a field begins a new edit', async ({
  page,
}) => {
  const errors = await setup(page, 'A=(0,0)', '@view a [layers=main]');
  await show(page, 'a').click();
  const question = page.getByRole('textbox', { name: 'Question', exact: true });
  const full = '🟣'.repeat(400);
  await question.fill(full);
  await question.press('End');
  await question.press('x');
  await expect(question).toHaveValue(full);
  await expect(page.getByText('a question can have at most 400 characters')).toBeVisible();
  await question.press('Tab');
  await question.fill('Z');
  await page.getByRole('button', { name: 'Undo', exact: true }).click();
  await expect(question).toHaveValue(full);
  await page.getByRole('button', { name: 'Undo', exact: true }).click();
  await expect(question).toHaveValue('');
  expect(errors).toEqual([]);
});

test('keyboard focus follows the row through moves, copies and insertion before a reveal', async ({
  page,
}) => {
  const errors = await setup(
    page,
    'A=(0,0)',
    '@view a [layers=main] [ask="One?"]',
    '@view b [layers=main] [ask="Two?"]',
    '@view c [layers=main] [ask="Three?"]',
  );
  const down = page.getByRole('button', { name: 'Move view a down' });
  await down.press('Enter');
  await expect(down).toBeFocused();
  await page.keyboard.press('Space');
  await expect(down).toBeDisabled();
  await expect(show(page, 'a')).toBeFocused();
  await page.keyboard.press('Enter');
  await page.getByRole('button', { name: 'Duplicate' }).press('Enter');
  await expect(show(page, 'view1')).toBeFocused();
  await expect(show(page, 'view1')).toBeInViewport();
  await page.getByRole('button', { name: 'Ask first' }).press('Space');
  await expect(show(page, 'view2')).toBeFocused();
  await expect(show(page, 'view2')).toBeInViewport();
  await expect(page.getByRole('textbox', { name: 'Question', exact: true })).toHaveValue('One?');
  expect(errors).toEqual([]);
});

test('Escape cancels a drag without reordering or opening the row', async ({ page }) => {
  const errors = await setup(
    page,
    'A=(0,0)',
    '@view a [layers=main] [ask="One?"]',
    '@view b [layers=main] [ask="Two?"]',
  );
  const row = show(page, 'a');
  const target = show(page, 'b');
  await row.hover();
  await page.mouse.down();
  await target.hover();
  await page.keyboard.press('Escape');
  await page.mouse.up();
  await expect(page.getByRole('button', { name: 'Move view a up' })).toBeDisabled();
  await expect(row).toHaveAttribute('aria-expanded', 'false');
  await row.click();
  await expect(row).toHaveAttribute('aria-expanded', 'true');
  expect(errors).toEqual([]);
});
