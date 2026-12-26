import { readFile } from 'node:fs/promises';
import { expect, test, type Locator, type Page } from '@playwright/test';
import { pngChunks, pngFigureText } from '@geomira/export/png';
import { createRegistry } from '@geomira/kernel/registry';
import { parsePortable, printPortable } from '@geomira/lang/portable';
import { decodeShare, encodeShare, encodeShareChecked } from '@geomira/editor/share';
import type { RecoveryState, Revision } from '@geomira/editor/persistence';
import { openApp, textArea } from './helpers';
import { currentText, readRecovery } from './recovery-helpers';

const registry = createRegistry();
const privateMarkers = ['PRIVATEFIRST', 'PRIVATESECOND'];
const lesson = [
  '@version 2',
  '@writeup "PUBLICWRITING"',
  '@title "Lesson"',
  '@view start [layers=main] [ask="PUBLICQUESTION"] [note="PRIVATEFIRST\\n\\"秘密\\""]',
  '@view reveal [layers=main] [viewport=1,2,34] [frame=902,555] [ask=""] [note="PRIVATESECOND"]',
  'A = (1, 2) [label="PUBLICPOINT"]',
  'B = (3, 0)',
  's = segment(A, B)',
  'claim equal(A, A)',
  'assume greater(dist(A,B),0)',
  '@stroke "#334455" 3 0 0 1 1',
  '',
].join('\n');

function noSecrets(data: Buffer | string, markers = privateMarkers) {
  const bytes = typeof data === 'string' ? Buffer.from(data) : data;
  for (const marker of markers) expect(bytes.includes(marker), marker).toBe(false);
}

function parse(text: string) {
  const { doc, diagnostics } = parsePortable(text, registry);
  expect(diagnostics.filter((d) => d.severity === 'error')).toEqual([]);
  return doc;
}

function checkGeo(data: Buffer | string, notes: boolean, writing: boolean) {
  const bytes = typeof data === 'string' ? Buffer.from(data) : data;
  for (const marker of privateMarkers) expect(bytes.includes(marker), marker).toBe(notes);
  expect(bytes.includes('PUBLICQUESTION')).toBe(true);
  expect(bytes.includes('PUBLICWRITING')).toBe(writing);
  const doc = parse(bytes.toString());
  expect(doc.views.map((v) => v.name)).toEqual(['start', 'reveal']);
  expect(doc.views.map((v) => v.ask)).toEqual(['PUBLICQUESTION', '']);
  expect(doc.views.map((v) => v.note)).toEqual(
    notes ? ['PRIVATEFIRST\n"秘密"', 'PRIVATESECOND'] : [undefined, undefined],
  );
  expect(doc.views[1]?.frame).toEqual({ width: 902, height: 555 });
  expect(doc.views[1]?.viewport).toEqual({ cx: 1, cy: 2, zoom: 34 });
  expect(doc.claims).toHaveLength(1);
  expect(doc.assumptions).toHaveLength(1);
  expect(doc.strokes).toHaveLength(1);
  return doc;
}

async function download(page: Page, trigger: Locator) {
  const waiting = page.waitForEvent('download');
  await trigger.click();
  return readFile(await (await waiting).path());
}

async function load(page: Page, content: Buffer = Buffer.from(lesson)) {
  await page.getByLabel('Open .geo file', { exact: true }).setInputFiles({
    name: 'lesson.geo',
    mimeType: 'text/plain',
    buffer: content,
  });
  const dialog = page.getByRole('dialog', { name: 'Document files' });
  await dialog.getByRole('button', { name: 'Continue', exact: true }).click();
  await expect(dialog).toHaveCount(0);
  await expect.poll(() => currentText(page)).toBe(printPortable(parse(content.toString())));
}

async function output(page: Page, name: string) {
  await page.getByRole('button', { name: 'Export', exact: true }).click();
  await page.getByRole('button', { name, exact: true }).click();
}

test('shared .geo opts in independently to notes and write-up, once per opening', async ({
  page,
}) => {
  await openApp(page, './index.html');
  await load(page);
  await output(page, 'Share .geo file');
  const dialog = page.getByRole('dialog', { name: 'Share .geo file' });
  const shared = () => download(page, dialog.getByRole('button', { name: 'Download .geo file' }));
  const plain = await shared();
  checkGeo(plain, false, false);
  const notes = dialog.getByLabel('Include private notes');
  const writing = dialog.getByLabel('Include write-up');
  await expect(notes).not.toBeChecked();
  await writing.check();
  checkGeo(await shared(), false, true);
  await notes.check();
  checkGeo(await shared(), true, true);
  await writing.uncheck();
  checkGeo(await shared(), true, false);
  await page.keyboard.press('Escape');
  await page.getByRole('button', { name: 'Share', exact: true }).click();
  await expect(notes).not.toBeChecked();
  checkGeo(await shared(), false, false);
  await page.keyboard.press('Escape');
  checkGeo((await currentText(page)) ?? '', true, true);
  await load(page, plain);
  await output(page, 'Share .geo file');
  await expect(notes).toHaveCount(0);
  await expect(writing).toHaveCount(0);
});

test('PNG metadata, both link encoders, SVG, TikZ and Asymptote omit all notes', async ({
  page,
}) => {
  await openApp(page, './index.html');
  await load(page);
  const doc = checkGeo((await currentText(page)) ?? '', true, true);
  await output(page, 'PNG');
  const dialog = page.getByRole('dialog', { name: 'Export' });
  const bytes = () => download(page, dialog.getByRole('button', { name: /^Download /u }));
  const png = await bytes();
  noSecrets(png);
  const chunks = pngChunks(png);
  expect(chunks?.filter((c) => c.type === 'iTXt' && c.crcOk)).toHaveLength(1);
  checkGeo(pngFigureText(png) ?? '', false, false);
  for (const format of ['SVG', 'TikZ', 'Asymptote']) {
    await dialog.getByRole('radiogroup', { name: 'Format' }).getByLabel(format).check();
    const data = await bytes();
    noSecrets(data);
    expect(data.toString()).toBe(await dialog.getByLabel('Export content').inputValue());
    expect(data.toString()).toContain('PUBLICPOINT');
  }
  await page.keyboard.press('Escape');
  const offer = encodeShareChecked(doc);
  if (!offer.ok) throw new Error(offer.reason);
  for (const fragment of [offer.fragment, encodeShare(doc)]) {
    noSecrets(fragment);
    const result = decodeShare(fragment, registry);
    if (!result.ok) throw new Error(result.reason);
    checkGeo(result.text, false, true);
    await page.goto('./index.html' + fragment);
    const source = await textArea(page);
    await expect(source).toHaveValue(/PUBLICQUESTION/u);
    noSecrets(await source.inputValue());
  }
});

test('handout preview, print sheets and actual PDF contain no notes', async ({ page }, info) => {
  await openApp(page, './index.html');
  await load(page);
  await output(page, 'PDF handout…');
  const pages = page.getByRole('dialog', { name: 'PDF handout' }).locator('.pdf-pages');
  await expect(pages).toHaveAttribute('data-ready', 'true');
  noSecrets(await pages.innerHTML());
  const sheets = await page.evaluate(() => {
    window.dispatchEvent(new Event('beforeprint'));
    const html = document.getElementById('pdf-print')?.outerHTML;
    window.dispatchEvent(new Event('afterprint'));
    return html;
  });
  expect(sheets).toContain('PUBLICWRITING');
  noSecrets(sheets ?? '');
  const pdf = await page.pdf({ path: info.outputPath('handout.pdf'), preferCSSPageSize: true });
  expect(pdf.subarray(0, 5).toString()).toBe('%PDF-');
  noSecrets(pdf);
});

test('debug report omits current and deleted notes, including earlier source edits', async ({
  page,
}) => {
  await openApp(page, './index.html');
  await load(page);
  const area = await textArea(page);
  await area.fill((await area.inputValue()).replace('PRIVATEFIRST', 'PRIVATEPAST'));
  await area.press('ControlOrMeta+Enter');
  await expect.poll(() => currentText(page)).toContain('PRIVATEPAST');
  await area.fill((await area.inputValue()).replace('PRIVATEPAST', 'PRIVATEPRESENT'));
  await area.press('ControlOrMeta+Enter');
  await expect.poll(() => currentText(page)).toContain('PRIVATEPRESENT');
  await page.getByRole('button', { name: 'More actions', exact: true }).click();
  await page.getByRole('button', { name: 'Debug report' }).click();
  const report = await page.getByLabel('Debug report content').inputValue();
  expect(report).toContain('PUBLICQUESTION');
  expect(report).toContain('replaceText');
  noSecrets(report, [...privateMarkers, 'PRIVATEPAST', 'PRIVATEPRESENT']);
});

test('author saves, recovery, reopen, Save As, reload and offline open preserve every field', async ({
  page,
  context,
}) => {
  const errors = await openApp(page, './index.html');
  await load(page);
  const file = page.getByRole('button', { name: /^File: /u });
  await file.click();
  const menu = page.getByRole('group', { name: 'File menu' });
  await expect(menu).toContainText(/private notes/u);
  const saved = await download(page, menu.getByRole('button', { name: 'Save / Download .geo' }));
  checkGeo(saved, true, true);
  await load(page, saved);
  await file.click();
  await menu.getByRole('button', { name: 'Save As / Duplicate' }).click();
  const dialog = page.getByRole('dialog', { name: 'Document files' });
  await dialog.getByLabel('Document name').fill('Second copy');
  const copy = await download(page, dialog.getByRole('button', { name: 'Continue', exact: true }));
  expect(checkGeo(copy, true, true).meta.title).toBe('Second copy');
  await expect.poll(() => currentText(page)).toBe(copy.toString());
  await page.reload();
  await expect(await textArea(page)).toHaveValue(/@title "Second copy"/u);
  await page.getByRole('button', { name: 'Recovery versions' }).click();
  const backup = await download(page, page.getByRole('button', { name: 'Download .geo backup' }));
  expect(backup.equals(copy)).toBe(true);
  await context.setOffline(true);
  const folder = process.env['GEOMIRA_ENGINE_E2E'] === '1' ? 'dist-single-claims' : 'dist-single';
  // Use only the offline build bytes, on a separate origin with no recovery state or network.
  const local = 'http://127.0.0.1/geomira.html';
  const body = await readFile(new URL(`../${folder}/index.html`, import.meta.url));
  await page.route(local, (route) => route.fulfill({ body, contentType: 'text/html' }));
  await openApp(page, local);
  expect(await page.evaluate(() => navigator.onLine)).toBe(false);
  await load(page, copy);
  await file.click();
  const offline = await download(page, menu.getByRole('button', { name: 'Save / Download .geo' }));
  expect(offline.equals(copy)).toBe(true);
  expect(errors).toEqual([]);
});

test('a draft backup warns it can include notes independently of the shared figure', async ({
  page,
}) => {
  await openApp(page, './index.html');
  const area = await textArea(page);
  const draft = '@view intro [layers=main] [note="PRIVATEDRAFT"]\nA=(';
  await area.fill(draft);
  await output(page, 'Share .geo file');
  const dialog = page.getByRole('dialog', { name: 'Share .geo file' });
  await expect(dialog).toContainText(/draft[^.]*private notes/iu);
  await expect(dialog.getByLabel('Include private notes')).toHaveCount(0);
  noSecrets(await download(page, dialog.getByRole('button', { name: 'Download .geo file' })), [
    'PRIVATEDRAFT',
  ]);
  expect(
    (await download(page, dialog.getByRole('button', { name: 'Download draft text' }))).toString(),
  ).toBe(draft);
});

async function damageView(page: Page) {
  const stored = await readRecovery(page);
  const head = stored.revisions.find((r) => r.id === stored.currentId);
  if (!head) throw new Error('No saved lesson');
  const fresh = head.text.replace(/^@view start.*\n/mu, '');
  const raw = head.text.replace('[layers=main]', '[layers=missing]');
  const damaged = { ...head, text: '\uFEFF' + raw.replaceAll('\n', '\r\n') };
  const other: Revision = {
    ...head,
    text: fresh,
    id: 'same-content',
    documentId: 'other',
    baseId: null,
  };
  const state: RecoveryState = { ...stored, revisions: [other, damaged] };
  await page.evaluate(
    (data) =>
      new Promise<void>((resolve, reject) => {
        const req = indexedDB.open('geomira.recovery.v2', 1);
        req.onerror = () => {
          reject(req.error ?? new Error('open failed'));
        };
        req.onsuccess = () => {
          const db = req.result;
          const tx = db.transaction('recovery', 'readwrite');
          tx.objectStore('recovery').put(data, 'state');
          tx.oncomplete = () => {
            db.close();
            resolve();
          };
          tx.onabort = () => {
            db.close();
            reject(tx.error ?? new Error('write failed'));
          };
        };
      }),
    state,
  );
  return { damaged, other };
}

// Run native input and Ctrl+Enter in the browser so the trace needn't capture 600 full DOMs.
// Read the committed head from a second connection after each edit. Never batch the saves.
async function commitEdits(area: Locator, count: number) {
  await area.focus();
  const edits = await area.evaluate(async (field: HTMLTextAreaElement, times: number) => {
    const descriptor = Object.getOwnPropertyDescriptor(HTMLTextAreaElement.prototype, 'value');
    if (descriptor?.set === undefined) throw new Error('Missing the native textarea value setter');
    const db = await new Promise<IDBDatabase>((resolve, reject) => {
      const req = indexedDB.open('geomira.recovery.v2', 1);
      req.onerror = () => {
        reject(req.error ?? new Error('open failed'));
      };
      req.onsuccess = () => {
        resolve(req.result);
      };
    });
    const head = () =>
      new Promise<Revision | undefined>((resolve, reject) => {
        const req = db.transaction('recovery').objectStore('recovery').get('state');
        req.onerror = () => {
          reject(req.error ?? new Error('read failed'));
        };
        req.onsuccess = () => {
          const state = req.result as RecoveryState;
          resolve(state.revisions.find((r) => r.id === state.currentId));
        };
      });
    const revisions = new Set<string>();
    try {
      for (let i = 1; i <= times; i++) {
        const point = `A = (${String(i + 3)}, 1)`;
        const text = `@version 1\n${point}\n`;
        descriptor.set.call(field, text);
        field.dispatchEvent(new InputEvent('input', { bubbles: true, data: text }));
        field.dispatchEvent(
          new KeyboardEvent('keydown', {
            key: 'Enter',
            ctrlKey: true,
            bubbles: true,
            cancelable: true,
          }),
        );
        let saved = await head();
        const start = performance.now();
        // The portable revision also includes the write-up, outside this textarea.
        while (saved === undefined || !saved.text.includes(point)) {
          if (performance.now() - start > 5000) throw new Error('Missed save ' + String(i));
          await new Promise(requestAnimationFrame);
          saved = await head();
        }
        revisions.add(saved.id);
      }
      return revisions.size;
    } finally {
      db.close();
    }
  }, count);
  expect(edits).toBe(count);
}

test('a damaged view leaves both original revisions downloadable after 200 committed edits and reload', async ({
  page,
}) => {
  test.setTimeout(120_000);
  await openApp(page, './index.html');
  await load(page);
  const { damaged, other } = await damageView(page);
  await page.reload();
  const notice = page.getByRole('status').filter({ hasText: 'Some lines had errors' });
  await expect(notice).toContainText(/start \(line 4\)/u);
  const original = (where: Locator) =>
    download(page, where.getByRole('button', { name: 'Download original text' }));
  expect((await original(notice)).equals(Buffer.from(damaged.text))).toBe(true);
  await notice.getByRole('button', { name: 'Dismiss' }).click();
  const area = await textArea(page);
  await expect(area).toHaveValue(/@view reveal/u);
  await expect(area).not.toHaveValue(/@view start/u);
  await expect.poll(() => currentText(page)).toBe(other.text);
  await commitEdits(area, 200);
  await page.reload();
  await expect(await textArea(page)).toHaveValue(/A = \(203, 1\)/u);
  const after = await readRecovery(page);
  expect(after.revisions).toContainEqual(damaged);
  expect(after.revisions).toContainEqual(other);
  const latest = after.revisions.find((r) => r.id === after.currentId);
  expect(latest?.documentId).not.toBe(damaged.documentId);
  expect(latest?.documentId).not.toBe(other.documentId);
  await page.getByRole('button', { name: 'Recovery versions' }).click();
  const panel = page.getByRole('region', { name: 'Recovery versions' });
  expect((await original(panel)).equals(Buffer.from(damaged.text))).toBe(true);
  const unrelated = panel.getByRole('listitem').filter({ hasText: 'revision same-content' });
  const file = await download(
    page,
    unrelated.getByRole('button', { name: 'Download this version' }),
  );
  expect(file.equals(Buffer.from(other.text))).toBe(true);
});

test('an invalid incoming link reports both problems when local recovery also omits a view', async ({
  page,
}) => {
  await openApp(page, './index.html');
  await load(page);
  const { damaged } = await damageView(page);
  await page.goto('./index.html?restart#s=not*a*link');
  const error = page.getByRole('status').filter({ hasText: 'The link could not be opened' });
  await expect(error).toContainText('start (line 4)');
  const raw = await download(page, error.getByRole('button', { name: 'Download original text' }));
  expect(raw.equals(Buffer.from(damaged.text))).toBe(true);
});
