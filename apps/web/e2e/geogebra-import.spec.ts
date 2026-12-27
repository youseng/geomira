/** Exercise real GeoGebra archives through both file pickers. */
import { readFileSync } from 'node:fs';
import { expect, test, type Page } from '@playwright/test';
import { zip } from '../test/geogebra-zip';
import { command, expectSavedFigure, openApp, textArea } from './helpers';
import { readRecovery } from './recovery-helpers';

const points = `
<element type="point" label="A"><show object="true" label="true"/><coords x="-2" y="0" z="1"/></element>
<element type="point" label="B"><show object="true" label="true"/><coords x="4" y="2" z="1"/></element>
<command name="Midpoint"><input a0="A" a1="B"/><output a0="M"/></command>
<element type="point" label="M"><show object="true" label="true"/><coords x="1" y="1" z="1"/></element>
`;
const image = (index: number) =>
  `<element type="image" label="picture${String(index)}"><file name="unneeded.png"/></element>`;

function archive(name: string, geometry: string, method = 8, views = '') {
  const contents = `<?xml version="1.0" encoding="utf-8"?>
<geogebra format="5.0" app="geometry">${views}<construction>${geometry}</construction></geogebra>`;
  return {
    name,
    mimeType: 'application/vnd.geogebra.file',
    buffer: zip([
      { contents, method },
      { name: 'geogebra_javascript.js', contents: 'document.body.dataset.importScript = "ran";' },
    ]),
  };
}

async function choose(page: Page, file: ReturnType<typeof archive>) {
  await page.getByRole('button', { name: /^File: /u }).click();
  const action = page.getByRole('button', { name: 'GeoGebra Import…', exact: true });
  await expect(action).toBeInViewport();
  const selected = page.waitForEvent('filechooser');
  await action.click();
  const picker = await selected;
  expect(await picker.element().getAttribute('accept')).toContain('.ggb');
  await picker.setFiles(file);
  return page.getByRole('dialog', { name: 'GeoGebra Import' });
}

test('previews a GeoGebra figure on a blank canvas and saves its editable definitions', async ({
  page,
}) => {
  const errors = await openApp(page, './index.html');
  await expectSavedFigure(page);
  const fixture = archive('Midpoints.ggb', points);
  const dialog = await choose(page, fixture);
  await expect(dialog).toContainText('Midpoints.ggb');
  await expect(dialog).toContainText('3 objects ready');
  await expect(dialog).toContainText('2D');
  await expect(dialog).toContainText(/scripts/iu);
  await page.keyboard.press('Escape');
  await expect(dialog).toHaveCount(0);
  await expectSavedFigure(page);
  await choose(page, fixture);
  await dialog.getByRole('button', { name: 'Import figure', exact: true }).click();
  await expect(dialog).toHaveCount(0);
  await expectSavedFigure(page, 'Midpoints');
  await page.getByRole('button', { name: /^File: /u }).click();
  const downloading = page.waitForEvent('download');
  await page.getByRole('button', { name: 'Save / Download .geo' }).click();
  const file = await downloading;
  expect(file.suggestedFilename()).toBe('Midpoints.geo');
  const source = readFileSync(await file.path(), 'utf8');
  expect(source).toContain('M = midpoint(A, B)');
  expect(source).not.toContain('importScript');
  await expect(page.locator('body')).not.toHaveAttribute('data-import-script', 'ran');
  expect(errors).toEqual([]);
});

test('the ordinary file picker accepts .GGB and recovery keeps the preceding figure', async ({
  page,
}) => {
  await openApp(page, './index.html');
  await expectSavedFigure(page);
  await command(page, 'R=(4,9)');
  const picker = page.getByLabel('Open .geo file', { exact: true });
  await expect(picker).toHaveAttribute('accept', /\.ggb/u);
  await picker.setInputFiles(archive('Circle.GGB', points, 0));
  const dialog = page.getByRole('dialog', { name: 'GeoGebra Import' });
  await expect(dialog).toContainText('Circle.GGB');
  await dialog.getByRole('button', { name: 'Import and replace', exact: true }).click();
  await expectSavedFigure(page, 'Circle');
  const previous = (await readRecovery(page)).revisions;
  expect(previous.some((entry) => entry.text.includes('R = (4, 9)'))).toBe(true);
  await expect(await textArea(page)).not.toHaveValue(/R =/u);
});

test('a long import report remains keyboard-scrollable and cancellation preserves invalid text', async ({
  page,
}) => {
  await openApp(page, './index.html');
  await command(page, 'R=(4,9)');
  await expectSavedFigure(page);
  const initial = await readRecovery(page);
  const draft = await textArea(page);
  const invalid = 'R=(4,9)\nS=(';
  await draft.fill(invalid);
  const extras = [
    '<element type="point3d" label="SpacePoint"><coords x="0" y="1" z="2" w="1"/><ggbscript val=""/></element>',
    '<element type="image" label="&lt;b&gt;Picture&lt;/b&gt;"/>',
    ...Array.from({ length: 40 }, (_, i) => image(i)),
  ].join('');
  const file = archive('Long diagram.ggb', points + extras, 8, '<spreadsheetView/>');
  const dialog = await choose(page, file);
  await expect(dialog).toContainText('draft has errors');
  const report = dialog.getByRole('region', { name: 'Import report' });
  await expect(report).toContainText(/spreadsheet/iu);
  await expect(report).toContainText(/script/iu);
  await expect(report).toContainText('SpacePoint');
  await expect(report).toContainText('<b>Picture</b>');
  await expect(report.locator('b')).toHaveCount(0);
  await expect(report).toContainText('picture0');
  await expect(report).toContainText('picture39');
  expect(await report.evaluate((e) => e.scrollHeight > e.clientHeight)).toBe(true);
  expect(await report.evaluate((e) => e.scrollWidth <= e.clientWidth)).toBe(true);
  expect(await dialog.evaluate((e) => e.scrollWidth <= e.clientWidth)).toBe(true);
  await report.focus();
  await page.keyboard.press('End');
  await expect.poll(() => report.evaluate((e) => e.scrollTop)).toBeGreaterThan(0);
  const downloading = page.waitForEvent('download');
  await dialog.getByRole('button', { name: 'Download draft text' }).click();
  expect(readFileSync(await (await downloading).path(), 'utf8')).toBe(invalid);
  await dialog.getByRole('button', { name: 'Cancel', exact: true }).click();
  await expect(draft).toHaveValue(invalid);
  expect((await readRecovery(page)).revisions).toEqual(initial.revisions);
  await expect(page.locator('body')).not.toHaveAttribute('data-import-script', 'ran');
});

for (const reason of ['malformed archive', 'no supported objects']) {
  test('preserves the current document on ' + reason, async ({ page }) => {
    const errors = await openApp(page, './index.html');
    await command(page, 'R=(4,9)');
    const file = archive('Check.ggb', image(1));
    if (reason === 'malformed archive') file.buffer = Buffer.from('Invalid ZIP');
    const dialog = await choose(page, file);
    await expect(dialog.getByRole('alert')).toBeVisible();
    await expect(dialog.getByRole('button', { name: /^Import/u })).toHaveCount(0);
    await dialog.getByRole('button', { name: 'Cancel', exact: true }).click();
    await expect(await textArea(page)).toHaveValue(/R = \(4, 9\)/u);
    expect(errors).toEqual([]);
  });
}

test('an unchecked teaching checkbox keeps a solution point hidden after import and reload', async ({
  page,
}) => {
  await openApp(page, './index.html');
  await expectSavedFigure(page);
  const checked = points.replace(
    '<coords x="1" y="1"',
    '<condition showObject="solution &amp;&amp; true"/><coords x="1" y="1"',
  );
  const geometry =
    checked + '<element type="boolean" label="solution"><value val="false"/></element>';
  const preview = await choose(page, archive('Lesson.ggb', geometry));
  await expect(preview).toContainText('3 objects ready');
  await expect(preview).toContainText(/saved.*visibility/iu);
  await preview.getByRole('button', { name: 'Import figure', exact: true }).click();
  await expectSavedFigure(page, 'Lesson');
  await page.reload();
  await expectSavedFigure(page, 'Lesson');
  await expect(await textArea(page)).toHaveValue(/M = midpoint\(A, B\).*hidden/u);
});

test('a long import report leaves the replacement and cancel buttons fully visible on phones', async ({
  page,
}) => {
  const errors = await openApp(page, './index.html');
  await command(page, 'R=(4,9)');
  await expectSavedFigure(page);
  const extras = Array.from({ length: 40 }, (_, i) => image(i)).join('');
  const file = archive('Conic.ggb', points + extras, 8, '<spreadsheetView/>');
  const dialog = await choose(page, file);
  const report = dialog.getByRole('region', { name: 'Import report' });
  await expect(report).toBeVisible();
  for (const [width, height] of [
    [390, 664],
    [360, 566],
    [320, 568],
    [568, 320],
  ] as const) {
    await page.setViewportSize({ width, height });
    for (const name of ['Download current valid figure', 'Import and replace', 'Cancel']) {
      const control = dialog.getByRole('button', { name, exact: true });
      await expect(control).toBeInViewport({ ratio: 1 });
    }
    expect(await dialog.evaluate((el) => el.scrollWidth <= el.clientWidth)).toBe(true);
    expect(
      await report.evaluate((el) => el.clientHeight >= 72 && el.scrollHeight > el.clientHeight),
    ).toBe(true);
  }
  await dialog.getByRole('button', { name: 'Cancel', exact: true }).click();
  await expect(dialog).toHaveCount(0);
  expect(errors).toEqual([]);
});
