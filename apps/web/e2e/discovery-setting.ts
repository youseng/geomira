import { expect, type Page } from '@playwright/test';

/** Use the same setting in hosted, offline, file and workerless tests. */
export async function toggleDiscovery(page: Page, enabled: boolean) {
  const menu = page.locator('.menu-view');
  const view = menu.getByRole('button', { name: 'View', exact: true });
  await view.click();
  const setting = menu
    .getByRole('group', { name: 'Settings', exact: true })
    .getByRole('checkbox', { name: 'Discovery (beta)', exact: true });
  await expect(setting).toBeChecked({ checked: !enabled });
  await setting.setChecked(enabled);
  await expect(setting).toBeChecked({ checked: enabled });
  await view.click();
  await expect(setting).toHaveCount(0);
}
