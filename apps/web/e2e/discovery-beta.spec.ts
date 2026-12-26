/** ADR-0272. Exercise the off state independently of the discovery delivery tests. */
import { expect, test, type Page } from '@playwright/test';
import { expectJobs, observeWorkers } from './discovery-browser';
import { toggleDiscovery } from './discovery-setting';
import { command, commandInput, openApp, tab, text } from './helpers';

const panel = (page: Page) => page.getByRole('region', { name: 'Discovery', exact: true });

async function expectEntryPoints(page: Page, enabled: boolean) {
  await expect(page.locator('[data-discovery]')).toHaveCount(enabled ? 2 : 0);
  const search = page.getByRole('combobox', { name: 'Find a tool' });
  await search.fill('special');
  await expect(
    page.getByRole('option').filter({ hasText: /What is special\?|Special positions/u }),
  ).toHaveCount(enabled ? 2 : 0);
  await search.press('Escape');
  await tab(page, 'Objects');
  await expect(panel(page)).toHaveCount(enabled ? 1 : 0);
  if (enabled)
    await expect(panel(page).getByRole('heading', { name: 'Discovery Beta' })).toBeVisible();
}

test('discovery is off by default and only the workspace setting can opt in', async ({ page }) => {
  await observeWorkers(page);
  const errors = await openApp(page, './index.html?discoveryBeta=true&find=1');
  await expectEntryPoints(page, false);
  await expect(page.getByRole('region', { name: 'Claims', exact: true })).toHaveCount(0);
  const input = commandInput(page);
  for (const line of ['find', 'HUNT', 'discover']) {
    await input.fill(line);
    await input.press('Enter');
    await expect(page.locator('.command-error')).toContainText(
      'More actions (⋯) → Discovery (beta)',
    );
    await expect(input).toHaveValue(line);
  }
  await toggleDiscovery(page, true);
  await expect(page.locator('.command-error')).toHaveCount(0);
  await expect(input).toHaveValue('discover');
  await expectJobs(page, []);
  await toggleDiscovery(page, false);
  await command(page, 'A=(0,0); B=(2,0); M=midpoint(A,B); claim AM = MB');
  const verdict = page.getByRole('region', { name: 'Claims', exact: true }).locator('strong');
  await expect(verdict).toHaveText('True');
  const before = await text(page);
  await expectJobs(page, []);
  await toggleDiscovery(page, true);
  await expectEntryPoints(page, true);
  await expect(verdict).toHaveText('True');
  await expectJobs(page, []);
  expect(await text(page)).toBe(before);
  await page.reload();
  await expectEntryPoints(page, true);
  await expectJobs(page, []);
  await toggleDiscovery(page, false);
  await expectEntryPoints(page, false);
  await expect(verdict).toHaveText('True');
  expect(await text(page)).toBe(before);
  await page.reload();
  await expectEntryPoints(page, false);
  await expectJobs(page, []);
  expect(errors).toEqual([]);
});

test('disabling discovery dismisses a position preview without editing the figure', async ({
  page,
}) => {
  test.setTimeout(120_000);
  await observeWorkers(page);
  const errors = await openApp(page, './index.html');
  await command(page, 'A=(1,5); B=(-3,0); C=(4,1); O=circumcenter(A,B,C); M=midpoint(B,C)');
  const before = await text(page);
  await toggleDiscovery(page, true);
  await command(page, 'hunt');
  const first = panel(page).locator('.position').first();
  await first.getByRole('button', { name: 'View', exact: true }).click({ timeout: 60_000 });
  await expect(page.locator('.view-banner')).toBeVisible();
  await toggleDiscovery(page, false);
  await expect(page.locator('.view-banner')).toHaveCount(0);
  await expect(panel(page)).toHaveCount(0);
  expect(await text(page)).toBe(before);
  await toggleDiscovery(page, true);
  await tab(page, 'Objects');
  await expect(panel(page)).toBeVisible();
  await expect(panel(page).locator('.position')).toHaveCount(0);
  await expectJobs(page, ['hunt']);
  expect(errors).toEqual([]);
});

test('the keyboard setting works for the session even if the browser refuses storage', async ({
  page,
}) => {
  await page.addInitScript(() => {
    Object.defineProperty(window, 'localStorage', {
      configurable: true,
      get() {
        throw new DOMException('Permission denied', 'SecurityError');
      },
    });
  });
  await observeWorkers(page);
  const errors = await openApp(page, './index.html');
  const view = page.locator('.menu-view > button');
  await view.press('Enter');
  await expect(page.getByRole('group', { name: 'Settings', exact: true })).toBeVisible();
  const setting = page.getByRole('checkbox', { name: 'Discovery (beta)' });
  await expect(setting).toHaveCount(0);
  await view.press('Escape');
  const more = page.getByRole('button', { name: 'More actions', exact: true });
  await more.press('Enter');
  await expect(setting).toHaveCount(1);
  await expect(setting).toHaveAccessibleDescription('What is special? · Special positions');
  await expect(setting).not.toBeChecked();
  await setting.press('Space');
  await expect(setting).toBeChecked();
  await setting.press('Escape');
  await expect(more).toBeFocused();
  await expectEntryPoints(page, true);
  await expectJobs(page, []);
  await page.reload();
  await expectEntryPoints(page, false);
  expect(errors).toEqual([]);
});
