import { expect, test, type Locator, type Page } from '@playwright/test';
import { command, openApp, textArea, tab } from './helpers';

async function source(page: Page, value: string) {
  const field = await textArea(page);
  await field.fill(value);
  return field;
}
async function caret(field: Locator, at: number) {
  await field.evaluate((e: HTMLTextAreaElement, cursor: number) => {
    e.focus();
    e.setSelectionRange(cursor, cursor);
  }, at);
}

test('soft wrap follows the panel width, reveals diagnostics and remembers the setting', async ({
  page,
}) => {
  await openApp(page, './index.html');
  const long = 'word '.repeat(100);
  const value = '# ' + long + '\nA=(0,0)\nB=midpoint(A,' + '1 + '.repeat(90) + 'missing)\n';
  const field = await source(page, value);
  const view = page.getByRole('button', { name: 'View', exact: true });
  const toggle = page.getByRole('checkbox', { name: 'Wrap script lines' });
  const first = page.locator('.script-line').first();
  const lineHeight = await field.evaluate((el) => parseFloat(getComputedStyle(el).lineHeight));
  await expect(field).toHaveAttribute('wrap', 'soft');
  expect((await first.boundingBox())?.height).toBeGreaterThan(3 * lineHeight);
  expect(
    await field.evaluate((el: HTMLTextAreaElement) => el.scrollWidth - el.clientWidth),
  ).toBeLessThanOrEqual(1);
  await page
    .getByRole('list', { name: 'Diagnostics' })
    .getByRole('button', { name: /unknown name "missing"/u })
    .click();
  const box = await field.boundingBox();
  const token = await page
    .locator('.script-code span')
    .filter({ hasText: /^missing$/u })
    .boundingBox();
  if (!box || !token) throw Error('Missing source bounds');
  expect(token.y).toBeGreaterThanOrEqual(box.y);
  expect(token.y + token.height).toBeLessThanOrEqual(box.y + box.height);
  await view.click();
  await expect(toggle).toBeChecked();
  await toggle.uncheck();
  await expect(field).toHaveAttribute('wrap', 'off');
  expect((await first.boundingBox())?.height).toBeLessThanOrEqual(lineHeight + 1);
  expect(await field.evaluate((el: HTMLTextAreaElement) => el.scrollWidth)).toBeGreaterThan(
    box.width,
  );
  await expect(field).toHaveValue(value);
  await page.reload();
  await textArea(page);
  await expect(field).toHaveAttribute('wrap', 'off');
  await view.click();
  await toggle.check();
  await expect(field).toHaveAttribute('wrap', 'soft');
});

test('command bar constructs a triangle and reuses its automatically assigned names', async ({
  page,
}) => {
  await openApp(page, './index.html');
  await command(page, 'A B C acute');
  await command(page, 'circle(ABC); on(c_ABC); mark_angle(B, A, C); line AB');
  const field = await textArea(page);
  const text = await field.inputValue();
  for (const line of ['D = on(c_ABC,', 'angle_BAC = mark_angle(BAC)', 'l_AB = line(A, B)']) {
    expect(text).toContain(line);
  }
});

test('source assistance highlights and numbers exact text; blur preserves source until explicit formatting', async ({
  page,
}, testInfo) => {
  await openApp(page, './index.html');
  const value = '# geometry 🟢\nA=(0,0)\nB=(4,0)\nω=circle(A,2)\n';
  const field = await source(page, value);
  await expect(page.locator('.editor-help')).toHaveJSProperty('open', false);
  await expect(page.locator('.script-number')).toHaveText(['1', '2', '3', '4', '5']);
  await expect(page.locator('.script-highlight')).toContainText('# geometry 🟢');
  await expect(field).toHaveCSS('background-color', 'rgba(0, 0, 0, 0)');
  await expect(page.locator('.script-overlay')).toHaveCSS('pointer-events', 'none');
  await page.screenshot({ path: testInfo.outputPath('script-editor.png') });
  await page.waitForTimeout(650);
  await tab(page, 'Objects');
  await tab(page, 'Text');
  await expect(field).toHaveValue(value);
  await field.press('Control+Enter');
  await expect(field).toHaveValue(/A = \(0, 0\)/u);
  await expect(field).toHaveValue(/# geometry 🟢/u);
  const help = page.locator('.editor-help');
  const summary = help.locator('summary');
  await summary.focus();
  await summary.press('Enter');
  await expect(help).toHaveJSProperty('open', true);
  await expect(help).toContainText('Ctrl+Enter applies and formats valid source');
  await summary.press('Enter');
  await expect(help).toHaveJSProperty('open', false);
});

test('diagnostic activation scrolls to and selects the exact Unicode source span', async ({
  page,
}) => {
  await openApp(page, './index.html');
  const value = `A=(0,0)\n${Array.from({ length: 45 }, (_, i) => `# line ${String(i)} 🟢`).join('\n')}\nω=midpoint(A,Missing)\n`;
  const field = await source(page, value);
  const diagnostic = page
    .getByRole('list', { name: 'Diagnostics' })
    .getByRole('button')
    .filter({ hasText: 'Missing' });
  await diagnostic.click();
  await expect(field).toBeFocused();
  expect(
    await field.evaluate((e: HTMLTextAreaElement) =>
      e.value.slice(e.selectionStart, e.selectionEnd),
    ),
  ).toBe('Missing');
  expect(await field.evaluate((e: HTMLTextAreaElement) => e.scrollTop)).toBeGreaterThan(0);
  const top = await field.evaluate((e: HTMLTextAreaElement) => e.scrollTop);
  await expect(page.locator('.script-highlight')).toHaveCSS(
    'transform',
    `matrix(1, 0, 0, 1, 0, ${String(-top)})`,
  );
});

test('registry completion works in a middle line and after Greek names without changing surrounding source', async ({
  page,
}) => {
  await openApp(page, './index.html');
  const value = 'A=(0,0)\nω=circle(A,2)\nM = midp\n# keep suffix\n';
  const field = await source(page, value);
  await caret(field, value.indexOf('midp') + 4);
  await field.press('Control+Space');
  const list = page.getByRole('listbox', { name: 'Text completions' });
  await expect(list).toContainText('midpoint');
  await field.press('Tab');
  await expect(field).toHaveValue('A=(0,0)\nω=circle(A,2)\nM = midpoint(\n# keep suffix\n');
  await expect(page.locator('#script-signature')).toContainText('midpoint(');
  const after = await field.inputValue();
  await field.press('Control+Space');
  await field.press('Escape');
  await field.press('End');
  await field.press('Home');
  expect(await field.inputValue()).toBe(after);
  await field.fill('A=(0,0)\nω_1=circle(A,2)\nM = center(ω');
  await field.press('Control+Space');
  await expect(list).toContainText('ω_1');
  await field.press('Tab');
  await expect(field).toHaveValue(/center\(ω_1$/u);
  await field.fill('not_a_tool_xyz');
  await field.press('Control+Space');
  await expect(page.getByText('No matching completions.', { exact: true })).toBeVisible();
});

test('explicit command conversion preserves strings and nested separators, and completion supports pointer choice', async ({
  page,
}) => {
  await openApp(page, './index.html');
  const value = '@title "a;b"; A=(0,0); B=(4,0) # comment; keep';
  const field = await source(page, value);
  await page.getByRole('button', { name: 'Convert command separators to lines' }).click();
  await expect(field).toHaveValue('@title "a;b"\nA=(0,0)\nB=(4,0) # comment; keep');
  await field.fill('A=(0,0)\nB=(4,0)\nM=midp');
  await field.press('Control+Space');
  await page.getByRole('option').filter({ hasText: 'midpoint' }).click();
  await expect(field).toHaveValue('A=(0,0)\nB=(4,0)\nM=midpoint(');
  await expect(field).toBeFocused();
});

test('IME composition cannot apply partial text or accept a completion until composition ends', async ({
  page,
}) => {
  await openApp(page, './index.html?dev=1');
  await command(page, 'A=(0,0)');
  const field = await textArea(page);
  const before = await field.inputValue();
  await field.focus();
  await field.evaluate((element) => {
    const events: string[] = [];
    Object.defineProperty(element, '__compositionEvents', { value: events });
    for (const type of ['compositionstart', 'compositionend'])
      element.addEventListener(type, () => events.push(type));
  });
  await field.dispatchEvent('compositionstart');
  // Firefox's Playwright fill uses commitCompositionWith, which ends native IME.
  // Model an intermediate composing input instead; no commit is allowed yet.
  await field.evaluate((element: HTMLTextAreaElement, value: string) => {
    const before = new InputEvent('beforeinput', {
      bubbles: true,
      cancelable: true,
      data: 'ω',
      isComposing: true,
      inputType: 'insertCompositionText',
    });
    if (!element.dispatchEvent(before)) throw new Error('Composing input was unexpectedly blocked');
    const descriptor = Object.getOwnPropertyDescriptor(HTMLTextAreaElement.prototype, 'value');
    if (descriptor?.set === undefined) throw new Error('No native textarea value setter');
    descriptor.set.call(element, value);
    element.dispatchEvent(
      new InputEvent('input', {
        bubbles: true,
        data: 'ω',
        isComposing: true,
        inputType: 'insertCompositionText',
      }),
    );
  }, `${before}ω=(2,3)\n`);
  await field.dispatchEvent('compositionupdate', { data: 'ω' });
  await field.press('Control+Enter');
  await page.waitForTimeout(650);
  await expect(page.getByRole('listbox', { name: 'Text completions' })).toHaveCount(0);
  await expect(page.getByTestId('object-counts')).toContainText('1');
  expect(
    await field.evaluate((element) => {
      const events: unknown = Reflect.get(element, '__compositionEvents');
      return events;
    }),
  ).toEqual(['compositionstart']);
  await field.evaluate((element) => {
    element.dispatchEvent(new CompositionEvent('compositionend', { bubbles: true, data: 'ω' }));
    // Engines can deliver the final non-composing input immediately after compositionend.
    element.dispatchEvent(
      new InputEvent('input', {
        bubbles: true,
        data: 'ω',
        isComposing: false,
        inputType: 'insertText',
      }),
    );
  });
  await page.waitForTimeout(650);
  await expect(field).toHaveValue(/ω=\(2,3\)/u);
  await field.press('Control+Enter');
  await expect(field).toHaveValue(/ω = \(2, 3\)/u);
  await tab(page, 'Objects');
  await expect(page.getByRole('button', { name: 'ω', exact: true })).toBeVisible();
});

test('completion is one normal source edit with one undo; construction regeneration is explained', async ({
  page,
}) => {
  await openApp(page, './index.html');
  await command(page, 'A=(0,0)');
  await command(page, 'B=(4,0)');
  const field = await textArea(page);
  const before = await field.inputValue();
  await caret(field, before.length);
  await page.keyboard.type('M=midp');
  await field.press('Control+Space');
  await field.press('Tab');
  await page.keyboard.type('A,B)');
  await page.waitForTimeout(650);
  await expect(field).toHaveValue(/M=midpoint\(A,B\)/u);
  await page.getByRole('button', { name: 'Undo', exact: true }).click();
  await expect(field).toHaveValue(before);
  await expect(page.locator('.source-regeneration')).toContainText('reformatted your source');
  await page.getByRole('button', { name: 'Redo', exact: true }).click();
  await expect(field).toHaveValue(/midpoint\(A, B\)/u);
});

test('native undo and redo preserve the exact source around completions in both entry fields', async ({
  page,
}) => {
  await openApp(page, './index.html');
  const area = await source(page, 'A=(0,0)\nB=(4,0)\nM=midp');
  await area.press('Control+Space');
  await area.press('Tab');
  await expect(area).toHaveValue('A=(0,0)\nB=(4,0)\nM=midpoint(');
  await area.press('Control+z');
  await expect(area).toHaveValue('A=(0,0)\nB=(4,0)\nM=midp');
  await area.press('Control+Shift+z');
  await expect(area).toHaveValue('A=(0,0)\nB=(4,0)\nM=midpoint(');
  const input = page.getByLabel('Command', { exact: true });
  await input.fill('M=midp');
  await input.press('Tab');
  await expect(input).toHaveValue('M=midpoint(');
  await input.press('Control+z');
  await expect(input).toHaveValue('M=midp');
  await input.press('Control+Shift+z');
  await expect(input).toHaveValue('M=midpoint(');
});

// Delay frames, not typing: an old RAF selection reset must not run after the first new key.
async function delayCompletionFrames(page: Page) {
  await page.evaluate(() => {
    const callbacks: FrameRequestCallback[] = [];
    const original = window.requestAnimationFrame.bind(window);
    Object.defineProperty(window, '__flushCompletionFrames', {
      configurable: true,
      value: () => {
        window.requestAnimationFrame = original;
        for (const callback of callbacks) callback(performance.now());
      },
    });
    window.requestAnimationFrame = (callback) => {
      callbacks.push(callback);
      return callbacks.length;
    };
  });
}
async function flushCompletionFrames(page: Page) {
  await page.evaluate(() => {
    const flush = Reflect.get(window, '__flushCompletionFrames') as (() => void) | undefined;
    if (typeof flush !== 'function') throw new Error('Missing frame fixture');
    flush();
  });
}

test('immediate typing after keyboard or pointer completion never receives an old caret reset', async ({
  page,
}) => {
  await openApp(page, './index.html');
  for (let repeat = 0; repeat < 2; repeat++) {
    for (const pointer of [false, true]) {
      const prefix = 'ω_1=(0,0)\nB=(4,0)\nM=midp\n# suffix 🟢';
      const field = await source(page, prefix);
      await caret(field, prefix.indexOf('midp') + 4);
      await field.press('Control+Space');
      await delayCompletionFrames(page);
      if (pointer)
        await page
          .getByRole('option')
          .filter({ hasText: 'midpoint' })
          .dispatchEvent('pointerdown', { button: 0 });
      else await field.press('Tab');
      await page.keyboard.type('ω_1');
      await flushCompletionFrames(page);
      await page.keyboard.type(',B)');
      await expect(field).toHaveValue('ω_1=(0,0)\nB=(4,0)\nM=midpoint(ω_1,B)\n# suffix 🟢');

      const input = page.getByLabel('Command', { exact: true });
      await input.fill('M=midp # suffix');
      await caret(input, 6);
      await input.press('ArrowLeft');
      await input.press('ArrowRight');
      await expect(page.getByRole('listbox', { name: 'Completions', exact: true })).toContainText(
        'midpoint',
      );
      await delayCompletionFrames(page);
      if (pointer)
        await page
          .getByRole('listbox', { name: 'Completions', exact: true })
          .getByRole('option')
          .filter({ hasText: 'midpoint' })
          .dispatchEvent('mousedown', { button: 0 });
      else await input.press('Tab');
      await page.keyboard.type('ω_1');
      await flushCompletionFrames(page);
      await page.keyboard.type(',B)');
      await expect(input).toHaveValue('M=midpoint(ω_1,B) # suffix');
    }
  }
});

test('command separator conversion is one native text undo with safe invalid drafts', async ({
  page,
}) => {
  await openApp(page, './index.html?dev=1');
  await command(page, 'O=(9,9)');
  const field = await textArea(page);
  await field.press('Control+a');
  await page.keyboard.type('A=(0,0); B=(4,0)');
  await page.getByRole('button', { name: 'Convert command separators to lines' }).click();
  await expect(field).toHaveValue('A=(0,0)\nB=(4,0)');
  await expect(page.getByTestId('object-counts')).toContainText('2 drawn');
  await field.focus();
  await field.press('Control+z');
  await expect(field).toHaveValue('A=(0,0); B=(4,0)');
  await expect(page.getByRole('button', { name: 'Apply text', exact: true })).toBeDisabled();
  // The undone source is invalid file syntax: its pause must leave the last valid figure.
  await page.waitForTimeout(650);
  await expect(page.getByTestId('object-counts')).toContainText('2 drawn');
  await field.press('Control+Shift+z');
  await expect(field).toHaveValue('A=(0,0)\nB=(4,0)');
  await expect(page.getByTestId('object-counts')).toContainText('2 drawn');
});
