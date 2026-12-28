import { expect, test, type Page } from '@playwright/test';
import { openApp, tab, text, textArea } from './helpers';

async function svg(page: Page) {
  await page.getByRole('button', { name: 'Export', exact: true }).click();
  await page.getByRole('button', { name: 'SVG', exact: true }).click();
  const dialog = page.getByRole('dialog', { name: 'Export' });
  const content = await dialog.getByLabel('Export content').inputValue();
  await dialog.getByRole('button', { name: 'Close', exact: true }).click();
  await expect(dialog).toHaveCount(0);
  return page.evaluate((xml) => {
    const doc = new DOMParser().parseFromString(xml, 'image/svg+xml');
    return Array.from(doc.querySelectorAll('text'), (node) => node.textContent);
  }, content);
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
  expect(await svg(app)).toEqual(['A', 'B/C*', 'C/B*']);
  await layers('twice').check();
  expect(await svg(app)).toEqual(['A', 'B/C*/B**', 'C/B*/C**']);
  await layers('image').uncheck();
  expect(await svg(app)).toEqual(['A', 'B/B**', 'C/C**']);
  await layers('twice').uncheck();
  expect(await svg(app)).toEqual(['A', 'B', 'C']);
  const source = await text(app);
  expect(source).toContain('f = sqrt_bc(ABC)');
  expect(source).toContain('@layer twice = image(f, image)');
  expect(source).not.toContain('B/C*');
  await app.close();
});

test('a line and circle can exchange names under inversion without changing the source', async ({
  page,
}) => {
  const errors = await openApp(page);
  const figure = `@version 1
@layer image = image(f, main)
O = (0, 0) [noimage]
D = (1, 0) [noimage]
A = (2, 0) [noimage]
E = (2, 1) [noimage]
g = circle(D, O) [label="g"]
l = line(A, E) [label="l"]
f = inversion(O, 4)`;
  await (await textArea(page)).fill(figure);
  await tab(page, 'Layers');
  const image = page.getByRole('checkbox', { name: 'image', exact: true });
  await expect(image).toBeChecked();
  expect(await svg(page)).toEqual(['g/l*', 'l/g*', 'O', 'D', 'A', 'E']);
  await image.uncheck();
  expect(await svg(page)).toEqual(['g', 'l', 'O', 'D', 'A', 'E']);
  expect(await text(page)).not.toContain('g/l*');
  expect(errors).toEqual([]);
});
