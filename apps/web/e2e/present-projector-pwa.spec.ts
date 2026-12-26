import { expect, test } from '@playwright/test';
import { offlineReady } from './pwa-site';
import { boardButton, canvas, closeBoard, prepareBoard, present } from './present-helpers';
import { openProjector } from './projector-helpers';

test('a service-worker-controlled app can still project after an offline restart', async ({
  page,
  context,
}) => {
  const errors = await prepareBoard(page);
  await offlineReady(page);
  await expect(page.getByRole('status', { name: 'Local save status' })).toContainText(
    'Saved locally',
  );
  await context.setOffline(true);
  await page.reload();
  await expect(page.getByLabel('Geometry canvas')).toBeVisible();
  await offlineReady(page);
  await present(page);
  await expect(canvas(page)).toBeVisible();
  const audience = await openProjector(page);
  await expect(page.getByText('PRIVATE_conjecture')).toBeVisible();
  await expect(audience.getByText('Where does H′ lie as A moves?')).toBeVisible();
  await expect(canvas(audience)).toHaveCSS('position', 'absolute');
  await boardButton(page, 'Freeze').click();
  await page.keyboard.press('End');
  await expect(audience.getByText('Where does H′ lie as A moves?')).toBeVisible();
  await boardButton(page, 'Unfreeze').click();
  await expect(audience.getByText('How is ∠BHC related to ∠BAC?')).toBeVisible();
  await expect(audience.locator('body')).not.toContainText('PRIVATE_');
  await closeBoard(page);
  await expect.poll(() => audience.isClosed()).toBe(true);
  expect(errors).toEqual([]);
});
