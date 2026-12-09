/**
 * ADR-0089: finding tools. The quick bar's items and preferences, the tool card's rules, the
 * text of its picks and of a recipe, the rings of pick guidance, and icons that tell every
 * tool apart.
 */
import { afterEach, describe, expect, it, vi } from 'vitest';
import { renderToString } from 'react-dom/server';
import { layout } from '@geomira/scene/display';
import { createEditor } from '@geomira/editor/state';
import type { ToolId } from '@geomira/editor/tool-state';
import { TOOLS, toolUI, type ToolUI } from '@geomira/editor/tools';
import { emptyDocument } from '@geomira/kernel/document';
import { createRegistry } from '@geomira/kernel/registry';
import { EXAMPLES } from '../src/examples';
import { loadFigure, viewportFor } from '../src/figure';
import { ToolIcon } from '../src/icons';
import { QuickBar } from '../src/QuickBar';
import { quickItems } from '../src/quick-bar';
import { drawDisplay, LIGHT_THEME, NO_UI } from '../src/render';
import { SelectionBuild, SHOWN_SUGGESTIONS } from '../src/SelectionBuild';
import { EditorStore } from '../src/store';
import { recipeText } from '../src/tool-actions';
import { CardController, HOVER_MS, toolSteps, type CardState } from '../src/tool-card';
import { searchHits, SEARCH_TOOLS } from '../src/tool-search';
import { Palette } from '../src/ToolBar';
import { MAX_PINNED, readWorkspace } from '../src/workspace-prefs';
import { Recorder, registry } from './helpers';

afterEach(() => {
  vi.unstubAllGlobals();
});

function ui(id: ToolId): ToolUI {
  const t = toolUI(id);
  if (t === undefined) throw new Error(id);
  return t;
}

describe('the quick bar', () => {
  it('shows pinned tools in pin order, then recent ones in palette order, Move left out', () => {
    const items = quickItems(
      ['circumcenter', 'line'],
      ['tangent', 'move', 'line', 'midpoint'],
      SEARCH_TOOLS,
    );
    expect(items.map((i) => [i.tool.id, i.pinned])).toEqual([
      ['circumcenter', true],
      ['line', true],
      ['midpoint', false],
      ['tangent', false],
    ]);
  });

  it('drops ids that are not tools of the build, and shows nothing for nothing', () => {
    expect(quickItems(['no_such_tool'], ['also_not'], SEARCH_TOOLS)).toEqual([]);
    const store = new EditorStore({ registry: createRegistry() }, () => undefined);
    const state = createEditor(emptyDocument(), store.env);
    const card = new CardController(
      () => () => undefined,
      () => undefined,
    );
    const empty = renderToString(
      <QuickBar
        items={[]}
        state={state}
        horizontal={false}
        card={card}
        onChoose={() => undefined}
      />,
    );
    expect(empty).toBe('');
    const html = renderToString(
      <QuickBar
        items={quickItems(['line'], ['midpoint'], SEARCH_TOOLS)}
        state={state}
        horizontal={false}
        card={card}
        onChoose={() => undefined}
      />,
    );
    expect(html).toContain('role="toolbar" aria-label="Quick bar"');
    expect(html).toContain('aria-label="Line, pinned"');
    expect(html).toContain('aria-label="Midpoint, recent"');
    expect(html.match(/tabindex="0"/gu)).toHaveLength(1);
  });

  it('keeps pinned tools as distinct strings, at most MAX_PINNED', () => {
    const many = Array.from({ length: MAX_PINNED + 3 }, (_, i) => `t${String(i)}`);
    vi.stubGlobal('localStorage', {
      getItem: () => JSON.stringify({ pinned: ['line', 'line', 3, null, ...many] }),
    });
    const prefs = readWorkspace();
    expect(prefs.pinned[0]).toBe('line');
    expect(prefs.pinned).toHaveLength(MAX_PINNED);
    expect(new Set(prefs.pinned).size).toBe(MAX_PINNED);
    vi.stubGlobal('localStorage', { getItem: () => JSON.stringify({ pinned: 'line' }) });
    expect(readWorkspace().pinned).toEqual([]);
  });
});

describe('the tool card', () => {
  it('lists the picks, a repeated pick and the number asked for', () => {
    expect(toolSteps(ui('midpoint'))).toEqual(['First point', 'Second point']);
    expect(toolSteps(ui('polygon')).at(-1)).toMatch(/as many as needed; Finish$/u);
    expect(toolSteps(ui('kimberling')).at(-1)).toMatch(/^Center number \(1–200\), in the field/u);
  });

  it('replaces the title tooltip of every palette tool', () => {
    const store = new EditorStore({ registry: createRegistry() }, () => undefined);
    const state = createEditor(emptyDocument(), store.env);
    const card = new CardController(
      () => () => undefined,
      () => undefined,
    );
    const html = renderToString(<Palette store={store} state={state} card={card} />);
    expect(html).not.toContain(' title="');
  });

  /** A tool button stand-in: a box, not in a palette, focus-visible as asked. */
  function button(visible = true): HTMLElement {
    const el = {
      getBoundingClientRect: () => ({ left: 10, top: 20, right: 40, bottom: 50 }),
      closest: () => null,
      matches: () => visible,
    };
    return el as unknown as HTMLElement;
  }

  function harness() {
    const timers: { f: () => void; ms: number; live: boolean }[] = [];
    const shown: (CardState | null)[] = [];
    const c = new CardController(
      (f, ms) => {
        const t = { f, ms, live: true };
        timers.push(t);
        return () => {
          t.live = false;
        };
      },
      (card) => shown.push(card),
    );
    const fire = () => {
      for (const t of timers.splice(0)) if (t.live) t.f();
    };
    const last = () => shown.at(-1) ?? null;
    return { c, timers, fire, last };
  }

  const pointer = (type: string, el: HTMLElement) =>
    ({ pointerType: type, currentTarget: el, clientX: 0, clientY: 0 }) as never;

  it('opens after a mouse rests HOVER_MS on a tool, and passes when it leaves', () => {
    const { c, timers, fire, last } = harness();
    const el = button();
    c.bind('midpoint').onPointerEnter(pointer('mouse', el));
    expect(timers[0]?.ms).toBe(HOVER_MS);
    expect(last()).toBeNull();
    fire();
    expect(last()).toMatchObject({ tool: 'midpoint', sticky: false });
    c.bind('line').onPointerEnter(pointer('mouse', button()));
    expect(last()).toMatchObject({ tool: 'line', sticky: false });
    c.bind('line').onPointerLeave();
    expect(last()).toBeNull();
    c.bind('line').onPointerEnter(pointer('touch', el));
    expect(timers).toHaveLength(0);
  });

  it('a right click keeps it open past leaving; a click on a tool closes it', () => {
    const { c, last } = harness();
    const el = button();
    c.bind('circumcenter').onContextMenu({
      preventDefault: () => undefined,
      currentTarget: el,
    } as never);
    expect(last()).toMatchObject({ tool: 'circumcenter', sticky: true });
    c.bind('circumcenter').onPointerLeave();
    c.bind('circumcenter').onBlur();
    expect(last()).toMatchObject({ sticky: true });
    expect(c.takeClick()).toBe(false);
    expect(last()).toBeNull();
  });

  it('a held touch keeps it open and its click chooses nothing', () => {
    const { c, fire, last } = harness();
    const el = button();
    c.bind('tangent').onPointerDown(pointer('touch', el));
    fire();
    expect(last()).toMatchObject({ tool: 'tangent', sticky: true });
    expect(c.takeClick()).toBe(true);
    expect(last()).toMatchObject({ sticky: true });
  });

  it('the keyboard: focus shows it, Shift+F10 keeps it, Escape closes it', () => {
    const { c, last } = harness();
    c.bind('foot').onFocus({ currentTarget: button(false) } as never);
    expect(last()).toBeNull();
    c.bind('foot').onFocus({ currentTarget: button(true) } as never);
    expect(last()).toMatchObject({ tool: 'foot', sticky: false });
    const key = (k: string, shiftKey = false) =>
      ({
        key: k,
        shiftKey,
        currentTarget: button(),
        preventDefault: () => undefined,
        stopPropagation: () => undefined,
      }) as never;
    c.bind('foot').onKeyDown(key('F10', true));
    expect(last()).toMatchObject({ tool: 'foot', sticky: true });
    c.bind('foot').onKeyDown(key('Escape'));
    expect(last()).toBeNull();
    expect(c.bind('foot')).toBe(c.bind('foot'));
  });
});

describe('recipes', () => {
  it('state their definition and number their steps with the tools', () => {
    const hit = searchHits('median')[0];
    if (hit?.kind !== 'recipe') throw new Error('median');
    const median = hit.recipe;
    expect(recipeText(median)).toBe(
      'Median: The median from A of triangle ABC is the segment from A to the midpoint M of BC. ' +
        '1. Midpoint: B and C: their midpoint M 2. Segment: A and M',
    );
  });
});

describe('build from the selection', () => {
  it('names each tool "Build <label>" and folds the rest under "+n"', () => {
    const many = SEARCH_TOOLS.slice(0, SHOWN_SUGGESTIONS + 3).map((t) => ({
      tool: t.id,
      names: ['P'],
    }));
    const html = renderToString(
      <SelectionBuild suggestions={many} onBuild={() => undefined} onPreview={() => undefined} />,
    );
    expect(html).toContain('role="group" aria-label="Build from the selection"');
    expect(html.match(/aria-label="Build (?!from)/gu)).toHaveLength(SHOWN_SUGGESTIONS);
    expect(html).toContain('>+<!-- -->3</button>');
    const none = renderToString(
      <SelectionBuild suggestions={[]} onBuild={() => undefined} onPreview={() => undefined} />,
    );
    expect(none).toBe('');
  });
});

describe('pick guidance on the canvas', () => {
  it('rings a target fainter than a hovered object, in the hover colour', () => {
    const f = loadFigure(EXAMPLES.find((e) => e.id === 'euler-line')?.text ?? '', registry);
    const size = { width: 640, height: 480 };
    const d = layout(f.scene, { viewport: viewportFor(f, size), size });
    const [a, b] = d.items.filter((x) => x.paths.some((p) => p.kind !== 'dot'));
    if (a === undefined || b === undefined) throw new Error('two curves');
    const rec = new Recorder();
    drawDisplay(rec, d, { ...NO_UI, hover: a.id, targets: new Set([b.id]) }, LIGHT_THEME, 1);
    const alphas = rec.calls
      .map((c, i) => [c, rec.calls[i + 1]] as const)
      .filter(([c, n]) => c[0] === 'set' && c[1] === 'globalAlpha' && n?.[2] === LIGHT_THEME.hover)
      .map(([c]) => Number(c[2]));
    expect(alphas).toHaveLength(2);
    expect(Math.max(...alphas)).toBeGreaterThan(Math.min(...alphas));
    const plain = new Recorder();
    drawDisplay(plain, d, NO_UI, LIGHT_THEME, 1);
    expect(rec.geometry().slice(-plain.geometry().length)).toEqual(plain.geometry());
  });
});

describe('tool icons', () => {
  it('no two tools share an icon', () => {
    const seen = new Map<string, ToolId>();
    const same: string[] = [];
    for (const t of TOOLS) {
      const svg = renderToString(<ToolIcon tool={t.id} />);
      const other = seen.get(svg);
      if (other !== undefined) same.push(`${other} = ${t.id}`);
      seen.set(svg, t.id);
    }
    expect(same).toEqual([]);
  });

  it('every triangle centre names itself with its letter', () => {
    const letter = (id: ToolId) =>
      /^<span class="ct" aria-hidden="true">([^<]+)<\/span>/u.exec(
        renderToString(<ToolIcon tool={id} />),
      )?.[1];
    expect(letter('symmedian_point')).toBe('K');
    expect(letter('kimberling')).toBe('X');
  });
});
