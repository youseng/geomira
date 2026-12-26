import { readFile } from 'node:fs/promises';
import { expect, test } from '@playwright/test';
import { command, dragWorld, openApp, selectExample, text, tab } from './helpers';

test('IMO examples open with a typeset question and preserve the previous document', async ({
  page,
}) => {
  const errors = await openApp(page, './index.html');
  await command(page, 'Z=(1,2)');
  await tab(page, 'Write-up');
  const editor = page.getByRole('textbox', { name: 'Write-up editor', exact: true });
  await editor.fill('My own notes');
  await tab(page, 'Text');
  await selectExample(page, 'imo-2023-p6');
  const phone = (page.viewportSize()?.width ?? 0) <= 760;
  const canvas = page.getByLabel('Geometry canvas');
  if (phone) {
    await expect.poll(async () => (await canvas.boundingBox())?.height).toBeGreaterThan(270);
    await tab(page, 'Write-up');
  }
  await expect(editor).toContainText('IMO 2023 P6');
  await expect(page.getByText(/placed numerically/u)).toHaveCount(0);
  await expect(editor.locator('math').first()).toBeVisible();
  await expect(editor.locator('.writeup-error')).toHaveCount(0);
  const paper = page.getByRole('link', { name: /Official IMO paper/u });
  await expect(paper).toHaveAttribute('href', /\/2023\/2023_eng\.pdf#page=2$/u);
  const box = await canvas.boundingBox();
  if (!box) throw new Error('Missing canvas');
  // Even with its large circumcircles, the equilateral triangle should fill the view.
  await expect
    .poll(async () => Number(await canvas.getAttribute('data-zoom')) * 6.93)
    .toBeLessThan(box.height);
  const scale = Number(await canvas.getAttribute('data-zoom'));
  expect(scale * 8).toBeGreaterThan(Math.min(box.width, box.height) / 2);
  expect(await text(page)).toContain('A_2 = intersect');
  await selectExample(page, 'imo-2026-p2');
  if (phone) await tab(page, 'Write-up');
  await expect(editor).toContainText('IMO 2026 P2');
  await expect(page.getByText(/K was placed numerically/u)).toBeVisible();
  await expect(editor).not.toContainText('placed numerically');
  await expect(editor).not.toContainText('IMO 2023 P6');
  await expect(paper).toHaveAttribute('href', /\/2026\/2026_eng\.pdf#page=1$/u);
  await tab(page, 'Objects');
  const claims = page.getByRole('region', { name: 'Claims', exact: true });
  await expect(claims.getByRole('listitem')).toHaveCount(1);
  await expect(claims).toContainText('OM = ON');
  await expect(claims.locator('strong')).toHaveText(['True']);
  await page.reload();
  expect(await text(page)).toContain('Z = (1, 2)');
  await tab(page, 'Write-up');
  await expect(editor).toContainText('My own notes');
  await expect(paper).toHaveCount(0);
  expect(errors).toEqual([]);
});

test('the IMO catalogue is geometry only and an explicit zoom survives a resize', async ({
  page,
}) => {
  const errors = await openApp(page, './index.html');
  await page.getByRole('button', { name: 'Contest Problems', exact: true }).click();
  const browser = page.getByRole('dialog', { name: 'Examples' });
  const list = browser.getByRole('listbox');
  await browser.getByLabel('Collection', { exact: true }).selectOption('imo');
  // ADR-0291. Count the original and earlier papers independently.
  const recent = list.getByRole('option', { name: /^IMO (?:201[5-9]|202[0-6]) /u });
  await expect(recent).toHaveCount(17);
  await expect(recent.and(list.locator('[id^="imo-"]'))).toHaveCount(17);
  await expect(list.getByRole('option', { name: /^IMO (?:19\d\d|200\d|201[0-4]) /u })).toHaveCount(
    87,
  );
  await expect(list.locator('[role="option"][id^="imo-"]')).toHaveCount(104);
  await expect(list.getByRole('option')).toHaveCount(104);
  await expect(list.getByRole('option', { name: /^IMO /u })).toHaveCount(104);
  await list.getByRole('option', { name: /IMO 2025 P2/u }).click();
  await browser.getByRole('button', { name: 'Open example' }).click();
  const canvas = page.getByLabel('Geometry canvas');
  await expect(page.getByRole('tab', { name: 'Write-up' })).toHaveAttribute(
    'aria-selected',
    'true',
  );
  const before = Number(await canvas.getAttribute('data-zoom'));
  await page.getByRole('button', { name: 'Zoom in', exact: true }).click();
  await expect
    .poll(async () => Number(await canvas.getAttribute('data-zoom')))
    .toBeGreaterThan(before);
  const after = await canvas.getAttribute('data-zoom');
  const size = page.viewportSize();
  if (!size || !after) throw new Error('Missing canvas size');
  await page.setViewportSize({ ...size, height: size.height + 150, width: size.width + 105 });
  await tab(page, 'Write-up');
  const editor = page.getByRole('textbox', { name: 'Write-up editor', exact: true });
  await expect(editor).toContainText('IMO 2025 P2');
  await expect(editor).toContainText('orthocentre');
  await expect(canvas).toHaveAttribute('data-zoom', after);
  expect(errors).toEqual([]);
});

test('a glider on the 2023 P6 diagram changes the third angle and keeps the sum', async ({
  page,
}) => {
  const errors = await openApp(page, './index.html');
  await selectExample(page, 'imo-2023-p6');
  await command(page, 'total=angle(B,A_1,C)+angle(C,B_1,A)+angle(A,C_1,B)');
  await tab(page, 'Objects');
  const values = page.getByRole('region', { name: 'Measurements' }).locator('.measurement-value');
  await expect(values.last()).toContainText('480.00');
  const original = await values.first().innerText();
  if ((page.viewportSize()?.width ?? 0) <= 760)
    await page.getByRole('button', { name: 'Hide panels', exact: true }).click();
  await dragWorld(page, [0, Math.sqrt(48) * 0.07], [0, 0.73]);
  await tab(page, 'Objects');
  await expect(values.first()).not.toHaveText(original);
  await expect(values.last()).toContainText('480.00');
  expect(errors).toEqual([]);
});

test('a saved 2023 P6 reopens on the points and Fit still shows the full circles', async ({
  page,
}) => {
  const errors = await openApp(page, './index.html');
  await selectExample(page, 'imo-2023-p6');
  const canvas = page.getByLabel('Geometry canvas');
  const baseWidth = async () => Number(await canvas.getAttribute('data-zoom')) * 8;
  const size = await canvas.boundingBox();
  if (!size) throw new Error('Missing canvas');
  const span = Math.min(size.width, size.height);
  await expect.poll(baseWidth).toBeGreaterThan(span / 2);
  await page.getByRole('button', { name: /^File: /u }).click();
  const saving = page.waitForEvent('download');
  await page.getByRole('button', { name: 'Save / Download .geo', exact: true }).click();
  const file = await saving;
  const data = await readFile(await file.path());
  await page.getByRole('button', { name: 'Fit', exact: true }).click();
  await expect.poll(baseWidth).toBeLessThan(span / 4);
  await page.getByLabel('Open .geo file', { exact: true }).setInputFiles({
    name: file.suggestedFilename(),
    mimeType: 'text/plain',
    buffer: data,
  });
  const dialog = page.getByRole('dialog', { name: 'Document files' });
  await dialog.getByRole('button', { name: 'Continue', exact: true }).click();
  await expect(dialog).toHaveCount(0);
  await expect.poll(baseWidth).toBeGreaterThan(span / 2);
  await tab(page, 'Write-up');
  await expect(page.getByRole('textbox', { name: 'Write-up editor', exact: true })).toContainText(
    'IMO 2023 P6',
  );
  expect(errors).toEqual([]);
});

test('the early IMO includes the seventh problem, its three parts and the right PDF page', async ({
  page,
}) => {
  const errors = await openApp(page, './index.html');
  await page.getByRole('button', { name: 'Contest Problems', exact: true }).click();
  const browser = page.getByRole('dialog', { name: 'Examples' });
  await browser.getByLabel('Collection', { exact: true }).selectOption('imo');
  await browser.getByLabel('Year', { exact: true }).selectOption('1960');
  const number = browser.getByLabel('Problem number', { exact: true });
  await number.selectOption({ label: 'P7' });
  const row = browser.getByRole('listbox').getByRole('option');
  await expect(row).toHaveCount(1);
  await expect(row).toHaveText(/IMO 1960 P7/u);
  await browser.getByRole('button', { name: 'Open example' }).click();
  await tab(page, 'Write-up');
  const editor = page.getByRole('textbox', { name: 'Write-up editor', exact: true });
  for (const part of [
    '(a) On the axis',
    '(b) Calculate the distance',
    '(c) Determine under what conditions',
  ])
    await expect(editor).toContainText(part);
  await expect(page.getByRole('link', { name: /Official IMO paper/u })).toHaveAttribute(
    'href',
    /\/1960\/1960_eng\.pdf#page=2$/u,
  );
  await selectExample(page, 'imo-1959-p4');
  await tab(page, 'Write-up');
  await expect(editor).toContainText('Construct a right triangle');
  await expect(page.getByRole('link', { name: /Official IMO paper/u })).toHaveAttribute(
    'href',
    /\/1959\/1959_eng\.pdf#page=1$/u,
  );
  expect(errors).toEqual([]);
});

test('the excircle example gives both its layer controls and numerical placement warning', async ({
  page,
}) => {
  const errors = await openApp(page, './index.html');
  await selectExample(page, 'imo-2013-p3');
  await tab(page, 'Write-up');
  await expect(page.getByText(/Switch on the excircles in Layers/u)).toBeVisible();
  await expect(page.getByText(/A was placed numerically/u)).toBeVisible();
  await selectExample(page, 'imo-1963-p3');
  await tab(page, 'Write-up');
  await expect(page.getByText(/This representative has six sides/u)).toBeVisible();
  await expect(page.getByText(/placed numerically/u)).toHaveCount(0);
  expect(errors).toEqual([]);
});
