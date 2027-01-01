import { expect, test } from '@playwright/test';
import app from '../package.json' with { type: 'json' };
import { openApp } from './helpers';

const label = app.version.replace('-beta.', ' Beta ');

test('the tab, menu, Help and debug report identify the same release and build', async ({
  page,
}) => {
  const errors = await openApp(page, './index.html');
  await expect(page).toHaveTitle('Geomira ' + label);
  await expect(page.locator('meta[name="application-version"]')).toHaveAttribute(
    'content',
    app.version,
  );
  await page.getByRole('button', { name: 'More actions', exact: true }).click();
  const about = page.getByRole('link', { name: /About Geomira/u });
  await expect(about).toContainText(label);
  await expect(about).toBeInViewport();
  await page.getByRole('button', { name: 'Shortcuts and tools' }).click();
  const copy = page.getByRole('region', { name: 'About this copy' });
  await expect(copy).toContainText('Geomira ' + label);
  await expect(copy.getByTestId('build')).toHaveText(/^[a-f\d]{40}$/u);
  await copy.scrollIntoViewIfNeeded();
  expect(await copy.evaluate((el) => el.scrollWidth <= el.clientWidth)).toBe(true);
  const build = await copy.getByTestId('build').innerText();
  const deployed = process.env['GEOMIRA_PAGES_URL'] && process.env['GITHUB_SHA'];
  if (deployed) expect(build).toBe(deployed);
  await page.getByRole('button', { name: 'More actions', exact: true }).click();
  await page.getByRole('button', { name: 'Debug report', exact: true }).click();
  const report = await page.getByLabel('Debug report content').inputValue();
  expect(report).toContain(`app version: ${app.version} (build ${build})`);
  expect(errors).toEqual([]);
});
