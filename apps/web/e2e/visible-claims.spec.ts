import { expect, test } from '@playwright/test';
import { command, openApp, textArea } from './helpers';

test('claim entry immediately shows independent current-figure results and restores them from source', async ({
  page,
}) => {
  await openApp(page, './index.html');
  const list = page.getByRole('list', { name: 'Claims in this figure' });
  await expect(list).toHaveCount(0);
  await command(page, 'A=(0,3); B=(-3,-1); C=(3,-1); D=(1,-4)');
  await command(page, 'claim angle ABC = angle ACB; claim AB = AC; claim ABCD cyclic');
  await expect(list.getByRole('listitem')).toHaveCount(3);
  await expect(list.getByText('True', { exact: true })).toHaveCount(2);
  await expect(list.getByText('False', { exact: true })).toHaveCount(1);
  const source = await textArea(page);
  const before = await source.inputValue();
  await source.fill(before.replace('D = (1, -4)', 'D = (0, -13/4)'));
  await source.press('Control+Enter');
  await expect(list.getByText('True', { exact: true })).toHaveCount(3);
  await expect(page.getByRole('status', { name: 'Local save status' })).toContainText(
    'Saved locally',
  );
  await page.reload();
  await expect(list.getByText('True', { exact: true })).toHaveCount(3);
  await command(page, 'claim angle AAB = angle ACB');
  await expect(list.getByText('Undefined', { exact: true })).toHaveCount(1);
});
