/**
 * ADR-0315: the palette's families keep one tab stop, show their active or last used tool, and
 * that tool is remembered and validated on read. ADR-0091: a notice closes itself after its time unless it is held,
 * sticky, an error or has diagnostics.
 */
import { afterEach, describe, expect, it, vi } from 'vitest';
import { renderToString } from 'react-dom/server';
import { createEditor } from '@geomira/editor/state';
import type { ToolId } from '@geomira/editor/tool-state';
import { emptyDocument } from '@geomira/kernel/document';
import { createRegistry } from '@geomira/kernel/registry';
import { AVAILABLE_FAMILIES } from '../src/available-tools';
import { NOTICE_MAX_MS, NOTICE_MS, NoticeTimer, noticeLife } from '../src/notice-life';
import type { Notice } from '../src/store';
import { EditorStore } from '../src/store';
import { recipeNotice } from '../src/tool-actions';
import { searchHits } from '../src/tool-search';
import { Palette } from '../src/ToolBar';
import { CardController } from '../src/tool-card';
import { withUsed } from '../src/workspace';
import { commitPendingName } from '../src/use-style-card';
import { MAX_USED, readWorkspace, toggled } from '../src/workspace-prefs';

afterEach(() => {
  vi.unstubAllGlobals();
});

function palette(used: Readonly<Record<string, string>> = {}, tool: ToolId = 'move') {
  const store = new EditorStore({ registry: createRegistry() }, () => undefined);
  const state = { ...createEditor(emptyDocument(), store.env), tool };
  return renderToString(<Palette store={store} state={state} used={used} />);
}

/** The tool a family's button shows, and whether it is pressed. */
function face(html: string, family: string) {
  const m = new RegExp(
    `data-family="${family}" data-tool="([a-z_0-9]+)" tabindex="-?[01]" aria-pressed="(true|false)"`,
    'u',
  ).exec(html);
  return [m?.[1], m?.[2]];
}

describe('the palette’s families (ADR-0315)', () => {
  it('a button shows its active tool, else the last one used, else the first', () => {
    expect(face(palette(), 'centers')).toEqual(['circumcenter', 'false']);
    expect(face(palette({ centers: 'incenter' }), 'centers')).toEqual(['incenter', 'false']);
    expect(face(palette({ centers: 'incenter' }, 'centroid'), 'centers')).toEqual([
      'centroid',
      'true',
    ]);
  });

  it('a stored tool of another family, or none, is ignored', () => {
    for (const id of ['line', 'no_such_tool', 'own'])
      expect(face(palette({ centers: id }), 'centers')[0]).toBe('circumcenter');
  });

  it('the buttons share one tab stop, whatever is shown', () => {
    for (const used of [{}, { circle: 'arc' }])
      expect(palette(used).match(/tabindex="0"/gu)).toHaveLength(1);
  });

  it('only a family of several tools has a menu', () => {
    const html = palette();
    const many = AVAILABLE_FAMILIES.filter((f) => f.tools.length > 1);
    expect(html.match(/aria-haspopup="menu" aria-expanded="false"/gu)).toHaveLength(many.length);
    expect(html.match(/class="menu-arrow"/gu)).toHaveLength(many.length);
    expect(AVAILABLE_FAMILIES.filter((f) => f.tools.length === 1).map((f) => f.id)).toEqual([
      'move',
      'midpoint',
      'foot',
    ]);
  });

  it('the last tools are read back validated: a table of strings, at most MAX_USED', () => {
    const read = (used: unknown) => {
      vi.stubGlobal('localStorage', { getItem: () => JSON.stringify({ used }) });
      return readWorkspace().used;
    };
    expect(read({ centers: 'incenter', line: 7, circle: null })).toEqual({ centers: 'incenter' });
    for (const bad of [null, 'incenter', ['incenter'], 3]) expect(read(bad)).toEqual({});
    const many = Object.fromEntries(
      Array.from({ length: MAX_USED + 4 }, (_, i) => [`f${String(i)}`, 'line']),
    );
    expect(Object.keys(read(many))).toHaveLength(MAX_USED);
  });

  it('remembers a tool under its family and keeps the table when nothing changes', () => {
    const used = { circle: 'arc' };
    expect(withUsed(used, 'incenter')).toEqual({ circle: 'arc', centers: 'incenter' });
    expect(withUsed(used, 'arc')).toBe(used);
    expect(withUsed(used, 'own')).toBe(used);
  });

  it('a toggle adds an id last or removes it; the oldest goes past the most', () => {
    expect(toggled([], 'maps', 3)).toEqual(['maps']);
    expect(toggled(['points', 'maps'], 'maps', 3)).toEqual(['points']);
    expect(toggled(['a', 'b', 'c'], 'd', 3)).toEqual(['b', 'c', 'd']);
  });

  it('what would keep a card opens the menu of a family’s button instead', () => {
    const shown: unknown[] = [];
    const timers: (() => void)[] = [];
    const card = new CardController(
      (f) => {
        timers.push(f);
        return () => undefined;
      },
      (c) => shown.push(c),
    );
    const opened: HTMLElement[] = [];
    const el = {} as unknown as HTMLElement;
    const h = card.bindMenu('circle', (from) => opened.push(from));
    const event = { currentTarget: el, preventDefault: () => undefined };
    h.onContextMenu(event as never);
    h.onKeyDown({ ...event, key: 'F10', shiftKey: true } as never);
    expect(opened).toEqual([el, el]);
    h.onPointerDown({ ...event, pointerType: 'touch', clientX: 0, clientY: 0 } as never);
    timers.at(-1)?.();
    expect(opened).toHaveLength(3);
    expect(card.takeClick()).toBe(true);
    expect(shown.every((c) => c === null)).toBe(true);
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
