import { expect, test } from '@playwright/test';
import { command, openApp, tool } from './helpers';

test('types the shared-angle construction in a compact dialog', async ({ page }, info) => {
  const errors = await openApp(page);
  for (const definition of ['A=(1,3)', 'B=(-2,0)', 'C=(3,0)']) await command(page, definition);
  await tool(page, 'Point satisfying a condition');
  const dialog = page.getByRole('dialog', { name: 'Point satisfying a condition' });
  await dialog.getByLabel(/Where it lies/).fill('line BC');
  const condition = dialog.getByLabel('Condition', { exact: true });
  await expect(condition).toHaveAttribute('placeholder', /angle APB/);
  await condition.fill('angle APB = angle APC');
  const bounds = await dialog.boundingBox();
  expect(bounds?.width).toBeLessThanOrEqual(480);
  const input = dialog.getByRole('checkbox', { name: 'Show locus' });
  const label = dialog.getByText('Show locus', { exact: true });
  const checkbox = await input.boundingBox(),
    caption = await label.boundingBox();
  expect(checkbox?.width).toBeLessThanOrEqual(22);
  expect(checkbox && caption && caption.x - checkbox.x - checkbox.width).toBeGreaterThanOrEqual(0);
  expect(checkbox && caption && caption.x - checkbox.x - checkbox.width).toBeLessThanOrEqual(12);
  await expect(dialog.getByRole('button', { name: 'Construct' })).toBeInViewport({ ratio: 1 });
  await info.attach('Conditional point dialog', {
    body: await dialog.screenshot({ path: info.outputPath('condition-dialog.png') }),
    contentType: 'image/png',
  });
  await dialog.getByRole('button', { name: 'Construct' }).click();
  await expect(dialog).toHaveCount(0);
  await expect(page.getByText(/P · Infinitely many solutions/)).toBeVisible();
  expect(errors).toEqual([]);
});
