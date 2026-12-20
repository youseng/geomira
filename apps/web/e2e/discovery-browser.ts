import { toggleDiscovery } from './discovery-setting';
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
export async function observeWorkers(page: Page) {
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
    // Playwright WebKit cuts off even service-worker navigation in emulated offline mode.
    // The server and all sockets are closed. A new in-scope URL has no HTTP cache entry.
    const webkit = page.context().browser()?.browserType().name() === 'webkit';
    if (!webkit) await page.context().setOffline(true);
    await page.goto(new URL('offline-check', site.url).href);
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
  const errors =
    delivery === 'offline'
      ? await openOffline(page)
      : await openApp(page, delivery === 'single' ? SINGLE : './index.html');
  await expect(page.locator('[data-discovery]')).toHaveCount(0);
  await toggleDiscovery(page, true);
  await expectJobs(page, []);
  return errors;
}

/** Reach a real control by keyboard alone with no DOM focus overrides. */
export async function reach(page: Page, control: Locator) {
  await expect(control).toBeVisible();
  // A newly disabled action can leave focus on the document while Tab resumes near
  // the action. Follow the current DOM order each time so we need no end-of-page wrap.
  for (let i = 0; i < 60; i++) {
    const key = await control.evaluate((node) => {
      const active = document.activeElement;
      if (active === node) return null;
      return active && active.compareDocumentPosition(node) & Node.DOCUMENT_POSITION_PRECEDING
        ? 'Shift+Tab'
        : 'Tab';
    });
    if (key === null) return;
    await page.keyboard.press(key);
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

/** Catch even a transient unconfirmed statement during lazy inspection. */
export async function observeEvidence(group: Locator) {
  const guard = await group.evaluateHandle((root) => {
    const missed = new Set<string>();
    const watch = new MutationObserver(() => {
      for (const line of root.querySelectorAll('.fact-claim code')) {
        const checked = line.closest('.fact')?.querySelector('.verdict-line')?.textContent;
        if (!checked || !/[1-9][0-9]*[/][1-9][0-9]*/u.test(checked)) missed.add(line.textContent);
      }
    });
    watch.observe(root, { subtree: true, childList: true, characterData: true });
    return () => {
      watch.disconnect();
      return [...missed];
    };
  });
  return async () => {
    const missing = await guard.evaluate((finish) => finish());
    await guard.dispose();
    expect(missing, 'all revealed statements carried a completed check').toEqual([]);
  };
}

/** WCAG contrast for the foreground and the opaque badge behind it (ADR-0238). */
async function badgeContrast(tag: Locator) {
  const [fg, bg] = await tag.evaluate((el) => {
    const style = getComputedStyle(el);
    return [style.color, style.backgroundColor] as const;
  });
  const luminance = (rgb: string) => {
    expect(rgb).toMatch(/^rgb\(\d+, \d+, \d+\)$/u);
    const linear = rgb
      .slice(4, -1)
      .split(', ')
      .map((component) => {
        const x = Number(component) / 255;
        return x <= 0.04045 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4;
      });
    return linear.reduce((v, x, i) => v + x * ([0.2126, 0.7152, 0.0722][i] ?? 0), 0);
  };
  const a = luminance(fg);
  const b = luminance(bg);
  expect(
    (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05),
    fg + ' on ' + bg,
  ).toBeGreaterThanOrEqual(4.5);
}

/** ADR-0114. Standard entries start folded, including after a panel remount. */
export async function expandEuler(
  page: Page,
  press: 'keyboard' | ((target: Locator) => Promise<void>) = (target) => target.click(),
) {
  const group = page.locator('.standard-facts').filter({ hasText: 'Euler line' }).first();
  const summary = group.locator(':scope > summary');
  await expect(summary).toBeVisible({ timeout: 180_000 });
  await expect(group).toHaveJSProperty('open', false);
  await expect(summary).toContainText('Standard facts of triangle ABC');
  await expect(summary).toContainText('Euler line');
  await expect(summary.locator('.configuration-tag')).toHaveText('Configuration');
  const count = /\(([0-9,]+) facts?\)/u.exec(await summary.innerText())?.[1];
  if (!count) throw new Error('The folded group does not state its member count.');
  const line = group
    .locator('.fact[data-fact^="collinear("]')
    .filter({ hasText: 'Euler line' })
    .first();
  await expect(line).toBeHidden();
  if (press === 'keyboard') {
    await reach(page, summary);
    await page.keyboard.press('Enter');
  } else await press(summary);
  await expect(group).toHaveJSProperty('open', true);
  await expect(line).toBeVisible();
  await expect(line.locator('.fact-tier .configuration-tag')).toHaveText('Configuration');
  await expect(line.locator(':scope > .fact-body > .fact-tier .fact-reason')).toHaveText(
    'Euler line',
  );
  await expect(line.locator(':scope > .fact-body > p.fact-reason')).toHaveCount(0);
  if (press === 'keyboard') {
    for (const colorScheme of ['dark', 'light'] as const) {
      await page.emulateMedia({ colorScheme });
      await badgeContrast(summary.locator('.configuration-tag'));
      await badgeContrast(line.locator('.fact-tier .configuration-tag'));
    }
    await page.emulateMedia({ colorScheme: null });
  }
  await expect(group.locator('.standard-members > .fact')).toHaveCount(
    Number(count.replaceAll(',', '')),
  );
  return line;
}
