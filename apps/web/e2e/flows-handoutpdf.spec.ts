import { expect, test } from '@playwright/test';
import { openApp, selectExample } from './helpers';

test('the PDF uses the preview page count, paper dimensions and content in the same order', async ({
  page,
}, info) => {
  await openApp(page, './index.html');
  await selectExample(page, 'nine-point-circle');
  await page.getByRole('button', { name: 'Export', exact: true }).click();
  await page.getByRole('button', { name: 'PDF handout…' }).click();
  const dialog = page.getByRole('dialog', { name: 'PDF handout' });
  const preview = dialog.locator('.pdf-pages');
  await dialog.getByRole('combobox', { name: 'Paper', exact: true }).selectOption('Letter');
  await dialog
    .getByRole('combobox', { name: 'Orientation', exact: true })
    .selectOption('Landscape');
  const labelHeight = () =>
    preview
      .locator('.pdf-vector text')
      .first()
      .evaluate((node) => node.getBoundingClientRect().height);
  const originalLabel = await labelHeight();
  const handle = preview.locator('.pdf-resize');
  await handle.scrollIntoViewIfNeeded();
  const box = await handle.boundingBox();
  if (!box) throw new Error('Missing resize handle');
  const x = box.x + box.width / 2,
    y = box.y + box.height / 2;
  await page.mouse.move(x, y);
  await page.mouse.down();
  await page.mouse.move(x - 40, y, { steps: 4 });
  await page.mouse.up();
  expect(
    Number(await dialog.getByRole('slider', { name: /Figure width/u }).inputValue()),
  ).toBeLessThan(85);
  expect(await labelHeight()).toBeCloseTo(originalLabel, 1);
  await dialog.getByLabel('Edit section').selectOption('2');
  const words = Array.from({ length: 1350 }, (_, i) => 'step' + String(i));
  await dialog
    .getByLabel('Section Markdown')
    .fill('# Argument\n\n' + words.join(' ') + '\n\nEnd of argument.');
  const count = await preview.locator('article').count();
  expect(count).toBeGreaterThan(1);
  expect(
    (await preview.locator('.pdf-content').allTextContents()).join(' ').match(/step\d+/gu),
  ).toEqual(words);
  await expect(dialog.getByRole('button', { name: 'Print / Save PDF…' })).toBeEnabled();
  const same = await page.evaluate(() => {
    window.dispatchEvent(new Event('beforeprint'));
    const a = document.querySelector('.pdf-pages'),
      b = document.querySelector('#pdf-print');
    const equal = a !== null && b !== null && a.innerHTML === b.innerHTML;
    window.dispatchEvent(new Event('afterprint'));
    return equal;
  });
  expect(same).toBe(true);
  const pdf = await page.pdf({
    preferCSSPageSize: true,
    printBackground: true,
    path: info.outputPath('handout.pdf'),
  });
  const bytes = pdf.toString('latin1');
  expect(bytes.match(/\/Type \/Page\b/gu)).toHaveLength(count);
  expect(bytes).toMatch(/\/MediaBox \[0 0 792 612\]/u);
  await expect(page.locator('#pdf-print')).toHaveCount(0);
});
