import { expect, test } from '@playwright/test';
import { command, openApp, screenOf, textArea } from './helpers';

test('claim results expire, stay quiet on reopening, and return on a change', async ({ page }) => {
  await openApp(page, './index.html');
  const list = page.getByRole('status', { name: 'Claim results' });
  await expect(list.locator('strong')).toHaveCount(0);
  await command(page, 'A=(0,3); B=(-3,-1); C=(3,-1); D=(1,-4)');
  await command(page, 'claim angle ABC = angle ACB; claim AB = AC; claim ABCD cyclic');
  await expect(list.locator('strong')).toHaveCount(3);
  await expect(list.getByText('True', { exact: true })).toHaveCount(2);
  await expect(list.getByText('False', { exact: true })).toHaveCount(1);
  await expect(page.getByRole('status', { name: 'Local save status' })).toContainText(
    'Saved locally',
  );
  await expect(list.locator('strong')).toHaveCount(0);
  await page.reload();
  const source = await textArea(page);
  const before = await source.inputValue();
  expect(before).toContain('claim ');
  await expect(list.locator('strong')).toHaveCount(0);
  await source.fill(before.replace('D = (1, -4)', 'D = (0, -13/4)'));
  await source.press('Control+Enter');
  await expect(list.getByText('True', { exact: true })).toHaveCount(1);
  await expect(list.locator('strong')).toHaveCount(1);
  await command(page, 'claim angle AAB = angle ACB');
  await expect(list.getByText('Undefined', { exact: true })).toHaveCount(1);
});

test('a verdict changes before releasing a dragged point and clears when the claim is removed', async ({
  page,
}) => {
  await openApp(page, './index.html');
  await command(page, 'A=(-2,0); B=(2,0); M=(0,0); claim AM = MB');
  const results = page.getByRole('status', { name: 'Claim results' });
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
  await expect(results.locator('strong')).toHaveCount(0);
});

test('a near-unit segment ratio agrees with the displayed distances and claim', async ({
  page,
}) => {
  const errors = await openApp(page, './index.html');
  await command(page, 'A=(0,0); B=(3,0)');
  await command(page, 'P on segment AB such that PA/PB = 1.0000000000000002');
  await command(page, 'u=dist(P,A); v=dist(P,B); r=u/v');
  await page.getByRole('tab', { name: 'Objects', exact: true }).click();
  const measurements = page.getByRole('region', { name: 'Measurements' });
  await expect(measurements.locator('.measurement-value')).toHaveText(['1.50', '1.50', '1.00']);
  await command(page, 'claim PA/PB = 1.0000000000000002');
  await expect(page.getByRole('status', { name: 'Claim results' })).toContainText('True');
  expect(errors).toEqual([]);
});
