/** Turn the public palette and the checked-in, registry-generated tool manual into references. */
import type { MarkdownIt } from 'markdown-it';
import { keyCap } from '@geomira/editor/tool-groups';
import { searchTools, KIMBERLING_NAMES, RECIPES, TOOL_ALIASES } from '@geomira/editor/tool-search';
import type { ToolUI } from '@geomira/editor/tools';
import { AVAILABLE_GROUPS, availableHelp, familyOf } from '../../src/available-tools';
import { BOARD_KEYS, shortcut } from '../../src/present/keymap';
import type { Result } from './pages';

export function escape(s: string) {
  return s
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}

const palette = AVAILABLE_GROUPS.flatMap((group) => group.tools);
const numbered = [
  'Incenter',
  'Centroid',
  'Circumcenter',
  'Orthocenter',
  'Nine-point center',
  'Symmedian point',
];
const recipes = RECIPES.map((r) => r.title);
const extras: Record<string, string> = {
  point: 'point',
  glider: 'on',
  intersection: 'intersect',
  condition_point: 'condition_member',
  trace: 'trace',
  tangent: 'tangent',
  text: 'text',
};
const guides: Record<string, string> = {
  points: 'basics',
  lines: 'basics',
  circles: 'circles',
  triangle: 'triangles',
  two_circles: 'circles',
  maps: 'maps',
  projective: 'projective',
  marks: 'measure',
  measure: 'measure',
};
const topics: Record<string, string> = {
  intersection: 'intersections',
  second_intersection: 'intersections',
  condition_point: 'conditions',
  move_such_that: 'conditions',
  trace: 'trace',
  kimberling: 'kimberling',
  derived_layer: 'layers',
  send_to_infinity: 'projective',
  projective_map: 'projective',
  inversion: 'inversion',
  inversion_fixing: 'inversion',
  sqrt_bc: 'inversion',
  sqrt_bc2: 'inversion',
  feet_inversion: 'inversion',
};

function articleId(tool: ToolUI, group: string) {
  return topics[tool.id] ?? guides[group] ?? 'basics';
}

function functionName(tool: ToolUI) {
  return tool.build.kind === 'call' ? tool.build.tool : extras[tool.id];
}

function picks(t: ToolUI) {
  const steps = t.steps.map(({ prompt }) => escape(prompt));
  if (t.rest) steps.push(escape(t.rest.prompt) + ' · repeat, then finish');
  const order = steps.length
    ? `<p class="order">${steps.join(' <span aria-hidden="true">→</span> ')}${t.anyOrder ? ' (either order)' : ''}</p>`
    : '';
  const field = t.value
    ? `<p>${escape(t.value.label)}${t.value.initial ? ' · starts at <code>' + escape(t.value.initial) + '</code>' : ''}</p>`
    : '';
  const pair = t.pair ? `<p>${escape(t.pair.prompt)}</p>` : '';
  const map = t.map ? '<p>To make just the map, omit the object to be transformed.</p>' : '';
  return order + field + pair + map;
}

/** The palette button to look under, when it is not the tool's own (ADR-0315). */
function place(t: ToolUI) {
  const label = familyOf(t.id)?.label ?? t.label;
  return label === t.label ? '' : `<p>In the palette under <b>${escape(label)}</b>.</p>`;
}

export function paletteTable(search: Result[]) {
  const cards = AVAILABLE_GROUPS.map((group) => {
    const body = group.tools
      .map((t) => {
        const fn = functionName(t);
        const id = 'tool-' + t.id;
        const link = fn ? `<a href="functions.html#fn-${fn}"><code>${fn}</code></a>` : '';
        const guide = articleId(t, group.id);
        search.push({
          title: t.label,
          group: group.label + ' tool',
          href: 'palette.html#' + id,
          words: [t.id, t.help, fn, group.label, t.value?.label, ...TOOL_ALIASES[t.id]].join(' '),
        });
        return `<section class="tool-entry" id="${id}">
     <h3>${escape(t.label)} <kbd>${escape(keyCap(t.key))}</kbd></h3>
     <p>${escape(t.help)}</p>${place(t)}${picks(t)}
     ${TOOL_ALIASES[t.id].length ? '<p class="aliases">Also found under ' + TOOL_ALIASES[t.id].map(escape).join(' · ') + '</p>' : ''}
     <div class="related"><a href="${guide}.html">How to use it</a>${link}</div></section>`;
      })
      .join('');
    return `<h2>${escape(group.label)}</h2>${body}`;
  }).join('');
  const uses = recipes
    .map((name) => {
      const result = searchTools(palette, name).find(
        (r) => r.kind === 'recipe' && r.recipe.title === name,
      );
      if (result?.kind !== 'recipe') throw new Error('Missing construction recipe ' + name);
      const r = result.recipe;
      const anchor = 'recipe-' + r.id;
      search.push({
        title: r.title,
        group: 'Tool recipe',
        href: 'palette.html#' + anchor,
        words: [...r.aliases, r.summary].join(' '),
      });
      return `<section class="tool-entry" id="${anchor}" data-recipe><h3>${escape(r.title)}</h3><p>${escape(r.summary)}</p>
 <ol>${r.steps.map((s) => `<li><a href="#tool-${s.tool}">${escape(palette.find((t) => t.id === s.tool)?.label ?? s.tool)}</a> · ${escape(s.picks)}</li>`).join('')}</ol></section>`;
    })
    .join('');
  return (
    cards +
    '<h2>Discover</h2><p><a href="discover.html">Find facts</a> looks for relationships. <a href="discover.html#positions">Find positions</a> suggests a change you can preview.</p><h2>Recipes</h2><p>Type a recipe title into <strong>Find a tool</strong>. Follow its steps in order.</p>' +
    uses
  );
}

export function shortcuts() {
  const board = BOARD_KEYS.map(
    (b) =>
      `<tr data-board-key><td><kbd>${escape(shortcut(b))}</kbd></td><td>${escape(b.help)}</td></tr>`,
  ).join('');
  const table =
    '<h2>Present</h2><table><thead><tr><th>Press</th><th>Action on the board</th></tr></thead><tbody>' +
    board +
    '</tbody></table>';
  return (
    table +
    availableHelp()
      .map(
        (s) =>
          `<h2>${escape(s.title)}</h2><table><thead><tr><th>Press</th><th>Action</th></tr></thead><tbody>${s.rows.map((row) => `<tr data-key-row><td><kbd>${escape(row.keys)}</kbd></td><td>${escape(row.help)}</td></tr>`).join('')}</tbody></table>`,
      )
      .join('')
  );
}

export function centers(search: Result[]) {
  const rows = Array.from({ length: 200 }, (_, i) => {
    const n = String(i + 1);
    const label = `X(${n})`;
    const hit = searchTools(palette, 'x' + n).find(
      (r) => r.kind === 'tool' && r.tool.id === 'kimberling' && r.value === n,
    );
    if (hit?.kind !== 'tool') throw new Error('Unavailable center ' + n);
    const name =
      numbered[i] ?? KIMBERLING_NAMES.find((item) => item.index === i + 1)?.names.join(' · ') ?? '';
    const caption = name
      ? label + ' ' + name
      : n === '30'
        ? 'X(30) Euler point at infinity'
        : label;
    const href = 'kimberling.html#x-' + n;
    search.push({
      title: caption,
      group: 'Kimberling center',
      href,
      words: 'Kimberling x' + n + ' center centre ' + name,
    });
    const query = escape(name) || 'x' + n;
    return `<tr id="x-${n}"><td><a href="example:centers/x-${n}">${label}</a></td><td>${query}</td><td><code>X_${n} = kimberling(A, B, C, ${n})</code></td></tr>`;
  });
  return (
    '<table class="centers"><thead><tr><th>Open</th><th>Find a tool</th><th>Command for ABC</th></tr></thead><tbody>' +
    rows.join('') +
    '</tbody></table>'
  );
}

function operation(source: string, md: MarkdownIt, search: Result[], group: string) {
  const [name, ...rest] = source.trim().split('\n');
  if (!name || !/^\w+$/u.test(name)) throw new Error('Invalid function heading ' + String(name));
  const lines = rest.join('\n').trim().split(/\n- /u);
  const description = lines.shift() ?? '';
  const signatures = lines.filter((s) => s.startsWith('Signatures:'));
  const main = lines.filter(
    (s) =>
      s.startsWith('Examples:') || s.startsWith('Result:') || s.startsWith('Degenerate cases:'),
  );
  const extra = lines.filter((s) => !signatures.includes(s) && !main.includes(s));
  const functions = palette
    .filter((t) => functionName(t) === name)
    .map((t) => `<a href="palette.html#tool-${t.id}">${escape(t.label)}</a>`);
  const signaturesHtml = signatures
    .map((s) => md.renderInline(s.replace(/^Signatures: /u, '')))
    .join('');
  const list = (entries: string[]) => md.render(entries.map((s) => '- ' + s).join('\n'));
  search.push({
    title: name,
    href: 'functions.html#fn-' + name,
    group: group + ' function',
    words: description.split('\n')[0] ?? '',
  });
  return `<section class="function-entry" id="fn-${name}"><h3>${name}</h3>
 <div class="signatures">${signaturesHtml}</div>${md.render(description)}${list(main)}
 ${functions.length ? '<p class="related">' + functions.join('') + '</p>' : ''}
 <details><summary>Evaluation and export</summary>${list(extra)}</details></section>`;
}

export function functions(text: string, md: MarkdownIt, search: Result[]) {
  return text
    .split(/^## /mu)
    .slice(1)
    .map((group) => {
      const [title, ...operations] = group.split(/^### /mu);
      const label = title?.trim() ?? '';
      const entries = operations.map((s) => operation(s, md, search, label));
      return '<h2>' + escape(label) + '</h2>' + entries.join('');
    })
    .join('');
}
