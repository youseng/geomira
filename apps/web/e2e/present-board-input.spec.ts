import { expect, test } from '@playwright/test';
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

test('a pending file read cannot open a detached editor dialog or replace the board', async ({
  page,
}) => {
  const errors = await prepareBoard(page);
  await page.evaluate(() => {
    File.prototype.text = () =>
      new Promise((resolve) => {
        document.addEventListener(
          'release-file',
          () => {
            resolve('A=(8,9)');
          },
          { once: true },
        );
      });
  });
  await page.getByLabel('Open .geo file').setInputFiles({
    name: 'teacher.geo',
    mimeType: 'text/plain',
    buffer: Buffer.from('A=(8,9)'),
  });
  await present(page);
  await expect(canvas(page)).toBeVisible();
  await page.evaluate(() => document.dispatchEvent(new Event('release-file')));
  await page.keyboard.press('ArrowRight');
  await expect(page.getByRole('combobox', { name: 'View', exact: true })).toHaveValue('1');
  await expect(page.getByRole('dialog')).toHaveCount(0);
  await closeBoard(page);
  await expect(page.getByRole('dialog', { name: 'Document files' })).toBeVisible();
  await boardButton(page, 'Cancel').click();
  await expect(page.getByLabel('Text', { exact: true })).toHaveValue(/Where does H′ lie/u);
  expect(errors).toEqual([]);
});

test('any key or press ends motion, and navigation during a drag releases the held pointer', async ({
  page,
}) => {
  const start = new Date();
  await page.clock.install({ time: start });
  const errors = await showBoard(page);
  await page.clock.pauseAt(new Date(start.getTime() + 60000));
  const blue = [31, 111, 209];
  const point = await boardPoint(page, -3.7, 13.8);
  await dragBoard(page, [-3.7, 13.8], [-2, 12]);
  await page.keyboard.press('r');
  expect(await boardPixel(page, -2, 12)).toEqual(blue);
  await page.keyboard.press('x');
  expect(await boardPixel(page, -3.7, 13.8)).toEqual(blue);
  await dragBoard(page, [-3.7, 13.8], [-2, 12]);
  await page.keyboard.press('r');
  expect(await boardPixel(page, -2, 12)).toEqual(blue);
  await page.mouse.move(point.x, point.y);
  await page.mouse.down();
  await expect.poll(() => boardPixel(page, -3.7, 13.8)).toEqual(blue);
  const b = await boardPoint(page, -2, 12);
  await page.mouse.move(b.x, b.y);
  await page.keyboard.press('PageDown');
  await page.mouse.move(42, 42);
  await page.mouse.up();
  await page.clock.fastForward(300);
  expect(await boardPixel(page, -2, 12)).toEqual(blue);
  await dragBoard(page, [-2, 12], [-3.7, 13.8]);
  await expect.poll(() => boardPixel(page, -3.7, 13.8)).toEqual(blue);
  expect(errors).toEqual([]);
});

test('a keyboard alone can enter, navigate, blank, resume and return to the trigger', async ({
  page,
}) => {
  const errors = await prepareBoard(page);
  const trigger = boardButton(page, 'Present');
  await trigger.focus();
  await page.keyboard.press('Enter');
  const board = page.getByRole('main', { name: 'Presentation board' });
  await expect(board).toBeFocused();
  await page.keyboard.press('Tab');
  await expect(boardButton(page, 'Move')).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(board).toBeFocused();
  await page.keyboard.press('Space');
  await expect(page.getByRole('combobox', { name: 'View', exact: true })).toHaveValue('1');
  await page.keyboard.press('.');
  await page.keyboard.press('Tab');
  await expect(boardButton(page, 'Back to the board')).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(board).toBeFocused();
  await page.keyboard.press('b');
  await page.keyboard.press('Tab');
  await page.keyboard.press('Tab');
  await expect(boardButton(page, 'Return to editor')).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(trigger).toBeFocused();
  expect(errors).toEqual([]);
});

test.describe('the 640 by 360 CSS viewport of a 1280 by 720 browser at 200%', () => {
  test.use({ viewport: { width: 640, height: 360 }, deviceScaleFactor: 2 });

  test('uses the entire raster, with accessible settings and no clipping at the largest text size', async ({
    page,
  }) => {
    const errors = await showBoard(page);
    await expect(canvas(page)).toHaveAttribute('width', '1280');
    await expect(canvas(page)).toHaveAttribute('height', '720');
    await boardButton(page, 'Board menu').click();
    await page.getByRole('combobox', { name: 'Text size' }).selectOption('1.5');
    await expect(canvas(page)).toHaveAttribute('data-scale', '1.5');
    await expect(page.getByRole('status')).toBeInViewport({ ratio: 1 });
    const exit = boardButton(page, 'Exit');
    await exit.scrollIntoViewIfNeeded();
    await expect(exit).toBeInViewport({ ratio: 1 });
    await exit.click();
    await boardButton(page, 'Return to editor').click();
    await expect(page.getByLabel('Geometry canvas')).toBeVisible();
    expect(errors).toEqual([]);
  });
});

test('question, labels, controls and filled text boxes stay readable in both themes', async ({
  page,
}) => {
  const errors = await showBoard(
    page,
    `@view one [layers=main] [ask="Question"]
A=(-2,0)
B=(2,0)
p=text(A, "White ink on white") [color=white, box, fill=white]
q=text(B, "Black ink on black") [color=black, box, fill=black, box_width=184]`,
  );
  await boardButton(page, 'Board menu').click();
  for (const scheme of ['light', 'dark']) {
    await page.getByRole('combobox', { name: 'Theme' }).selectOption(scheme);
    const samples = await page
      .locator(
        '.present-question, .present-text, .present-navigation select, .present-reset, .present-menu label',
      )
      .evaluateAll((nodes) =>
        nodes.map((el) => {
          const fg = getComputedStyle(el).color;
          let bg = getComputedStyle(el).backgroundColor;
          for (let p = el.parentElement; p && bg === 'rgba(0, 0, 0, 0)'; p = p.parentElement)
            bg = getComputedStyle(p).backgroundColor;
          return { name: el.textContent, fg, bg };
        }),
      );
    expect(samples.length).toBeGreaterThanOrEqual(8);
    for (const { name, fg, bg } of samples) {
      const luminance = (color: string) =>
        (color.match(/\d+/gu) ?? []).slice(0, 3).reduce((sum, v, i) => {
          const c = Number(v) / 255;
          const linear = c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
          return sum + linear * ([0.2126, 0.7152, 0.0722][i] ?? 0);
        }, 0);
      const a = luminance(fg),
        b = luminance(bg);
      expect(
        (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05),
        scheme + ' ' + name,
      ).toBeGreaterThanOrEqual(4.5);
    }
  }
  await boardButton(page, 'Board menu').click();
  await expect(page.getByText('Black ink on black')).toBeInViewport({ ratio: 1 });
  expect(errors).toEqual([]);
});
