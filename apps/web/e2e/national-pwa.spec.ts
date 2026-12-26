import { rmSync } from 'node:fs';
import { expect, test } from '@playwright/test';
import { command, openApp, tab, text } from './helpers';
import { serve, offlineReady } from './pwa-site';

test('open a new national statement, typeset it and edit its diagram without a server', async ({
  page,
  context,
}) => {
  const site = await serve();
  try {
    const errors = await openApp(page, site.url);
    await offlineReady(page);
    await site.stop();
    await context.setOffline(true);
    const cold = await context.newPage();
    const next = await openApp(cold, site.url + '#examples/irantst-2016-p11');
    const dialog = cold.getByRole('dialog', { name: 'Examples' });
    await expect(dialog.getByRole('img', { name: 'Preview of Iran TST 2016 P11' })).toBeVisible();
    await dialog.getByRole('button', { name: 'Open example' }).click();
    await tab(cold, 'Write-up');
    const editor = cold.getByRole('textbox', { name: 'Write-up editor' });
    await expect(editor).toContainText('two unequal regular');
    await expect(editor.locator('math').first()).toBeVisible();
    await expect(cold.getByText(/2016 Team Selection Test.+problem 7/u)).toBeVisible();
    await expect(cold.locator('.writeup-paper')).toHaveAttribute('href', /776868664/u);
    await command(cold, 'Z = (7, 9)');
    const code = await text(cold);
    expect(code).toContain('polygon(');
    expect(code).toContain('Z = (7, 9)');
    expect([...errors, ...next]).toEqual([]);
  } finally {
    await site.stop();
    rmSync(site.dir, { recursive: true, force: true });
  }
});
