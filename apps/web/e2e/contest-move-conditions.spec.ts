import { expect, test, type Page } from '@playwright/test';
import { dragWorld, openApp, screenOf, tab, text } from './helpers';

async function example(page: Page, id: string, title: string) {
  const errors = await openApp(page, './index.html#examples/' + id);
  const browser = page.getByRole('dialog', { name: 'Examples' });
  await expect(browser.getByRole('listbox').getByRole('option')).toHaveCount(1);
  await browser.getByRole('button', { name: 'Open example' }).click();
  await expect(page.getByRole('button', { name: 'File: ' + title, exact: true })).toBeVisible();
  return errors;
}

function controls(page: Page) {
  const card = page.getByRole('region', { name: 'Problem conditions' });
  const snap = card.getByRole('button', { name: 'Snap back' });
  const goal = page.getByRole('region', { name: 'Claims', exact: true }).locator('strong');
  return { card, snap, goal };
}

test('a broken premise suspends the goal during a drag and Snap back is a single undoable edit', async ({
  page,
}) => {
  const errors = await example(page, 'isl-2007-g3', 'ISL 2007 G3');
  const { card, snap, goal } = controls(page);
  const source = await text(page);
  await tab(page, 'Objects');
  await expect(goal).toHaveText('True');
  await expect(card).toHaveCount(0);
  await page.evaluate(() => {
    const inspect = () => {
      if (
        document.querySelector(
          '.claim-notices [data-result="false"], .object-claims [data-result="false"]',
        )
      )
        document.body.setAttribute('data-false-goal', 'seen');
    };
    new MutationObserver(inspect).observe(document.body, {
      attributes: true,
      attributeFilter: ['data-result'],
      childList: true,
      subtree: true,
    });
  });
  const start = await screenOf(page, 4.8, 1.4);
  const end = await screenOf(page, 4, 2.3);
  await page.mouse.move(start.x, start.y);
  await page.mouse.down();
  await page.mouse.move(end.x, end.y, { steps: 6 });
  await expect(card).toContainText('Conditions no longer hold');
  await expect(snap).toBeDisabled();
  await page.mouse.up();
  await expect(snap).toBeEnabled();
  await expect(goal).toHaveText('Conditions no longer hold');
  await card.getByText('See conditions').click();
  await expect(card.getByText('angle(A, Q, D) = angle(C, Q, B)', { exact: true })).toBeVisible();
  await snap.click();
  await expect(card).toHaveCount(0);
  await expect(goal).toHaveText('True');
  await page.getByRole('button', { name: 'Undo', exact: true }).click();
  await expect(goal).toHaveText('Conditions no longer hold');
  await expect(snap).toBeEnabled();
  await page.getByRole('button', { name: 'Redo', exact: true }).click();
  await expect(goal).toHaveText('True');
  await expect(page.locator('body')).not.toHaveAttribute('data-false-goal', 'seen');
  expect(await text(page)).toEqual(source);
  expect(errors).toEqual([]);
});

test('one tap restores a placement without a claim or an open Objects panel on a narrow phone', async ({
  page,
}) => {
  await page.setViewportSize({ width: 320, height: 664 });
  const errors = await example(page, 'imo-2013-p3', 'IMO 2013 P3');
  const { snap, card } = controls(page);
  await tab(page, 'Write-up');
  await dragWorld(page, [2.4, 3.2], [1.2, 3.2]);
  await expect(snap).toBeInViewport({ ratio: 1 });
  expect(await card.evaluate((c) => c.scrollWidth <= c.clientWidth)).toBe(true);
  const bounds = await card.boundingBox();
  const footer = await page.locator('.stage-footer').boundingBox();
  if (!bounds || !footer) throw new Error('Missing warning or footer');
  expect(bounds.y).toBeGreaterThanOrEqual(footer.y + footer.height - 1);
  const canvas = await page.getByLabel('Geometry canvas').boundingBox();
  if (!canvas) throw new Error('Missing canvas');
  expect(bounds.y).toBeGreaterThanOrEqual(canvas.y + canvas.height);
  await snap.click();
  await expect(card).toHaveCount(0);
  await expect(page.locator('.writeup-paper')).toBeVisible();
  expect(await text(page)).toContain('A = (2.4, 3.2)');
  expect(errors).toEqual([]);
});

test('an example with two placements and no worker restores both in one click', async ({
  page,
}) => {
  await page.addInitScript(() => {
    Object.defineProperty(window, 'Worker', { value: undefined });
  });
  const errors = await example(page, 'isl-2014-g5', 'ISL 2014 G5');
  const { card, snap, goal } = controls(page);
  const source = await text(page);
  const changed = source.replace(/^S = .+$/mu, 'S = (-2, 2)').replace(/^T = .+$/mu, 'T = (-1, -2)');
  await page.getByLabel('Text', { exact: true }).fill(changed);
  await page.getByRole('button', { name: 'Apply text', exact: true }).click();
  await tab(page, 'Objects');
  await expect(goal).toHaveText('Conditions no longer hold');
  await card.getByText('See conditions').click();
  await expect(card).toContainText('dist(S, line(A, B))');
  await expect(card).toContainText('dist(T, line(A, D))');
  await snap.click();
  await expect(goal).toHaveText('True');
  expect(await text(page)).toBe(source);
  expect(errors).toEqual([]);
});
