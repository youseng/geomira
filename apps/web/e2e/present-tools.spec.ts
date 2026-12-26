import { expect, test, type Page } from '@playwright/test';
import {
  boardButton,
  boardPixel,
  boardPoint,
  canvas,
  closeBoard,
  dragBoard,
  showBoard,
} from './present-helpers';

const fixture = `@layer future
@view now [layers=main] [viewport=0,0,40] [ask="Which point?"]
@view then [layers=main,future] [viewport=0,0,40] [ask="Why?"]
A = (-3,0) [color=blue]
B = (3,0) [color=blue]
C = (0,-2)
s = segment(A,B)
D = (-2,-1)
E = (2,-1)
u = segment(D,E)
txt = text(C, "Given") [box]
ans = circle(C,2) [layers=future]`;
const paper = [251, 251, 248];
const red = [199, 37, 55];
const blue = [31, 111, 209];
const menu = (page: Page) => boardButton(page, 'Board menu').click();
const pixel = (page: Page, x: number, y: number) => expect.poll(() => boardPixel(page, x, y));

async function pointTo(page: Page, x: number, y: number) {
  const p = await boardPoint(page, x, y);
  await page.mouse.move(p.x, p.y);
}

async function tap(page: Page, x: number, y: number) {
  const p = await boardPoint(page, x, y);
  await page.mouse.click(p.x, p.y);
}

test('Pen previews, anchors strokes to the drawing and undoes only the last temporary stroke', async ({
  page,
}) => {
  await page.emulateMedia({ colorScheme: 'light', reducedMotion: 'reduce' });
  const errors = await showBoard(page, fixture);
  const board = page.getByRole('main', { name: 'Presentation board' });
  await boardButton(page, 'Pen').click();
  await expect(board).toBeFocused();
  await expect(boardButton(page, 'Red pen')).toHaveAttribute('aria-pressed', 'true');
  await pointTo(page, -2, 1);
  await page.mouse.down();
  await pointTo(page, 2, 1);
  await pixel(page, 0, 1).toEqual(red);
  await page.mouse.up();
  await expect(boardButton(page, 'Reset')).toBeEnabled();
  await boardButton(page, 'Green pen').click();
  await expect(board).toBeFocused();
  await tap(page, 0, 2);
  await pixel(page, 0, 2).toEqual([23, 128, 69]);
  await boardButton(page, 'Blue pen').click();
  await dragBoard(page, [-2, 3], [2, 3]);
  await pixel(page, 0, 3).toEqual([33, 93, 204]);
  await boardButton(page, 'Undo drawing').click();
  await pixel(page, 0, 3).toEqual(paper);
  await page.keyboard.press('Control+z');
  await pixel(page, 0, 2).toEqual(paper);
  await page.keyboard.press('v');
  await dragBoard(page, [1, -1], [2, -1.5]);
  const zoom = Number(await canvas(page).getAttribute('data-zoom'));
  await page.mouse.wheel(0, -300);
  await expect
    .poll(async () => Number(await canvas(page).getAttribute('data-zoom')))
    .toBeGreaterThan(zoom);
  await pixel(page, 0, 1).toEqual(red);
  await page.keyboard.press('0');
  await pixel(page, 0, 1).toEqual(red);
  await page.keyboard.press('Meta+z');
  await pixel(page, 0, 1).toEqual(paper);
  await expect(boardButton(page, 'Reset')).toBeDisabled();
  await closeBoard(page);
  expect(errors).toEqual([]);
});

test('Escape cancels the current contact first, and a lost or interrupted press cannot add ink', async ({
  page,
}) => {
  await page.emulateMedia({ colorScheme: 'light', reducedMotion: 'reduce' });
  const errors = await showBoard(page, fixture);
  await page.keyboard.press('p');
  for (const cancel of ['Escape', 'blur', 'r', 'b', 'next']) {
    await pointTo(page, -1, 2);
    await page.mouse.down();
    await pointTo(page, 1, 2);
    await pixel(page, 0, 2).toEqual(red);
    if (cancel === 'blur') await page.evaluate(() => window.dispatchEvent(new Event('blur')));
    else if (cancel === 'next') await page.keyboard.press('PageDown');
    else await page.keyboard.press(cancel);
    if (cancel === 'b') await page.keyboard.press('b');
    await pointTo(page, 2, 2);
    await page.mouse.up();
    await expect(boardButton(page, 'Pen')).toHaveAttribute('aria-pressed', 'true');
    await expect(boardButton(page, 'Reset')).toBeDisabled();
    await pixel(page, 0, 2).toEqual(paper);
  }
  await page.keyboard.press('Escape');
  await expect(boardButton(page, 'Move')).toHaveAttribute('aria-pressed', 'true');
  await menu(page);
  await page.getByText('Keyboard shortcuts').click();
  for (const [name, key] of [
    ['Pen', 'P'],
    ['Laser', 'L'],
    ['Focus', 'F'],
  ] as const)
    await expect(page.getByRole('term').filter({ hasText: name }).locator('..')).toContainText(key);
  expect(errors).toEqual([]);
});

test('Focus keeps several objects and their labels, dims the rest to 20% and releases on tap', async ({
  page,
}) => {
  await page.emulateMedia({ colorScheme: 'light', reducedMotion: 'reduce' });
  const errors = await showBoard(page, fixture);
  const box = page.getByText('Given', { exact: true }).locator('..');
  const b = await boardPixel(page, 3, 0);
  expect(b).toEqual(blue);
  await page.keyboard.press('f');
  await expect(boardButton(page, 'Focus')).toHaveAttribute('aria-pressed', 'true');
  await dragBoard(page, [-3, 0], [-3, 2]);
  await expect(boardButton(page, 'Reset')).toBeDisabled();
  await tap(page, -3, 0);
  await pixel(page, -3, 0).toEqual(blue);
  await expect(box).toHaveCSS('opacity', '0.2');
  const dimmed = await boardPixel(page, 3, 0);
  for (const [i, value] of dimmed.entries()) {
    const expected = 0.2 * (b[i] ?? 0) + 0.8 * (paper[i] ?? 0);
    expect(Math.abs(value - expected)).toBeLessThanOrEqual(1);
  }
  await tap(page, 3, 0);
  await pixel(page, 3, 0).toEqual(blue);
  await pixel(page, -3, 0).toEqual(blue);
  await tap(page, -3, 0);
  await pixel(page, -3, 0).toEqual(dimmed);
  const rect = await box.boundingBox();
  if (!rect) throw new Error('Missing text box');
  await page.mouse.click(rect.x + rect.width / 2, rect.y + rect.height / 2);
  await expect(box).toHaveCSS('opacity', '1');
  await tap(page, 3, 0);
  await pixel(page, 3, 0).toEqual(dimmed);
  await boardButton(page, 'Clear focus').click();
  await pixel(page, 3, 0).toEqual(blue);
  const edge = await boardPixel(page, 0, -1);
  expect(edge).not.toEqual(paper);
  await tap(page, 0, -1);
  await pixel(page, 0, -1).toEqual(edge);
  await pixel(page, 3, 0).toEqual(dimmed);
  await page.keyboard.press('v');
  await dragBoard(page, [3, 0], [3, 1]);
  await pixel(page, 3, 1).toEqual(dimmed);
  await page.keyboard.press('Space');
  await pixel(page, 3, 1).toEqual(blue);
  await expect(box).toHaveCSS('opacity', '1');
  await closeBoard(page);
  expect(errors).toEqual([]);
});

test('Ghost tracks the last drag, restores an earlier comparison on cancel and clears on Reset', async ({
  page,
}) => {
  await page.emulateMedia({ colorScheme: 'light', reducedMotion: 'reduce' });
  const errors = await showBoard(page, fixture);
  await dragBoard(page, [-3, 0], [-3, 2]);
  await pixel(page, 0, 0).toEqual(paper);
  await menu(page);
  const ghost = page.getByRole('checkbox', { name: 'Ghost', exact: true });
  await expect(ghost).not.toBeChecked();
  await ghost.check();
  await menu(page);
  await pixel(page, 0, 0).not.toEqual(paper);
  const old = await boardPixel(page, 0, 0);
  expect(Math.max(...old) - Math.min(...old)).toBeLessThanOrEqual(3);
  // The next view's circle crosses here. A ghost must not disclose it.
  await pixel(page, 2, -2).toEqual(paper);
  await pointTo(page, -3, 2);
  await page.mouse.down();
  await pointTo(page, -3, -2);
  await pixel(page, 0, 0).toEqual(paper);
  await pixel(page, 0, 1).not.toEqual(paper);
  await page.keyboard.press('Escape');
  await page.mouse.up();
  await pixel(page, -3, 2).toEqual(blue);
  await pixel(page, 0, 0).toEqual(old);
  await menu(page);
  await ghost.uncheck();
  await pixel(page, 0, 0).toEqual(paper);
  await ghost.check();
  await menu(page);
  await dragBoard(page, [-3, 2], [-3, -2]);
  await pixel(page, 0, 0).toEqual(paper);
  await pixel(page, 0, 1).not.toEqual(paper);
  await page.keyboard.press('r');
  await pixel(page, 0, 1).toEqual(paper);
  await expect(boardButton(page, 'Reset')).toBeDisabled();
  await closeBoard(page);
  expect(errors).toEqual([]);
});

test('the mouse Laser follows without pressing, fades its tail and clears on leave or navigation', async ({
  page,
}) => {
  const start = new Date();
  await page.clock.install({ time: start });
  const errors = await showBoard(page, fixture);
  await page.clock.pauseAt(new Date(start.getTime() + 60000));
  await page.keyboard.press('l');
  await expect(boardButton(page, 'Laser')).toHaveAttribute('aria-pressed', 'true');
  const dot = page.locator('.present-laser circle');
  const trail = page.locator('.present-laser line');
  await pointTo(page, 0, 1);
  await expect(dot).toBeVisible();
  await pointTo(page, 2, 1);
  await expect(trail).toHaveCount(1);
  const initial = Number(await trail.getAttribute('opacity'));
  await page.clock.runFor(80);
  const halfway = Number(await trail.getAttribute('opacity'));
  expect(halfway).toBeGreaterThan(0);
  expect(halfway).toBeLessThan(initial);
  await page.clock.runFor(300);
  await expect(trail).toHaveCount(0);
  await expect(dot).toBeVisible();
  const point = await boardPoint(page, 2, 1);
  const rect = await dot.boundingBox();
  if (!rect) throw new Error('Missing laser dot');
  expect(Math.abs(rect.x + rect.width / 2 - point.x)).toBeLessThan(1);
  expect(Math.abs(rect.y + rect.height / 2 - point.y)).toBeLessThan(1);
  await boardButton(page, 'Next').hover();
  await expect(dot).toHaveCount(0);
  await pointTo(page, 1, 1);
  await expect(dot).toBeVisible();
  await page.keyboard.press('PageDown');
  await expect(dot).toHaveCount(0);
  await pointTo(page, 1, 0);
  await pointTo(page, 2, 0);
  await expect(trail).toHaveCount(1);
  // Respect a change made while the trail is still visible, even if the mouse is at rest.
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.clock.runFor(32);
  await expect(trail).toHaveCount(0);
  await pointTo(page, 0, 0);
  await pointTo(page, 2, 2);
  await expect(dot).toBeVisible();
  await expect(trail).toHaveCount(0);
  await page.keyboard.press('Escape');
  await expect(dot).toHaveCount(0);
  await expect(boardButton(page, 'Reset')).toBeDisabled();
  expect(errors).toEqual([]);
});
