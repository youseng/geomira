import { readFile } from 'node:fs/promises';
import { expect, type Page } from '@playwright/test';
import { openApp } from './helpers';

/** Exercise the exact single-file bytes on an empty origin with no network. */
export async function openOffline(page: Page) {
  const context = page.context();
  await context.setOffline(true);
  await expect.poll(() => page.evaluate(() => navigator.onLine)).toBe(false);
  const folder = process.env['GEOMIRA_ENGINE_E2E'] === '1' ? 'dist-single-claims' : 'dist-single';
  // Use only the offline build bytes, on a separate origin with no recovery state or network.
  const local = 'http://127.0.0.1/geomira.html';
  const body = await readFile(new URL(`../${folder}/index.html`, import.meta.url));
  await page.route(local, (route) => route.fulfill({ body, contentType: 'text/html' }));
  const requests: string[] = [];
  page.on('request', (req) => {
    if (/^https?:/u.test(req.url())) requests.push(req.url());
  });
  const offlineErrors = await openApp(page, local);
  // The change of site may create a new Chromium renderer. Also apply the
  // offline override to that target before the import and export checks.
  await context.setOffline(true);
  await expect.poll(() => page.evaluate(() => navigator.onLine)).toBe(false);
  return () => {
    expect(requests).toEqual([local]);
    expect(offlineErrors).toEqual([]);
  };
}
