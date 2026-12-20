import { expect, type Locator, type Page } from '@playwright/test';
import { command, tab } from './helpers';
import { expectJobs, openDiscovery, reach } from './discovery-browser';

export async function checkedFacts(cards: Locator, allowed: readonly string[]) {
  const shown = await cards.evaluateAll((entries) =>
    entries.map((card) => {
      const read = (selector: string) => card.querySelector(selector)?.textContent.trim() ?? '';
      return {
        tier: card.getAttribute('data-tier') ?? '',
        label: read('.fact-tier'),
        reason: read('.fact-reason'),
        claims: Array.from(card.querySelectorAll('.fact-claim code'), (el) => el.textContent),
        evidence: read('.verdict-line'),
        action: read(':scope > .fact-body > button'),
      };
    }),
  );
  expect(shown.length).toBeGreaterThan(0);
  for (const row of shown) {
    expect(allowed).toContain(row.tier);
    expect(row.label).toContain('Tier ' + row.tier + ' · ');
    expect(row.reason).not.toBe('');
    expect(row.claims.length).toBeGreaterThan(0);
    for (const line of row.claims) expect(line).toMatch(/^claim .+/u);
    expect(row.evidence).toMatch(/(?:exact over Q|numeric(?:al)?), [1-9]\d*\/[1-9]\d*/u);
    expect(row.action).toMatch(/^(?:Add as claims?|Added)$/u);
  }
}

/** ADR-0249. Inspect the reason without losing the next keyboard stop. */
async function checkExclusions(page: Page, search: Locator) {
  const exclusions = search.locator('.excluded-kinds');
  const names = exclusions.locator('summary');
  await expect(names).toContainText('similar_direct');
  await expect(exclusions.locator('dl')).toBeHidden();
  await reach(page, names);
  await page.keyboard.press('Enter');
  await expect(exclusions.locator('dl')).toBeVisible();
  await expect(exclusions.locator('dt').filter({ hasText: 'similar_direct' })).toContainText(
    'congruent',
  );
  expect(await exclusions.evaluate((el) => el.scrollWidth <= el.clientWidth)).toBe(true);
  await page.keyboard.press('Enter');
  await expect(exclusions.locator('dl')).toBeHidden();
}

export async function checkRanges(page: Page) {
  const search = page.getByRole('region', { name: 'Discovery', exact: true });
  const button = (scope: Locator, name: string) => scope.getByRole('button', { name, exact: true });
  const errors = await openDiscovery(page, 'hosted');
  await command(
    page,
    'A=(-5,0); B=(5,0); C=(-1,5); D=(1,-4); X=intersect(line(A,B),line(C,D)); s=segment(A,B)',
  );
  await tab(page, 'Objects');
  await button(search, 'What is special?').click();
  const group = search.locator('.range-facts').first();
  const summary = group.locator(':scope > summary');
  await expect(summary).toBeVisible({ timeout: 90000 });
  await expect(group.locator('.fact')).toHaveCount(0);
  await reach(page, summary);
  await page.keyboard.press('Enter');
  const card = group.locator('.fact').filter({ hasText: 'claim on(X, s)' });
  await expect(card).toBeVisible();
  await checkedFacts(card, ['1']);
  await expect(card).toContainText('position within the drawn range');
  const add = button(card, 'Add as claim');
  await reach(page, add);
  await page.keyboard.press('Enter');
  await expect(search.locator('.discovery-find .stale-note')).toBeVisible();
  await page.keyboard.press('Control+z');
  await expect(search.locator('.discovery-find .stale-note')).toHaveCount(0);
  await expect(add).toBeEnabled();
  await checkExclusions(page, search);
  const limits = search.locator('.search-limits');
  const control = limits.locator('summary');
  await reach(page, control);
  await page.keyboard.press('Enter');
  await expect(limits.getByRole('list')).toBeVisible();
  for (const item of [
    '24 base triangles',
    '5,160 standard positions',
    '4,000 patterns',
    '20,000 auxiliary candidates',
    '200 samples',
    '128 scales',
    '16 pairs',
    '64 bits',
  ])
    await expect(limits).toContainText(item);
  expect(await limits.evaluate((el) => el.scrollWidth <= el.clientWidth)).toBe(true);
  await page.keyboard.press('Enter');
  await expect(limits.getByRole('list')).toBeHidden();
  await expectJobs(page, ['find']);
  expect(errors).toEqual([]);
}

/** ADR-0246. The shortlist and the number of actual positions are independent. */
export async function checkPositionLimits(
  search: Locator,
  press: (target: Locator) => Promise<void>,
) {
  const hunt = search.locator('.discovery-hunt');
  const n = await hunt.locator('.position').count();
  expect(n).toBeGreaterThan(0);
  await expect(hunt).toContainText(`${String(n)} confirmed position${n === 1 ? '' : 's'}.`);
  await expect(hunt).toContainText(/Shortlisted [\d,]+ of [\d,]+ candidates/);
  const limits = hunt.locator('.search-limits');
  const control = limits.locator('summary');
  await press(control);
  await expect(limits.getByRole('list')).toBeVisible();
  for (const value of [
    '20 seconds',
    '200,000 tuples',
    '4,000 candidates',
    '24 targets',
    '12 positions',
  ])
    await expect(limits).toContainText(value);
  expect(await limits.evaluate((el) => el.scrollWidth <= el.clientWidth)).toBe(true);
  await press(control);
  await expect(limits.getByRole('list')).toBeHidden();
}

/** ADR-0257. The checked parallelism is usable even when neither line is drawn. */
export async function checkReim(page: Page) {
  const input = [
    'U=(0,0)',
    'V=(0,5)',
    'A=(3,1)',
    'D=(-4,3)',
    'p=circumcircle(U,V,A)',
    'q=circumcircle(U,V,D)',
    'B=other(line(U,A),q,U)',
    'C=other(line(V,D),p,V)',
  ];
  await command(page, input.join('; '));
  await tab(page, 'Objects');
  await expectJobs(page, []);
  await command(page, 'discover');
  const root = page.locator('.discovery-find');
  const group = root.locator('.standard-facts').filter({ hasText: 'Reim’s theorem' });
  const summary = group.locator(':scope > summary');
  await expect(summary).toBeVisible({ timeout: 60_000 });
  await expect(summary.locator('.configuration-tag')).toHaveText('Configuration');
  await expect(group).toHaveJSProperty('open', false);
  await summary.focus();
  await page.keyboard.press('Enter');
  const card = group.locator('.standard-members > .fact');
  await expect(card).toHaveCount(1);
  await expect(card.locator('.fact-tier .fact-reason')).toHaveText('Reim’s theorem');
  await expect(card.locator('p.fact-reason')).toHaveCount(0);
  await checkedFacts(card, ['4']);
  await expect(card.locator('.fact-claim code')).toHaveText(
    'claim parallel(line(D, B), line(A, C))',
  );
  await card.getByRole('button', { name: 'Add as claim', exact: true }).click();
  await expect(root.locator('.stale-note')).toBeVisible();
  await page.keyboard.press('Control+z');
  await expect(root.locator('.stale-note')).toHaveCount(0);
  await expectJobs(page, ['find']);
}
