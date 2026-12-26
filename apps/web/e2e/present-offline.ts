import { readFile } from 'node:fs/promises';
import { expect, type Page } from '@playwright/test';
import { openApp } from './helpers';

/** Exercise the exact single-file bytes on an empty origin with no network. */
export async function openOffline(page: Page) {
  const context = page.context();
  const folder = process.env['GEOMIRA_ENGINE_E2E'] === '1' ? 'dist-single-claims' : 'dist-single';
  // Use only the offline build bytes, on a separate origin with no recovery state or network.
  const local = 'http://127.0.0.1/geomira.html';
  // Finish switching sites before disconnecting. A fresh Chromium renderer
  // can report the host's real connectivity after a cross-site navigation.
  // The starting page is empty and supplied entirely by the test.
  const empty = new URL('empty.html', local).href;
  await page.route(empty, (route) =>
    route.fulfill({ contentType: 'text/html', body: '<!doctype html>' }),
  );
  await page.goto(empty);
  expect(await page.evaluate(() => [localStorage.length, sessionStorage.length])).toEqual([0, 0]);
  await context.setOffline(true);
  await expect.poll(() => page.evaluate(() => navigator.onLine)).toBe(false);
  const body = await readFile(new URL(`../${folder}/index.html`, import.meta.url));
  await page.route(local, (route) => route.fulfill({ body, contentType: 'text/html' }));
  const requests: string[] = [];
  page.on('request', (req) => {
    if (/^https?:/u.test(req.url())) requests.push(req.url());
  });
  const offlineErrors = await openApp(page, local);
  await expect.poll(() => page.evaluate(() => navigator.onLine)).toBe(false);
  return async () => {
    expect(await page.evaluate(() => navigator.onLine)).toBe(false);
    expect(requests).toEqual([local]);
    expect(offlineErrors).toEqual([]);
  };
}
