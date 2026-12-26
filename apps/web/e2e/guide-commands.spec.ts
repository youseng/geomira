/** Collect the displayed commands from the published page, then actually use them. */
import { expect, test, type Page } from '@playwright/test';
import { clickWorld, command, dragWorld, openApp, tab, text, tool } from './helpers';

test('the comparison switch leaves the drawing clear on small laptops', async ({ page }) => {
  await page.goto('./guide.html');
  for (const width of [861, 960, 1024, 1180, 1280]) {
    await page.setViewportSize({ width, height: 720 });
    const photo = await page
      .getByRole('group', { name: 'Compare inversion layers' })
      .getByRole('img')
      .boundingBox();
    const control = await page.getByRole('button', { name: 'Both', exact: true }).boundingBox();
    if (!photo || !control) throw new Error('Comparison missing');
    // The blue circle reaches the top of its arc at y=72 of the 654px image.
    expect(control.y + control.height, String(width)).toBeLessThan(
      photo.y + (photo.height * 72) / 654,
    );
  }
});

async function copy(page: Page, id: string) {
  const block = page.locator('#' + id + ' pre[data-run]').first();
  await block.getByRole('button').click();
  await expect(block.getByRole('button')).toHaveText('Copied');
  return page.evaluate(() => navigator.clipboard.readText());
}

test('pasting the copied GeoGebra transfer and arc recipes rebuilds the figure', async ({
  page,
  context,
}) => {
  await context.grantPermissions(['clipboard-read', 'clipboard-write']);
  await page.goto('./guide.html#geogebra');
  const setup = await copy(page, 'geogebra');
  expect(setup).not.toContain('\n');
  const arc = await copy(page, 'intersection');
  const dependent = await copy(page, 'conditions');
  const lengths = await copy(page, 'claims');
  const errors = await openApp(page);
  for (const line of [setup, arc, dependent, lengths]) await command(page, line);
  const result = await text(page);
  expect(result).toContain('other(A)');
  expect(result).toContain(
    'branch_P = condition_path("equal/all/all/P/primary", A, B, 1, segment(B, C)',
  );
  expect(result).toContain('P = condition_member(branch_P, "choose")');
  expect(result.match(/^claim /gmu)).toHaveLength(2);
  expect(errors).toEqual([]);
});

test('the starter can be inverted with the two named tools, then edited in the new layer', async ({
  page,
}) => {
  await page.goto('./guide.html');
  const href = await page.getByRole('link', { name: 'Open starter' }).getAttribute('href');
  if (!href) throw new Error('Missing starter');
  const errors = await openApp(page, href);
  await tool(page, 'Inversion');
  await clickWorld(page, 0, -3);
  await tool(page, 'Layer from transform');
  await tab(page, 'Objects');
  await page.getByRole('button', { name: 'f', exact: true }).click();
  await tab(page, 'Layers');
  await page.getByLabel('Build new objects in layer 2').check();
  await page.getByRole('checkbox', { name: 'main', exact: true }).uncheck();
  await tool(page, 'Midpoint');
  await clickWorld(page, -1.5, 1.5);
  await clickWorld(page, 1.8, 0.9);
  const result = await text(page);
  expect(result).toContain('@layer image = image(f, main)');
  expect(result).toContain('midpoint(B*, C*) [layers=image]');
  expect(errors).toEqual([]);
});

test('a manual copy still joins commands when the browser blocks clipboard access', async ({
  page,
}) => {
  await page.addInitScript(() => {
    Object.defineProperty(navigator, 'clipboard', { value: undefined });
  });
  await page.goto('./guide.html#geogebra');
  const block = page.locator('#geogebra pre[data-run]').first();
  await block.getByRole('button').click();
  const input = block.getByRole('textbox', { name: 'Command to copy' });
  await expect(input).toBeFocused();
  await expect(input).toHaveValue(/; l = line\(A, I\)$/u);
  expect(
    await input.evaluate(
      (el) =>
        el instanceof HTMLInputElement &&
        el.selectionStart === 0 &&
        el.selectionEnd === el.value.length,
    ),
  ).toBe(true);
});

test('print keeps the worked links and branch explanations even after isolating the image', async ({
  page,
}) => {
  await page.goto('./guide.html#inversion');
  await page.getByRole('button', { name: 'Image', exact: true }).click();
  const explanation = page.locator('#inversion details p').first();
  await expect(explanation).toBeHidden();
  await page.emulateMedia({ media: 'print' });
  await expect(page.getByRole('link', { name: 'Open starter', exact: true })).toBeVisible();
  await expect(page.locator('#index')).toHaveCSS('position', 'static');
  await expect(page.locator('#index nav a:visible')).toHaveCount(9);
  await expect(page.locator('#inversion .compare figure:visible')).toHaveCount(1);
  await expect(page.locator('#inversion .compare figure:visible img')).toHaveAttribute(
    'src',
    /both\.png$/u,
  );
  await expect(explanation).toBeVisible();
  await expect(page.getByRole('button', { name: 'Copy', exact: true })).toHaveCount(0);
  await page.emulateMedia({ media: 'screen' });
  await expect(page.locator('#inversion .compare figure:visible img')).toHaveAttribute(
    'src',
    /inverted\.png$/u,
  );
  await expect(explanation).toBeHidden();
});

test('the archive exercise measures a changing angle with a constant sum', async ({
  page,
  context,
}) => {
  await context.grantPermissions(['clipboard-read', 'clipboard-write']);
  await page.goto('./guide.html#archive');
  const link = page.getByRole('link', { name: 'Preview IMO 2023 P6', exact: true });
  await expect(link).toHaveAttribute('href', './#examples/imo-2023-p6');
  const change = page.getByRole('group', { name: 'Compare angle measurements' });
  await expect(change.locator('figcaption:visible')).toContainText('171.15');
  await change.getByRole('button', { name: 'After dragging' }).click();
  await expect(change.locator('figcaption:visible')).toContainText('178.01');
  await expect(page.locator('#inversion .compare figure:visible img')).toHaveAttribute(
    'src',
    /both\.png$/u,
  );
  const line = await copy(page, 'archive');
  const href = await link.getAttribute('href');
  if (!href) throw new Error('Missing preview');
  const errors = await openApp(page, href);
  await page.getByRole('button', { name: 'Open example' }).click();
  await command(page, line);
  await tab(page, 'Objects');
  const values = page.getByRole('region', { name: 'Measurements' }).locator('.measurement-value');
  await expect(values.last()).toContainText('480.00');
  const before = await values.first().innerText();
  if ((page.viewportSize()?.width ?? 0) <= 760)
    await page.getByRole('button', { name: 'Hide panels', exact: true }).click();
  await dragWorld(page, [0, Math.sqrt(48) * 0.07], [0, 0.73]);
  await tab(page, 'Objects');
  await expect(values.first()).not.toHaveText(before);
  await expect(values.last()).toContainText('480.00');
  expect(errors).toEqual([]);
});
