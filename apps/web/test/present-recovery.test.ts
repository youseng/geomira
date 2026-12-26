import { describe, expect, it } from 'vitest';
import type { Revision } from '@geomira/editor/persistence';
import { printPortable } from '@geomira/lang/portable';
import { EditorStore } from '../src/store';
import { registry } from './helpers';
import { MemoryRevisions } from './memory-revisions';

const good = '@version 1\nA = (0, 0)\n';
const broken = '\uFEFF@version 1\r\n@view lost [layers=missing] [note="PRIVATE"]\r\nA = (0, 0)\r\n';

function revision(id: string, documentId: string, text: string): Revision {
  return { id, documentId, sessionId: 'prior', baseId: null, text, savedAt: 1, source: 'edit' };
}

function seeded(current: Revision, ...other: Revision[]): MemoryRevisions {
  const storage = new MemoryRevisions();
  storage.state = {
    ...storage.state,
    currentId: current.id,
    migrated: true,
    revisions: [current, ...other],
  };
  return storage;
}

function editor(storage: MemoryRevisions) {
  return new EditorStore(
    { registry },
    (message) => {
      throw new Error(message);
    },
    storage,
  );
}

async function startup(storage: MemoryRevisions) {
  const store = editor(storage);
  const raw = await store.autosave.initialize();
  if (raw === null) throw new Error('expected a startup revision');
  store.openText(raw, 'autosave');
  return store;
}

describe('opening the selected recovery revision', () => {
  it('keeps the selected identity even if a different document has identical valid content', async () => {
    const a = revision('first', 'original', good);
    const b = revision('second', 'other', good);
    const storage = seeded(a, b);
    const store = editor(storage);
    const raw = await store.autosave.initialize();
    // Another tab advances the current pointer before this tab opens its selected revision.
    storage.state = { ...storage.state, currentId: b.id };
    await store.autosave.refresh();
    store.openText(raw ?? '', 'autosave');
    expect(store.autosave.getStatus()).toMatchObject({
      documentId: a.documentId,
      revisionId: a.id,
    });
    expect(store.current().doc.objects[0]?.name).toBe('A');
    store.command('B = (1, 0)');
    expect(await store.autosave.flush()).toBe(true);
    expect(storage.state.revisions.at(-1)).toMatchObject({
      documentId: a.documentId,
      baseId: a.id,
    });
  });

  it('binds the raw revision before formatting and restores by the committed revision id', async () => {
    const a = revision('first', 'original', '@version 1\nA=(0,0)\n');
    const b = revision('second', 'other', good);
    const storage = seeded(a, b);
    const store = await startup(storage);
    expect(printPortable(store.document())).toBe(good);
    expect(store.autosave.getStatus()).toMatchObject({
      documentId: a.documentId,
      revisionId: a.id,
    });
    expect(await store.restoreRevision(b.id)).toBe(true);
    expect(store.autosave.getStatus()).toMatchObject({
      documentId: b.documentId,
      revisionId: storage.state.currentId,
    });
    expect(storage.state.revisions.at(-1)).toMatchObject({ restoredFrom: b.id });
    expect(await store.restoreRevision(a.id)).toBe(true);
    expect(store.autosave.getStatus()).toMatchObject({
      documentId: a.documentId,
      revisionId: storage.state.currentId,
    });
    expect(storage.state.revisions.at(-1)).toMatchObject({ restoredFrom: a.id });
  });

  it('names only omitted views and reports their lines even when a name cannot be read', async () => {
    const raw = [
      '@version 2',
      '@writeup "WRITING"',
      '@view kept [layers=main] [ask="PUBLIC"] [note="FIRST"]',
      '@view lost [layers=bad,bad2] [note="SECOND"]',
      '@view [layers=main]',
      '@view 未 [layers=main]',
      '@view last [note="unterminated',
      'B = unknown(A)',
    ].join('\n');
    const store = await startup(seeded(revision('damaged', 'author', raw)));
    const notice = store.getSnapshot().notice;
    expect(notice?.text).toMatch(/lost \(line 4\).*line 5.*line 6.*last \(line 7\)/u);
    expect(notice?.text.match(/lost/gu)).toHaveLength(1);
    expect(notice?.text).not.toMatch(/kept|FIRST|SECOND|unterminated|line 8/u);
    expect(notice?.originalText).toBe(raw);
    expect(store.document().writeUp).toBe('WRITING');
    expect(store.document().views).toMatchObject([{ name: 'kept', ask: 'PUBLIC', note: 'FIRST' }]);
  });

  it.each([true, false])(
    'retains the original and every unrelated figure through 200 saves and restart (collision %s)',
    async (collision) => {
      const damaged = revision('damaged', 'original', broken);
      const unrelated = revision(
        'elsewhere',
        'unrelated',
        collision ? good : good + 'B = (0, 1)\n',
      );
      const storage = seeded(damaged, unrelated);
      const store = await startup(storage);
      const { documentId, revisionId } = store.autosave.getStatus();
      expect(printPortable(store.document())).toBe(good);
      for (let i = 1; i <= 200; i++) {
        const text = `@version 1\nA = (${String(i)}, 0)\n`;
        expect(store.apply({ kind: 'replaceText', text }).ok).toBe(true);
        expect(await store.autosave.flush()).toBe(true);
        if (i === 1) expect.soft(storage.state.revisions.at(-1)?.baseId).toBeNull();
      }
      const restarted = await startup(storage);
      expect(printPortable(restarted.document())).toBe('@version 1\nA = (200, 0)\n');
      expect(restarted.autosave.getStatus().documentId).toBe(documentId);
      expect(storage.state.revisions).toContainEqual(damaged);
      expect(storage.state.revisions).toContainEqual(unrelated);
      expect([damaged.documentId, unrelated.documentId]).not.toContain(documentId);
      expect(revisionId).toBeNull();
      expect(storage.state.conflicts).toEqual([]);
    },
  );
});
