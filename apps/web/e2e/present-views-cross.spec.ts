/** Present acceptance 8, including the offline file. Compare the full Text panel before
 * and after every undo and redo. The editor tests additionally require object identity. */
import { expect, test, type Page } from '@playwright/test';
import { clickWorld, command, openApp, tab, text } from './helpers';

const button = (page: Page, name: string) => page.getByRole('button', { name, exact: true });
const field = (page: Page, name: string) => page.getByRole('textbox', { name, exact: true });
const show = (page: Page, name: string) => button(page, `Show view ${name}`);
const order = (script: string) =>
  script
    .split('\n')
    .filter((l) => l.startsWith('@view '))
    .map((l) => l.split(' ')[1]);

async function start(page: Page, ...lines: string[]) {
  const errors = await openApp(page, './index.html');
  for (const line of lines) await command(page, line);
  return { before: await text(page), errors };
}

async function change(page: Page, before: string, action: () => Promise<void>) {
  await tab(page, 'Layers');
  await action();
  const after = await text(page);
  expect(after).not.toBe(before);
  await button(page, 'Undo').click();
  expect(await text(page)).toBe(before);
  await button(page, 'Redo').click();
  expect(await text(page)).toBe(after);
  return after;
}

test('save, show, rename and delete each take one edit', async ({ page }) => {
  const { before, errors } = await start(
    page,
    '@layer answer',
    'A=(0,0)',
    'B=(1,0) [layers=answer]',
  );
  const saved = await change(page, before, async () => {
    await field(page, 'New view name').fill('first');
    await field(page, 'New view name').press('Enter');
  });
  expect(saved).toMatch(
    /^@view first \[layers=main,answer\] \[viewport=.+?\] \[frame=\d+,\d+\]$/mu,
  );
  await tab(page, 'Layers');
  await page.getByLabel('answer', { exact: true }).uncheck();
  const hidden = await text(page);
  const visible = await change(page, hidden, () => show(page, 'first').click());
  expect(visible).toContain('@viewport ');
  const renamed = await change(page, visible, async () => {
    await button(page, 'Rename view first').click();
    const name = field(page, 'New name of view first');
    await name.fill('start');
    await name.press('Enter');
  });
  expect(order(renamed)).toEqual(['start']);
  const deleted = await change(page, renamed, () => button(page, 'Delete view start').click());
  expect(order(deleted)).toEqual([]);
  expect(errors).toEqual([]);
});

test('each question or note focus session is one edit, including formulas and line breaks', async ({
  page,
}) => {
  const { before, errors } = await start(
    page,
    'A=(0,0)',
    '@view start [layers=main] [ask="Where?"]',
    '@view next [layers=main]',
  );
  const question = field(page, 'Question');
  const note = field(page, 'Private note');
  const asked = await change(page, before, async () => {
    await show(page, 'next').press('Enter');
    await expect(page.getByRole('switch', { name: 'Keep previous question' })).toBeChecked();
    await question.pressSequentially('Why $$x^2$$?');
    await question.press('Enter');
    await question.pressSequentially('Explain.');
    await expect(question).toHaveValue('Why $$x^2$$?\nExplain.');
    await expect(page.getByRole('switch', { name: 'Keep previous question' })).not.toBeChecked();
  });
  expect(asked).toContain('[ask="Why $$x^2$$?\\nExplain."]');
  const written = await change(page, asked, async () => {
    await show(page, 'next').click();
    await note.pressSequentially('Drag A.');
    await note.press('Enter');
    await note.pressSequentially('Wait.');
  });
  expect(written).toContain('[note="Drag A.\\nWait."]');
  const empty = await change(page, written, async () => {
    await show(page, 'next').click();
    await question.fill('');
  });
  expect(empty).toContain('[ask=""]');
  const inherited = await change(page, empty, async () => {
    await show(page, 'next').click();
    await page.getByRole('switch', { name: 'Keep previous question' }).check();
    await expect(show(page, 'next')).toContainText('Where?');
  });
  expect(inherited).toContain('@view next [layers=main] [note="Drag A.\\nWait."]');
  expect(errors).toEqual([]);
});

test('layer switches, framing and Duplicate survive an exact undo and redo', async ({ page }) => {
  const { before, errors } = await start(
    page,
    '@layer answer',
    'A=(0,0)',
    'B=(1,0) [layers=answer]',
    '@view first [layers=main,answer] [note="Read"]',
  );
  const switched = await change(page, before, async () => {
    await show(page, 'first').click();
    await page.getByRole('switch', { name: 'Show layer answer in view first' }).uncheck();
    await expect(page.getByLabel('answer', { exact: true })).not.toBeChecked();
  });
  expect(switched).toContain('@view first [layers=main,-answer] [note="Read"]');
  const framed = await change(page, switched, async () => {
    await show(page, 'first').click();
    await button(page, 'Zoom in').click();
    const frame = await page
      .getByLabel('Geometry canvas')
      .evaluate((c) => [c.clientWidth, c.clientHeight].join(','));
    await button(page, 'Use this framing').click();
    await expect(show(page, 'first')).toHaveAttribute('aria-expanded', 'true');
    expect(await text(page)).toContain(`[frame=${frame}]`);
  });
  const duplicated = await change(page, framed, async () => {
    await show(page, 'first').click();
    await button(page, 'Duplicate').click();
    await expect(show(page, 'view1')).toHaveAttribute('aria-expanded', 'true');
    await expect(field(page, 'Private note')).toHaveValue('Read');
  });
  expect(order(duplicated)).toEqual(['first', 'view1']);
  expect(duplicated.match(/\[note="Read"\]/gu)).toHaveLength(2);
  expect(errors).toEqual([]);
});

test('Ask first moves the question, preserves the two notes and selects the question before the reveal', async ({
  page,
}) => {
  const { before, errors } = await start(
    page,
    '@layer answer',
    'A=(0,0)',
    'B=(1,0) [layers=answer]',
    '@view start [layers=main,-answer] [viewport=1,0,49] [frame=500,300] [ask="Where?"] [note="Pause"]',
    '@view reveal [layers=main,answer] [ask="Why?"] [note="Read"]',
  );
  const asked = await change(page, before, async () => {
    await show(page, 'reveal').click();
    await button(page, 'Ask first').click();
    await expect(show(page, 'view1')).toHaveAttribute('aria-expanded', 'true');
    await expect(field(page, 'Private note')).toHaveValue('');
    await expect(field(page, 'Question')).toHaveValue('Why?');
    await expect(page.getByLabel('Geometry canvas')).toHaveAttribute('data-zoom', '49');
    await expect(page.getByLabel('answer', { exact: true })).not.toBeChecked();
    await expect(show(page, 'reveal')).toContainText('Why?');
  });
  expect(order(asked)).toEqual(['start', 'view1', 'reveal']);
  expect(asked).toContain(
    '@view view1 [layers=main,-answer] [viewport=1,0,49] [frame=500,300] [ask="Why?"]',
  );
  expect(asked).toContain('@view reveal [layers=main,answer] [note="Read"]');
  expect(asked.match(/\[note=/gu)).toHaveLength(2);
  expect(errors).toEqual([]);
});

test('pointer reorder and either arrow commit exactly once on equal drawings', async ({ page }) => {
  const { before, errors } = await start(
    page,
    'A=(0,0)',
    '@view a [layers=main] [ask="One?"]',
    '@view b [layers=main] [ask="Two?"]',
    '@view c [layers=main] [ask="Three?"]',
  );
  const dragged = await change(page, before, async () => {
    await show(page, 'a').dragTo(show(page, 'c'));
    await expect(show(page, 'a')).toHaveAttribute('aria-expanded', 'false');
  });
  expect(order(dragged)).toEqual(['b', 'c', 'a']);
  const raised = await change(page, dragged, () => button(page, 'Move view a up').press('Enter'));
  expect(order(raised)).toEqual(['b', 'a', 'c']);
  const lowered = await change(page, raised, () => button(page, 'Move view b down').press('Space'));
  expect(lowered).toBe(before);
  expect(errors).toEqual([]);
});

test('Show from view moves the selection together, then reuses a layer in a single edit', async ({
  page,
}) => {
  const { before, errors } = await start(
    page,
    'A=(0,0)',
    'B=(2,0)',
    'C=(-3,0)',
    '@view start [layers=main]',
    '@view more [layers=main]',
    '@view end [layers=main]',
  );
  const reveal = page.getByRole('combobox', { name: 'Show from view…', exact: true });
  const first = await change(page, before, async () => {
    await clickWorld(page, 0, 0);
    await page.keyboard.down('Shift');
    await clickWorld(page, -3, 0);
    await page.keyboard.up('Shift');
    await expect(page.getByRole('toolbar', { name: 'Selection' })).toContainText('A, C');
    await reveal.selectOption('more');
  });
  expect(first).toContain('@view start [layers=main,-layer1]');
  expect(first).toContain('@view more [layers=main,layer1]');
  expect(first).toContain('@view end [layers=main,layer1]');
  expect(first).toContain('A = (0, 0) [layers=layer1]');
  expect(first).toContain('C = (-3, 0) [layers=layer1]');
  const next = await change(page, first, async () => {
    await clickWorld(page, 2, 0);
    await reveal.selectOption('more');
  });
  expect(next).toContain('B = (2, 0) [layers=layer1]');
  expect(next).not.toContain('layer2');
  expect(errors).toEqual([]);
});
