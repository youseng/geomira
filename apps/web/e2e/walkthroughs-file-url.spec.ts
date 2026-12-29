import { expect, test } from '@playwright/test';
import { openApp } from './helpers';
import { canvas } from './present-helpers';

test('a guided lesson opens from the single HTML file without an archive request', async ({
  page,
}) => {
  const requests: string[] = [];
  page.on('request', (request) => {
    if (request.resourceType() === 'fetch') requests.push(request.url());
  });
  const errors = await openApp(page, './index.html#examples/walk-egmo-2017-p1');
  const modal = page.getByRole('dialog', { name: 'Examples' });
  await modal.getByRole('button', { name: 'Present', exact: true }).click();
  await expect(canvas(page)).toBeVisible();
  await expect(page.getByRole('status')).toContainText('two right angles');
  expect(requests).toEqual([]);
  expect(errors).toEqual([]);
});
