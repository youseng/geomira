/**
 * Helpers of the Run 8b flows: open the page, run command-bar lines, read the text panel,
 * aim at world coordinates on the canvas (the canvas publishes its viewport as data
 * attributes; the mapping is the scene's toScreen), and read the claims panel.
 */
import { expect, type Locator, type Page } from '@playwright/test';
import { TOOL_FAMILIES } from '@geomira/editor/tool-families';

export async function openApp(page: Page, url = './'): Promise<string[]> {
  const errors: string[] = [];
  page.on('pageerror', (e) => errors.push(e.message));
  await page.goto(url);
  await expect(page.getByLabel('Geometry canvas')).toBeVisible();
  return errors;
}

/** Let recovery finish before testing an immediate open. A held startup has its own tests. */
export async function expectSavedFigure(page: Page, title = 'Untitled') {
  await expect(page.getByRole('status', { name: 'Local save status' })).toContainText(
    'Saved locally',
  );
  await expect(page.getByRole('button', { name: 'File: ' + title, exact: true })).toBeVisible();
}

/** Open a bundled example through the same preview and selection flow used in class. */
export async function selectExample(page: Page, id: string) {
  await page.getByRole('button', { name: 'Contest Problems', exact: true }).click();
  const dialog = page.getByRole('dialog', { name: 'Examples' });
  await dialog.getByRole('button', { name: 'Clear filters' }).click();
  await dialog.locator('[role="option"][id="' + id + '"]').click();
  await dialog.getByRole('button', { name: 'Open example' }).click();
}

/** Workspace commands are reachable from View at every width. */
export async function viewAction(page: Page, name: string) {
  await page.getByRole('button', { name: 'View', exact: true }).click();
  await page.getByRole('button', { name, exact: true }).click();
}

export function commandInput(page: Page): Locator {
  return page.getByLabel('Command', { exact: true });
}

/** Runs one command-bar line and checks it was accepted (the bar empties). */
export async function command(page: Page, line: string): Promise<void> {
  const input = commandInput(page);
  await input.fill(line);
  await input.press('Enter');
  await expect(input).toHaveValue('');
}

export async function tab(page: Page, name: string): Promise<void> {
  // ADR-0275: a tablet starts with its panels closed; they open from the header.
  const width = page.viewportSize()?.width ?? 1280;
  if (width > 760 && width <= 1023 && !(await page.getByRole('tablist').isVisible()))
    await page.getByRole('button', { name: 'Figure panels', exact: true }).click();
  await page.getByRole('tab', { name, exact: true }).click();
}

/** The text panel's field (the Text tab opened). */
export async function textArea(page: Page): Promise<Locator> {
  await tab(page, 'Text');
  return page.getByLabel('Text', { exact: true });
}

/** The figure's text as the text panel shows it now. */
export async function text(page: Page): Promise<string> {
  return (await textArea(page)).inputValue();
}

function escaped(s: string): string {
  return s.replace(/[.*+?^${}()|[\]\\]/gu, '\\$&');
}

/** Waits until the text panel shows every one of `lines` (each a whole line). */
export async function expectLines(page: Page, ...lines: string[]): Promise<void> {
  const area = await textArea(page);
  for (const line of lines) await expect(area).toHaveValue(new RegExp(`^${escaped(line)}$`, 'mu'));
}

/** Page coordinates of a world point (the scene's toScreen on the canvas's box). */
export async function screenOf(
  page: Page,
  x: number,
  y: number,
): Promise<{ x: number; y: number }> {
  const canvas = page.getByLabel('Geometry canvas');
  // ADR-0074/0076: editing a phone panel can scroll the page past the canvas.
  await canvas.scrollIntoViewIfNeeded();
  const box = await canvas.boundingBox();
  if (box === null) throw new Error('no canvas box');
  // The display uses logical client pixels; CSS can stretch them into fractional bounds.
  const vp = await canvas.evaluate((c) => ({
    cx: Number(c.getAttribute('data-cx')),
    cy: Number(c.getAttribute('data-cy')),
    zoom: Number(c.getAttribute('data-zoom')),
    width: c.clientWidth,
    height: c.clientHeight,
  }));
  return {
    x: box.x + (((x - vp.cx) * vp.zoom + vp.width / 2) * box.width) / vp.width,
    y: box.y + ((vp.height / 2 - (y - vp.cy) * vp.zoom) * box.height) / vp.height,
  };
}

export async function clickWorld(page: Page, x: number, y: number): Promise<void> {
  const p = await screenOf(page, x, y);
  await page.mouse.click(p.x, p.y);
}

/** Drags with the mouse from one world point to another, in steps. */
export async function dragWorld(
  page: Page,
  from: readonly [number, number],
  to: readonly [number, number],
): Promise<void> {
  const a = await screenOf(page, from[0], from[1]);
  const b = await screenOf(page, to[0], to[1]);
  await page.mouse.move(a.x, a.y);
  await page.mouse.down();
  await page.mouse.move(b.x, b.y, { steps: 8 });
  await page.mouse.up();
}

/** The palette button that has a tool in its menu, or is the tool's own (ADR-0315). */
export function familyButton(page: Page, label: string): Locator {
  const family = TOOL_FAMILIES.find((f) => f.tools.some((t) => t.label === label));
  if (family === undefined) throw new Error(`no family has the tool ${label}`);
  return page.locator(`button[data-family="${family.id}"]`);
}

/** Opens the menu that has a tool and gives the tool's row, at every width. */
export async function toolRow(page: Page, label: string): Promise<Locator> {
  await familyButton(page, label).click({ button: 'right' });
  const row = page.getByRole('menuitemradio', { name: label, exact: true });
  await expect(row).toBeVisible();
  return row;
}

/** Chooses a tool with the pointer: its button if that shows it, else the button's menu. */
export async function tool(page: Page, label: string): Promise<void> {
  const button = familyButton(page, label);
  const shown = await button.locator('.sr-only').textContent();
  const many = (await button.getAttribute('aria-haspopup')) === 'menu';
  // The button of the tool in use opens its menu, where the tool starts afresh.
  if (shown === label && !(many && (await button.getAttribute('aria-pressed')) === 'true'))
    await button.click();
  else await (await toolRow(page, label)).click();
  await expect(page.getByRole('menu')).toHaveCount(0);
}

/** The claim list item of the claim on the printed line that starts with `prefix`. */
export function claimItem(page: Page, prefix: string): Locator {
  return page
    .getByRole('list', { name: 'Claims' })
    .getByRole('listitem')
    .filter({ hasText: prefix });
}

/** Words the v1 user-facing text never uses (CLAUDE.md), built so this file does not contain them. */
export const RESERVED = new RegExp(['pro' + 'ved', 'pro' + 'of', 'pro' + 'ven'].join('|'), 'iu');
