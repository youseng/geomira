/** ADR-0111. Every delivery format, on the desktop and 390 × 664 with touch enabled. */
import { createHash } from 'node:crypto';
import { expect, test, type Locator, type Page } from '@playwright/test';
import { command, RESERVED, tab, text, textArea } from './helpers';
import { expectJobs, keyboardSearch, openDiscovery, reach, typeCommand } from './discovery-browser';

const FIGURE = [
  'A=(1,5)',
  'B=(-3,0)',
  'C=(4,1)',
  'O=circumcenter(A,B,C)',
  'H=orthocenter(A,B,C)',
  'G=centroid(A,B,C)',
  'M=midpoint(B,C)',
  'claim BM = MC',
].join('; ');
const FIND = 'What is special?';
const HUNT = 'Special positions';
const search = (page: Page) => page.getByRole('region', { name: 'Discovery', exact: true });
const judgments = (page: Page) => page.locator('.object-claims strong');
const button = (scope: Locator | Page, name: string) =>
  scope.getByRole('button', { name, exact: true });
const TIME = { timeout: 90_000 };
const inside = { ratio: 1 };

async function picture(page: Page) {
  const data = await page
    .getByLabel('Geometry canvas')
    .evaluate((canvas: HTMLCanvasElement) => canvas.toDataURL());
  return createHash('sha256').update(data).digest('hex');
}

/** Enter from search, inspect a result on the canvas and record it in one keyboard edit. */
async function keyboardFind(page: Page) {
  await keyboardSearch(page, FIND);
  const claims = page.getByRole('region', { name: 'Claims', exact: true });
  await expect(claims.getByRole('region', { name: 'Discovery' })).toBeVisible();
  await expect(judgments(page)).toHaveText(['True']);
  const found = search(page).locator('.discovery-find');
  await expect(found.getByRole('list', { name: 'Caps' })).toBeVisible(TIME);
  await expect(found.getByRole('list', { name: 'Caps' })).not.toBeEmpty();
  expect(await found.innerText()).not.toMatch(RESERVED);
  const fact = found.locator('.fact').filter({ hasText: 'Euler line' }).first();
  await expect(fact).toBeVisible();
  await expect(fact).toContainText(/exact over Q, \d+\/\d+/u);
  const add = button(fact, 'Add as claim');
  const before = await picture(page);
  await reach(page, add);
  await expect(add).toBeInViewport(inside);
  await expect.poll(() => picture(page)).not.toBe(before);
  await page.keyboard.press('Enter');
  await expect(button(fact, 'Added')).toBeDisabled();
  await expect(judgments(page)).toHaveText(['True', 'True']);
  await expect(found.locator('.stale-note')).toBeVisible();
  await page.keyboard.press('Control+z');
  await expect(judgments(page)).toHaveText(['True']);
  await expect(found.locator('.stale-note')).toHaveCount(0);
  await expect(add).toBeEnabled();
  const hidden = found.locator('.construction-facts');
  await reach(page, hidden.locator('summary'));
  await page.keyboard.press('Enter');
  await expect(hidden.locator('li').first()).toBeVisible(TIME);
}

async function keyboardPositions(page: Page) {
  await keyboardSearch(page, HUNT);
  const first = search(page).getByRole('list', { name: 'Positions' }).locator('.position').first();
  const view = button(first, 'View');
  const open = button(first, 'Open as new figure');
  await expect(view).toBeVisible(TIME);
  await reach(page, view);
  await page.keyboard.press('Enter');
  const close = button(page, 'Close view');
  await expect(close).toBeFocused();
  await expect(close).toBeInViewport(inside);
  await expect(page.locator('.view-banner')).toContainText('special position 1');
  await page.keyboard.press('Escape');
  await expect(close).toHaveCount(0);
  await expect(view).toBeFocused();
  await page.keyboard.press('Tab');
  await expect(open).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(first).toHaveCount(0);
  await expect(search(page).locator('.fact')).toHaveCount(0);
  await expect(judgments(page)).toHaveText(['True']);
}

async function modal(page: Page, press: (target: Locator) => Promise<void>) {
  const examples = button(page, 'ISL Examples');
  // WebKit pointer activation alone may leave focus on the preceding input.
  await examples.focus();
  await press(examples);
  const dialog = page.getByRole('dialog', { name: 'Examples' });
  await expect(dialog).toBeVisible();
  await page.keyboard.press('Control+k');
  expect(await dialog.evaluate((el) => el.contains(document.activeElement))).toBe(true);
  await page.keyboard.press('Escape');
  await expect(dialog).toHaveCount(0);
  await expect(examples).toBeFocused();
}

/** The palette can start a search even from a closed panel. A second trigger reuses it. */
async function cancelFromPalette(
  page: Page,
  touch: boolean,
  press: (target: Locator) => Promise<void>,
) {
  const palette = page.getByRole('toolbar', { name: 'Tools', exact: true });
  const find = button(palette, 'Find facts');
  const hunt = button(palette, 'Find positions');
  await expect(palette.locator('button[tabindex="0"]')).toHaveCount(1);
  await expect(find).toHaveAttribute('title', FIND);
  await expect(hunt).toHaveAttribute('title', HUNT);
  const measure = palette.getByRole('group', { name: /^Measure(?: \/ Claim)?$/u });
  const controls = await measure.getByRole('button').all();
  const previous = touch ? 'ArrowLeft' : 'ArrowUp';
  await palette.locator('button[tabindex="0"]').press('End');
  // The right edge of the phone strip must still fit the full group (ADR-0074).
  for (const control of controls.reverse()) {
    await expect(control).toBeFocused();
    if (touch) await expect(control).toBeInViewport(inside);
    await page.keyboard.press(previous);
  }
  await expect(hunt).toBeFocused();
  await page.keyboard.press(previous);
  await expect(find).toBeFocused();
  await expect(find).toBeInViewport(inside);
  await expect(hunt).toBeInViewport(inside);
  await press(find);
  const start = button(search(page), FIND);
  await expect(start).toBeFocused();
  await expect(start).toBeDisabled();
  await expect(search(page).getByRole('progressbar', { name: 'Search' })).toBeVisible();
  await command(page, 'find');
  await expect(start).toBeFocused();
  const cancel = button(search(page), 'Cancel');
  await expect(cancel).toBeEnabled();
  await press(cancel);
  await expect(start).toBeFocused();
  await expect(search(page).getByRole('status')).toContainText('canceled');
  await expect(search(page).locator('.fact')).toHaveCount(0);
}

async function pointerFind(page: Page, press: (target: Locator) => Promise<void>) {
  const found = search(page).locator('.discovery-find');
  await press(button(found, FIND));
  const card = found.locator('.fact').filter({ hasText: 'Euler line' }).first();
  await expect(card).toBeVisible(TIME);
  await page.mouse.move(0, 0);
  const before = await picture(page);
  await card.hover();
  await expect.poll(() => picture(page)).not.toBe(before);
  await page.mouse.move(0, 0);
  await expect.poll(() => picture(page)).toBe(before);
  // Visibility changes keep results fresh, in contrast to a new assumption or claim.
  await press(button(page, 'Hide A'));
  await expect(found.locator('.stale-note')).toHaveCount(0);
  await expect(button(card, 'Add as claim')).toBeEnabled();
  await press(button(page, 'Undo'));
}

async function pointerPositions(
  page: Page,
  press: (target: Locator) => Promise<void>,
  touch: boolean,
) {
  const before = await text(page);
  await tab(page, 'Objects');
  if (touch) await press(button(page, 'Find positions'));
  else await press(button(search(page), HUNT));
  const positions = search(page).getByRole('list', { name: 'Positions' });
  const first = positions.locator('.position').first();
  const view = button(first, 'View');
  await expect(view).toBeVisible(TIME);
  await press(view);
  await expect(button(page, 'Close view')).toBeInViewport(inside);
  expect(await text(page)).toBe(before);
  await tab(page, 'Objects');
  await command(page, 'assume greater(dist(A,B),1)');
  await expect(button(page, 'Close view')).toHaveCount(0);
  await expect(search(page).locator('.discovery-hunt .stale-note')).toBeVisible();
  await expect(view).toBeDisabled();
  await expect(button(first, 'Open as new figure')).toBeDisabled();
  await press(button(page, 'Undo'));
  await expect(view).toBeEnabled();
  await press(button(first, 'Open as new figure'));
  await expect(await textArea(page)).not.toHaveValue(before);
  expect(await text(page)).toContain('circumcenter(ABC)');
  await tab(page, 'Objects');
  await expect(positions).toHaveCount(0);
}

for (const delivery of ['hosted', 'offline', 'single'] as const) {
  for (const touch of [false, true]) {
    test.describe(`${delivery} ${touch ? 'phone' : 'desktop'}`, () => {
      test.use({
        hasTouch: touch,
        viewport: touch ? { width: 390, height: 664 } : { width: 1280, height: 720 },
        serviceWorkers: delivery === 'offline' ? 'allow' : 'block',
      });

      test('keyboard only, from a claim to a finding, undo and a new position', async ({
        page,
      }) => {
        test.setTimeout(180_000);
        const errors = await openDiscovery(page, delivery);
        await typeCommand(page, FIGURE);
        await expectJobs(page, []);
        await keyboardFind(page);
        await keyboardPositions(page);
        await expectJobs(page, ['find', 'hunt']);
        expect(errors).toEqual([]);
      });

      test('modal isolation, palette, cancel, preview and stale controls', async ({ page }) => {
        test.setTimeout(180_000);
        const errors = await openDiscovery(page, delivery);
        const press = (target: Locator) => (touch ? target.tap() : target.click());
        await command(page, FIGURE);
        await modal(page, press);
        await tab(page, 'Objects');
        await press(button(page, 'Hide panels'));
        await expect(page.getByRole('tabpanel')).toHaveCount(0);
        await expectJobs(page, []);
        // Several free inputs keep the real finder busy long enough to use its controls.
        const extra = Array.from(
          { length: 18 },
          (_, i) => `P_${String(i)}=(${String(i)},${String(i * i + 1)})`,
        );
        await command(page, extra.join('; '));
        await cancelFromPalette(page, touch, press);
        await press(button(page, 'Undo'));
        await pointerFind(page, press);
        await pointerPositions(page, press, touch);
        await expectJobs(page, ['find', 'find', 'hunt']);
        expect(errors).toEqual([]);
      });
    });
  }
}
