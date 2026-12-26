/** Hosted and file builds in all three engines (Present acceptance 1 and 2). */
import { expect, test, type Page } from '@playwright/test';
import { clickWorld, command, textArea, tool } from './helpers';
import {
  boardButton,
  boardPixel,
  canvas,
  closeBoard,
  dragBoard,
  prepareBoard,
  present,
  showBoard,
} from './present-helpers';

const viewport = (page: Page) =>
  page
    .getByLabel('Geometry canvas')
    .evaluate((c) => ['cx', 'cy', 'zoom'].map((key) => c.getAttribute('data-' + key)));

async function watchWrites(page: Page) {
  await page.evaluate(() => {
    const root = document.documentElement;
    const set = Object.getOwnPropertyDescriptor(Storage.prototype, 'setItem')
      ?.value as Storage['setItem'];
    const put = Object.getOwnPropertyDescriptor(IDBObjectStore.prototype, 'put')
      ?.value as IDBObjectStore['put'];
    Storage.prototype.setItem = function (key, value) {
      root.dataset['written'] = key;
      set.call(this, key, value);
    };
    IDBObjectStore.prototype.put = function (...args) {
      root.dataset['written'] = this.name;
      return put.apply(this, args);
    };
  });
}

test('Present leaves the authored geometry, draft, camera, selection, storage and undo history alone', async ({
  page,
}) => {
  const errors = await prepareBoard(
    page,
    `@version 1
@view one [layers=main] [ask="Move A?"]
@view two [layers=main] [ask="What changed?"]
A=(0,0)
B=(2,0)`,
  );
  const area = await textArea(page);
  const initial = await area.inputValue();
  await command(page, 'C=(1,2)');
  await tool(page, 'Move');
  await boardButton(page, 'Zoom in').click();
  await clickWorld(page, 0, 0);
  const selection = page.getByRole('toolbar', { name: 'Selection' });
  await expect(selection).toBeVisible();
  const selected = await selection.textContent();
  const before = await viewport(page);
  const figure = await area.inputValue();
  await expect(page.getByRole('status', { name: 'Local save status' })).toContainText(
    'Saved locally',
  );
  const draft = figure + '\nX = broken(';
  await area.fill(draft);
  await watchWrites(page);
  await present(page);
  const warning = page.getByRole('dialog', { name: 'Unapplied text' });
  await expect(warning).toContainText('last valid figure');
  await warning.getByRole('button', { name: 'Present', exact: true }).click();
  await expect(canvas(page)).toBeVisible();
  await dragBoard(page, [0, 0], [0.5, 0.6]);
  await expect(boardButton(page, 'Reset')).toBeEnabled();
  const paper = await boardPixel(page, 1, 1.25);
  await page.keyboard.press('p');
  await dragBoard(page, [0.4, 1.25], [1.6, 1.25]);
  await expect.poll(() => boardPixel(page, 1, 1.25)).toEqual([199, 37, 55]);
  await page.keyboard.press('ArrowRight');
  await expect(page.getByText('What changed?')).toBeVisible();
  await expect.poll(() => boardPixel(page, 1, 1.25)).toEqual(paper);
  await page.keyboard.press('Control+z');
  await page.keyboard.press('Delete');
  await page.keyboard.press('Control+k');
  await closeBoard(page);
  await expect(area).toHaveValue(draft);
  await expect(selection).toHaveText(selected ?? '');
  expect(await viewport(page)).toEqual(before);
  expect(await page.locator('html').getAttribute('data-written')).toBeNull();
  await boardButton(page, 'Revert text').click();
  await expect(area).toHaveValue(figure);
  await boardButton(page, 'Undo').click();
  await expect(area).toHaveValue(initial);
  await boardButton(page, 'Redo').click();
  await expect(area).toHaveValue(figure);
  expect(errors).toEqual([]);
});

test('the six views keep A in the moved position up to 4, where R restores A without leaving 4', async ({
  page,
}) => {
  await page.emulateMedia({ colorScheme: 'light', reducedMotion: 'reduce' });
  const errors = await showBoard(page);
  const blue = [31, 111, 209];
  await expect.poll(() => boardPixel(page, -3.7, 13.8)).toEqual(blue);
  await dragBoard(page, [-3.7, 13.8], [-2, 12]);
  for (let step = 1; step <= 4; step++) {
    if (step > 1) await boardButton(page, 'Next').click();
    await expect(page.getByRole('combobox', { name: 'View' })).toHaveValue(String(step - 1));
    await expect.poll(() => boardPixel(page, -2, 12)).toEqual(blue);
    expect(await boardPixel(page, -3.7, 13.8)).not.toEqual(blue);
  }
  await page.keyboard.press('r');
  await expect.poll(() => boardPixel(page, -3.7, 13.8)).toEqual(blue);
  await expect(boardButton(page, 'Reset')).toBeDisabled();
  await expect(page.getByRole('combobox', { name: 'View' })).toHaveValue('3');
  await closeBoard(page);
  expect(errors).toEqual([]);
});
