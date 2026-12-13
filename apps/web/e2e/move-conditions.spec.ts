import { expect, test, type Page } from '@playwright/test';
import { command, openApp, tool, text, clickWorld } from './helpers';

const conditions = ['AB = AC', '2AM = CF', 'A lies on circle w', 'AD = AE'];
const setup =
  'A=(1,2); B=(-1,0); C=(1,0); D=(0,2); E=(0,0); F=(2,1); M=midpoint(A,B); w=circle(C,F); g=line(D,E)';
const form = (page: Page) => page.getByRole('dialog', { name: 'Move such that' });
const card = (page: Page) => page.getByRole('region', { name: 'Move such that preview' });

test('Move starts with one row, adds up to four and keeps edits through removal and preview', async ({
  page,
}) => {
  const errors = await openApp(page, './index.html');
  await command(page, setup);
  await tool(page, 'Move such that');
  const dialog = form(page);
  const inputs = dialog.getByRole('textbox');
  const add = dialog.getByRole('button', { name: 'Add condition' });
  await dialog.getByLabel('Free point').selectOption('A');
  await expect(inputs).toHaveCount(1);
  for (const [i, line] of conditions.entries()) {
    if (i > 0) {
      await add.click();
      await expect(inputs.nth(i)).toBeFocused();
    }
    await inputs.nth(i).fill(line);
  }
  await expect(inputs).toHaveCount(4);
  await expect(add).toHaveCount(0);
  await dialog.getByRole('button', { name: 'Remove condition 2' }).click();
  await expect(inputs).toHaveCount(3);
  await expect(inputs.nth(1)).toHaveValue('A lies on circle w');
  await expect(inputs.nth(2)).toHaveValue('AD = AE');
  await add.click();
  await inputs.nth(3).fill('AX = AB');
  const plot = dialog.getByRole('button', { name: 'Plot conditions' });
  await plot.click();
  await expect(dialog.getByRole('alert')).toContainText(/Condition 4.*Unknown object X/u);
  await inputs.nth(3).fill('2AM = CF');
  await expect(dialog.getByRole('alert')).toHaveCount(0);
  await plot.click();
  const preview = card(page);
  const snap = preview.getByRole('button', { name: 'Snap point' });
  await expect(snap).toBeEnabled();
  await expect(preview.getByRole('status')).toContainText(', 1.0000000000)');
  await expect(preview.locator('.move-key')).toHaveCount(4);
  await preview.getByRole('button', { name: 'Edit conditions' }).click();
  await expect(inputs).toHaveCount(4);
  await expect(inputs.nth(3)).toHaveValue('2AM = CF');
  await expect(dialog.getByLabel('Free point')).toHaveValue('A');
  await plot.click();
  await snap.click();
  await expect(preview).toHaveCount(0);
  await expect(page.getByRole('img', { name: 'Condition loci' })).toHaveCount(0);
  await expect(page.getByText(/Scaled residuals/u).first()).toBeVisible();
  await command(page, 'claim AB = AC; claim AD = AE');
  await page.getByRole('tab', { name: 'Objects', exact: true }).click();
  await expect(
    page.getByRole('region', { name: 'Claims', exact: true }).locator('strong'),
  ).toHaveText(['True', 'True']);
  expect(errors).toEqual([]);
});

test('the typed command plots four distinct strokes over a faded drawing and cannot snap a partial match', async ({
  page,
}) => {
  const errors = await openApp(page, './index.html');
  await command(page, setup);
  const before = await text(page);
  await command(page, 'Move A such that ' + conditions.join(' and '));
  const preview = card(page);
  const map = page.getByRole('img', { name: 'Condition loci' });
  const paths = map.locator('path.move-locus');
  await expect(paths).toHaveCount(4);
  const opacity = await map
    .locator('rect')
    .evaluate((e) => Number(getComputedStyle(e).fillOpacity));
  expect(opacity).toBeGreaterThan(0);
  expect(opacity).toBeLessThan(1);
  const strokes = await paths.evaluateAll((list) =>
    list.map((e) => [getComputedStyle(e).stroke, getComputedStyle(e).strokeDasharray]),
  );
  expect(new Set(strokes.map(([color]) => color)).size).toBe(4);
  expect(new Set(strokes.map(([, dash]) => dash)).size).toBe(4);
  expect(
    await preview
      .locator('.move-key path')
      .evaluateAll((list) =>
        list.map((e) => [getComputedStyle(e).stroke, getComputedStyle(e).strokeDasharray]),
      ),
  ).toEqual(strokes);
  await expect(map.locator('.move-root')).toHaveCount(1);
  await preview.getByRole('button', { name: 'Minimize preview' }).click();
  await expect(map).toBeVisible();
  await expect(preview.locator('.move-key')).toHaveCount(0);
  await clickWorld(page, 0, 1);
  await preview.getByRole('button', { name: 'Expand preview' }).click();
  await preview.getByRole('button', { name: 'Edit conditions' }).click();
  const dialog = form(page);
  for (const [i, line] of conditions.entries())
    await expect(dialog.getByRole('textbox').nth(i)).toHaveValue(line);
  await dialog.getByRole('textbox').last().fill('AD = AE + 1');
  await dialog.getByRole('button', { name: 'Plot conditions' }).click();
  await expect(preview.getByRole('status')).toHaveText('No solution found in this view.');
  await expect(map.locator('.move-root')).toHaveCount(0);
  await expect(preview.getByRole('button', { name: 'Snap point' })).toBeDisabled();
  await preview.getByRole('button', { name: 'Cancel' }).click();
  await expect(map).toHaveCount(0);
  expect(await text(page)).toBe(before);
  expect(errors).toEqual([]);
});
