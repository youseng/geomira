import { fileURLToPath } from 'node:url';
import { expect, test } from '@playwright/test';
import { command, openApp, tool, text, clickWorld, dragWorld, selectExample } from './helpers';
test('plots both loci, snaps the selected intersection and reopens the same figure', async ({
  page,
}) => {
  await openApp(page);
  await command(page, 'A=(1,2); B=(-1,0); C=(1,0); M=midpoint(A,B)');
  await tool(page, 'Move such that');
  const form = page.getByRole('dialog', { name: 'Move such that' });
  await form.getByLabel('Free point').selectOption('A');
  await form.getByLabel('Condition', { exact: true }).fill('AB = AC');
  await form.getByRole('button', { name: 'Add condition' }).click();
  await form.getByLabel('Condition 2', { exact: true }).fill('2AM = 2');
  await form.getByRole('button', { name: 'Plot conditions' }).click();
  const card = page.getByRole('region', { name: 'Move such that preview' });
  const options = card.getByLabel('Found positions');
  await expect(options.locator('option')).toHaveCount(2);
  const below = await options
    .locator('option')
    .evaluateAll((os) => os.find((o) => o.textContent.includes(', -1.732'))?.getAttribute('value'));
  if (!below) throw new Error('Missing lower intersection');
  await options.selectOption(below);
  await card.getByRole('button', { name: 'Snap point' }).click();
  await expect(page.getByText(/Scaled residuals/).first()).toBeVisible();
  const saved = await text(page);
  expect(saved).toMatch(/A = \([^,]+, -1\.73205/);
  await expect(page.getByRole('status', { name: 'Local save status' })).toContainText(/saved/i);
  await page.reload();
  expect(await text(page)).toBe(saved);
});
test('runs a typed condition and cancels the preview without changing the document', async ({
  page,
}) => {
  await openApp(page);
  await command(page, 'A=(1,1); B=(-1,0); C=(1,0)');
  const before = await text(page);
  await command(page, 'Move A such that AB = AC');
  const card = page.getByRole('region', { name: 'Move such that preview' });
  await expect(card.getByRole('button', { name: 'Snap point' })).toBeEnabled();
  await card.getByRole('button', { name: 'Cancel' }).click();
  expect(await text(page)).toBe(before);
});
test('refines a click on a single locus and reports a failed search in the visible view', async ({
  page,
}) => {
  await openApp(page);
  await command(page, 'A=(1,1); B=(-1,0); C=(1,0)');
  await command(page, 'Move A such that AB = AC');
  const card = page.getByRole('region', { name: 'Move such that preview' });
  await expect(card.getByRole('button', { name: 'Snap point' })).toBeEnabled();
  await clickWorld(page, 0, -1);
  await expect(card.getByRole('status')).toContainText(/, -/);
  await dragWorld(page, [0, -1], [0, 1]);
  await expect(card.getByRole('status')).toContainText(/, 1\./);
  await card.getByRole('button', { name: 'Snap point' }).click();
  expect(await text(page)).toMatch(/A = \([^,]+, 1/);
  await command(page, 'Move A such that AB = -1');
  await expect(card.getByRole('status')).toHaveText('No solution found in this view.');
  await expect(card.getByRole('button', { name: 'Snap point' })).toBeDisabled();
});
test('opens the tangent-circle diagram and snaps A at the ratio and concurrency crossing', async ({
  page,
}) => {
  const errors = await openApp(page);
  const fixture = fileURLToPath(
    new URL('../../../packages/editor/test/fixtures/move-tangent-circles.geo', import.meta.url),
  );
  await page.getByLabel('Open .geo file', { exact: true }).setInputFiles(fixture);
  await page
    .getByRole('dialog', { name: 'Document files' })
    .getByRole('button', { name: 'Continue', exact: true })
    .click();
  await expect(page.getByRole('dialog', { name: 'Document files' })).toHaveCount(0);
  await expect(
    page.getByRole('button', {
      name: 'File: Move A on the ratio and concurrency loci',
      exact: true,
    }),
  ).toBeVisible();
  await command(page, 'Move A such that 3MJ = KJ and L lies on circle TAD');
  const card = page.getByRole('region', { name: 'Move such that preview' });
  await expect(card.getByRole('status')).toContainText('(0.1617910546, 0.8729170436)', {
    timeout: 20000,
  });
  await card.getByRole('button', { name: 'Snap point' }).click();
  expect(await text(page)).toContain('A = (0.16179105');
  expect(errors).toEqual([]);
});
test('opens Move such that from the redesigned toolbar search', async ({ page }) => {
  await openApp(page);
  await command(page, 'A=(1,0); B=(0,0)');
  await page.keyboard.press('Control+k');
  const finder = page.getByRole('combobox', { name: 'Find a tool' });
  await finder.fill('snap point');
  await expect(
    page.getByRole('listbox', { name: 'Matching tools' }).getByRole('option').first(),
  ).toContainText('Move such that');
  await finder.press('Enter');
  const form = page.getByRole('dialog', { name: 'Move such that' });
  await form.getByLabel('Free point').selectOption('A');
  await form.getByLabel('Condition', { exact: true }).fill('AB=2');
  await form.getByRole('button', { name: 'Plot conditions' }).click();
  const preview = page.getByRole('region', { name: 'Move such that preview' });
  await expect(preview.getByRole('button', { name: 'Snap point' })).toBeEnabled();
  await preview.getByRole('button', { name: 'Cancel' }).click();
});

test('plots the spelled-out angle example shown in Move such that', async ({ page }) => {
  await openApp(page);
  await command(page, 'A=(1,1); B=(0,0); C=(2,0); D=(0,2); E=(1,2); F=(1,3)');
  await tool(page, 'Move such that');
  const dialog = page.getByRole('dialog', { name: 'Move such that' });
  const condition = dialog.getByLabel('Condition', { exact: true });
  const example = 'angle ABC = angle DEF';
  await expect(condition).toHaveAttribute('placeholder', example);
  await condition.fill(example);
  await dialog.getByRole('button', { name: 'Plot conditions' }).click();
  const preview = page.getByRole('region', { name: 'Move such that preview' });
  await expect(preview.getByRole('button', { name: 'Snap point' })).toBeEnabled();
});

test('IMO 2026 P2 checks all three angles without drawing a grid for the built-in equality', async ({
  page,
}) => {
  const errors = await openApp(page, './index.html');
  await selectExample(page, 'imo-2026-p2');
  await command(
    page,
    'Move K such that angle KBA = angle ACL and angle LBK = angle LNC and angle LCK = angle BMK',
  );
  const card = page.getByRole('region', { name: 'Move such that preview' });
  await expect(card.getByRole('button', { name: 'Snap point' })).toBeEnabled({ timeout: 20000 });
  const paths = page.getByRole('img', { name: 'Condition loci' }).locator('path.move-locus');
  await expect(paths).toHaveCount(3);
  await expect(paths.nth(0)).toHaveAttribute('d', '');
  await expect(card.locator('.move-key').first()).toContainText('no curve found');
  for (const i of [1, 2]) await expect(paths.nth(i)).toHaveAttribute('d', /^M.+L/u);
  await card.getByRole('button', { name: 'Minimize preview' }).click();
  const zoom = page.getByLabel('Geometry canvas');
  const previous = await zoom.getAttribute('data-zoom');
  await page.getByRole('button', { name: 'Zoom in', exact: true }).click();
  await expect(zoom).not.toHaveAttribute('data-zoom', previous ?? '');
  await expect(paths).toHaveCount(3);
  await card.getByRole('button', { name: 'Expand preview' }).click();
  await expect(card.getByRole('button', { name: 'Snap point' })).toBeEnabled({ timeout: 20000 });
  await card.getByRole('button', { name: 'Cancel' }).click();
  expect(errors).toEqual([]);
});
