import { expect, test } from '@playwright/test';
import {
  boardButton,
  boardPixel,
  boardPoint,
  canvas,
  closeBoard,
  dragBoard,
  showBoard,
} from './present-helpers';
import { openProjector, startProjector } from './projector-helpers';

test('the projector has its own scale, aspect ratio, resolution and frozen colours', async ({
  page,
}) => {
  await page.emulateMedia({ colorScheme: 'light' });
  const errors = await showBoard(page);
  const audience = await openProjector(page);
  const local = await canvas(page).boundingBox();
  expect(local?.width).toBeCloseTo(1280 * 0.7, 0);
  await boardButton(page, 'Freeze').click();
  await boardButton(page, 'Board menu').click();
  await page.getByRole('combobox', { name: 'Theme', exact: true }).selectOption('dark');
  await page.getByRole('combobox', { name: 'Text size', exact: true }).selectOption('1.25');
  await boardButton(page, 'Board menu').click();
  const cdp = await audience.context().newCDPSession(audience);
  for (const [width, height, dpr, scale] of [
    [1280, 720, 1, 1.6],
    [1024, 768, 2, 1.28],
    [1920, 1080, 1, 2.4],
  ] as const) {
    await cdp.send('Emulation.setDeviceMetricsOverride', {
      width,
      height,
      deviceScaleFactor: dpr,
      mobile: false,
    });
    await expect(canvas(audience)).toHaveAttribute('data-scale', String(scale));
    await expect(canvas(audience)).toHaveAttribute('width', String(width * dpr));
    await expect(canvas(audience)).toHaveAttribute('height', String(height * dpr));
    expect(await canvas(audience).boundingBox()).toEqual({ x: 0, y: 0, width, height });
    await expect.poll(() => boardPixel(audience, -3.7, 13.8)).toEqual([31, 111, 209]);
    expect(await canvas(page).boundingBox()).toEqual(local);
    await expect(audience.locator('.present-question')).toHaveCSS(
      'font-size',
      String(20 * scale) + 'px',
    );
  }
  await boardButton(page, 'Unfreeze').click();
  await expect(canvas(audience)).toHaveAttribute('data-scale', '3');
  await expect(audience.locator('.present-question')).toHaveCSS('color', 'rgb(230, 230, 227)');
  await closeBoard(page);
  expect(errors).toEqual([]);
});

test('cancelling setup, or losing the popup before confirmation, never opens the private screen', async ({
  page,
}) => {
  const errors = await showBoard(page);
  const first = await startProjector(page);
  await boardButton(page, 'Cancel').click();
  await expect.poll(() => first.isClosed()).toBe(true);
  await expect(page.locator('body')).not.toContainText('PRIVATE_');
  const second = await startProjector(page);
  await second.close();
  await expect(page.getByRole('status', { name: 'Projector' })).toHaveText('Disconnected');
  await expect(page.locator('body')).not.toContainText('PRIVATE_');
  await boardButton(page, 'Continue on this screen').click();
  await closeBoard(page);
  expect(errors).toEqual([]);
});

test('losing the main page leaves no drawing on a frozen projector', async ({ page }) => {
  await showBoard(page);
  const audience = await openProjector(page);
  await boardButton(page, 'Freeze').click();
  await page.close({ runBeforeUnload: true });
  await expect.poll(() => audience.isClosed()).toBe(true);
});

test('a start key does not reload during projector setup', async ({ page }) => {
  const errors = await showBoard(page);
  const audience = await startProjector(page);
  for (const window of [audience, page]) {
    const reloading = await window
      .locator('body')
      .evaluate((el) =>
        el.dispatchEvent(
          new KeyboardEvent('keydown', { key: 'F5', bubbles: true, cancelable: true }),
        ),
      );
    expect(reloading).toBe(false);
  }
  await page.keyboard.press('Escape');
  await expect.poll(() => audience.isClosed()).toBe(true);
  await closeBoard(page);
  expect(errors).toEqual([]);
});

test('a compact coach screen leaves the drawing clear of the controls', async ({ page }) => {
  const errors = await showBoard(page);
  await page.setViewportSize({ width: 640, height: 360 });
  await openProjector(page);
  for (const [width, height] of [
    [640, 360],
    [860, 330],
    [390, 664],
    [1024, 768],
  ] as const) {
    await page.setViewportSize({ width, height });
    const controls = page.getByRole('group', { name: 'Presentation controls' });
    await expect
      .poll(async () => {
        const pill = await controls.boundingBox();
        // H′, below the base, needs room for its 15px label too.
        const h = await boardPoint(page, -3.7, -(100 - 3.7 ** 2) / 13.8);
        return (pill?.y ?? 0) - h.y;
      })
      .toBeGreaterThan(19);
    await expect(boardButton(page, 'Freeze')).toBeInViewport({ ratio: 1 });
    await expect(boardButton(page, 'Next')).toBeInViewport({ ratio: 1 });
    await expect(page.getByText('PRIVATE_conjecture')).toBeInViewport();
    await page.keyboard.press('End');
    await page.keyboard.press('Home');
    await expect(page.getByText('PRIVATE_conjecture')).toBeInViewport();
    await boardButton(page, 'Board menu').click();
    await expect(boardButton(page, 'Stop projector')).toBeVisible();
    await boardButton(page, 'Board menu').click();
  }
  await closeBoard(page);
  expect(errors).toEqual([]);
});

test('the next drawing shows a line absent from the current view', async ({ page }) => {
  await page.emulateMedia({ colorScheme: 'light' });
  const errors = await showBoard(
    page,
    `@version 1
@layer answer [visible=false]
@view ask [layers=main,-answer]
@view reveal [layers=main,answer]
A=(-3,0)
B=(3,0)
s=segment(A,B) [layers=answer]`,
  );
  const audience = await openProjector(page);
  const preview = page.getByRole('img', { name: 'Next view' });
  const png = await preview.screenshot();
  const weakest = await page.evaluate(async (data) => {
    const image = new Image();
    image.src = 'data:image/png;base64,' + data;
    await image.decode();
    const c = document.createElement('canvas');
    c.width = image.width;
    c.height = image.height;
    const ctx = c.getContext('2d');
    if (!ctx) throw new Error('Missing drawing');
    ctx.drawImage(image, 0, 0);
    const x = Math.floor(image.width / 2);
    const y = Math.floor(image.height / 2);
    const paper = ctx.getImageData(x, y - 8, 1, 1).data[0] ?? 0;
    const band = ctx.getImageData(x - 10, y - 2, 20, 5).data;
    const columns = Array.from({ length: 20 }, (_, i) => {
      const channel = [0, 1, 2, 3, 4].map((j) => band[4 * (20 * j + i)] ?? paper);
      return Math.max(...channel.map((r) => Math.abs(paper - r)));
    });
    return Math.min(...columns);
  }, png.toString('base64'));
  expect(weakest).toBeGreaterThan(40);
  expect(await boardPixel(audience, 0, 0)).toEqual(await boardPixel(audience, 0, 0.2));
  await closeBoard(page);
  expect(errors).toEqual([]);
});

test('blank and reconnect preserve the frozen camera after dragging beyond the frame', async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: 'reduce', colorScheme: 'light' });
  const errors = await showBoard(page);
  const first = await openProjector(page);
  const camera = await canvas(first).getAttribute('data-zoom');
  if (!camera) throw new Error('Missing audience camera');
  const local = await canvas(page).getAttribute('data-zoom');
  await page.mouse.move(448, 360);
  await page.mouse.wheel(0, 1000);
  await expect
    .poll(async () => Number(await canvas(page).getAttribute('data-zoom')))
    .toBeLessThan(Number(local) / 2);
  await dragBoard(page, [-3.7, 13.8], [-3.7, 28]);
  await page.keyboard.press('0');
  await expect(canvas(first)).toHaveAttribute('data-zoom', camera);
  expect((await boardPoint(first, -3.7, 28)).y).toBeLessThan(0);
  expect(await boardPixel(first, -3.7, 13.8)).not.toEqual([31, 111, 209]);
  await boardButton(page, 'Freeze').click();
  await page.keyboard.press('End');
  await page.keyboard.press('b');
  await expect(canvas(first)).toHaveCount(0);
  await page.keyboard.press('b');
  await expect(canvas(first)).toHaveAttribute('data-zoom', camera);
  await first.close();
  await expect(page.getByRole('status', { name: 'Projector' })).toHaveText('Disconnected');
  const pending = page.context().waitForEvent('page');
  await boardButton(page, 'Reconnect').click();
  const second = await pending;
  await expect(second.getByText('Move this window to the projector')).toBeVisible();
  await boardButton(page, 'Show on projector').click();
  await expect(page.getByRole('status', { name: 'Projector' })).toHaveText('Frozen');
  await expect(canvas(second)).toHaveAttribute('data-zoom', camera);
  await expect(second.getByText('Where does H′ lie as A moves?')).toBeVisible();
  await boardButton(page, 'Unfreeze').click();
  await expect(second.getByText('How is ∠BHC related to ∠BAC?')).toBeVisible();
  await expect.poll(() => boardPixel(second, -3.7, 28)).toEqual([31, 111, 209]);
  await closeBoard(page);
  expect(errors).toEqual([]);
});

test('losing the display during a drag cannot carry the contact onto the resumed board', async ({
  page,
}) => {
  await page.emulateMedia({ colorScheme: 'light', reducedMotion: 'reduce' });
  const errors = await showBoard(page);
  const audience = await openProjector(page);
  const at = await boardPoint(page, -3.7, 13.8);
  const to = await boardPoint(page, 1, 12);
  await page.mouse.move(at.x, at.y);
  await page.mouse.down();
  await page.mouse.move(to.x, to.y, { steps: 6 });
  await expect.poll(() => boardPixel(page, 1, 12)).toEqual([31, 111, 209]);
  await audience.close();
  await expect(page.getByRole('status', { name: 'Projector' })).toHaveText('Disconnected');
  await page.mouse.up();
  await boardButton(page, 'Continue on this screen').click();
  const hover = await boardPoint(page, 3, 5);
  await page.mouse.move(hover.x, hover.y);
  expect(await boardPixel(page, 3, 5)).not.toEqual([31, 111, 209]);
  await dragBoard(page, [-3.7, 13.8], [-2, 11]);
  await expect.poll(() => boardPixel(page, -2, 11)).toEqual([31, 111, 209]);
  await closeBoard(page);
  expect(errors).toEqual([]);
});
