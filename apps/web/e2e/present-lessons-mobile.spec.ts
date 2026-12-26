import { expect, test } from '@playwright/test';
import { openApp } from './helpers';
import { boardButton, closeBoard } from './present-helpers';

test('the phone can start a lesson and still open it for editing', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 664 });
  const errors = await openApp(page, './index.html');
  const examples = boardButton(page, 'Contest Problems');
  await examples.tap();
  const dialog = page.getByRole('dialog', { name: 'Examples' });
  await dialog.getByLabel('Collection', { exact: true }).selectOption({ label: 'Lessons' });
  const choice = dialog.getByRole('option', { name: 'Miquel point Lesson', exact: true });
  await choice.tap();
  const present = dialog.getByRole('button', { name: 'Present', exact: true });
  const open = dialog.getByRole('button', { name: 'Open example' });
  for (const button of [present, open]) {
    await expect(button).toBeInViewport({ ratio: 1 });
    expect(await button.evaluate((b) => b.getBoundingClientRect().height)).toBeGreaterThanOrEqual(
      44,
    );
  }
  await present.tap();
  await expect(page.getByRole('status')).toHaveText('Besides F, where do the two circles meet?');
  await closeBoard(page);
  await examples.tap();
  await expect(choice).toHaveAttribute('aria-selected', 'true');
  await open.tap();
  await expect(boardButton(page, 'File: Miquel point')).toBeVisible();
  expect(errors).toEqual([]);
});
