import { expect, test } from '@playwright/test';
import { openApp } from './helpers';

test('the hosted archive waits for a request and retries a damaged download on the same lesson', async ({
  page,
}) => {
  let attempts = 0;
  let release = () => {};
  const held = new Promise<void>((resolve) => {
    release = resolve;
  });
  await page.route('**/walkthroughs-*.json', async (route) => {
    if (++attempts > 1) return route.continue();
    await held;
    return route.fulfill({ status: 200, contentType: 'application/json', body: '[]' });
  });
  const errors = await openApp(page, './index.html');
  expect(attempts).toBe(0);
  await page.goto('./index.html#examples/walk-egmo-2017-p1');
  await expect(page.getByText('Loading examples…')).toBeVisible();
  release();
  await expect(page.getByRole('alert')).toContainText('Could not load examples');
  await page.getByRole('button', { name: 'Try again', exact: true }).click();
  const modal = page.getByRole('dialog', { name: 'Examples', exact: true });
  await expect(
    modal.getByRole('option').and(modal.locator('[aria-selected="true"]')),
  ).toHaveAttribute('id', 'walk-egmo-2017-p1');
  await modal.getByRole('button', { name: 'Open example' }).click();
  await page.goto('./index.html#examples/walk-igo-2019-i2');
  await expect(modal.getByRole('listbox').getByRole('option')).toHaveAttribute(
    'id',
    'walk-igo-2019-i2',
  );
  expect(attempts).toBe(2);
  expect(errors).toEqual([]);
});
