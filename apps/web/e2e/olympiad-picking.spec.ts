import { expect, test } from '@playwright/test';
import { command, openApp, screenOf, text, tool } from './helpers';

test('the first point selection offers the next tool on its first render', async ({
  page,
}, info) => {
  const errors = await openApp(page, './index.html');
  await command(page, 'A=(0,0); B=(2,0)');
  await tool(page, 'Move');
  const first = await page.evaluateHandle(() => {
    const seen = { offered: false };
    const observer = new MutationObserver(() => {
      const bar = document.querySelector('[role="toolbar"][aria-label="Selection"]');
      if (!bar) return;
      seen.offered = !!bar.querySelector('select.sel-use option[value="segment"]');
      observer.disconnect();
    });
    observer.observe(document.body, { childList: true, subtree: true });
    return seen;
  });
  const a = await screenOf(page, 0, 0);
  if (info.project.use.hasTouch) await page.touchscreen.tap(a.x, a.y);
  else await page.mouse.click(a.x, a.y);
  const choices = page.getByRole('combobox', { name: 'Use the selection in a tool' });
  await expect(choices).toBeVisible();
  expect(await first.evaluate((seen) => seen.offered)).toBe(true);
  await first.dispose();
  await choices.selectOption('segment');
  await expect(page.getByRole('status', { name: 'Current tool' })).toContainText('Picked: A');
  expect(errors).toEqual([]);
});

test('Segment chooses the dot under the pointer when another is eight pixels away', async ({
  page,
}, info) => {
  const errors = await openApp(page, './index.html');
  await command(page, 'A=(0,0); B=(0.16,0); C=(1.5,2)');
  await tool(page, 'Segment');
  const a = await screenOf(page, 0, 0);
  const b = await screenOf(page, 0.16, 0);
  const c = await screenOf(page, 1.5, 2);
  expect(b.x - a.x).toBeCloseTo(8, 0);
  for (const p of [a, c]) {
    if (info.project.use.hasTouch) await page.touchscreen.tap(p.x, p.y);
    else await page.mouse.click(p.x, p.y);
  }
  const script = await text(page);
  expect(script).toContain('segment(A, C)');
  expect(script).not.toContain('segment(B, C)');
  expect(errors).toEqual([]);
});

test('a point crossing a circle does not become a permanent input of the other root', async ({
  page,
}, info) => {
  const errors = await openApp(page, './index.html');
  await command(
    page,
    'O=(-1,0); A=(3,0); l=line(O,A); c=circle(O,midpoint(O,A)); P=on(segment(O,A),0.5)',
  );
  await tool(page, 'Point');
  const p = await screenOf(page, -3, 0);
  if (info.project.use.hasTouch) await page.touchscreen.tap(p.x, p.y);
  else await page.mouse.click(p.x, p.y);
  expect(await text(page)).toContain('B = intersect(l, c, along(-))');
  expect(errors).toEqual([]);
});
