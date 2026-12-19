/** Real release artifacts, with an independent record of every task posted from the page. */
import { rmSync } from 'node:fs';
import { expect, type Locator, type Page } from '@playwright/test';
import { commandInput, openApp } from './helpers';
import { offlineReady, serve } from './pwa-site';

export const INTERNAL = process.env['GEOMIRA_ENGINE_E2E'] === '1';
const SINGLE = new URL(
  INTERNAL ? '../dist-single-claims/index.html' : '../dist-single/index.html',
  import.meta.url,
).href;

export type Delivery = 'hosted' | 'offline' | 'single';
type Job = 'find' | 'hunt';
interface Recordings {
  workers: number;
  fallback: boolean;
  jobs: Job[];
  rejected: string[];
}

declare global {
  interface Window {
    __discoveryJobs: Recordings;
  }
}

/** The current-figure worker receives the document directly. No other payload is implicit. */
async function observeWorkers(page: Page) {
  await page.addInitScript(() => {
    const log: Recordings = {
      workers: 0,
      fallback: typeof Worker === 'undefined',
      jobs: [],
      rejected: [],
    };
    window.__discoveryJobs = log;
    if (typeof Worker === 'undefined') return;
    const Native = window.Worker;
    window.Worker = class extends Native {
      private readonly current: boolean;
      constructor(url: string | URL, options?: WorkerOptions) {
        const current = options?.name === 'geomira-current-figure';
        try {
          super(url, options);
        } catch (e) {
          if (!current) log.fallback = true;
          throw e;
        }
        this.current = current;
        if (!current) {
          log.workers++;
          this.addEventListener('error', () => {
            log.fallback = true;
          });
        }
      }
      override postMessage(m: unknown, options?: StructuredSerializeOptions | Transferable[]) {
        if (m !== null && typeof m === 'object') {
          if ('job' in m) {
            const job = m.job;
            const kind = job && typeof job === 'object' && 'kind' in job ? job.kind : null;
            if ('type' in m && m.type === 'discover' && (kind === 'find' || kind === 'hunt'))
              log.jobs.push(kind);
            else log.rejected.push(String(kind));
          } else if ('type' in m) {
            if (m.type !== 'cancel' && m.type !== 'stop') log.rejected.push(String(m.type));
          } else if (!this.current || !('claims' in m) || !('objects' in m))
            log.rejected.push('unknown message');
        } else log.rejected.push('non-object message');
        if (Array.isArray(options)) super.postMessage(m, options);
        else super.postMessage(m, options);
      }
    };
  });
}

export async function expectJobs(page: Page, jobs: readonly Job[]) {
  const log = await page.evaluate(() => window.__discoveryJobs);
  expect(log.rejected, 'no testClaim, branchFix or unknown tasks').toEqual([]);
  if (jobs.length === 0 && !INTERNAL) expect(log.workers, 'no warm-up').toBe(0);
  if (log.fallback) expect(log.jobs).toEqual(jobs.slice(0, log.jobs.length));
  else expect(log.jobs).toEqual(jobs);
  if (!INTERNAL) {
    await expect(page.getByRole('tab', { name: 'Claims', exact: true })).toHaveCount(0);
    for (const label of ['Claim', 'Test', 'Find branch fixes'])
      await expect(page.getByRole('button', { name: label, exact: true })).toHaveCount(0);
    await expect(page.getByLabel('Claim to test')).toHaveCount(0);
  }
}

async function openOffline(page: Page) {
  const site = await serve();
  try {
    const errors = await openApp(page, site.url);
    await offlineReady(page);
    await expectJobs(page, []);
    await site.stop();
    await page.context().setOffline(true);
    await page.reload();
    await expect(page.getByLabel('Geometry canvas')).toBeVisible();
    expect(await page.evaluate(() => navigator.serviceWorker.controller !== null)).toBe(true);
    return errors;
  } finally {
    await site.stop();
    rmSync(site.dir, { recursive: true, force: true });
  }
}

export async function openDiscovery(page: Page, delivery: Delivery) {
  await observeWorkers(page);
  if (delivery === 'offline') return openOffline(page);
  return openApp(page, delivery === 'single' ? SINGLE : './index.html');
}

/** Reach a real control by keyboard alone with no DOM focus overrides. */
export async function reach(page: Page, control: Locator) {
  await expect(control).toBeVisible();
  // Firefox can leave the document at its final Tab stop. Move toward the control in DOM order.
  const back = await control.evaluate((node) => {
    const active = document.activeElement;
    return active && !!(active.compareDocumentPosition(node) & Node.DOCUMENT_POSITION_PRECEDING);
  });
  for (let i = 0; i < 60; i++) {
    if (await control.evaluate((node) => node === document.activeElement)) return;
    await page.keyboard.press(back ? 'Shift+Tab' : 'Tab');
  }
  await expect(control).toBeFocused();
}

export async function typeCommand(page: Page, text: string) {
  const field = commandInput(page);
  if (!(await field.evaluate((node) => node === document.activeElement)))
    await page.keyboard.press('/');
  await expect(field).toBeFocused();
  await page.keyboard.type(text);
  await page.keyboard.press('Enter');
  await expect(field).toHaveValue('');
}

export async function keyboardSearch(page: Page, label: string) {
  const search = page.getByRole('combobox', { name: 'Find a tool' });
  await page.keyboard.press('Control+k');
  await expect(search).toBeFocused();
  await page.keyboard.type(label);
  const first = page.getByRole('listbox', { name: 'Matching tools' }).getByRole('option').first();
  await expect(first).toContainText(label);
  await expect(first).toContainText('Objects → Claims');
  await page.keyboard.press('ArrowDown');
  await expect(first).toHaveAttribute('aria-selected', 'true');
  await page.keyboard.press('Enter');
  const button = page.getByRole('tabpanel').getByRole('button', { name: label, exact: true });
  await expect(button).toBeFocused();
  await expect(button).toBeInViewport({ ratio: 1 });
  // A long disclosure can push the next search below the panel. Include the focus outline.
  await expect
    .poll(() =>
      button.evaluate((node) => {
        const frame = node.closest('[role="tabpanel"]')?.getBoundingClientRect();
        if (!frame) return false;
        const style = getComputedStyle(node);
        const ring = parseFloat(style.outlineWidth) + parseFloat(style.outlineOffset);
        const { top, bottom } = node.getBoundingClientRect();
        return (
          top - ring >= Math.max(0, frame.top) &&
          bottom + ring <= Math.min(innerHeight, frame.bottom)
        );
      }),
    )
    .toBe(true);
  await expect(search).toHaveValue('');
  await expect(search).toHaveAttribute('aria-expanded', 'false');
}
