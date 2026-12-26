import { expect, test } from '@playwright/test';
import { selectExample, command, openApp } from './helpers';

/** Bug-fix round (ADR-0028): keyboard and focus on the desktop. */

test('Enter works on a focused button and tab (the shortcut does not take it)', async ({
  page,
}) => {
  await openApp(page);
  const exportButton = page.getByRole('button', { name: 'Export', exact: true });
  await exportButton.focus();
  await page.keyboard.press('Enter');
  await expect(exportButton).toHaveAttribute('aria-expanded', 'true');
  await page.keyboard.press('Escape');
  const panel = page.getByRole('tab', {
    name: process.env['GEOMIRA_ENGINE_E2E'] === '1' ? 'Claims' : 'Objects',
    exact: true,
  });
  await panel.focus();
  await page.keyboard.press('Enter');
  await expect(panel).toHaveAttribute('aria-selected', 'true');
  await command(page, 'A = (0, 0)');
  const undo = page.getByRole('button', { name: 'Undo', exact: true });
  await undo.focus();
  await page.keyboard.press('Enter');
  await expect(undo).toBeDisabled();
});

test('after choosing an example the canvas has the focus: a letter is no other example', async ({
  page,
}) => {
  await openApp(page);
  const examples = page.getByRole('button', { name: 'Contest Problems', exact: true });
  await selectExample(page, 'euler-line');
  await expect(page.getByLabel('Geometry canvas')).toBeFocused();
  const text = page.getByLabel('Text', { exact: true });
  await expect(text).toHaveValue(/^@title "Euler line"$/mu);
  // With the focus left on the list, "r" opened radical-axes (type-ahead).
  await page.keyboard.press('r');
  await page.keyboard.press('m');
  await expect(text).toHaveValue(/^@title "Euler line"$/mu);
  // A native button has no select type-ahead. Check the old failure keys on the actual control.
  for (const key of [
    'r',
    'm',
    'M',
    '3',
    'ArrowDown',
    'ArrowUp',
    'Home',
    'End',
    'PageDown',
    'Alt+ArrowDown',
  ]) {
    await examples.press(key);
    await expect(page.getByRole('dialog', { name: 'Examples' })).toHaveCount(0);
  }
  await expect(text).toHaveValue(/^@title "Euler line"$/mu);
});

test('the command bar completes at the cursor, also after the cursor moved by a key', async ({
  page,
}) => {
  await openApp(page);
  await command(page, 'A = (0, 0)');
  const input = page.getByLabel('Command', { exact: true });
  await input.click();
  await input.pressSequentially('A = (1, 1)  mid');
  const list = page.getByRole('listbox', { name: 'Completions' });
  const midpoint = list.getByRole('option', { name: /^midpoint\b/u });
  await expect(midpoint).toBeVisible();
  const atEnd = await list.innerText();
  // Back to the word "A": the completions are for it, not for "mid".
  await input.press('Home');
  await input.press('ArrowRight');
  await expect.poll(() => list.innerText()).not.toBe(atEnd);
  // An A prefix now has both the Arc midpoint tool and the arc_midpoint command.
  await expect(list.getByRole('option', { name: /^arc_midpoint\b/u })).toBeVisible();
  await expect(midpoint).toHaveCount(0);
});

test('the completion list goes when the command bar loses the focus, and comes back', async ({
  page,
}) => {
  await openApp(page);
  const input = page.getByLabel('Command', { exact: true });
  await input.click();
  await input.pressSequentially('M = mid');
  const list = page.getByRole('listbox', { name: 'Completions' });
  await expect(list).toBeVisible();
  await page.getByRole('tab', { name: 'Objects', exact: true }).click();
  await expect(list).toHaveCount(0);
  await input.focus();
  await expect(list).toBeVisible();
  // A click on a completion keeps the focus in the bar and accepts it.
  await list.getByRole('option').filter({ hasText: 'midpoint' }).first().click();
  await expect(input).toBeFocused();
  await expect(input).toHaveValue(/^M = midpoint/u);
});

test('a dialog takes the focus, and Escape closes it', async ({ page }) => {
  await openApp(page);
  const exportButton = page.getByRole('button', { name: 'Export', exact: true });
  for (const item of ['Share .geo file', 'SVG']) {
    await exportButton.click();
    await page.getByRole('button', { name: item, exact: true }).click();
    const dialog = page.getByRole('dialog');
    await expect(dialog).toBeVisible();
    await expect.poll(() => dialog.evaluate((d) => d.contains(document.activeElement))).toBe(true);
    await page.keyboard.press('Escape');
    await expect(dialog).toHaveCount(0);
  }
});
