import { readFile } from 'node:fs/promises';
import { expect, test } from '@playwright/test';
import { openApp, textArea } from './helpers';
import { currentText } from './recovery-helpers';

test('a pending lesson saves with its notes and reopens intact, sharing omits them', async ({
  page,
}) => {
  const errors = await openApp(page, './index.html');
  const source = [
    '@version 1',
    '@view first [layers=main] [ask="QUESTIONONE"] [note="PRIVATEONE"]',
    '@view second [layers=main] [viewport=0,3,28] [frame=836,616] [ask=""] [note="PRIVATETWO"]',
    'P = (1, 2)',
    '',
  ].join('\n');
  const area = await textArea(page);
  await area.fill(source);
  await page.getByRole('button', { name: /^File: /u }).click();
  const save = page.getByRole('button', { name: 'Save / Download .geo', exact: true });
  await expect(save).toHaveAccessibleDescription(/private notes/u);
  const waiting = page.waitForEvent('download');
  await save.click();
  const saved = await readFile(await (await waiting).path());
  expect(saved.toString()).toBe(source);
  await expect.poll(() => currentText(page)).toBe(source);
  await page.reload();
  await expect(await textArea(page)).toHaveValue(source);
  await page.getByLabel('Open .geo file', { exact: true }).setInputFiles({
    name: 'lesson.geo',
    mimeType: 'text/plain',
    buffer: saved,
  });
  await page
    .getByRole('dialog', { name: 'Document files' })
    .getByRole('button', { name: 'Continue', exact: true })
    .click();
  await expect(await textArea(page)).toHaveValue(source);
  await page.getByRole('button', { name: 'Export', exact: true }).click();
  await page.getByRole('button', { name: 'Share .geo file', exact: true }).click();
  const share = page.getByRole('dialog', { name: 'Share .geo file' });
  await expect(share.getByLabel('Include private notes')).not.toBeChecked();
  const shared = page.waitForEvent('download');
  await share.getByRole('button', { name: 'Download .geo file' }).click();
  const plain = await readFile(await (await shared).path());
  expect(plain.toString()).toBe(
    source.replace(' [note="PRIVATEONE"]', '').replace(' [note="PRIVATETWO"]', ''),
  );
  expect(errors).toEqual([]);
});
