import { expect, test } from '@playwright/test';
import { expectSavedFigure, openApp, tab } from './helpers';

test('removing a hidden answer layer warns before changing the student drawing or board', async ({
  page,
}) => {
  const errors = await openApp(page, './index.html');
  await expectSavedFigure(page);
  const source = [
    '@version 1',
    '@title "Find the midpoint"',
    '@layer given',
    '@layer answer [visible=false]',
    '@view question [layers=main,given,-answer] [note="Teacher only"]',
    'A=(-3,-2) [layers=given]',
    'B=(3,-2) [layers=given]',
    'M=midpoint(A,B) [layers=answer]',
    'u=circle(M,A) [layers=answer]',
  ];
  await page.getByLabel('Open .geo file', { exact: true }).setInputFiles({
    name: 'midpoint.geo',
    mimeType: 'text/plain',
    buffer: Buffer.from(source.join('\n')),
  });
  await expectSavedFigure(page, 'Find the midpoint');
  const button = (name: string) => page.getByRole('button', { name, exact: true });
  const handout = page.getByRole('dialog', { name: 'PDF handout' });
  const inspect = async () => {
    await button('Export').click();
    await button('PDF handout…').click();
    const preview = handout.locator('.pdf-pages');
    await expect(preview.locator('[data-name="A"]')).toHaveCount(1);
    await expect(preview.locator('[data-name="M"]')).toHaveCount(0);
    await expect(preview.locator('[data-name="u"]')).toHaveCount(0);
  };
  await inspect();
  await handout.getByLabel('Figure caption').fill('Find the midpoint');
  await handout.getByRole('button', { name: 'Close', exact: true }).click();
  await expectSavedFigure(page, 'Find the midpoint');
  await tab(page, 'Layers');
  await button('Remove layer 3').click();
  const review = page.getByRole('dialog', { name: 'Remove layer answer?' });
  await expect(review).toContainText('M, u');
  await expect(review).toContainText('question');
  await expect(review).toContainText(/handout section 1/iu);
  await expect(review).not.toContainText('Teacher only');
  await review.getByRole('button', { name: 'Cancel' }).click();
  await expect(button('Remove layer 3')).toBeVisible();
  await inspect();
  expect(errors).toEqual([]);
});
