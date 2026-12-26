import { expect, test, type Page } from '@playwright/test';
import { textArea } from './helpers';
import {
  boardButton,
  boardPixel,
  boardPoint,
  canvas,
  closeBoard,
  dragBoard,
  prepareBoard,
  present,
  showBoard,
} from './present-helpers';

const board = (page: Page) => page.getByRole('main', { name: 'Presentation board' });
const view = (page: Page) => page.getByRole('combobox', { name: 'View', exact: true });
const menu = (page: Page) => boardButton(page, 'Board menu').click();
const blue = [31, 111, 209];

/** Observe the arcs and font of the actual raster, after the canvas's logical transform. */
async function observePainting(page: Page) {
  await page.addInitScript(() => {
    const proto = CanvasRenderingContext2D.prototype;
    const clear = Object.getOwnPropertyDescriptor(proto, 'fillRect')
      ?.value as CanvasRenderingContext2D['fillRect'];
    const arc = Object.getOwnPropertyDescriptor(proto, 'arc')
      ?.value as CanvasRenderingContext2D['arc'];
    const text = Object.getOwnPropertyDescriptor(proto, 'fillText')
      ?.value as CanvasRenderingContext2D['fillText'];
    proto.fillRect = function (...args) {
      if (this.canvas.matches('.present-figure')) this.canvas.dataset['marks'] = '0';
      clear.apply(this, args);
    };
    proto.arc = function (...args) {
      if (this.canvas.matches('.present-figure') && args[2] === 14)
        this.canvas.dataset['marks'] = String(Number(this.canvas.dataset['marks']) + 1);
      arc.apply(this, args);
    };
    proto.fillText = function (...args) {
      if (this.canvas.matches('.present-figure') && args[0] === 'A')
        this.canvas.dataset['labelPx'] = String(
          (parseFloat(this.font) * this.getTransform().a) / devicePixelRatio,
        );
      text.apply(this, args);
    };
  });
}

test('the same announced question precedes and accompanies the two angle marks', async ({
  page,
}) => {
  await observePainting(page);
  await page.emulateMedia({ reducedMotion: 'reduce' });
  const errors = await showBoard(page);
  await view(page).selectOption('2');
  const question = board(page).getByRole('status').filter({ hasText: 'Why? Which angles' });
  await expect(question).toHaveAttribute('aria-live', 'polite');
  await expect(question).toHaveAttribute('aria-atomic', 'true');
  await expect(canvas(page)).toHaveAttribute('data-marks', '0');
  await page.keyboard.press('ArrowRight');
  await expect(view(page)).toHaveValue('3');
  await expect(question).toBeVisible();
  await expect(canvas(page)).toHaveAttribute('data-marks', '2');
  await page.keyboard.press('ArrowLeft');
  await expect(canvas(page)).toHaveAttribute('data-marks', '0');
  expect(errors).toEqual([]);
});

test('the whole drawing and labels scale on a window, projector and small or zoomed screen', async ({
  page,
}) => {
  await observePainting(page);
  const errors = await showBoard(page);
  for (const [width, height, scale] of [
    [1280, 720, 1.6],
    [1024, 768, 1.28],
    [3840, 2160, 3],
    [390, 664, 1],
    [640, 360, 1],
  ] as const) {
    await page.setViewportSize({ width, height });
    await expect(canvas(page)).toHaveAttribute('data-scale', String(scale));
    await expect.poll(() => canvas(page).boundingBox()).toEqual({ x: 0, y: 0, width, height });
    await expect
      .poll(async () => Number(await canvas(page).getAttribute('data-label-px')))
      .toBeCloseTo(15 * scale);
    const ask = page.getByText('Where does H′ lie as A moves?');
    await expect(ask).toHaveCSS('font-size', String(20 * scale) + 'px');
    const controls = board(page).locator('button:visible, select:visible');
    for (const control of await controls.all()) {
      const box = await control.boundingBox();
      if (!box) throw new Error('Missing board control');
      expect(box.width).toBeGreaterThanOrEqual(44);
      expect(box.height).toBeGreaterThanOrEqual(44);
      expect(box.y).toBeGreaterThanOrEqual(0);
      expect(box.x).toBeGreaterThanOrEqual(0);
      expect(box.y + box.height).toBeLessThanOrEqual(height);
      expect(box.x + box.width).toBeLessThanOrEqual(width);
    }
    expect(await boardPixel(page, -3.7, 13.8)).toEqual(blue);
  }
  expect(errors).toEqual([]);
});

test('clicker keys stop at either end, ignore repeats and F5, and clear a pill’s focus', async ({
  page,
}) => {
  const errors = await showBoard(page);
  await expect(boardButton(page, 'Back')).toBeDisabled();
  await page.keyboard.down('PageDown');
  await page.keyboard.down('PageDown');
  await page.keyboard.down('PageDown');
  await page.keyboard.up('PageDown');
  await expect(view(page)).toHaveValue('1');
  await page.keyboard.press('Enter');
  await boardButton(page, 'Back').click();
  await expect(board(page)).toBeFocused();
  await page.keyboard.press('Space');
  await expect(view(page)).toHaveValue('2');
  await page.keyboard.press('Shift+Space');
  await page.keyboard.press('PageUp');
  await page.keyboard.press('ArrowLeft');
  await expect(view(page)).toHaveValue('0');
  await page.keyboard.press('End');
  await page.keyboard.press('ArrowRight');
  await expect(view(page)).toHaveValue('5');
  await expect(boardButton(page, 'Next')).toBeDisabled();
  await page.keyboard.press('Home');
  await page.keyboard.press('F5');
  await expect(view(page)).toHaveValue('0');
  await menu(page);
  await expect(board(page)).toBeFocused();
  await menu(page);
  await page.keyboard.press('Space');
  await expect(view(page)).toHaveValue('1');
  await menu(page);
  await page.getByText('Keyboard shortcuts').click();
  await expect(page.getByText('Shift+Space')).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(board(page)).toBeFocused();
  expect(errors).toEqual([]);
});

test('a declined full screen, browser Escape and Exit all preserve privacy until Return', async ({
  page,
}) => {
  await page.addInitScript(() => {
    Element.prototype.requestFullscreen = () => {
      document.documentElement.dataset['requested'] = 'yes';
      return Promise.reject(new Error('Denied'));
    };
  });
  const errors = await showBoard(page);
  await expect(page.locator('html')).toHaveAttribute('data-requested', 'yes');
  await page.keyboard.press('Escape');
  await expect(board(page)).toBeVisible();
  await page.keyboard.press('b');
  await expect(canvas(page)).toHaveCount(0);
  await expect(page.locator('.app')).toHaveCount(0);
  await expect(boardButton(page, 'Return to editor')).toBeVisible();
  await page.keyboard.press('.');
  await menu(page);
  await boardButton(page, 'Exit').click();
  await expect(page.locator('body')).not.toContainText('PRIVATE_');
  await boardButton(page, 'Back to the board').click();
  await expect(view(page)).toHaveValue('0');
  await closeBoard(page);
  await expect(boardButton(page, 'Present')).toBeFocused();
  expect(errors).toEqual([]);
});

test('a new layer is hidden in every older view and saved ink only appears by request', async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  const errors = await showBoard(
    page,
    `@view a [layers=main]
@view b [layers=main]
@layer late
A=(-4,0)
B=(4,0)
secret = circle(A,B) [layers=late]
@stroke "#ff0000" 6 -1 0 1 0`,
  );
  for (const step of ['0', '1']) {
    await view(page).selectOption(step);
    expect(await boardPixel(page, 0, 0)).toEqual([251, 251, 248]);
    // A late redrawing of the circle would cross every horizontal row near B.
    expect(
      await canvas(page).evaluate((c: HTMLCanvasElement) => {
        const ctx = c.getContext('2d');
        return ctx ? new Set(ctx.getImageData(0, 10, c.width, 1).data).size : 0;
      }),
    ).toBe(3);
  }
  await menu(page);
  const ink = page.getByRole('checkbox', { name: 'Show saved drawing' });
  await expect(ink).not.toBeChecked();
  await ink.check();
  await expect.poll(() => boardPixel(page, 0, 0)).toEqual([255, 0, 0]);
  await page.keyboard.press('Home');
  expect(await boardPixel(page, 0, 0)).toEqual([255, 0, 0]);
  expect(errors).toEqual([]);
});

test('a visible point is brought back on Next, never while dragging, with Fit for extreme travel', async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  const errors = await showBoard(page);
  const zoom = () => canvas(page).getAttribute('data-zoom');
  const base = Number(await zoom());
  for (const y of [28, 120]) {
    const before = await zoom();
    await page.mouse.move(640, 360);
    for (let i = 0; i < 2; i++) await page.mouse.wheel(0, 1000);
    await expect.poll(async () => Number(await zoom())).toBeLessThan(Number(before) / 10);
    const reduced = await zoom();
    await dragBoard(page, [-3.7, 13.8], [-3.7, y]);
    expect(await zoom()).toEqual(reduced);
    await page.keyboard.press('PageDown');
    if (y === 120) {
      expect(Number(await zoom())).toBeCloseTo(base / 3);
      await boardButton(page, 'Fit').click();
    } else expect(Number(await zoom())).toBeLessThan(base);
    const point = await boardPoint(page, -3.7, y);
    expect(point.y).toBeGreaterThan(20);
    expect(point.y).toBeLessThan(700);
    await page.keyboard.press('r');
    await page.keyboard.press('Home');
    expect(Number(await zoom())).toBeCloseTo(base);
  }
  expect(errors).toEqual([]);
});

test('an unapplied but valid draft stays pending across entry, the timer and return', async ({
  page,
}) => {
  const start = new Date();
  await page.clock.install({ time: start });
  const errors = await prepareBoard(page);
  const area = await textArea(page);
  await page.clock.pauseAt(new Date(start.getTime() + 60000));
  const draft = (await area.inputValue()).replace(
    'Where does H′ lie as A moves?',
    'DRAFT_QUESTION',
  );
  await area.fill(draft);
  await present(page);
  await page
    .getByRole('dialog', { name: 'Unapplied text' })
    .getByRole('button', { name: 'Present' })
    .click();
  await page.clock.fastForward(1200);
  await expect(page.getByText('Where does H′ lie as A moves?')).toBeVisible();
  await expect(page.locator('body')).not.toContainText('DRAFT_QUESTION');
  await closeBoard(page);
  await page.clock.fastForward(1200);
  await expect(area).toHaveValue(draft);
  await expect(page.locator('.document-draft')).toHaveAttribute('data-active', 'true');
  expect(errors).toEqual([]);
});

test('theme and scale choices stay independent of the editor and full-screen changes', async ({
  page,
}) => {
  await page.emulateMedia({ colorScheme: 'light' });
  const errors = await showBoard(page);
  if (await page.evaluate(() => Boolean(document.fullscreenElement)))
    await page.evaluate(() => document.exitFullscreen());
  await expect(board(page)).toBeVisible();
  await menu(page);
  const theme = page.getByRole('combobox', { name: 'Theme' });
  await theme.selectOption('dark');
  expect(await boardPixel(page, -3.7, 13.8)).not.toEqual(blue);
  await expect(board(page)).toHaveCSS('background-color', 'rgb(21, 24, 27)');
  await page.getByRole('combobox', { name: 'Text size' }).selectOption('1.25');
  await expect(canvas(page)).toHaveAttribute('data-scale', '2');
  await boardButton(page, 'Board menu').click();
  await closeBoard(page);
  expect(await page.evaluate(() => localStorage.getItem('geomira.scheme'))).toBeNull();
  await expect
    .poll(() =>
      page
        .locator('canvas.board')
        .evaluate((c: HTMLCanvasElement) =>
          Array.from(c.getContext('2d')?.getImageData(2, 2, 1, 1).data ?? []),
        ),
    )
    .toEqual([251, 251, 248, 255]);
  await present(page);
  await expect(board(page)).toHaveCSS('background-color', 'rgb(21, 24, 27)');
  expect(errors).toEqual([]);
});

test('formulas, measurements and text follow their view and long questions fit', async ({
  page,
}) => {
  const errors = await showBoard(
    page,
    `@layer later [visible=false]
@view ask [layers=main,-later] [ask="Where is $$H^2$$?"]
@view then [layers=main,later] [ask="${'a b '.repeat(95)}"]
A=(-2,0)
B=(2,0)
txt=text(A, "Only in view two $$A^2$$") [box, layers=later]
d=dist(A,B) [show, layers=later]`,
  );
  await expect(board(page).locator('math')).toHaveCount(1);
  await expect(board(page)).not.toContainText('Only in view two');
  await page.keyboard.press('ArrowRight');
  await expect(board(page)).toContainText('Only in view two');
  await expect(board(page).locator('math')).toHaveCount(1);
  expect(
    await board(page)
      .getByRole('status')
      .evaluate((e) => {
        const line = parseFloat(getComputedStyle(e).lineHeight);
        return e.scrollWidth <= e.clientWidth && e.scrollHeight <= Math.ceil(2 * line);
      }),
  ).toBe(true);
  expect(errors).toEqual([]);
});

test('after navigation and Reset, a new drag still follows the displayed transform', async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  const errors = await showBoard(page);
  await page.keyboard.press('ArrowRight');
  for (let i = 0; i < 2; i++) {
    await dragBoard(page, [-3.7, 13.8], [-2, 12]);
    await expect.poll(() => boardPixel(page, -2, 12)).toEqual(blue);
    await boardButton(page, 'Reset').click();
    await expect.poll(() => boardPixel(page, -3.7, 13.8)).toEqual(blue);
  }
  expect(errors).toEqual([]);
});

test('a link and dropped file wait for an explicit choice after returning to the editor', async ({
  page,
}) => {
  const errors = await showBoard(page);
  await page.evaluate(() => {
    location.hash = '#shortlist';
  });
  await expect.poll(() => page.evaluate(() => location.hash)).toBe('');
  const accepted = await page.evaluate(() => {
    const data = new DataTransfer();
    data.items.add(new File(['@version 1\nA=(9,8)'], 'unseen.geo', { type: 'text/plain' }));
    return !window.dispatchEvent(new DragEvent('drop', { dataTransfer: data, cancelable: true }));
  });
  expect(accepted).toBe(true);
  await expect(page.getByRole('dialog')).toHaveCount(0);
  await expect(page.locator('body')).not.toContainText('unseen.geo');
  await closeBoard(page);
  const choice = page.getByRole('dialog', { name: 'Open after Present?' });
  await expect(choice.getByRole('button', { name: 'Open link 1' })).toBeVisible();
  await choice.getByRole('button', { name: 'Open unseen.geo' }).click();
  await boardButton(page, 'Continue').click();
  await expect(await textArea(page)).toHaveValue(/A = \(9, 8\)/u);
  expect(errors).toEqual([]);
});

test('the controls dim after three idle seconds, but stay readable for focus or a moved figure', async ({
  page,
}) => {
  await page.clock.install();
  await page.emulateMedia({ reducedMotion: 'reduce' });
  const errors = await showBoard(page);
  const pills = page.locator('.present-controls');
  await page.clock.fastForward(3100);
  await expect(pills).toHaveCSS('opacity', '0.15');
  await page.mouse.move(10, 10);
  await expect(pills).toHaveCSS('opacity', '1');
  await page.keyboard.press('Tab');
  await page.clock.fastForward(3100);
  await expect(pills).toHaveCSS('opacity', '1');
  await dragBoard(page, [-3.7, 13.8], [-2, 12]);
  await page.clock.fastForward(3100);
  await expect(pills).toHaveCSS('opacity', '1');
  await expect(boardButton(page, 'Reset')).toBeEnabled();
  expect(errors).toEqual([]);
});
