import { expect, test } from '@playwright/test';
import { boardButton, prepareBoard } from './present-helpers';

test('the printed views retain formulas and framing and hide notes, saved ink and unlisted objects', async ({
  page,
}, info) => {
  const errors = await prepareBoard(
    page,
    [
      '@version 1',
      '@layer late',
      '@view first [layers=main] [viewport=0,0,10] [frame=400,400] [ask="Find $$x^2$$"] [note="FIRSTPRIVATE"]',
      '@view second [layers=main] [viewport=0,0,10] [frame=400,400] [ask="Why?"] [note="SECONDPRIVATE"]',
      '@view detail [layers=main] [viewport=0,0,20] [frame=400,400] [ask=""] [note="THIRDPRIVATE"]',
      'A=(0,0)',
      'B=(4,0)',
      'Z=(1,1) [layers=late]',
      '@stroke "#334455" 3 0 0 1 1',
    ].join('\n'),
  );
  await boardButton(page, 'Export').click();
  await boardButton(page, 'PDF handout…').click();
  const dialog = page.getByRole('dialog', { name: 'PDF handout' });
  await dialog.getByLabel('Figure caption').fill('My own figure');
  await dialog.getByRole('button', { name: 'Add all views' }).click();
  const pages = dialog.locator('.pdf-pages');
  const figures = pages.locator('figure');
  await expect(figures).toHaveCount(3);
  await expect(figures.first()).toContainText('My own figure');
  await expect(figures.nth(1).locator('figcaption math msup')).toHaveCount(1);
  await expect(figures.nth(1)).toContainText('Why?');
  await expect(figures.last().locator('figcaption')).toHaveCount(0);
  await expect(figures.first().locator('[data-name="Z"]')).toHaveCount(1);
  for (const i of [1, 2]) {
    await expect(figures.nth(i).locator('[data-name="Z"], [data-name="Stroke 1"]')).toHaveCount(0);
  }
  const distance = async (i: number) => {
    const figure = figures.nth(i);
    const x = async (name: string) =>
      Number(await figure.locator('[data-name="' + name + '"] circle').getAttribute('cx'));
    return (await x('B')) - (await x('A'));
  };
  const span = await distance(1);
  expect(span).toBeGreaterThan(0);
  expect(await distance(2)).toBeCloseTo(2 * span, 2);
  await dialog.getByRole('button', { name: 'Zoom in' }).click();
  expect(await distance(1)).toBeGreaterThan(span);
  await dialog.getByRole('button', { name: 'Reset framing' }).click();
  expect(await distance(1)).toBe(span);
  await dialog.getByLabel('Edit section').selectOption({ label: '1. Diagram' });
  await dialog.getByRole('button', { name: 'Remove section' }).click();
  await expect(dialog.getByRole('button', { name: 'Print / Save PDF…' })).toBeEnabled();
  const sheets = await page.evaluate(() => {
    window.dispatchEvent(new Event('beforeprint'));
    const result = document.querySelector('#pdf-print')?.innerHTML;
    window.dispatchEvent(new Event('afterprint'));
    return result;
  });
  expect(sheets).toContain('Why?');
  expect(sheets).toContain('<msup>');
  expect(sheets).not.toMatch(/FIRSTPRIVATE|SECONDPRIVATE|THIRDPRIVATE|data-name="Z"|Stroke 1/u);
  const pdf = await page.pdf({ path: info.outputPath('views.pdf'), preferCSSPageSize: true });
  const bytes = pdf.toString('latin1');
  expect(bytes).not.toMatch(/FIRSTPRIVATE|SECONDPRIVATE|THIRDPRIVATE/u);
  expect(bytes.match(/\/Type \/Page\b/gu)).toHaveLength(await pages.locator('article').count());
  expect(errors).toEqual([]);
});

test('reopening the same handout on a resized canvas keeps its prepared framing', async ({
  page,
}) => {
  const errors = await prepareBoard(
    page,
    [
      '@version 1',
      '@view first [layers=main] [viewport=1,2,50] [frame=700,400] [ask="What do you see?"] [note="Hold"]',
      'A=(0,0)',
      'B=(3,2)',
    ].join('\n'),
  );
  const open = async () => {
    await boardButton(page, 'Export').click();
    await boardButton(page, 'PDF handout…').click();
  };
  await open();
  const dialog = page.getByRole('dialog', { name: 'PDF handout' });
  await dialog.getByRole('button', { name: 'Add all views' }).click();
  const figure = dialog.locator('.pdf-pages figure');
  const rectangle = () => figure.locator('.pdf-vector svg').getAttribute('viewBox');
  const first = await rectangle();
  expect(first).toBeTruthy();
  await dialog.getByRole('button', { name: 'Close', exact: true }).click();
  await page.setViewportSize({ width: 1520, height: 640 });
  await open();
  await expect(figure).toContainText('What do you see?');
  expect(await rectangle()).toBe(first);
  expect(errors).toEqual([]);
});
