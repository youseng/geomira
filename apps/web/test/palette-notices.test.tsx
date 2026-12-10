/**
 * ADR-0091: the palette's groups fold to their heading and keep one tab stop; folded groups are
 * remembered and validated on read; a notice closes itself after its time unless it is held,
 * sticky, an error or has diagnostics.
 */
import { afterEach, describe, expect, it, vi } from 'vitest';
import { renderToString } from 'react-dom/server';
import { createEditor } from '@geomira/editor/state';
import { emptyDocument } from '@geomira/kernel/document';
import { createRegistry } from '@geomira/kernel/registry';
import { AVAILABLE_GROUPS } from '../src/available-tools';
import { NOTICE_MAX_MS, NOTICE_MS, NoticeTimer, noticeLife } from '../src/notice-life';
import type { Notice } from '../src/store';
import { EditorStore } from '../src/store';
import { recipeNotice } from '../src/tool-actions';
import { searchHits } from '../src/tool-search';
import { Palette } from '../src/ToolBar';
import { commitPendingName } from '../src/use-style-card';
import { MAX_FOLDED, readWorkspace, toggled } from '../src/workspace-prefs';

afterEach(() => {
  vi.unstubAllGlobals();
});

function palette(folded: readonly string[]) {
  const store = new EditorStore({ registry: createRegistry() }, () => undefined);
  const state = createEditor(emptyDocument(), store.env);
  return renderToString(
    <Palette store={store} state={state} folded={folded} onFold={() => undefined} />,
  );
}

/** The html of one group, from its opening tag to the next group's. */
function groupHtml(html: string, label: string): string {
  const start = html.indexOf(`role="group" aria-label="${label}"`);
  const next = html.indexOf('role="group"', start + 1);
  return html.slice(start, next < 0 ? undefined : next);
}

describe('folding palette groups', () => {
  it('a folded group shows its heading and only its active tool', () => {
    const html = palette(['points', 'lines']);
    const points = groupHtml(html, 'Points');
    expect(points).toContain('data-fold="points" aria-expanded="false"');
    expect(points).toContain('data-tool="move"');
    expect(points).not.toContain('data-tool="point"');
    expect(groupHtml(html, 'Lines')).not.toContain('data-tool=');
    const triangle = groupHtml(html, 'Triangle');
    expect(triangle).toContain('data-fold="triangle" aria-expanded="true"');
    expect(triangle.match(/data-tool=/gu)).toHaveLength(16);
  });

  it('headings and tools share one tab stop, whatever is folded', () => {
    for (const folded of [[], ['points'], AVAILABLE_GROUPS.map((g) => g.id)])
      expect(palette(folded).match(/tabindex="0"/gu), folded.join()).toHaveLength(1);
  });

  it('every group heading is a fold button named by the group', () => {
    const html = palette([]);
    for (const g of AVAILABLE_GROUPS)
      expect(html).toMatch(new RegExp(`data-fold="${g.id}"[^>]*>${g.label}</button>`, 'u'));
  });

  it('a toggle adds a group last or removes it; the oldest goes past the most', () => {
    expect(toggled([], 'maps', 3)).toEqual(['maps']);
    expect(toggled(['points', 'maps'], 'maps', 3)).toEqual(['points']);
    expect(toggled(['a', 'b', 'c'], 'd', 3)).toEqual(['b', 'c', 'd']);
  });

  it('folded groups are read back validated: strings only, once each, at most MAX_FOLDED', () => {
    const many = Array.from({ length: MAX_FOLDED + 4 }, (_, i) => `g${String(i)}`);
    vi.stubGlobal('localStorage', {
      getItem: () => JSON.stringify({ folded: ['maps', 7, 'maps', null, ...many] }),
    });
    const folded = readWorkspace().folded;
    expect(folded[0]).toBe('maps');
    expect(folded).toHaveLength(MAX_FOLDED);
    expect(new Set(folded).size).toBe(folded.length);
    vi.stubGlobal('localStorage', { getItem: () => JSON.stringify({ folded: 'maps' }) });
    expect(readWorkspace().folded).toEqual([]);
  });
});

describe('how long a notice stays', () => {
  const refusal = (text: string): Notice => ({ tone: 'refusal', text });

  it('a short refusal or information closes after NOTICE_MS, a longer text later, at most 8 s', () => {
    expect(NOTICE_MS).toBe(3000);
    expect(noticeLife(refusal('first vertex: pick a point'))).toBe(NOTICE_MS);
    expect(noticeLife({ tone: 'info', text: 'x'.repeat(80) })).toBe(NOTICE_MS);
    expect(noticeLife({ tone: 'info', text: 'x'.repeat(81) })).toBe(NOTICE_MS + 1000);
    expect(noticeLife(refusal('x'.repeat(200)))).toBe(NOTICE_MS + 3000);
    expect(noticeLife(refusal('x'.repeat(5000)))).toBe(NOTICE_MAX_MS);
  });

  it('an error, a notice with diagnostics or a sticky one stays until closed', () => {
    expect(noticeLife({ tone: 'error', text: 'Saving failed.' })).toBeNull();
    const diagnostics = [
      {
        ...{ line: 2, column: 5, endColumn: 6, severity: 'error' as const },
        ...{ message: 'unknown name', hint: 'Define it.' },
      },
    ];
    expect(noticeLife({ ...refusal('Text not applied'), diagnostics })).toBeNull();
    expect(noticeLife({ ...refusal('kept'), sticky: true })).toBeNull();
  });

  it("a recipe's steps and a property card's name refusal are sticky", () => {
    const hit = searchHits('median').find((h) => h.kind === 'recipe');
    if (hit?.kind !== 'recipe') throw new Error('no median recipe');
    expect(noticeLife(recipeNotice(hit.recipe))).toBeNull();
    const store = new EditorStore({ registry: createRegistry() }, () => undefined);
    store.openText('@version 1\nA = (0, 0)\nC = (1, 3)\n', 'new');
    const c = store.current().doc.objects.find((o) => o.name === 'C');
    if (c === undefined) throw new Error('no C');
    const anchor = { left: 0, top: 0, right: 1, bottom: 1 };
    commitPendingName(store, { id: c.id, anchor, draft: c.style, name: 'A' });
    const notice = store.getSnapshot().notice;
    expect(notice?.text).toMatch(/was not applied/u);
    expect(notice === null ? 0 : noticeLife(notice)).toBeNull();
  });
});

describe('the notice timer', () => {
  function timer() {
    const pending: { f: () => void; ms: number; live: boolean }[] = [];
    let closed = 0;
    const t = new NoticeTimer(
      (f, ms) => {
        const entry = { f, ms, live: true };
        pending.push(entry);
        return () => {
          entry.live = false;
        };
      },
      () => {
        closed++;
      },
    );
    const live = () => pending.filter((p) => p.live);
    const fire = () => {
      for (const p of live()) {
        p.live = false;
        p.f();
      }
    };
    return { t, live, fire, closed: () => closed };
  }

  it('closes the notice when its time is up', () => {
    const { t, live, fire, closed } = timer();
    t.show(3000);
    expect(live().map((p) => p.ms)).toEqual([3000]);
    fire();
    expect(closed()).toBe(1);
  });

  it('a notice that stays until closed is never closed by time', () => {
    const { t, live } = timer();
    t.show(null);
    expect(live()).toEqual([]);
  });

  it('pointer or focus holds it; it gets its full time again once both have left', () => {
    const { t, live, fire, closed } = timer();
    t.show(3000);
    t.hold('pointer');
    t.hold('focus');
    expect(live()).toEqual([]);
    t.release('pointer');
    expect(live()).toEqual([]);
    t.release('focus');
    expect(live().map((p) => p.ms)).toEqual([3000]);
    fire();
    expect(closed()).toBe(1);
  });

  it('a new notice restarts the time; stop leaves nothing pending', () => {
    const { t, live, closed } = timer();
    t.show(3000);
    t.show(5000);
    expect(live().map((p) => p.ms)).toEqual([5000]);
    t.stop();
    expect(live()).toEqual([]);
    expect(closed()).toBe(0);
  });
});
