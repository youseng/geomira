/** Shared gestures for the projector checks, including the private-screen reference. */
import { expect, type Page } from '@playwright/test';
import { boardButton, canvas } from './present-helpers';

export async function startProjector(page: Page): Promise<Page> {
  await boardButton(page, 'Board menu').click();
  const open = boardButton(page, 'Projector');
  await expect(open).toBeVisible();
  const pending = page.context().waitForEvent('page');
  await open.click();
  const audience = await pending;
  await expect(audience.getByText('Move this window to the projector')).toBeVisible();
  return audience;
}

export async function confirmProjector(page: Page, audience: Page): Promise<void> {
  await boardButton(page, 'Show on projector').click();
  await expect(canvas(audience)).toBeVisible();
  await expect(page.getByRole('status', { name: 'Projector' })).toHaveText('Live');
}

export async function openProjector(page: Page): Promise<Page> {
  const audience = await startProjector(page);
  await confirmProjector(page, audience);
  return audience;
}
