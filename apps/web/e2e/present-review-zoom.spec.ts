import { expect, test, type Page } from '@playwright/test';
import { boardButton, canvas, closeBoard, showBoard } from './present-helpers';

test.use({ viewport: { width: 640, height: 360 }, deviceScaleFactor: 2 });

/** Measure painted glyphs, including the board transform, in CSS pixels. */
async function observeLabels(page: Page) {
  await page.addInitScript(() => {
    const proto = CanvasRenderingContext2D.prototype;
    const fill = Object.getOwnPropertyDescriptor(proto, 'fillText')
      ?.value as CanvasRenderingContext2D['fillText'];
    proto.fillText = function (...args) {
      const [text, x, y] = args;
      if (this.canvas.matches('.present-figure') && (text === 'H′' || text === 'A')) {
        const metrics = this.measureText(text);
        const transform = this.getTransform();
        const top = transform.transformPoint({
          x: x - metrics.actualBoundingBoxLeft,
          y: y - metrics.actualBoundingBoxAscent,
        });
        const bottom = transform.transformPoint({
          x: x + metrics.actualBoundingBoxRight,
          y: y + metrics.actualBoundingBoxDescent,
        });
        this.canvas.dataset[text === 'A' ? 'apex' : 'reflection'] = JSON.stringify(
          [top.x, top.y, bottom.x, bottom.y].map((n) => n / devicePixelRatio),
        );
      }
      fill.apply(this, args);
    };
  });
}

test('at 200% zoom the question and navigation leave the named vertices readable', async ({
  page,
}) => {
  await observeLabels(page);
  await page.emulateMedia({ reducedMotion: 'reduce' });
  const errors = await showBoard(page);
  for (const scale of ['1', '1.5']) {
    if (scale !== '1') {
      await boardButton(page, 'Board menu').click();
      await page.getByRole('combobox', { name: 'Text size' }).selectOption(scale);
      await boardButton(page, 'Board menu').click();
    }
    await expect(canvas(page)).toHaveAttribute('data-scale', scale);
    const overlaps = await canvas(page).evaluate((c) => {
      const covered: string[] = [];
      for (const key of ['apex', 'reflection']) {
        const bounds = c.getAttribute('data-' + key);
        if (!bounds) throw new Error('Missing label ' + key);
        const [x, y, right, bottom] = JSON.parse(bounds) as [number, number, number, number];
        for (const el of document.querySelectorAll('.present-navigation, .present-question')) {
          const box = el.getBoundingClientRect();
          if (right > box.left && bottom > box.top && x < box.right && y < box.bottom)
            covered.push(key + ' behind ' + el.className);
        }
      }
      return covered;
    });
    expect.soft(overlaps, 'text scale ' + scale).toEqual([]);
  }
  await closeBoard(page);
  expect(errors).toEqual([]);
});
