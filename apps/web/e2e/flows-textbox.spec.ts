import { expect, test, type Page } from '@playwright/test';
import { command, openApp, text, tool } from './helpers';

/**
 * Text boxes (ADR-0085): Add Text opens a focused box at once; prose and $$…$$ formulas are
 * typed straight away, the formula typeset when the box is left and its source shown again
 * when it is reopened; the box is dragged by its handle, styled, undone and redone, and kept
 * by a reload (the local save). Desktop project.
 */

const box = (page: Page) => page.locator('.text-box:not(.tb-typing)');
const typingArea = (page: Page) => page.getByRole('textbox', { name: 'Text box', exact: true });

async function figureText(page: Page): Promise<string> {
  return text(page);
}

test('Add Text: type at once, formula typeset, reopen shows the source, incomplete kept', async ({
  page,
}) => {
  const errors = await openApp(page);
  await command(page, 'A = (0, 0)');
  await tool(page, 'Add Text');
  await expect(typingArea(page)).toBeFocused();
  await page.keyboard.type('Area = $$\\pi r^2$$');
  await page.keyboard.press('Shift+Enter');
  await page.keyboard.type('half: $$\\frac{1}{');
  await page.keyboard.press('Escape');
  await expect(typingArea(page)).toHaveCount(0);
  await expect(box(page)).toHaveCount(1);
  // The first formula is typeset; the unclosed one stays as typed.
  await expect(box(page).locator('math')).toHaveCount(1);
  await expect(box(page)).toContainText('Area =');
  await expect(box(page)).toContainText('half: $$\\frac{1}{');
  expect(await figureText(page)).toMatch(
    /^txt = text\(\([-0-9.]+, [-0-9.]+\), "Area = \$\$\\\\pi r\^2\$\$\\nhalf: \$\$\\\\frac\{1\}\{"\) \[box\]$/mu,
  );
  // Reopened: the source, editable; the closing of the formula typesets it.
  await box(page).locator('.tb-body').dblclick();
  await expect(typingArea(page)).toHaveValue('Area = $$\\pi r^2$$\nhalf: $$\\frac{1}{');
  await page.keyboard.press('Control+End');
  await page.keyboard.type('2}$$');
  await page.keyboard.press('Escape');
  await expect(box(page).locator('math')).toHaveCount(2);
  expect(errors).toEqual([]);
});

test('a text box is dragged by its handle, undone and redone, and its text stays selectable', async ({
  page,
}) => {
  await openApp(page);
  await command(page, 't = text((0, 0), "Hello $$x^2$$") [box]');
  await expect(box(page)).toHaveCount(1);
  const before = await box(page).boundingBox();
  if (before === null) throw new Error('no box');
  await box(page).hover();
  const handle = box(page).locator('.tb-handle');
  const h = await handle.boundingBox();
  if (h === null) throw new Error('no handle');
  await page.mouse.move(h.x + h.width / 2, h.y + h.height / 2);
  await page.mouse.down();
  for (let i = 1; i <= 5; i += 1)
    await page.mouse.move(h.x + h.width / 2 + 20 * i, h.y + h.height / 2 + 10 * i);
  await page.mouse.up();
  await expect
    .poll(async () => {
      const b = await box(page).boundingBox();
      return b === null ? null : [Math.round(b.x - before.x), Math.round(b.y - before.y)];
    })
    .toEqual([100, 50]);
  expect(await figureText(page)).toMatch(
    /^t = text\(\([0-9.]+, -[0-9.]+\), "Hello \$\$x\^2\$\$"\) \[box\]$/mu,
  );
  // One drag is one undo.
  await page.getByRole('button', { name: 'Undo', exact: true }).click();
  expect(await figureText(page)).toMatch(/^t = text\(\(0, 0\), "Hello \$\$x\^2\$\$"\) \[box\]$/mu);
  await page.getByRole('button', { name: 'Redo', exact: true }).click();
  expect(await figureText(page)).not.toMatch(/text\(\(0, 0\)/u);
  // The prose is selectable text (the handle drags, the body does not).
  const body = box(page).locator('.tb-body');
  await body.click({ clickCount: 3 });
  const selected = await page.evaluate(() => window.getSelection()?.toString() ?? '');
  expect(selected).toContain('Hello');
});

test('style: font, size, colour and background; undo; kept by a reload', async ({ page }) => {
  await openApp(page);
  await command(page, 't = text((0, 0), "Note $$a+b$$") [box]');
  await command(page, 'style t [box, color=red, font=serif, size=24, fill=yellow, box_width=200]');
  const b = box(page);
  await expect(b).toHaveCSS('font-size', '24px');
  await expect(b).toHaveCSS('background-color', /rgb\(/u);
  const css = await b.evaluate((el) => {
    const s = getComputedStyle(el);
    return { family: s.fontFamily, color: s.color, width: el.getBoundingClientRect().width };
  });
  expect(css.family).toMatch(/Georgia|serif/u);
  expect(css.color).not.toBe('rgb(0, 0, 0)');
  expect(css.width).toBeGreaterThan(200);
  await page.getByRole('button', { name: 'Undo', exact: true }).click();
  await expect(b).toHaveCSS('font-size', '16px');
  await page.getByRole('button', { name: 'Redo', exact: true }).click();
  await expect(b).toHaveCSS('font-size', '24px');
  const status = page.getByRole('status', { name: 'Local save status' });
  await expect(status).toContainText('Saved locally');
  await page.reload();
  await expect(box(page)).toHaveCSS('font-size', '24px');
  await expect(box(page).locator('math')).toHaveCount(1);
  expect(await figureText(page)).toContain(
    't = text((0, 0), "Note $$a+b$$") [color=red, box, font=serif, size=24, fill=yellow, box_width=200]',
  );
});

test('Add Text left empty makes nothing; a click places the draft first', async ({ page }) => {
  await openApp(page);
  await command(page, 'A = (0, 0)');
  const before = await figureText(page);
  await tool(page, 'Add Text');
  await expect(typingArea(page)).toBeFocused();
  const canvas = page.getByLabel('Geometry canvas');
  const c = await canvas.boundingBox();
  if (c === null) throw new Error('no canvas');
  await page.mouse.click(c.x + 100, c.y + 120);
  await expect(typingArea(page)).toBeFocused();
  const at = await page.locator('.tb-typing').boundingBox();
  expect(at === null ? null : [Math.round(at.x - c.x), Math.round(at.y - c.y)]).toEqual([100, 120]);
  await page.keyboard.press('Escape');
  await expect(typingArea(page)).toHaveCount(0);
  expect(await figureText(page)).toBe(before);
});
