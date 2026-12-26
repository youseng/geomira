import { describe, expect, it } from 'vitest';
import { parseText } from '@geomira/lang/parse-text';
import { printPortable } from '@geomira/lang/portable';
import { debugReport } from '../src/report';
import { decodeShare, encodeShare, encodeShareChecked } from '../src/share';
import { docOf, edit, editorOf, registry } from './helpers/editor';

const publicText = 'PUBLICQUESTION';
const first = 'PRIVATEFIRST';
const second = 'PRIVATESECOND';
const fixture = [
  '@version 1',
  `@view start [layers=main] [ask="${publicText}"] [note="${first}\\n\\"秘密\\""]`,
  `@view answer [layers=main] [viewport=1,2,34] [frame=902,555] [note="${second}"]`,
  'A = (1, 2)',
  '',
].join('\n');

function excludes(text: string, markers: readonly string[]) {
  const bytes = Buffer.from(text);
  for (const marker of markers) expect(bytes.includes(marker), marker).toBe(false);
}

describe('public output cannot carry view notes', () => {
  it.each([undefined, 'PUBLICWRITEUP'])(
    'checks both link bytes and decoded text with write-up %s',
    (writeUp) => {
      const geometry = docOf(fixture);
      const doc = writeUp === undefined ? geometry : { ...geometry, writeUp };
      const author = printPortable(doc);
      const offer = encodeShareChecked(doc);
      if (!offer.ok) throw new Error(offer.reason);
      for (const fragment of [encodeShare(doc), offer.fragment]) {
        excludes(fragment, [first, second]);
        const read = decodeShare(fragment, registry);
        if (!read.ok) throw new Error(read.reason);
        excludes(read.text, [first, second]);
        expect(read.doc.views.every((v) => !('note' in v))).toBe(true);
        expect(read.text).toContain(publicText);
        expect(read.doc.writeUp).toBe(writeUp);
        expect(read.doc.views[1]?.frame).toEqual({ width: 902, height: 555 });
      }
      expect(printPortable(doc)).toEqual(author);
      expect(author).toContain(first);
      expect(author).toContain(second);
    },
  );

  it('measures only the text being offered against link limits', () => {
    const doc = docOf(
      Array.from(
        { length: 26 },
        (_, i) => `@view v${String(i)} [layers=main] [note="${'x'.repeat(4000)}"]`,
      ).join('\n'),
    );
    expect(printPortable(doc).length).toBeGreaterThan(100_000);
    expect(encodeShareChecked(doc).ok).toBe(true);
  });

  it('redacts the debug document and historical inputs across deletion, undo and redo', () => {
    let s = editorOf('A = (2, 1)');
    const markers = [first, second, 'PRIVATETYPED', 'PRIVATEPATCH', 'PRIVATEADDED', 'PRIVATEOLD'];
    s = edit(s, { kind: 'replaceText', text: fixture + '# PRIVATEOLD\n' });
    // Undo below restores this version. Only a deleted comment is historical data.
    s = edit(s, { kind: 'replaceText', text: fixture + '# PUBLICCOMMENT\n' });
    s = edit(s, {
      kind: 'liveView',
      name: 'start',
      field: 'note',
      value: 'PRIVATETYPED',
      session: 'start',
    });
    s = edit(s, { kind: 'updateView', name: 'answer', patch: { note: 'PRIVATEPATCH' } });
    s = edit(s, {
      kind: 'addView',
      view: { name: 'extra', note: 'PRIVATEADDED', layerVisibility: {} },
    });
    s = edit(s, { kind: 'replaceText', text: 'A = (5, 0)' });
    const info = { appVersion: 'build', userAgent: 'agent' };
    const after = debugReport(s, info);
    expect(after).toContain('A = (5, 0)');
    expect(after).toContain('edits (last 6, oldest first)');
    for (const action of ['replaceText', 'liveView', 'updateView', 'addView'])
      expect(after).toContain(`"kind":"${action}"`);
    excludes(after, markers);
    s = edit(s, { kind: 'undo' });
    const report = debugReport(s, info);
    excludes(report, markers);
    expect(report).toContain(publicText);
    expect(report).toContain('# PUBLICCOMMENT');
    expect(s.doc.views[0]?.note).toBe('PRIVATETYPED');
    expect(s.doc.views[2]?.note).toBe('PRIVATEADDED');
    excludes(debugReport(edit(s, { kind: 'redo' }), info), markers);
  });

  it('uses a safe summary for unknown log payloads, even within a batch', () => {
    const state = editorOf('A = (0, 0)');
    const log = [{ kind: 'batch', edits: [{ kind: 'futureAction', source: fixture }] }];
    const report = debugReport({ ...state, log }, { appVersion: 'build', userAgent: 'agent' });
    excludes(report, [first, second]);
    expect(report).toContain('futureAction');
  });

  it('handles batch text, cached parses, view objects and patches even after all views are gone', () => {
    const parsed = parseText(fixture, registry);
    const state = edit(editorOf(''), {
      kind: 'batch',
      label: 'PRIVATELABEL',
      edits: [
        { kind: 'replaceText', text: fixture, parsed },
        { kind: 'updateView', name: 'start', patch: { note: 'PRIVATEPATCH' } },
        { kind: 'addView', view: { name: 'extra', note: 'PRIVATEADDED', layerVisibility: {} } },
      ],
    });
    const cleared = edit(state, { kind: 'undo' });
    expect(cleared.doc.views).toHaveLength(0);
    const report = debugReport(cleared, { appVersion: 'build', userAgent: 'agent' });
    excludes(report, [first, second, 'PRIVATEPATCH', 'PRIVATEADDED', 'PRIVATELABEL']);
    expect(report).toContain('"kind":"batch"');
    expect(report).not.toContain('"parsed"');
  });
});
