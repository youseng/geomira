import { expect, test } from '@playwright/test';
import { command, openApp } from './helpers';

test('tablet tool names and a widened panel leave the visibility controls on screen', async ({
  page,
}) => {
  await page.setViewportSize({ width: 768, height: 1024 });
  const errors = await openApp(page);
  await command(page, 'A = (0, 0)');
  const button = (name: string) => page.getByRole('button', { name, exact: true });
  await button('Figure panels').tap();
  await page.getByRole('tab', { name: 'Objects', exact: true }).tap();
  const divider = page.getByRole('separator', { name: 'Resize panels' });
  const overflow = () => page.locator('.app').evaluate((e) => e.scrollWidth - e.clientWidth);
  await expect.poll(overflow).toBe(0);
  await button('Show names').tap();
  await expect.poll(overflow).toBe(0);
  for (const name of ['Hide A', 'Hide panels', 'More actions']) {
    await expect(button(name)).toBeInViewport({ ratio: 1 });
  }
  await expect(divider).toHaveAttribute('aria-valuemax', '272');
  await divider.press('End');
  await expect(divider).toHaveAttribute('aria-valuenow', '272');
  await button('Icons only').tap();
  await divider.press('End');
  await expect(divider).toHaveAttribute('aria-valuenow', '344');
  await expect.poll(overflow).toBe(0);
  await button('Hide A').tap();
  await expect(button('Show A')).toBeInViewport({ ratio: 1 });
  expect(errors).toEqual([]);
});
