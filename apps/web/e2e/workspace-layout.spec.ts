/** ADR-0275: the header, the phone and tablet layouts, auto-fit, the selection bar, objects. */
import { readFile } from 'node:fs/promises';
import { expect, test, type Page } from '@playwright/test';
import { clickWorld, command, expectLines, openApp, screenOf, toolRow } from './helpers';

const canvas = (page: Page) => page.getByLabel('Geometry canvas');
const zoomOf = (page: Page) => canvas(page).getAttribute('data-zoom');
const bar = (page: Page) => page.getByRole('toolbar', { name: 'Selection', exact: true });

async function onCanvas(page: Page, x: number, y: number) {
  const at = await screenOf(page, x, y);
  const box = await canvas(page).boundingBox();
  if (box === null) throw new Error('no canvas');
  return at.x > box.x && at.x < box.x + box.width && at.y > box.y && at.y < box.y + box.height;
}

test.describe('phone', () => {
  test.use({ viewport: { width: 390, height: 664 } });

  test('one header row, no page scroll, and the panel is a sheet that keeps the figure', async ({
    page,
  }) => {
    const errors = await openApp(page);
    const header = await page.getByRole('banner').boundingBox();
    expect(header?.height ?? 99).toBeLessThanOrEqual(52);
    const app = page.locator('.app');
    const scrolls = () => app.evaluate((e) => e.scrollHeight - e.clientHeight);
    expect(await scrolls()).toBeLessThanOrEqual(0);
    await page.getByRole('tab', { name: 'Objects', exact: true }).click();
    await expect(page.getByRole('button', { name: 'Hide panels', exact: true })).toBeVisible();
    expect((await canvas(page).boundingBox())?.height ?? 0).toBeGreaterThanOrEqual(120);
    expect(await scrolls()).toBeLessThanOrEqual(0);
    expect(errors).toEqual([]);
  });

  test('a new point off screen brings the figure into view, until the view is chosen', async ({
    page,
  }) => {
    const errors = await openApp(page);
    await command(page, 'A = (1, 4)');
    await command(page, 'B = (-2, 0)');
    const before = await zoomOf(page);
    await command(page, 'C = (6, 0)');
    await expect.poll(() => zoomOf(page)).not.toBe(before);
    for (const [x, y] of [
      [1, 4],
      [-2, 0],
      [6, 0],
    ] as const)
      expect(await onCanvas(page, x, y)).toBe(true);
    await page.getByRole('button', { name: 'Zoom in', exact: true }).click();
    const chosen = await zoomOf(page);
    await command(page, 'D = (30, 0)');
    await expectLines(page, 'D = (30, 0)');
    await page.getByRole('button', { name: 'Hide panels', exact: true }).click();
    expect(await zoomOf(page)).toBe(chosen);
    expect(errors).toEqual([]);
  });

  test('Undo of a far point gives the earlier view back', async ({ page }) => {
    const errors = await openApp(page);
    await command(page, 'A = (1, 4)');
    await command(page, 'B = (-2, 0)');
    const before = await zoomOf(page);
    await command(page, 'C = (12, 0)');
    await expect.poll(() => zoomOf(page)).not.toBe(before);
    await page.getByRole('button', { name: 'Undo', exact: true }).click();
    await expect.poll(() => zoomOf(page)).toBe(before);
    await page.getByRole('button', { name: 'Redo', exact: true }).click();
    await expect.poll(() => onCanvas(page, 12, 0)).toBe(true);
    expect(errors).toEqual([]);
  });

  test('closing the panel under the pointer leaves no ring on the canvas', async ({ page }) => {
    const errors = await openApp(page);
    for (const l of ['A = (0, 1)', 'B = (2, 1)']) await command(page, l);
    const hide = page.getByRole('button', { name: 'Hide panels', exact: true });
    // Two frames: what the last event changed is drawn by then.
    const picture = () =>
      canvas(page).evaluate(async (c) => {
        for (let i = 0; i < 2; i++)
          await new Promise((done) => {
            requestAnimationFrame(done);
          });
        return c instanceof HTMLCanvasElement ? c.toDataURL() : '';
      });
    await expect(page.getByRole('tabpanel')).toHaveCount(0);
    const plain = await picture();
    await page.getByRole('tab', { name: 'Objects', exact: true }).click();
    const row = page.locator('.object-row').first();
    await page.mouse.move(0, 0);
    const open = await picture();
    expect(await onCanvas(page, 0, 1)).toBe(true);
    await row.hover();
    await expect.poll(async () => (await picture()) === open).toBe(false);
    // Without a pointer event, as after a tap elsewhere on a touch screen.
    await hide.evaluate((b) => {
      if (b instanceof HTMLElement) b.click();
    });
    await expect(page.getByRole('tabpanel')).toHaveCount(0);
    await expect.poll(async () => (await picture()) === plain).toBe(true);
    expect(errors).toEqual([]);
  });
});

test.describe('tablet', () => {
  test.use({ viewport: { width: 820, height: 1180 } });

  test('starts with the panels closed; one button opens them', async ({ page }) => {
    const errors = await openApp(page);
    await expect(page.getByRole('tablist')).toBeHidden();
    const wide = (await canvas(page).boundingBox())?.width ?? 0;
    expect(wide).toBeGreaterThan(600);
    await page.getByRole('button', { name: 'Figure panels', exact: true }).click();
    await expect(page.getByRole('tablist')).toBeVisible();
    expect(errors).toEqual([]);
  });
});

test.describe('desktop', () => {
  test.use({ viewport: { width: 1280, height: 800 } });

  test('the selection bar is beside the selection, over no point, and styles it', async ({
    page,
  }) => {
    const errors = await openApp(page);
    await command(page, 'A = (0, 0)');
    await command(page, 'B = (4, 0)');
    await command(page, 'l = segment(A, B)');
    await clickWorld(page, 2, 0);
    await expect(bar(page)).toBeVisible();
    const box = await bar(page).boundingBox();
    const stage = await canvas(page).boundingBox();
    if (box === null || stage === null) throw new Error('no boxes');
    expect(box.y).toBeGreaterThanOrEqual(stage.y);
    expect(box.y + box.height).toBeLessThanOrEqual(stage.y + stage.height);
    for (const x of [0, 4]) {
      const p = await screenOf(page, x, 0);
      const over =
        p.x > box.x && p.x < box.x + box.width && p.y > box.y && p.y < box.y + box.height;
      expect(over).toBe(false);
    }
    await bar(page).getByRole('button', { name: 'Colour', exact: true }).click();
    await bar(page).getByRole('button', { name: 'red', exact: true }).click();
    await bar(page).getByLabel('Line style of the selection').selectOption('dashed');
    await expectLines(page, 'l = segment(A, B) [color=red, dash=dashed]');
    expect(errors).toEqual([]);
  });

  test('the selection bar covers no point while its buttons arrive', async ({ page }) => {
    const errors = await openApp(page);
    await command(page, 'A = (0, 0)');
    await command(page, 'B = (4, 0)');
    await command(page, 'l = segment(A, B)');
    const ends = [await screenOf(page, 0, 0), await screenOf(page, 4, 0)];
    // A wide font wraps the buttons, so the bar grows by more than its gap to the points.
    await page.addStyleTag({ content: '.selbar { letter-spacing: 1.5px; }' });
    await page.evaluate((points) => {
      const covered: string[] = [];
      new MutationObserver(() => {
        const r = document.querySelector('.selbar.floating')?.getBoundingClientRect();
        if (r === undefined) return;
        for (const p of points)
          if (p.x > r.left && p.x < r.right && p.y > r.top && p.y < r.bottom)
            covered.push(`${String(r.width)} × ${String(r.height)} over ${String(p.x)}`);
        document.body.dataset['covered'] = covered.join('; ');
      }).observe(document.querySelector('.stage-footer') ?? document.body, {
        ...{ subtree: true, childList: true, attributes: true },
      });
    }, ends);
    await clickWorld(page, 2, 0);
    await expect(bar(page).getByRole('group', { name: 'Build from the selection' })).toBeVisible();
    await expect(page.locator('body')).toHaveAttribute('data-covered', '');
    expect(errors).toEqual([]);
  });

  test('"Use in" starts a tool with the selection as its first pick', async ({ page }) => {
    const errors = await openApp(page);
    await command(page, 'A = (0, 0)');
    await command(page, 'B = (4, 0)');
    await clickWorld(page, 0, 0);
    await bar(page).getByLabel('Use the selection in a tool').selectOption({ label: 'Midpoint' });
    await expect(page.getByRole('status', { name: 'Current tool' })).toContainText('Picked: A');
    await clickWorld(page, 4, 0);
    await expectLines(page, 'C = midpoint(A, B)');
    expect(errors).toEqual([]);
  });

  test('the palette shows names, kept over a reload, and pins a tool', async ({ page }) => {
    const errors = await openApp(page);
    const tools = page.getByRole('toolbar', { name: 'Tools', exact: true });
    const line = tools.getByRole('button', { name: 'Line', exact: true });
    const narrow = (await line.boundingBox())?.width ?? 0;
    await page.getByRole('button', { name: 'Show names', exact: true }).click();
    expect((await line.boundingBox())?.width ?? 0).toBeGreaterThan(2 * narrow);
    await expect(line).toContainText('Line');
    await page.reload();
    await expect(page.getByRole('button', { name: 'Icons only', exact: true })).toBeVisible();
    await line.click();
    await (await toolRow(page, 'Circumcenter')).click({ button: 'right' });
    await page.getByRole('button', { name: 'Pin to quick bar' }).click();
    await page.keyboard.press('Escape');
    const quick = page.getByRole('toolbar', { name: 'Quick bar' });
    // ADR-0315: the used tool stays on its button instead of a second list.
    await expect(quick.locator('h4')).toHaveText(['Pinned']);
    await expect(line).toHaveAttribute('aria-pressed', 'true');
    expect(errors).toEqual([]);
  });

  test('the tool card shows the picks and the result', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    const errors = await openApp(page);
    const tools = page.getByRole('toolbar', { name: 'Tools', exact: true });
    await tools.getByRole('button', { name: 'Circumcenter', exact: true }).hover();
    const picture = page.getByRole('tooltip').locator('svg.tool-demo');
    await expect(picture).toBeVisible();
    await expect(picture.locator('[data-pick]')).toHaveCount(3);
    await expect(picture.locator('.demo-made path')).toHaveCount(1);
    expect(await picture.evaluate((e) => e.getAnimations({ subtree: true }).length)).toBe(0);
    expect(errors).toEqual([]);
  });

  test('the Objects panel finds an object and Restore is in the file menu', async ({ page }) => {
    const errors = await openApp(page);
    for (const l of ['A = (0, 0)', 'B = (4, 0)', 'C = (1, 3)', 'D = (2, 2)'])
      await command(page, l);
    for (const l of [
      'k = circle(A, B)',
      'l = line(A, B)',
      'M = midpoint(A, C)',
      'N = midpoint(B, C)',
    ])
      await command(page, l);
    await page.getByRole('tab', { name: 'Objects', exact: true }).click();
    await page.getByLabel('Find an object').fill('midpoint c');
    await expect(page.locator('.object-row')).toHaveCount(2);
    await page.getByLabel('Find an object').fill('');
    await expect(page.locator('.object-row')).toHaveCount(8);
    const rows = await page.locator('.object-row').evaluateAll((e) => e.map((r) => r.clientHeight));
    expect(Math.max(...rows)).toBeLessThanOrEqual(36);
    await expect(page.getByRole('button', { name: 'Share', exact: true })).toBeVisible();
    await page.locator('.document-trigger').click();
    await expect(page.getByRole('button', { name: 'Restore previous figure' })).toBeVisible();
    expect(errors).toEqual([]);
  });
});

test.describe('dark scheme (ADR-0276)', () => {
  test.use({ viewport: { width: 1280, height: 800 } });

  test('the canvas follows the system scheme and the export stays light', async ({ page }) => {
    await page.emulateMedia({ colorScheme: 'dark' });
    const errors = await openApp(page);
    await command(page, 'A = (0, 0)');
    const corner = () =>
      canvas(page).evaluate((c: HTMLCanvasElement) => [
        ...(c.getContext('2d')?.getImageData(3, 3, 1, 1).data ?? []),
      ]);
    await expect.poll(corner).toEqual([0x15, 0x18, 0x1b, 255]);
    await page.emulateMedia({ colorScheme: 'light' });
    await expect.poll(corner).toEqual([0xfb, 0xfb, 0xf8, 255]);
    await page.emulateMedia({ colorScheme: 'dark' });
    await page.getByRole('button', { name: 'Export', exact: true }).click();
    await page.getByRole('button', { name: 'SVG', exact: true }).click();
    const pending = page.waitForEvent('download');
    await page
      .getByRole('dialog')
      .getByRole('button', { name: /^Download/u })
      .first()
      .click();
    const svg = await readFile(await (await pending).path(), 'utf8');
    expect(svg).toContain('fill="#1B1F24"');
    expect(svg).toContain('fill="#fbfbf8"');
    expect(svg).not.toMatch(/#e8e8e4|#15181b/iu);
    expect(errors).toEqual([]);
  });
});
