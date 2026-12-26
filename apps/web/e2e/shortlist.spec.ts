import { toggleDiscovery } from './discovery-setting';
import { expect, test } from '@playwright/test';
import { command, openApp, tab, text } from './helpers';

test('shortlist preview leaves work alone, opening a diagram preserves recovery', async ({
  page,
}) => {
  const errors = await openApp(page, './index.html');
  await command(page, 'Z=(3, 2)');
  const open = () => page.getByRole('button', { name: 'Contest Problems', exact: true }).click();
  await open();
  const dialog = page.getByRole('dialog', { name: 'Examples' });
  const search = dialog.getByRole('searchbox');
  await search.fill('imo shortlist 2025 g1');
  await expect(dialog.getByRole('listbox').getByRole('option')).toHaveCount(1);
  await expect(dialog.getByRole('img', { name: /ISL 2025 G1/u })).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(dialog).toHaveCount(0);
  expect(await text(page)).toContain('Z = (3, 2)');
  await open();
  await search.fill('unlikelyword');
  await expect(dialog.getByRole('button', { name: 'Open example' })).toBeDisabled();
  await dialog.getByRole('button', { name: 'Clear filters' }).click();
  await dialog.getByLabel('Collection', { exact: true }).selectOption('isl');
  await dialog.getByLabel('Year', { exact: true }).selectOption('2006');
  await expect(dialog.getByRole('option', { name: /ISL 2006 G10/u })).toBeVisible();
  await dialog.getByLabel('Problem number', { exact: true }).selectOption('2');
  await expect(dialog.getByRole('img', { name: /ISL 2006 G2/u })).toBeVisible();
  await dialog.getByRole('button', { name: 'Open example' }).click();
  await expect(dialog).toHaveCount(0);
  await tab(page, 'Write-up');
  await expect(page.getByRole('textbox', { name: 'Write-up editor', exact: true })).toContainText(
    'ISL 2006 G2',
  );
  await expect(page.getByRole('link', { name: /Official IMO shortlist/u })).toHaveAttribute(
    'href',
    /IMO2006SL.pdf#page=37$/u,
  );
  await page.reload();
  expect(await text(page)).toContain('Z = (3, 2)');
  expect(errors).toEqual([]);
});

test('read the statement first and resume at the last selection', async ({ page }) => {
  const errors = await openApp(page, './index.html');
  const dialog = page.getByRole('dialog', { name: 'Examples' });
  const browse = () => page.getByRole('button', { name: 'Contest Problems', exact: true }).click();
  await browse();
  const search = dialog.getByRole('searchbox');
  await search.fill('ISL 2010');
  await dialog.getByRole('button', { name: 'Statement', exact: true }).click();
  await expect(dialog.getByRole('article').locator('math').first()).toBeVisible();
  await search.press('ArrowDown');
  const list = dialog.getByRole('listbox');
  await expect(list).toHaveAttribute('aria-activedescendant', 'isl-2010-g2');
  await list.press('End');
  await expect(dialog.getByRole('article')).toContainText('ISL 2010 G7');
  await expect(dialog.getByRole('article')).toContainText('Three circular arcs');
  await dialog.getByRole('button', { name: 'Diagram', exact: true }).click();
  await expect(dialog.getByRole('img', { name: /ISL 2010 G7/u })).toBeVisible();
  await list.press('Enter');
  await expect(dialog).toHaveCount(0);
  await tab(page, 'Write-up');
  await expect(page.getByText(/O_1, O_2 and O_3 were placed numerically/u)).toBeVisible();
  const editor = page.getByRole('textbox', { name: 'Write-up editor', exact: true });
  await expect(editor).toContainText('Three circular arcs');
  await expect(editor.locator('.writeup-error')).toHaveCount(0);
  const board = page.getByLabel('Geometry canvas');
  const box = await board.boundingBox();
  if (!box) throw new Error('No canvas');
  // AC should span at least half the available width. Full supporting circles extend far below it.
  await expect
    .poll(async () => Number(await board.getAttribute('data-zoom')) * 12)
    .toBeGreaterThan(Math.min(box.width, box.height) / 2);
  await browse();
  await expect(search).toHaveValue('ISL 2010');
  await expect(list).toHaveAttribute('aria-activedescendant', 'isl-2010-g7');
  await search.fill('2025G7');
  await search.press('Enter');
  await expect(dialog).toHaveCount(0);
  await tab(page, 'Write-up');
  await expect(editor).toContainText('ISL 2025 G7');
  await expect(editor).toContainText('coastal');
  expect(errors).toEqual([]);
});

test('the shortlist link opens a preview without replacing the workspace', async ({ page }) => {
  const errors: string[] = [];
  page.on('pageerror', (e) => errors.push(e.message));
  await page.goto('./index.html#shortlist');
  const browser = page.getByRole('dialog', { name: 'Examples' });
  await expect(browser.getByLabel('Collection', { exact: true })).toHaveValue('isl');
  await expect(browser.getByRole('listbox').getByRole('option')).toHaveCount(152);
  await browser.getByRole('button', { name: 'Close examples' }).click();
  await expect(page).not.toHaveURL(/#shortlist$/u);
  await command(page, 'T=(2, 4)');
  await page.goto('./index.html#shortlist');
  await expect(browser).toBeVisible();
  await page.keyboard.press('Escape');
  expect(await text(page)).toContain('T = (2, 4)');
  expect(errors).toEqual([]);
});

test('a layer guide stays outside the original statement and both figures are editable', async ({
  page,
}) => {
  const errors = await openApp(page, './index.html');
  await page.getByRole('button', { name: 'Contest Problems', exact: true }).click();
  const search = page.getByRole('dialog', { name: 'Examples' }).getByRole('searchbox');
  await search.fill('2015 G8');
  await search.press('Enter');
  await tab(page, 'Write-up');
  const guide = 'Switch between the two triangulations in Layers.';
  await expect(page.getByText(guide, { exact: true })).toBeVisible();
  const editor = page.getByRole('textbox', { name: 'Write-up editor', exact: true });
  await expect(editor).toContainText('Thaiangulation');
  await expect(editor).not.toContainText(guide);
  await expect(page.getByRole('link', { name: /Official IMO shortlist/u })).toContainText(
    'includes solutions',
  );
  await tab(page, 'Layers');
  const first = page.getByLabel('first', { exact: true });
  const second = page.getByLabel('second', { exact: true });
  await expect(first).toBeChecked();
  await expect(second).not.toBeChecked();
  await first.uncheck();
  await second.check();
  const source = await text(page);
  expect(source).toContain('@layer first [visible=false]');
  expect(source).toMatch(/^@layer second$/mu);
  expect(errors).toEqual([]);
});

test('2007 G4 snaps F back to the intersection of the two given conditions', async ({ page }) => {
  const errors = await openApp(page, './index.html');
  await page.getByRole('button', { name: 'Contest Problems', exact: true }).click();
  const browser = page.getByRole('dialog', { name: 'Examples' });
  await browser.getByRole('searchbox').fill('2007 G4');
  await browser.getByRole('button', { name: 'Open example' }).click();
  const before = await text(page);
  const cmd = /^# (Move F such that .+)$/mu.exec(before)?.[1];
  if (!cmd) throw new Error('Missing command');
  const area = page.getByLabel('Text', { exact: true });
  await area.fill(before.replace(/^F = .+$/mu, 'F = (5.8, 4.03)'));
  await page.getByRole('button', { name: 'Apply text', exact: true }).click();
  await expect(area).toHaveValue(/^F = \(5.8, 4.03\)$/mu);
  await command(page, cmd);
  const preview = page.getByRole('region', { name: 'Move such that preview' });
  const plot = page.getByRole('img', { name: 'Condition loci' });
  await expect(plot.locator('path.move-locus')).toHaveCount(2);
  await expect(preview.getByRole('status')).toContainText('5.77200');
  await preview.getByRole('button', { name: 'Snap point' }).click();
  await expect(preview).toHaveCount(0);
  const result = /^F = \(([\d.]+), ([\d.]+)\)$/mu.exec(await text(page));
  if (!result) throw new Error('Missing coordinates');
  expect(Number(result[1])).toBeCloseTo(5.77200187265876, 9);
  expect(Number(result[2])).toBeCloseTo(4, 9);
  expect(errors).toEqual([]);
});

test('a short landscape screen keeps the selection, preview and Open example in reach', async ({
  page,
}) => {
  await page.setViewportSize({ width: 320, height: 568 });
  const errors = await openApp(page, './index.html#shortlist');
  const dialog = page.getByRole('dialog', { name: 'Examples' });
  await dialog.getByRole('searchbox').fill('2010 G7');
  const open = dialog.getByRole('button', { name: 'Open example' });
  const preview = dialog.getByRole('img', { name: /ISL 2010 G7/u });
  await expect(preview).toBeInViewport({ ratio: 0.99 });
  await page.setViewportSize({ width: 568, height: 320 });
  await expect(open).toBeInViewport({ ratio: 0.99 });
  await expect(preview).toBeInViewport({ ratio: 0.99 });
  await expect(dialog.getByRole('listbox').getByRole('option')).toBeInViewport({ ratio: 0.99 });
  await dialog.getByRole('button', { name: 'Statement', exact: true }).click();
  await expect(dialog.getByRole('article')).toContainText('Three circular arcs');
  await expect(open).toBeInViewport({ ratio: 0.99 });
  await open.click();
  await expect(dialog).toHaveCount(0);
  expect(errors).toEqual([]);
});

test('Contest Problems opens the Shortlist first and the whole catalogue is still available', async ({
  page,
}) => {
  const errors = await openApp(page, './index.html');
  const header = page.getByRole('banner');
  const examples = header.getByRole('button', { name: 'Contest Problems', exact: true });
  await expect(examples).toBeVisible();
  await expect(examples).toHaveText('Contest Problems');
  await expect(examples).toHaveAttribute('aria-haspopup', 'dialog');
  const more = header.getByRole('button', { name: 'More actions' });
  await more.click();
  const menu = header.getByRole('group', { name: 'More actions menu' });
  await expect(menu).toBeVisible();
  await expect(menu).not.toContainText(/Quick open|Examples|Contest Problems/iu);
  await expect(menu.locator('select')).toHaveCount(0);
  await page.keyboard.press('Escape');
  await examples.click();
  const browser = page.getByRole('dialog', { name: 'Examples' });
  await expect(browser.getByLabel('Collection', { exact: true })).toHaveValue('isl');
  const entries = browser.getByRole('listbox').getByRole('option');
  await expect(entries).toHaveCount(152);
  await expect(entries.first()).toContainText('ISL 2025 G1');
  await browser.getByRole('button', { name: 'Clear filters' }).click();
  // ADR-0288, ADR-0290, ADR-0291 and ADR-0293. Retain each earlier collection independently.
  const malaysia = page.locator(
    '[data-collection="mytst"], [data-collection="msst"], [data-collection="jom"], [data-collection="mapmo"]',
  );
  await expect(entries.and(malaysia)).toHaveCount(31);
  await expect(entries.and(page.locator(':not([id^="walk-"])'))).toHaveCount(725);
  await expect(entries.and(page.locator('[id^="walk-"]')).first()).toBeAttached();
  const original = page.locator(
    '[data-collection="imo"], [data-collection="isl"], [data-collection="other"]',
  );
  const older = /^IMO (?:19\d\d|200\d|201[0-4]) /u;
  await expect(entries.and(original).filter({ hasNotText: older })).toHaveCount(178);
  await expect(entries.and(original).filter({ hasText: older })).toHaveCount(87);
  const regional = page.locator(
    '[data-collection="igo"], [data-collection="apmo"], [data-collection="rmm"], [data-collection="egmo"], [data-collection="bmo"], [data-collection="jbmo"]',
  );
  await expect(entries.and(regional)).toHaveCount(222);
  const national = page.locator(
    '[data-collection="usamo"], [data-collection="usatst"], [data-collection="tstst"], [data-collection="chinatst"], [data-collection="cmo"], [data-collection="vntst"], [data-collection="irantst"]',
  );
  await expect(entries.and(national)).toHaveCount(201);
  await expect(entries.and(page.locator('[id^="lesson-"]'))).toHaveCount(6);
  await expect(browser.getByLabel('Collection', { exact: true })).toHaveValue('');
  await page.keyboard.press('Escape');
  await expect(examples).toBeFocused();
  await examples.press('Space');
  await browser.getByRole('searchbox').fill('2025 G7');
  await browser.getByRole('button', { name: 'Close examples' }).click();
  await expect(examples).toBeFocused();
  await examples.press('Enter');
  await expect(browser.getByRole('searchbox')).toHaveValue('2025 G7');
  await browser.getByRole('button', { name: 'Open example' }).click();
  await expect(page.getByLabel('Geometry canvas')).toBeFocused();
  expect(errors).toEqual([]);
});

test('Contest Problems leaves the document download warning readable on a small phone', async ({
  page,
}) => {
  await page.setViewportSize({ width: 320, height: 664 });
  const errors = await openApp(page, './index.html');
  await command(page, 'Z=(1, 2)');
  await page.getByRole('button', { name: /^File: /u }).click();
  const saved = page.waitForEvent('download');
  await page.getByRole('button', { name: 'Save / Download .geo', exact: true }).click();
  await saved;
  await tab(page, 'Text');
  await page.getByLabel('Text', { exact: true }).fill('Z=(1,');
  const bar = page.getByRole('banner');
  await bar.scrollIntoViewIfNeeded();
  const warning = bar.getByText('Draft not included in download', { exact: true });
  await expect(warning).toBeInViewport({ ratio: 0.99 });
  const status = await warning.boundingBox();
  const button = await bar
    .getByRole('button', { name: 'Contest Problems', exact: true })
    .boundingBox();
  if (!button || !status) throw new Error('Missing toolbar controls');
  expect(button.x + button.width <= status.x || status.x + status.width <= button.x).toBe(true);
  expect(errors).toEqual([]);
});

test('2025 G1 checks APQ live, keeps the question clean and clears the result when changing examples', async ({
  page,
}) => {
  const errors = await openApp(page, './index.html');
  await toggleDiscovery(page, true);
  const browse = page.getByRole('button', { name: 'Contest Problems', exact: true });
  await browse.click();
  const dialog = page.getByRole('dialog', { name: 'Examples' });
  const open = dialog.getByRole('button', { name: 'Open example' });
  await open.click();
  await tab(page, 'Write-up');
  const editor = page.getByRole('textbox', { name: 'Write-up editor', exact: true });
  await expect(editor).toContainText('ISL 2025 G1');
  await expect(editor).not.toContainText(/claim |solution/iu);
  await tab(page, 'Objects');
  const claims = page.getByRole('region', { name: 'Claims', exact: true });
  const results = claims.locator('strong');
  await expect(claims).toContainText('collinear(A, P, Q)');
  await expect(results).toHaveText(['True']);
  const source = await text(page);
  expect(source).toContain('claim collinear(A, P, Q)');
  const area = page.getByLabel('Text', { exact: true });
  await area.fill(source.replace(/^Q = .+$/mu, 'Q = (1, 1)'));
  await page.getByRole('button', { name: 'Apply text', exact: true }).click();
  await tab(page, 'Objects');
  await expect(results).toHaveText(['False']);
  await page.getByRole('button', { name: 'Undo', exact: true }).click();
  await expect(results).toHaveText(['True']);
  await browse.click();
  await dialog.getByRole('searchbox').fill('2025 G7');
  await open.click();
  // ADR-0268. The dialog closes before G1's recovery write and the switch to G7 finish.
  await expect(page.getByRole('button', { name: 'File: ISL 2025 G7', exact: true })).toBeVisible();
  await tab(page, 'Objects');
  // ADR-0111. Both actions persist. No statement, heading or judgment carries over.
  await expect(claims.getByRole('button', { name: 'What is special?' })).toBeVisible();
  await expect(claims.getByRole('button', { name: 'Special positions' })).toBeVisible();
  await expect(claims).not.toContainText('collinear(A, P, Q)');
  await expect(claims.getByText('In this figure')).toHaveCount(0);
  await expect(claims.getByRole('listitem')).toHaveCount(0);
  await expect(results).toHaveCount(0);
  expect(errors).toEqual([]);
});

test('a phone shows the problem code while the File control keeps the full title', async ({
  page,
}) => {
  const errors = await openApp(page, './index.html#shortlist');
  const dialog = page.getByRole('dialog', { name: 'Examples' });
  await dialog.getByRole('searchbox').fill('2006 G10');
  await dialog.getByRole('button', { name: 'Open example' }).click();
  const file = page.getByRole('button', { name: 'File: ISL 2006 G10', exact: true });
  for (const width of [320, 347, 375, 390, 430, 541, 761, 812, 1001, 1241, 1280]) {
    await page.setViewportSize({ width, height: 680 });
    await expect(file).toBeVisible();
    const title = file.locator('.document-name');
    await expect(title).toContainText('2006 G10', { useInnerText: true });
    const clipped = await title.evaluate(
      (el) => el.scrollWidth > el.clientWidth + 1 || el.scrollHeight > el.clientHeight + 1,
    );
    expect(clipped, String(width)).toBe(false);
  }
  expect(errors).toEqual([]);
});

// The title's own width depends on the reader's font, so the check covers every width that the
// header can give the File button, in this font and in one about 8 % wider (ADR-0275).
test('the File button never cuts a problem code, whatever room and font it gets', async ({
  page,
}) => {
  const errors = await openApp(page, './index.html#shortlist');
  const dialog = page.getByRole('dialog', { name: 'Examples' });
  await dialog.getByRole('searchbox').fill('2006 G10');
  await dialog.getByRole('button', { name: 'Open example' }).click();
  const file = page.getByRole('button', { name: 'File: ISL 2006 G10', exact: true });
  for (const width of [430, 812, 1280]) {
    await page.setViewportSize({ width, height: 680 });
    await expect(file).toBeVisible();
    const cut = await file.evaluate((button) => {
      const name = button.querySelector<HTMLElement>('.document-name');
      if (name === null) return ['no title'];
      const found: string[] = [];
      for (const spacing of [0, 0.6]) {
        name.style.letterSpacing = `${String(spacing)}px`;
        for (let room = 68; room <= 170; room += 1) {
          button.style.cssText = `flex: none; max-width: ${String(room)}px`;
          if (name.scrollWidth > name.clientWidth + 1)
            found.push(`${String(room)}px +${String(spacing)}: ${name.innerText}`);
        }
      }
      button.style.cssText = '';
      name.style.letterSpacing = '';
      return found;
    });
    expect(cut, String(width)).toEqual([]);
  }
  expect(errors).toEqual([]);
});
