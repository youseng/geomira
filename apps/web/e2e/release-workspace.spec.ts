import { expect, test } from '@playwright/test';
import { command, openApp, tab, text } from './helpers';

test('a measured unit ratio agrees with P = M on a translated segment, including after reload', async ({
  page,
}) => {
  const errors = await openApp(page, './index.html');
  await command(page, 'A=(7.9,5.1); B=(8.3,5.2); M=midpoint(A,B); k=dist(M,B)/dist(A,M)');
  await command(page, 'P on line AB such that PA/PB=k; claim P=M; d=dist(P,M)');
  const check = async () => {
    await tab(page, 'Objects');
    const measurements = page.getByRole('region', { name: 'Measurements' });
    await expect(measurements.locator('.measurement-value')).toHaveText(['1.00', '0.00']);
    const claims = page.getByRole('region', { name: 'Claims', exact: true });
    await expect(claims.locator('strong')).toHaveText(['True']);
  };
  await check();
  await expect(page.getByRole('status', { name: 'Local save status' })).toContainText(
    'Saved locally',
  );
  await page.reload();
  await check();
  expect(errors).toEqual([]);
});

test('Move refuses to snap a circle through three distinct collinear points', async ({ page }) => {
  const errors = await openApp(page, './index.html');
  await command(page, 'A=(2,2); B=(-1,0); C=(1,0); D=(0,0); E=(3,0); w=circle(A,B,C)');
  const original = await text(page);
  await command(page, 'Move A such that AC=AE and D lies on circle ABC');
  const preview = page.getByRole('region', { name: 'Move such that preview' });
  const snap = preview.getByRole('button', { name: 'Snap point' });
  await expect(preview.getByRole('status')).toContainText('No solution found');
  await expect(snap).toBeDisabled();
  await preview.getByRole('button', { name: 'Cancel', exact: true }).click();
  expect(await text(page)).toBe(original);

  await command(page, 'Move A such that AB=AC and AB=BC');
  await expect(snap).toBeEnabled();
  await snap.click();
  expect(await text(page)).not.toBe(original);
  expect(errors).toEqual([]);
});
