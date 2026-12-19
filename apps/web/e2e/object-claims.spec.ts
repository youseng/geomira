import { expect, test } from '@playwright/test';
import { command, openApp, screenOf, tab, textArea } from './helpers';

test('Objects keeps every current verdict after the notices fade, across edits and reopening', async ({
  page,
}) => {
  const errors = await openApp(page, './index.html');
  const claims = page.getByRole('region', { name: 'Claims', exact: true });
  const rows = claims.getByRole('listitem');
  const notices = page.getByRole('status', { name: 'Claim results' });
  const empty = async () => {
    if (process.env['GEOMIRA_ENGINE_E2E'] !== '1') {
      await expect(claims).toHaveCount(0);
      return;
    }
    await expect(claims.getByRole('button', { name: 'What is special?' })).toBeVisible();
    await expect(claims.getByRole('button', { name: 'Special positions' })).toBeVisible();
    await expect(rows).toHaveCount(0);
    await expect(claims.getByText('In this figure')).toHaveCount(0);
  };
  await tab(page, 'Objects');
  await empty();
  await command(page, 'A=(-2,0); B=(2,0); M=(0,0); d=dist(A,B)');
  await command(page, 'claim AM = MB; claim AM = AB; claim angle AAB = angle ABM');
  await tab(page, 'Objects');
  await expect(claims.getByRole('heading', { name: 'Claims', exact: true })).toBeVisible();
  await expect(rows.locator('strong')).toHaveText(['True', 'False', 'Undefined']);
  await expect(rows.first()).toContainText('AM = MB');
  await expect(rows.last().locator('small')).not.toBeEmpty();
  await expect(page.getByRole('region', { name: 'Measurements' })).toBeVisible();
  await expect(notices.locator('strong')).toHaveCount(0);
  await expect(rows.locator('strong')).toHaveText(['True', 'False', 'Undefined']);
  await page.reload();
  await tab(page, 'Objects');
  await expect(rows.locator('strong')).toHaveText(['True', 'False', 'Undefined']);
  await expect(notices.locator('strong')).toHaveCount(0);
  const start = await screenOf(page, 0, 0);
  await page.mouse.move(start.x, start.y);
  await page.mouse.down();
  await page.mouse.move(start.x + 18, start.y, { steps: 4 });
  await expect(rows.first().locator('strong')).toHaveText('False');
  await page.mouse.up();
  const source = await textArea(page);
  await source.fill('A=(0,0)\nB=(2,0)\nM=(1,0)\nclaim AM = MB');
  await source.press('Control+Enter');
  await tab(page, 'Objects');
  await expect(rows.locator('strong')).toHaveText(['True']);
  await (await textArea(page)).fill('A=(0,0)');
  await source.press('Control+Enter');
  await tab(page, 'Objects');
  await empty();
  expect(errors).toEqual([]);
});
