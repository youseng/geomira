import { expect, test } from '@playwright/test';
import { command, openApp, screenOf, text, tool } from './helpers';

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
