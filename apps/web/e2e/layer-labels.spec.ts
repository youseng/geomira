import { expect, test, type Page } from '@playwright/test';
import { tab, text } from './helpers';

async function svg(page: Page) {
  await page.getByRole('button', { name: 'Export', exact: true }).click();
  await page.getByRole('button', { name: 'SVG', exact: true }).click();
  const dialog = page.getByRole('dialog', { name: 'Export' });
  const content = await dialog.getByLabel('Export content').inputValue();
  await dialog.getByRole('button', { name: 'Close', exact: true }).click();
  await expect(dialog).toHaveCount(0);
  return content;
}

test('shared labels follow the visible layers in the editable inversion and its exports', async ({
  page,
}) => {
  await page.goto('./docs/inversion.html');
  const link = page.getByRole('link', { name: 'Open the three-layer example' });
  const [app] = await Promise.all([page.waitForEvent('popup'), link.click()]);
  await expect(app.getByLabel('Geometry canvas', { exact: true })).toBeVisible();
  await expect(app.getByRole('button', { name: 'File: One point, three names' })).toBeVisible();
  const layers = (name: string) => app.getByRole('checkbox', { name, exact: true });
  await tab(app, 'Layers');
  await expect(layers('twice')).not.toBeChecked();
  const two = await svg(app);
  expect(two).toContain('B/C′');
  expect(two).toContain('C/B′');
  expect(two).not.toContain('B″');
  await layers('twice').check();
  const three = await svg(app);
  expect(three).toContain('B/C′/B″');
  expect(three).toContain('C/B′/C″');
  await layers('image').uncheck();
  const ends = await svg(app);
  expect(ends).toContain('B/B″');
  expect(ends).not.toContain('B/C′');
  await layers('twice').uncheck();
  expect(await svg(app)).not.toContain('B/B″');
  const source = await text(app);
  expect(source).toContain('f = sqrt_bc(ABC)');
  expect(source).toContain('@layer twice = image(f, image)');
  expect(source).not.toContain('B/C′');
  await app.close();
});
