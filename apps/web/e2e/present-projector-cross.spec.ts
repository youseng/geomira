/** Present acceptance 13. Hosted and file builds in Chromium, WebKit and Firefox. */
import { expect, test, type Page } from '@playwright/test';
import {
  boardButton,
  boardPixel,
  canvas,
  closeBoard,
  dragBoard,
  showBoard,
} from './present-helpers';
import { confirmProjector, openProjector, startProjector } from './projector-helpers';

const lesson = `@version 1
@title "PRIVATE_TITLE"
@layer later [visible=false]
@view hiddenFirst [layers=main,-later] [ask="Question one?"] [note="PRIVATE_FIRST $$x^2$$"]
@view hiddenSecond [layers=main,later] [ask="Question two?"] [note="PRIVATE_SECOND"]
@view hiddenThird [layers=main,-later] [ask="Question three?"] [note="PRIVATE_THIRD"]
A=(0, 0) [color=blue]
B=(2, 0)
C=(0, 2)
secret=text(B, "MIDDLE_ANSWER") [box, layers=later]
tri=polygon(A,B,C) [layers=later]`;
const privateText = /PRIVATE_|hiddenFirst|hiddenSecond|hiddenThird/u;
const skipped = /MIDDLE_ANSWER|Question two/u;
const status = (page: Page) => page.getByRole('status', { name: 'Projector' });
const freeze = (page: Page) => boardButton(page, 'Freeze').click();
const blue = [31, 111, 209];

async function noPrivateContent(page: Page) {
  const content = await page.locator('body').evaluate((el) => el.outerHTML);
  expect(content).not.toMatch(privateText);
  expect(await page.title()).not.toMatch(privateText);
  expect(await page.locator('body').ariaSnapshot()).not.toMatch(privateText);
}

/** Catch even short-lived DOM publications and label draws while reading ahead. */
async function observe(page: Page) {
  await page.evaluate(() => {
    const events: string[] = [];
    Object.defineProperty(window, 'projectionEvents', { value: events });
    const text = Object.getOwnPropertyDescriptor(CanvasRenderingContext2D.prototype, 'fillText')
      ?.value as CanvasRenderingContext2D['fillText'];
    CanvasRenderingContext2D.prototype.fillText = function (...args) {
      events.push(args[0]);
      text.apply(this, args);
    };
    new MutationObserver((changes) => {
      for (const c of changes) {
        events.push(c.oldValue ?? '', c.target.textContent ?? '');
        for (const n of [...c.addedNodes, ...c.removedNodes]) {
          events.push(n instanceof Element ? n.outerHTML : (n.textContent ?? ''));
        }
      }
    }).observe(document.body, {
      subtree: true,
      childList: true,
      attributes: true,
      attributeOldValue: true,
      characterData: true,
      characterDataOldValue: true,
    });
  });
}

async function events(page: Page) {
  return page.evaluate(() =>
    (window as typeof window & { projectionEvents: string[] }).projectionEvents.join('\n'),
  );
}

test('a blocked window leaves one working board and no private screen', async ({ page }) => {
  await page.addInitScript(() => {
    window.open = () => null;
  });
  const errors = await showBoard(page, lesson);
  await boardButton(page, 'Board menu').click();
  await boardButton(page, 'Projector').click();
  await expect(page.getByRole('dialog', { name: 'Projector unavailable' })).toBeVisible();
  await noPrivateContent(page);
  await boardButton(page, 'Continue on this screen').click();
  await page.keyboard.press('ArrowRight');
  await expect(page.getByText('Question two?')).toBeVisible();
  await noPrivateContent(page);
  await closeBoard(page);
  expect(errors).toEqual([]);
});

test('confirmation protects both windows, freeze publishes nothing, unfreeze publishes only the current view', async ({
  page,
}) => {
  await page.emulateMedia({ colorScheme: 'light' });
  const errors = await showBoard(page, lesson);
  const audience = await startProjector(page);
  audience.on('pageerror', (e) => errors.push(e.message));
  expect(audience.url()).toBe('about:blank');
  expect(await audience.evaluate(() => window.opener === null)).toBe(true);
  await expect(audience.locator('canvas,script')).toHaveCount(0);
  await noPrivateContent(page);
  await noPrivateContent(audience);
  await observe(audience);
  await page.keyboard.press('End');
  await confirmProjector(page, audience);
  await expect(page.getByText('PRIVATE_FIRST')).toBeVisible();
  await expect(page.locator('aside math')).toHaveCount(1);
  await expect(page.getByRole('timer')).toBeVisible();
  await expect(page.getByRole('img', { name: 'Next view' })).toBeVisible();
  await expect(audience.getByText('Question one?')).toBeVisible();
  await expect(audience.locator('button,select,aside,script,[role="timer"]')).toHaveCount(0);
  await expect.poll(() => boardPixel(audience, 0, 0)).toEqual(blue);
  await freeze(page);
  await expect(status(page)).toHaveText('Frozen');
  await dragBoard(page, [0, 0], [0.5, 0.5]);
  await expect.poll(() => boardPixel(page, 0.5, 0.5)).toEqual(blue);
  await page.keyboard.press('ArrowRight');
  await expect(page.getByText('MIDDLE_ANSWER')).toBeVisible();
  await expect(page.getByText('PRIVATE_SECOND')).toBeVisible();
  await expect(audience.getByText('Question one?')).toBeVisible();
  await expect.poll(() => boardPixel(audience, 0, 0)).toEqual(blue);
  await page.getByRole('button', { name: /hiddenThird/u }).click();
  await expect(page.getByText('PRIVATE_THIRD')).toBeVisible();
  await expect(page.getByRole('img', { name: 'Next view' })).toHaveCount(0);
  await boardButton(page, 'Unfreeze').click();
  await expect(status(page)).toHaveText('Live');
  await expect(audience.getByText('Question three?')).toBeVisible();
  await expect.poll(() => boardPixel(audience, 0.5, 0.5)).toEqual(blue);
  expect(await boardPixel(audience, 0, 0)).not.toEqual(blue);
  const published = await events(audience);
  expect(published).toContain('Question one?');
  expect(published).not.toMatch(skipped);
  expect(published).not.toMatch(privateText);
  await noPrivateContent(audience);
  await closeBoard(page);
  await expect.poll(() => audience.isClosed()).toBe(true);
  expect(errors).toEqual([]);
});

test('close or reload disconnects, taking private material and any read-ahead off the laptop', async ({
  page,
}) => {
  const errors = await showBoard(page, lesson);
  const first = await openProjector(page);
  await boardButton(page, 'Board menu').click();
  await first.close();
  await expect(status(page)).toHaveText('Disconnected');
  await noPrivateContent(page);
  const pending = page.context().waitForEvent('page');
  await boardButton(page, 'Reconnect').click();
  const second = await pending;
  await expect(second.getByText('Move this window to the projector')).toBeVisible();
  await noPrivateContent(page);
  await confirmProjector(page, second);
  await expect(boardButton(page, 'Board menu')).toHaveAttribute('aria-expanded', 'false');
  await freeze(page);
  await page.keyboard.press('ArrowRight');
  await expect(page.getByText('PRIVATE_SECOND')).toBeVisible();
  await second.reload();
  await expect(status(page)).toHaveText('Disconnected');
  await expect(second.locator('body')).toBeEmpty();
  await noPrivateContent(page);
  await expect(page.getByText('MIDDLE_ANSWER')).toHaveCount(0);
  await boardButton(page, 'Continue on this screen').click();
  await expect(page.getByText('Question two?')).toBeVisible();
  await noPrivateContent(page);
  await closeBoard(page);
  expect(errors).toEqual([]);
});

test('the blank window can reload before confirmation without opening a lesson', async ({
  page,
  browserName,
}) => {
  const errors = await showBoard(page, lesson);
  const audience = await startProjector(page);
  // A local Chromium popup first commits its inherited blank page on refresh.
  const initial = page.url().startsWith('file:') && browserName === 'chromium' ? 0 : 1;
  await expect.poll(() => audience.evaluate(() => history.length)).toBe(initial);
  expect(await audience.evaluate(() => history.state === null)).toBe(true);
  const placeholder = audience.getByText('Move this window to the projector');
  await expect(placeholder).toBeVisible();
  await audience.evaluate(() => {
    location.reload();
  });
  await expect(status(page)).toHaveText('Disconnected');
  await expect(audience.locator('body')).toBeEmpty();
  expect(audience.url()).toBe('about:blank');
  await expect.poll(() => audience.evaluate(() => history.length)).toBe(1);
  expect(await audience.evaluate(() => history.state === null && opener === null)).toBe(true);
  await noPrivateContent(page);
  await boardButton(page, 'Continue on this screen').click();
  await closeBoard(page);
  expect(errors).toEqual([]);
});

test('blank, resume and exit while frozen never show the later view on the projector', async ({
  page,
}) => {
  const errors = await showBoard(page, lesson);
  const audience = await openProjector(page);
  await observe(audience);
  await freeze(page);
  await boardButton(page, 'Next').click();
  await expect(page.getByText('Question two?')).toBeVisible();
  await page.keyboard.press('b');
  await expect(canvas(audience)).toHaveCount(0);
  await expect(audience.locator('body')).toHaveText('');
  await noPrivateContent(page);
  await boardButton(page, 'Back to the board').click();
  await expect(status(page)).toHaveText('Frozen');
  await expect(audience.getByText('Question one?')).toBeVisible();
  await boardButton(page, 'Board menu').click();
  await boardButton(page, 'Exit').click();
  await expect(canvas(audience)).toHaveCount(0);
  expect(await events(audience)).not.toMatch(skipped);
  await noPrivateContent(audience);
  await noPrivateContent(page);
  await boardButton(page, 'Return to editor').click();
  await expect.poll(() => audience.isClosed()).toBe(true);
  expect(errors).toEqual([]);
});
