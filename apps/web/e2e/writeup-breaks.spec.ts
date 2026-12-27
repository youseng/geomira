import { readFile } from 'node:fs/promises';
import { expect, test } from '@playwright/test';
import { openApp, tab } from './helpers';

test('Live mode reveals a section break at the cursor and downloads the original dashes', async ({
  page,
}) => {
  const errors = await openApp(page, './index.html');
  await tab(page, 'Write-up');
  const live = page.getByRole('textbox', { name: 'Write-up editor', exact: true });
  const raw = 'Claim 1\n---\nClaim 2\n\n***\n\nEnd';
  await live.fill(raw);
  await live.press('Control+End');
  const marker = live.getByText('Section break', { exact: true });
  await expect(marker).toBeVisible();
  await expect(live.getByRole('heading')).toHaveCount(0);
  await expect(live.getByRole('separator')).toHaveCount(1);
  await expect(live).not.toContainText('---');
  await marker.click();
  await expect(live).toBeFocused();
  await expect(marker).toHaveCount(0);
  await expect(live).toContainText('---');
  await live.press('ArrowDown');
  await expect(marker).toBeVisible();
  await live.press('ArrowUp');
  await expect(live).toContainText('---');
  await page.getByRole('button', { name: 'Source', exact: true }).click();
  const source = page.getByRole('textbox', { name: 'Write-up source', exact: true });
  await expect(source).toContainText('---');
  await expect(source).toContainText('***');
  const downloading = page.waitForEvent('download');
  await page.getByRole('button', { name: 'Download .md', exact: true }).click();
  expect(await readFile(await (await downloading).path(), 'utf8')).toBe(raw);
  expect(errors).toEqual([]);
});
