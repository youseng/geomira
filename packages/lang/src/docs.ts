/**
 * docs/language.md, generated (`pnpm docs:lang`; a test fails when the file is stale): the
 * grammar, statements, attributes, selectors, claim and assumption notation, and every
 * tool of the registry with its signatures and its exactness, observed by running its
 * examples over RationalField (SPEC §3.4: exactness is discovered, never declared).
 */
import { exactness, runExample } from '@geomira/kernel/docs';
import { RationalField } from '@geomira/num/rational-field';
import type { Registry } from '@geomira/kernel/registry';
import { formatSignature, type ToolSpec } from '@geomira/kernel/tool';
import { CLAIM_KINDS } from '@geomira/claims/kinds';
import { DOCUMENT_VERSION } from '@geomira/kernel/document';
import { DASHES } from './attr-values';
import { geomdrawSection } from './geomdraw-docs';
import { commandsSection } from './commands-docs';
import { GRAMMAR } from './grammar';
import { MIGRATIONS } from './migrate';
import { ASSUMPTION_NOTATION, CLAIM_NOTATION, NOTATION_FIGURE } from './notation';
import { SELECTOR_SYNTAX } from './selectors';

const cell = (s: string): string => s.replace(/\|/gu, '\\|');

function table(head: readonly string[], rows: readonly (readonly string[])[]): string[] {
  return [
    `| ${head.join(' | ')} |`,
    `| ${head.map(() => '---').join(' | ')} |`,
    ...rows.map((r) => `| ${r.map(cell).join(' | ')} |`),
  ];
}

const STATEMENTS: readonly (readonly [string, string])[] = [
  ['`name = expr [attrs]`', "an object (points: `A`, `M_a`, `H'`; others: `l`, `ω`, `k2`)"],
  ['`claim <claim> [name=…]`', 'a claim (see Claims)'],
  ['`assume <condition>`', 'a hypothesis: an open condition (see Assumptions)'],
  [
    '`triangle A B C [type]`',
    "three free points (or the ones that exist), `tri_ABC = polygon(A, B, C)` and the type's `assume` lines; types acute, scalene, obtuse_at_<vertex>",
  ],
  ['`points A B C [attrs]`', "free points at places drawn from the names (Geomdraw's notation)"],
  [
    '`X, Y = intersect(a, b)`',
    "both branches of a two-candidate call (Geomdraw's notation, see below)",
  ],
  [
    '`command name(A: point, k: number = 2) "…"` … `end`',
    'a tool of your own, with its steps on the lines between (see Commands)',
  ],
  ['`result c = expr [attrs]`', 'inside a command: something it gives'],
  ['`repeat 5` … `end`', 'inside a command: the steps between, five times'],
  ['`style X [attrs]`', 'the style of X (also of an image: `style A* [hidden]`)'],
  ['`label X "…"`', 'the label of X'],
  ['`@version 1`', `the file version (always printed; current: ${String(DOCUMENT_VERSION)})`],
  ['`@title "…"`, `@author "…"`', 'document information'],
  [
    '`@layer name [visible=false] [locked] [opacity=0.5] [order=n] [main]`',
    'a layer; `[main]` names the main layer',
  ],
  [
    '`@layer inv = image(T, main) [suffix=*] [exclude=X,Y]`',
    'a derived layer: the image under T of every object of the source layer',
  ],
  [
    '`@view name [layers=inv,-main] [viewport=cx,cy,zoom] [frame=width,height] [ask="…"] [note="…"]`',
    'Layers shown (name) or hidden (-name). A frame records two positive canvas sizes in CSS pixels and needs a viewport. Present hides unlisted layers. Omit ask to keep the question or write ask="" to clear it. Questions (400 characters) and private notes (4000) accept line breaks and $$…$$ formulas. The saved file includes notes.',
  ],
  ['`@viewport cx cy zoom`', 'the viewport'],
  ['`# comment`', 'a comment: kept with the statement that follows it (or on the same line)'],
];

const ATTRIBUTES: readonly (readonly [string, string])[] = [
  [
    'definition',
    'color, width, dash, opacity, hidden, noimage, label, show, digits, box, font, size, fill, box_width, layers',
  ],
  [
    'style',
    'color, width, dash, opacity, hidden, noimage, label, show, digits, box, font, size, fill, box_width',
  ],
  ['claim', 'name'],
  ['triangle', 'acute, scalene, obtuse_at_<vertex>'],
  ['@layer', 'main, visible, locked, opacity, order; derived layers also suffix, exclude'],
  ['@view', 'layers, viewport, frame, ask, note'],
];

/** The reasons of the examples that are Inexact over RationalField (the observed gaps). */
function gaps(registry: Registry, t: ToolSpec): string {
  const reasons = t.examples.flatMap((e) => {
    const v = runExample(registry, t, e, RationalField);
    return v.kind === 'inexact' ? [v.reason] : [];
  });
  return [...new Set(reasons)].join('; ') || '—';
}

function tools(registry: Registry): string[] {
  const rows = registry.tools.map((t) => [
    `\`${t.name}\``,
    t.family,
    t.signatures.map((s) => `\`${formatSignature(t.name, s)}\``).join(' · '),
    t.outputKinds.join(', '),
    exactness(registry, t),
    gaps(registry, t),
  ]);
  return table(
    ['tool', 'family', 'signatures', 'result', 'exact run (RationalField)', 'Inexact examples'],
    rows,
  );
}

function claims(): string[] {
  const rows = CLAIM_KINDS.map((k) => {
    const n = CLAIM_NOTATION.find((x) => x.kind === k.name);
    return [
      `\`${k.name}\``,
      (n?.forms ?? []).map((f) => `\`${f}\``).join(', '),
      `\`${n?.example ?? ''}\``,
      k.polynomial ? 'yes' : 'no',
    ];
  });
  return table(['kind', 'notation', 'example', 'polynomial'], rows);
}

function intro(): string[] {
  return [
    '# The GEOMIRA language',
    '',
    'Generated by `pnpm docs:lang` (packages/lang/src/docs.ts) from the grammar, the notation',
    'tables, the claim kinds and the tool registry. Do not edit by hand: a test fails when this',
    'file is stale. Decisions: docs/adr/0009-grammar.md.',
    '',
    '## Grammar',
    '',
    '```ebnf',
    GRAMMAR,
    '```',
    '',
    '## Statements',
    '',
    ...table(['statement', 'meaning'], STATEMENTS),
    '',
    '## Attributes',
    '',
    ...table(['statement', 'keys'], ATTRIBUTES),
    '',
    `Values: \`color=red\` or \`color="#ff0000"\`; \`width=1.5\`; \`dash=${DASHES.join('|')}\`; \`opacity=0.5\` (in [0, 1], times the layer's opacity); flags \`hidden\`, \`noimage\`, \`locked\` (or \`=true\` / \`=false\`); \`label="…"\`; \`show\` draws a measurement (a number defined by \`dist\`, \`angle\` or \`dangle\` of named objects) as its value on the figure, with \`digits=2\` decimals (a whole number from 0 to 10; absent: 2; ADR-0048); a text drawn as a text box (ADR-0085): \`box\` (its point is the box's top-left corner; the string is prose with line breaks \`\\n\` and \`$$…$$\` formulas), \`font=sans|serif|mono\`, \`size=16\` (CSS px, 6 to 96), \`fill=lightyellow\` (background), \`box_width=240\` (wrapping width, CSS px, 40 to 2000); lists \`exclude=X,Y\`, \`layers=a,b\` (a list takes the rest of its bracket group).`,
    '',
  ];
}

function notation(): string[] {
  return [
    '## Selectors',
    '',
    'Selectors are the trailing arguments of a branchable call (`intersect`, `tangent_point`, `tangent_from`, `foci`, and `tangent` of two curves). A bare index (`intersect(a, b, 2)`) and a call with two candidates and no selector are errors with a hint.',
    '',
    ...table(
      ['selector', 'meaning'],
      SELECTOR_SYNTAX.map((s) => [`\`${s.usage}\``, s.doc]),
    ),
    '',
    '## Claims',
    '',
    'Open **Objects → Claims** to see True, False or Undefined for the current figure. For example, `claim A, P, Q collinear` in [ISL 2025 G1](../examples/isl/isl-2025-g1.geo) checks whether A, P and Q lie on one line. Geomira saves the statement and recalculates the result when you reopen the file. Turn on **More actions (⋯) → Discovery (beta)** to try the two searches. Use **What is special?** for checked relations and **Special positions** for new placements. In the command bar, enter `find` or `hunt` on its own. The searches do not add lines to the document. [Explore a drawing](workspace.md#explore-a-drawing) explains the checks and how to add a finding. The separate local and global Test controls remain internal (ADR-0065, ADR-0093, ADR-0098, ADR-0111).',
    '',
    'Every claim kind by name (`length(A, B, C, D, 2)`) or in its notation. Examples (notation only) refer to this figure:',
    '',
    '```',
    ...NOTATION_FIGURE,
    '```',
    '',
    ...claims(),
    '',
    '## Assumptions',
    '',
    'Open conditions only: equality assumptions are errors ("construct it"), and so are ≤ and ≥.',
    '',
    ...table(
      ['kind', 'notation', 'example'],
      ASSUMPTION_NOTATION.map((a) => [
        `\`${a.kind}\``,
        a.forms.map((f) => `\`${f}\``).join(', '),
        `\`${a.example}\``,
      ]),
    ),
    '',
  ];
}

export function renderLanguageDocs(registry: Registry): string {
  const migrations =
    MIGRATIONS.length === 0
      ? 'none (version 1 is the first)'
      : MIGRATIONS.map((m) => `${String(m.from)} → ${String(m.to)} (${m.describe})`).join('; ');
  const out = [
    ...intro(),
    ...notation(),
    ...commandsSection(),
    ...geomdrawSection(registry),
    '## Tools',
    '',
    'Exactness is observed by running each tool\'s examples over RationalField: "can succeed" means some example is exact (otherwise the reason it is not); the last column gives the reason of each example that is Inexact over Q (√ or trigonometry off the rational values).',
    '',
    ...tools(registry),
    '',
    '## Versions',
    '',
    `Current version: ${String(DOCUMENT_VERSION)}. Migrations: ${migrations}.`,
  ];
  return `${out.join('\n')}\n`;
}
