/** ADR-0294. Compare the published directory with the public editor and its language. */
import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { it, expect } from 'vitest';
import { AVAILABLE_GROUPS, availableHelp } from '../src/available-tools';
import { BOARD_KEYS } from '../src/present/keymap';
import { DISCOVERY_ACTIONS } from '../src/discovery-commands';
import { loadManual, renderPage } from '../build/manual/compile';
import { CONTEST_EXAMPLES } from '../src/examples';
import { results } from '../src/manual/search';
import { printPortable } from '@geomira/lang/portable';
import { decodeShare } from '@geomira/editor/share';
import { currentClaims } from '../src/claim-current';
import { figureOf } from '../src/figure';
import { registry } from './helpers';

const root = fileURLToPath(new URL('../', import.meta.url));
const book = loadManual(root);
const byName = new Map(book.pages.map((p) => [p.slug, p]));
function html(slug: string) {
  const p = byName.get(slug);
  if (!p) throw new Error('Missing chapter ' + slug);
  return renderPage(p, book);
}
it('covers every available palette tool, discovery action, shortcut and recipe', () => {
  const palette = html('palette'),
    keys = html('keyboard');
  for (const group of AVAILABLE_GROUPS)
    for (const tool of group.tools) {
      expect(palette).toContain('id="tool-' + tool.id + '"');
      expect(book.search.some((row) => row.href === 'palette.html#tool-' + tool.id)).toBe(true);
    }
  expect(palette).not.toContain('id="tool-claim"');
  for (const action of DISCOVERY_ACTIONS) expect(palette).toContain(action.short);
  const rows = availableHelp().flatMap((s) => s.rows);
  expect(keys.match(/data-key-row/gu)).toHaveLength(rows.length);
  expect(keys.match(/data-board-key/gu)).toHaveLength(BOARD_KEYS.length);
  expect(palette.match(/data-recipe/gu)).toHaveLength(10);
});
it('gives every registered function a searchable entry with its signatures', () => {
  const page = html('functions');
  for (const tool of registry.tools) {
    expect(page).toContain('id="fn-' + tool.name + '"');
    expect(book.search.some((r) => r.href === 'functions.html#fn-' + tool.name)).toBe(true);
  }
  expect(page.match(/id="fn-/gu)).toHaveLength(registry.tools.length);
});
it('indexes the 200 Kimberling numbers and gives the handout workflow a worked example', () => {
  const centers = html('kimberling'),
    pdf = html('pdf');
  for (let k = 1; k <= 200; k++) {
    const hash = 'x-' + String(k);
    expect(centers).toContain('id="' + hash + '"');
    expect(book.search.some((r) => r.href === 'kimberling.html#' + hash)).toBe(true);
  }
  expect(centers).toContain('Nagel');
  for (const term of ['Print / Save PDF', 'Insert diagram at cursor', 'PDF handout'])
    expect(pdf).toContain(term);
  expect(pdf).toMatch(/href="[.][.]\/#s=/u);
});
it('offers a direct route to each workspace feature, including the off-canvas controls', () => {
  for (const id of [
    'index',
    'geogebra',
    'basics',
    'workspace',
    'objects',
    'conditions',
    'intersections',
    'triangles',
    'kimberling',
    'circles',
    'maps',
    'inversion',
    'projective',
    'layers',
    'measure',
    'trace',
    'discover',
    'claims',
    'commands',
    'custom',
    'writeup',
    'pdf',
    'present',
    'exports',
    'archive',
    'files',
    'offline',
    'phone',
    'troubleshooting',
    'palette',
    'keyboard',
    'functions',
    'language',
  ]) {
    expect(byName.has(id), id).toBe(true);
    expect(
      book.search.some((s) => s.href === id + '.html'),
      id,
    ).toBe(true);
  }
});
it('every internal page and fragment resolves, with real local images and no duplicate ids', () => {
  const routes = new Set<string>();
  const targets = new Set<string>();
  for (const p of book.pages) {
    const body = renderPage(p, book);
    const file = p.slug + '.html';
    expect(routes.has(file), file).toBe(false);
    routes.add(file);
    for (const [, id] of body.matchAll(/\sid="([^"]+)"/gu)) {
      const url = file + '#' + String(id);
      expect(routes.has(url), url).toBe(false);
      routes.add(url);
    }
    for (const [, target] of body.matchAll(/href="([^"]+)"/gu)) {
      if (!target || target.startsWith('../') || target.startsWith('https:')) continue;
      targets.add(target.startsWith('#') ? file + target : target);
    }
    for (const [, local] of body.matchAll(/<img [^>]*src="[.][.]\/([^"]+)"/gu)) {
      if (!local) throw new Error('Image path');
      expect(existsSync(join(root, 'public', local)), local).toBe(true);
    }
  }
  for (const row of book.search) if (!row.href.startsWith('../')) targets.add(row.href);
  expect([...targets].filter((url) => !routes.has(url))).toEqual([]);
});

it('indexes every contest drawing by the same id the preview opens', () => {
  const rows = book.search.filter((r) => r.href.startsWith('archive.html#problem-'));
  const archive = html('archive');
  const indexed = new Set(rows.map((r) => r.href.slice('archive.html#problem-'.length)));
  const malaysia = /^(?:mytst|msst|jom|mapmo)-/u;
  expect([...indexed].filter((id) => !malaysia.test(id))).toHaveLength(679);
  expect([...indexed].filter((id) => malaysia.test(id))).toHaveLength(31);
  expect(indexed.size).toBe(710);
  expect(indexed).toEqual(new Set(CONTEST_EXAMPLES.map((e) => e.id)));
  const links = [
    ...archive.matchAll(/id="problem-([a-z0-9-]+)" href="[.][.]\/#examples\/([a-z0-9-]+)"/gu),
  ];
  expect(links).toHaveLength(indexed.size);
  expect(links.every(([, id, href]) => id === href)).toBe(true);
  for (const [q, id] of [
    ['IGO 2025 E1', 'igo-2025-e1'],
    ['ISL 2008 G3', 'isl-2008-g3'],
    ['China TST 2017 P28', 'chinatst-2017-p28'],
    ['EGMO2025P3', 'egmo-2025-p3'],
    ['MSST2025P7', 'msst-2025-p7'],
    ['Malaysian IMO TST 2023 P5', 'mytst-2023-p5'],
    ['MAPMO 2025 P3', 'mapmo-2025-p3'],
    ['JOM 2025 P5', 'jom-2025-p5'],
  ] as const) {
    expect(results(book.search, q)[0]?.href, q).toBe('archive.html#problem-' + id);
  }
});

it('opens the requested center on a scalene triangle, including the Euler direction', () => {
  const rows = html('kimberling').matchAll(/<tr id="x-(\d+)">.*?href="[.][.]\/(#s=[^"]+)"/gu);
  const seen = new Set<number>();
  for (const [, index, fragment] of rows) {
    if (!index || !fragment) throw new Error('Missing center link');
    const result = decodeShare(fragment, registry);
    if (!result.ok) throw new Error(result.reason);
    const f = figureOf(result.doc, registry);
    const key = 'X_' + index;
    const center = f.doc.objects.find((o) => o.name === key);
    const v = center && f.evaluation.values.get(center.id);
    const expected = 'kimberling(A, B, C, ' + index + ')';
    expect(printPortable(f.doc), key).toContain(key + ' = ' + expected);
    if (index === '30') {
      expect(v?.kind).toBe('ideal_point');
      const goals = [...currentClaims(f.doc, registry).values()];
      expect(goals.map((g) => g.value)).toEqual(['true']);
    } else {
      if (v?.kind !== 'point') throw new Error('Missing finite center ' + index);
      expect(Math.hypot(v.x, v.y), key).toBeLessThan(12);
      expect(f.scene.unavailable, key).toEqual([]);
    }
    seen.add(Number(index));
  }
  expect(seen.size).toBe(200);
});
