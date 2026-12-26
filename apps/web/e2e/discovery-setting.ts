import { expect, type Page } from '@playwright/test';

/** Use the same three-dot menu in hosted, offline, file and workerless tests. */
export async function toggleDiscovery(page: Page, enabled: boolean) {
  const more = page.getByRole('button', { name: 'More actions', exact: true });
  await more.click();
  const setting = page
    .getByRole('group', { name: 'More actions menu', exact: true })
    .getByRole('checkbox', { name: 'Discovery (beta)', exact: true });
  await expect(setting).toBeChecked({ checked: !enabled });
  await setting.setChecked(enabled);
  await expect(setting).toBeChecked({ checked: enabled });
  await more.click();
  await expect(setting).toHaveCount(0);
}
