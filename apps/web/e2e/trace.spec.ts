import { readFile } from 'node:fs/promises';
import { expect, test, type Page } from '@playwright/test';
import { clickWorld, command, dragWorld, openApp, selectExample, text, tool } from './helpers';

function panel(page: Page) {
  return page.getByRole('region', { name: 'Trace tool' });
}

async function pick(page: Page, label: string, name: string) {
  await panel(page).getByLabel(label, { exact: true }).selectOption({ label: name });
}

async function press(page: Page, name: string) {
  await page.getByRole('button', { name, exact: true }).click();
}

test('trace an IMO midpoint, sweep with one undo and save two numerical clues', async ({
  page,
}) => {
  const errors = await openApp(page, './index.html');
  await selectExample(page, 'imo-2018-p1');
  await command(page, 'X=midpoint(F,G); O=circumcenter(A,B,C)');
  await tool(page, 'Trace');
  await pick(page, 'Target', 'X');
  await pick(page, 'Moving point', 'D · on path');
  await press(page, 'Draw trace');
  const controls = panel(page);
  await expect(controls).toContainText('Likely line');
  await expect(controls).toContainText('Passes through O');
  await expect(controls).toContainText('Parallel to the bisector of ∠BAC');
  const slider = controls.getByRole('slider', { name: 'Position of D' });
  await expect(slider).toHaveAttribute('aria-valuetext', '35%');
  await press(page, 'Sweep D');
  await expect(slider).not.toHaveAttribute('aria-valuetext', '35%');
  await press(page, 'Pause');
  await press(page, 'Undo');
  await expect(slider).toHaveAttribute('aria-valuetext', '35%');
  await press(page, 'Sweep D');
  await expect(slider).not.toHaveAttribute('aria-valuetext', '35%');
  await page.keyboard.press('Escape');
  await expect(slider).toHaveAttribute('aria-valuetext', '35%');
  await expect(controls.getByRole('button', { name: 'Sweep D' })).toBeVisible();
  await press(page, 'Draw line');
  await press(page, 'Add claim Passes through O');
  await press(page, 'Add claim Parallel to the bisector of ∠BAC');
  await expect(controls.getByRole('button', { name: /Saved claim/u })).toHaveCount(2);
  await press(page, 'Close Trace');
  const source = await text(page);
  expect(source).toContain('locus = trace(X, D)');
  expect(source).toContain('l = trace_fit(locus, "line")');
  expect(source).toContain('claim on(O, trace_fit(locus))');
  expect(source).toContain('claim parallel(');
  expect(source).toContain('D = on(segment(A, B), 7/20)');
  await command(page, 'h=perp(A,l); Q=intersect(h,l)');
  expect(await text(page)).toContain('Q = intersect(h, l)');
  expect(errors).toEqual([]);
});

test('recover two positions on a doubled locus and create a glider on the stroke', async ({
  page,
}) => {
  const errors = await openApp(page, './index.html');
  await command(page, 'O=(0,0); A=(3,0); P=(3,1); c=circle(O,A); X=foot(P,line(O,A))');
  await page.getByLabel('Geometry canvas').focus();
  await page.keyboard.press('*');
  await pick(page, 'Target', 'X');
  await pick(page, 'Moving point', 'P · free');
  await pick(page, 'Path', 'c');
  await press(page, 'Draw trace');
  await press(page, 'Collapse Trace');
  await clickWorld(page, -1, 0);
  const choices = panel(page).getByRole('group', { name: 'Possible positions' });
  await expect(choices.getByRole('button')).toHaveCount(2);
  const slider = panel(page).getByRole('slider');
  const first = Number(await slider.inputValue());
  await choices.getByRole('button', { name: '2' }).click();
  const second = Number(await slider.inputValue());
  expect(Math.abs(second - first)).toBeGreaterThan(200);
  expect(Math.abs(first + second - 1000)).toBeLessThan(3);
  await press(page, 'Close Trace');
  await command(page, 'Q=on(locus,1/4)');
  const source = await text(page);
  expect(source).toContain('locus = trace(X, P, c)');
  expect(source).toContain('Q = on(locus, 1/4)');
  expect(source).toMatch(/P = \(-[01]/u);
  expect(errors).toEqual([]);
});

test('draw two targets and reopen a Simson envelope from an actual .geo download', async ({
  page,
}) => {
  const errors = await openApp(page, './index.html');
  await command(page, 'A=(1,4); B=(-2,0); C=(5,0); w=circumcircle(A,B,C); P=on(w,3,1)');
  await command(page, 'D=foot(P,B,C); E=foot(P,C,A); s=line(D,E); M=midpoint(D,E)');
  await tool(page, 'Trace');
  await pick(page, 'Target', 's · envelope');
  await press(page, '+ Target');
  await pick(page, 'Target', 'M');
  await pick(page, 'Moving point', 'P · on path');
  await press(page, 'Draw 2 traces');
  await expect(panel(page)).toContainText('Envelope');
  await expect(panel(page)).toContainText('No simple fit');
  await pick(page, 'Explore', 'locus_1 · M');
  await expect(panel(page)).toContainText('Locus');
  await press(page, 'Close Trace');
  await page.getByRole('button', { name: /^File: /u }).click();
  await press(page, 'Save As / Duplicate');
  const dialog = page.getByRole('dialog', { name: 'Document files' });
  await dialog.getByLabel('Document name').fill('Deltoid');
  const download = page.waitForEvent('download');
  await dialog.getByRole('button', { name: 'Continue', exact: true }).click();
  const buffer = await readFile(await (await download).path());
  expect(buffer.toString()).toContain('locus = trace(s, P)');
  expect(buffer.toString()).toContain('locus_1 = trace(M, P)');
  await command(page, 'Z=(7,0)');
  await page.getByLabel('Open .geo file', { exact: true }).setInputFiles({
    name: 'Simson.geo',
    mimeType: 'text/plain',
    buffer,
  });
  await dialog.getByRole('button', { name: 'Continue', exact: true }).click();
  await tool(page, 'Trace');
  await pick(page, 'Explore', 'locus · s');
  await expect(panel(page)).toContainText('Envelope');
  expect(await text(page)).not.toContain('Z =');
  expect(errors).toEqual([]);
});

test('build with canvas picks, reopen via selection and drag a point on the saved stroke', async ({
  page,
}) => {
  const errors = await openApp(page, './index.html');
  await command(page, 'A=(-3,0);B=(3,0);D=on(segment(A,B),1/4);X=midpoint(D,A)');
  await tool(page, 'Trace');
  await press(page, 'Collapse Trace');
  await clickWorld(page, -2.25, 0);
  await clickWorld(page, -1.5, 0);
  await page.getByLabel('Geometry canvas').focus();
  await page.keyboard.press('Enter');
  await expect(panel(page).getByRole('slider')).toBeVisible();
  await press(page, 'Close Trace');
  await clickWorld(page, -0.75, 0);
  await press(page, 'Explore trace');
  await expect(panel(page)).toContainText('Likely line');
  await press(page, 'Close Trace');
  await tool(page, 'Point on object');
  await clickWorld(page, -0.75, 0);
  await tool(page, 'Move');
  await dragWorld(page, [-0.75, 0], [-1.95, 0.15]);
  const source = await text(page);
  const m = /C = on\(locus, (0\.\d+)\)/u.exec(source);
  expect(Number(m?.[1])).toBeCloseTo(0.35, 1);
  expect(source).toContain('D = on(segment(A, B), 1/4)');
  expect(errors).toEqual([]);
});
