import { expect, test } from '@playwright/test';
import { command, openApp } from './helpers';

test('Move distinguishes numerical snaps from exact checks before and after placement', async ({
  page,
}) => {
  await openApp(page);
  await command(page, 'A=(-1,0); B=(1,0); P=(0,0.35)');
  await command(page, 'Move P such that PA = PB and angle APB = 180');
  const panel = page.getByRole('region', { name: 'Move such that preview' });
  const status = panel.getByRole('status');
  await expect(status).toContainText('Approximate position', { timeout: 20_000 });
  await expect(status).toContainText('Exact claims can still fail');
  const snap = panel.getByRole('button', { name: 'Snap point' });
  await expect(snap).toBeEnabled();
  await snap.click();
  await expect(page.getByText('Moved P numerically.', { exact: false }).first()).toBeVisible();
});
