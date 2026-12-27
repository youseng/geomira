import { expect, test } from '@playwright/test';
import { openApp, selectExample } from './helpers';

test('handout keeps the resize handle on an unchanged diagram when fonts arrive', async ({
  page,
}) => {
  const errors = await openApp(page, './index.html');
  await selectExample(page, 'nine-point-circle');
  await page.getByRole('button', { name: 'Export', exact: true }).click();
  await page.getByRole('button', { name: 'PDF handout…' }).click();
  const preview = page.getByRole('dialog', { name: 'PDF handout' }).locator('.pdf-pages');
  await expect(preview).toHaveAttribute('data-ready', 'true');
  const figure = preview.locator('figure');
  await figure.focus();
  const preserved = await preview.evaluate(async (pages) => {
    const handle = pages.querySelector('.pdf-resize');
    const layout = new Promise<void>((resolve) => {
      const observer = new MutationObserver(() => {
        observer.disconnect();
        resolve();
      });
      observer.observe(pages, { childList: true });
    });
    document.fonts.dispatchEvent(new Event('loadingdone'));
    await layout;
    return handle !== null && handle === pages.querySelector('.pdf-resize');
  });
  expect(preserved).toBe(true);
  await expect(figure).toBeFocused();
  expect(errors).toEqual([]);
});
