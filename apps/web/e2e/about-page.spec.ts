import { expect, test, type Page } from '@playwright/test';
import { command, textArea } from './helpers';
import app from '../package.json' with { type: 'json' };

async function dragPoint(page: Page, x: number, y: number, touch: boolean) {
  if (!touch) {
    await page.mouse.move(x, y);
    await page.mouse.down();
    await page.mouse.move(x - 90, y - 30, { steps: 5 });
    await page.mouse.up();
    return;
  }
  const top = await page.evaluate(() => scrollY);
  const cdp = await page.context().newCDPSession(page);
  await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x, y }] });
  for (let i = 1; i <= 6; i++) {
    await cdp.send('Input.dispatchTouchEvent', {
      type: 'touchMove',
      touchPoints: [{ x: x - 12 * i, y: y - 15 * i }],
    });
  }
  await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
  await cdp.detach();
  expect(await page.evaluate(() => scrollY)).toBe(top);
}

test('the Simson line responds to dragging, keys and playback without horizontal scrolling', async ({
  page,
  hasTouch,
}) => {
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));
  await page.goto('./about.html');
  await expect(page.getByRole('heading', { level: 1 })).toHaveAccessibleName('Geomira');
  const point = page.getByRole('slider', { name: 'Point P on the circumcircle' });
  const line = page.locator('#simson-line');
  const original = await line.getAttribute('d');
  await point.scrollIntoViewIfNeeded();
  const bounds = await point.boundingBox();
  if (!bounds) throw new Error('Missing point P');
  const x = bounds.x + bounds.width / 2;
  const y = bounds.y + bounds.height / 2;
  await dragPoint(page, x, y, hasTouch);
  expect(await line.getAttribute('d')).not.toBe(original);
  const angle = await point.getAttribute('aria-valuenow');
  await point.press('ArrowLeft');
  expect(await point.getAttribute('aria-valuenow')).not.toBe(angle);
  const showH = page.locator('#show-h');
  await showH.click();
  await expect(page.locator('#ph')).toBeVisible();
  await expect(page.getByText(/is the orthocenter/u)).toBeVisible();
  const trace = page.getByRole('button', { name: 'Trace' });
  await trace.click();
  await expect(trace).toHaveAttribute('aria-pressed', 'true');
  await expect(page.locator('#trace')).toBeVisible();
  await page.getByRole('button', { name: 'Play' }).click();
  const pause = page.getByRole('button', { name: 'Pause' });
  await expect(pause).toBeVisible();
  const frame = await line.getAttribute('d');
  await expect.poll(() => line.getAttribute('d')).not.toBe(frame);
  await pause.click();
  await page.getByRole('button', { name: 'Reset' }).click();
  expect(await line.getAttribute('d')).toBe(original);
  await expect(trace).toHaveAttribute('aria-pressed', 'false');
  await expect(page.locator('#ph')).toBeHidden();
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  expect(errors).toEqual([]);
});

test('each featured figure opens a real editable construction', async ({ page }) => {
  for (const [name, command] of [
    ['Simson line', 'D = foot(PBC)'],
    ['Miquel point', 'other(F)'],
    ['Euler line', 'H = orthocenter(ABC)'],
    ['Nine-point circle', 'ninepoint_circle(ABC)'],
  ] as const) {
    await page.goto('./about.html');
    await page.getByRole('link', { name: new RegExp(name, 'iu') }).click();
    await expect(page.getByLabel('Geometry canvas')).toBeVisible();
    const source = await textArea(page);
    await expect.poll(() => source.inputValue()).toContain(command);
  }
});

test('the command examples on the page work together in a blank editor', async ({ page }) => {
  await page.goto('./about.html');
  const commands = await page.locator('#features code').allTextContents();
  await page.getByRole('link', { name: 'Open Geomira' }).first().click();
  for (const input of commands.filter((line) => !line.startsWith('.'))) await command(page, input);
  await expect(page.getByRole('status', { name: 'Claim results' })).toContainText('True');
});

test('the download page identifies the version of the offline copy', async ({ page }) => {
  await page.goto('./about.html');
  await expect(page.locator('.release-version')).toHaveText(
    'Geomira ' + app.version.replace('-beta.', ' Beta '),
  );
  await expect(page.locator('meta[name="application-version"]')).toHaveAttribute(
    'content',
    app.version,
  );
});
