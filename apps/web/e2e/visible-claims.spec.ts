import { expect, test } from '@playwright/test';
import { command, openApp, screenOf, textArea } from './helpers';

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

test('a verdict changes before releasing a dragged point and clears when the claim is removed', async ({
  page,
}) => {
  await openApp(page, './index.html');
  await command(page, 'A=(-2,0); B=(2,0); M=(0,0); claim AM = MB');
  const results = page.getByRole('list', { name: 'Claims in this figure' });
  await expect(results).toContainText('True');
  const start = await screenOf(page, 0, 0);
  await page.mouse.move(start.x, start.y);
  await page.mouse.down();
  await page.mouse.move(start.x + 20, start.y, { steps: 4 });
  await expect(results).toContainText('False');
  await page.mouse.up();
  const source = await textArea(page);
  await source.fill(
    (await source.inputValue())
      .split('\n')
      .filter((l) => !l.startsWith('claim '))
      .join('\n'),
  );
  await source.press('Control+Enter');
  await expect(results).toHaveCount(0);
});
