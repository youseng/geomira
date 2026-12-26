/** Focal and circular constructions through the public controls (ADR-0307). */
import { expect, test, type Page } from '@playwright/test';
import { command, openApp, tab, text } from './helpers';

async function choose(page: Page, name: string) {
  const find = page.getByRole('combobox', { name: 'Find a tool' });
  await find.fill(name);
  await expect(page.getByRole('option').first()).toContainText(name === 'foci' ? 'Focus' : name);
  await find.press('Enter');
  await tab(page, 'Objects');
}

async function pick(page: Page, ...names: string[]) {
  for (const name of names) {
    await page
      .getByRole('button', { name: new RegExp('^' + name + '\\b', 'u') })
      .first()
      .click();
  }
}

test('the three focal tools make live, editable conics from object picks', async ({ page }) => {
  const errors = await openApp(page);
  await command(page, 'F = (-4, 0); G = (4, 0); P = (3, 2); l = line(F, G)');
  await choose(page, 'Ellipse');
  await pick(page, 'F', 'G', 'P');
  await choose(page, 'Hyperbola');
  await pick(page, 'F', 'G', 'P');
  await choose(page, 'Parabola');
  await pick(page, 'l', 'P');
  const source = await text(page);
  expect(source).toContain('ellipse(FGP)');
  expect(source).toContain('hyperbola(FGP)');
  expect(source).toContain('parabola(P, l)');
  expect(errors).toEqual([]);
});

test('focus and foci find the same tool and add both foci in one edit', async ({ page }) => {
  const errors = await openApp(page);
  await command(page, 'A=(5,0); B=(-5,0); C=(0,3); D=(0,-3); E=(3,12/5); k=conic(A,B,C,D,E)');
  const original = await text(page);
  for (const query of ['Focus', 'foci']) {
    await choose(page, query);
    await pick(page, 'k');
    const s = await text(page);
    expect(s.match(/ = foci\(k, /gu)).toHaveLength(2);
    expect(s).toContain('foci(k, other(');
    await page.getByRole('button', { name: 'Undo', exact: true }).click();
    expect(await text(page)).toBe(original);
  }
  expect(errors).toEqual([]);
});

test('arc midpoint accepts the arc alone or a circle with two endpoints', async ({ page }) => {
  const errors = await openApp(page);
  await command(page, 'A=(3,-4); B=(3,4); P=(-4,3); c=circle((0,0),A); a=arc(A,P,B)');
  await choose(page, 'Arc midpoint');
  await pick(page, 'a');
  expect(await text(page)).toContain('arc_midpoint(a)');
  await choose(page, 'Arc midpoint');
  await pick(page, 'c', 'A', 'B');
  expect(await text(page)).toContain('arc_midpoint(c, A, B)');
  expect(errors).toEqual([]);
});

test('assistive technology receives the actual punctuation keys after HTML decoding', async ({
  page,
}) => {
  const errors = await openApp(page);
  for (const [label, id, key] of [
    ['Ellipse', 'ellipse', ')'],
    ['Hyperbola', 'hyperbola', '>'],
    ['Parabola', 'parabola', '<'],
    ['Focus', 'foci', '&'],
    ['Arc midpoint', 'arc_midpoint', '|'],
  ] as const) {
    await choose(page, label);
    const tool = page.locator('button[data-tool="' + id + '"]').first();
    await expect(tool).toHaveAttribute('aria-pressed', 'true');
    const description = await tool.getAttribute('aria-description');
    expect(description?.startsWith(label + ': ')).toBe(true);
    expect(description?.endsWith('(key ' + key + ')')).toBe(true);
    if (description) await expect(tool).toHaveAccessibleDescription(description);
  }
  expect(errors).toEqual([]);
});
