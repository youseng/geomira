import { expect, test } from '@playwright/test';
import { command, commandInput, openApp, textArea } from './helpers';

test('point call repairs and the manual triangle work from the command bar', async ({ page }) => {
  const errors = await openApp(page, './index.html');
  await command(page, 'A=(-2,4); B=(-4,0); C=(5,0)');
  const input = commandInput(page);
  for (const line of ['orthocenter ABC', 'H = orthocenter ABC']) {
    await input.fill(line);
    await input.press('Enter');
    await expect(
      page.locator('.hint').filter({ hasText: 'orthocenter(ABC)' }).first(),
    ).toBeVisible();
    await input.fill('');
  }
  await command(
    page,
    'M = midpoint(AB); N = midpoint(AC); G = CM ∩ BN; O = circumcenter(ABC); H = orthocenter(ABC); I = incenter(ABC)',
  );
  await command(page, 'claim MN || BC; claim OH = 3OG; claim ∠BIC = 90° + ∠BAC/2');
  const list = page.getByRole('status', { name: 'Claim results' });
  await expect(list.getByText('True', { exact: true })).toHaveCount(3);
  await command(page, 'claim ∠BIC = 270° + ∠BAC/2');
  await expect(list.getByText('False', { exact: true })).toHaveCount(1);
  await expect(page.getByRole('status', { name: 'Local save status' })).toContainText(
    'Saved locally',
  );
  await page.reload();
  const text = await textArea(page);
  await expect(text).toHaveValue(/claim ∠BIC = 90° \+ ∠BAC\/2/u);
  expect(errors).toEqual([]);
});
