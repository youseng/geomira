/** ADR-0278: every plain control has the same look, whichever panel or dialog it is in. */
import { expect, test, type Page } from '@playwright/test';
import { command, openApp, tab } from './helpers';

/** What a control looks like, for the visible ones inside `root`. */
function looks(page: Page, root: string) {
  return page.locator(root).evaluate((scope) => {
    // The buttons that are not drawn as buttons, as controls.css lists them.
    const bare =
      '.tool, .swatch, .object-name, .object-eye, .pfold, .sheet-compact, [role="tab"], .segmented *, .example-count > button, .layer-name, .script-editor *, .cm-editor *';
    const field = 'input:not([type="checkbox"], [type="radio"], [type="range"], [type="color"])';
    return [...scope.querySelectorAll<HTMLElement>(`button, select, ${field}`)]
      .filter((e) => !e.matches(bare) && e.getClientRects().length > 0)
      .map((e) => {
        const s = getComputedStyle(e);
        return {
          name: e.getAttribute('aria-label') ?? e.textContent.trim(),
          radius: s.borderRadius,
          size: s.fontSize,
          appearance: e.tagName === 'SELECT' ? s.appearance : 'none',
          height: e.getBoundingClientRect().height,
        };
      });
  });
}

async function expectOneLook(page: Page, root: string, heights: readonly number[]): Promise<void> {
  const found = await looks(page, root);
  expect(found.length, root).toBeGreaterThan(0);
  for (const c of found) {
    expect(c, `${root}: ${c.name}`).toMatchObject({ radius: '8px', appearance: 'none' });
    expect(heights, `${root}: ${c.name} is ${String(c.height)} px high`).toContain(
      Math.round(c.height),
    );
  }
}

test('the panels share one control style', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  const errors = await openApp(page);
  await command(page, 'points A B C');
  for (const name of ['Text', 'Objects', 'Layers', 'Write-up'] as const) {
    await tab(page, name);
    await expectOneLook(page, '.side', [28, 32]);
  }
  // The pair the maintainer pointed at: a segmented choice beside an ordinary button.
  const live = await page.getByRole('button', { name: 'Live', exact: true }).boundingBox();
  const save = await page.getByRole('button', { name: 'Download .md' }).boundingBox();
  if (live === null || save === null) throw new Error('no write-up controls');
  expect(Math.abs(live.y + live.height / 2 - (save.y + save.height / 2))).toBeLessThan(1);
  expect(errors).toEqual([]);
});

test('the dialogs share it, with one main action each', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  const errors = await openApp(page);
  await command(page, 'points A B C');
  const main = page.locator('dialog .btn-primary');
  await page.getByRole('button', { name: 'Export', exact: true }).click();
  await page.getByRole('button', { name: 'SVG', exact: true }).click();
  await expectOneLook(page, 'dialog', [32]);
  await expect(main).toHaveText(/^Download /u);
  // The format is still a radio group: the arrow keys move the choice.
  const format = page.getByRole('radiogroup', { name: 'Format' });
  await format.getByLabel('SVG', { exact: true }).press('ArrowRight');
  await expect(format.getByLabel('PNG', { exact: true })).toBeChecked();
  await page.keyboard.press('Escape');
  await page.getByRole('button', { name: 'Share', exact: true }).click();
  await expectOneLook(page, 'dialog', [32]);
  await expect(main).toHaveText('Download .geo file');
  expect(errors).toEqual([]);
});

test('on a phone every control is large enough for a finger', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  const errors = await openApp(page);
  for (const name of ['Text', 'Objects', 'Layers', 'Write-up'] as const) {
    await tab(page, name);
    await expectOneLook(page, '.side', [44]);
  }
  await page.getByRole('button', { name: 'Hide panels', exact: true }).click();
  await page.getByRole('button', { name: 'Export', exact: true }).click();
  await page.getByRole('button', { name: 'PNG', exact: true }).click();
  await expectOneLook(page, 'dialog', [44]);
  expect(errors).toEqual([]);
});

test('the top bar goes file, history, search, view, output, with one filled button', async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 800 });
  const errors = await openApp(page);
  const bar = page.getByRole('banner');
  const at = async (name: string | RegExp) => {
    const box = await bar.getByRole('button', { name, exact: true }).boundingBox();
    if (box === null) throw new Error(`no ${String(name)}`);
    return box.x;
  };
  const search = await bar.getByRole('combobox', { name: 'Find a tool' }).boundingBox();
  const order = [
    await at(/^File: /u),
    await at('Recovery versions'),
    await at('Undo'),
    await at('Redo'),
    search?.x ?? Number.NaN,
    await at('Contest Problems'),
    await at('View'),
    await at('Figure panels'),
    await at('Share'),
    await at('Export'),
    await at('More actions'),
  ];
  expect(order).toEqual([...order].sort((a, b) => a - b));
  const filled = await bar.getByRole('button').evaluateAll((buttons) => {
    const accent = document.createElement('i');
    accent.style.color = 'var(--accent)';
    document.body.append(accent);
    const colour = getComputedStyle(accent).color;
    accent.remove();
    return buttons
      .filter((b) => getComputedStyle(b).backgroundColor === colour)
      .map((b) => b.textContent.trim());
  });
  expect(filled).toEqual(['Export']);
  expect(errors).toEqual([]);
});

test('the tabs of the side panel share one row at the default width', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  await openApp(page);
  const tabs = page.locator('.panel-heading [role="tab"]');
  const tops = await tabs.evaluateAll((all) => all.map((t) => t.getBoundingClientRect().top));
  expect(tops.length).toBeGreaterThan(3);
  // The internal build has a sixth tab, Claims, and may use a second row for it.
  expect(new Set(tops).size).toBe(Math.ceil(tops.length / 5));
});
