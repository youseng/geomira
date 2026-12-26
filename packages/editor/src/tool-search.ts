/**
 * Tool search (ADR-0089): the tools, Kimberling centers and recipes a query names, ranked.
 *
 * A tool's rank, best first: its label is the query; a recipe's title is the query; one of its
 * other names (tool-aliases.ts) is the query; the query is the initials of its label ("pb");
 * every word of the query starts a word of its label; every word is in its label; every word
 * is in one of its other names; every word is somewhere in its label, names, id, operation
 * and help. Ties keep the order of the given tools (the palette's). "X(8)", "x8" or a center's
 * name ("Nagel point") give the Kimberling center tool with that number for its field.
 *
 * Degenerate cases: an empty or blank query → no hits; a query with nothing to match → no hits;
 * a recipe whose tools are not all given (a build without them) → never a hit.
 */
import { KIMBERLING_NAMES } from './kimberling-names';
import { TOOL_ALIASES } from './tool-aliases';
import { RECIPES, type Recipe } from './tool-recipes';
import type { ToolUI } from './tool-ui';

/** The manual indexes the same vocabulary and recipes as the picker. */
export { KIMBERLING_NAMES, RECIPES, TOOL_ALIASES };
export type { Recipe, RecipeStep } from './tool-recipes';

export type SearchHit =
  | {
      readonly kind: 'tool';
      readonly tool: ToolUI;
      /** The number for the tool's field (a Kimberling center's index). */
      readonly value?: string;
      /** The other name the query matched ("Lemoine point", "X(8) Nagel point"). */
      readonly also?: string;
    }
  | { readonly kind: 'recipe'; readonly recipe: Recipe };

/** The most hits a search returns. */
export const SEARCH_LIMIT = 12;

/** Lower case; accents, "centre" and "X(n)" folded; `_`, `-` and runs of spaces as one space. */
export function searchWords(text: string): string {
  return text
    .toLowerCase()
    .normalize('NFKD')
    .replace(/\p{M}/gu, '')
    .replace(/centre/gu, 'center')
    .replace(/[_-]/gu, ' ')
    .replace(/\bx\s*\(\s*(\d+)\s*\)/gu, 'x$1')
    .replace(/\s+/gu, ' ')
    .trim();
}

/** The words of a name, punctuation dropped ("circle (3 points)" → circle, 3, points). */
function wordsOf(text: string): string[] {
  return searchWords(text)
    .replace(/[^\p{L}\p{N} ]/gu, ' ')
    .split(' ')
    .filter(Boolean);
}

/** The initials of a label ("Perpendicular bisector" → "pb", "Nine-point circle" → "npc"). */
export function initialsOf(label: string): string {
  return wordsOf(label)
    .map((w) => w[0] ?? '')
    .join('');
}

const startsWords = (parts: readonly string[], name: string) => {
  const words = wordsOf(name);
  return parts.every((p) => words.some((w) => w.startsWith(p)));
};
const holds = (parts: readonly string[], text: string) => {
  const t = searchWords(text);
  return parts.every((p) => t.includes(p));
};

interface Ranked {
  readonly hit: SearchHit;
  readonly rank: number;
  readonly order: number;
}

/** The rank of a tool for the query, and the other name it matched. */
function toolRank(tool: ToolUI, q: string, parts: readonly string[]) {
  if (searchWords(tool.label) === q) return { rank: 0 };
  const aliases = TOOL_ALIASES[tool.id];
  const exact = aliases.find((a) => searchWords(a) === q);
  if (exact !== undefined) return { rank: 2, also: exact };
  if (parts.length === 1 && q.length >= 2 && initialsOf(tool.label) === q) return { rank: 3 };
  if (startsWords(parts, tool.label)) return { rank: 4 };
  if (holds(parts, tool.label)) return { rank: 5 };
  const named = aliases.find((a) => holds(parts, a));
  if (named !== undefined) return { rank: 6, also: named };
  const operation = tool.build.kind === 'call' ? tool.build.tool : '';
  const all = `${tool.label} ${aliases.join(' ')} ${tool.id} ${operation} ${tool.help}`;
  return holds(parts, all) ? { rank: 7 } : undefined;
}

function recipeRank(recipe: Recipe, q: string, parts: readonly string[]): number | undefined {
  if (searchWords(recipe.title) === q) return 1;
  const names = [recipe.title, ...recipe.aliases];
  if (recipe.aliases.some((a) => searchWords(a) === q)) return 2;
  if (names.some((n) => startsWords(parts, n))) return 4;
  return names.some((n) => holds(parts, n)) ? 6 : undefined;
}

/** The Kimberling center hits: "x8", "X(8)" and the centers' names. */
function kimberlingHits(kimberling: ToolUI, q: string, parts: readonly string[], order: number) {
  const out: Ranked[] = [];
  const hit = (index: number, also: string, rank: number) => {
    const value = String(index);
    out.push({ hit: { kind: 'tool', tool: kimberling, value, also }, rank, order: order + index });
  };
  const number = /^x(\d+)$/u.exec(q)?.[1];
  const n = number === undefined ? NaN : Number(number);
  const named = KIMBERLING_NAMES.find((k) => k.index === n);
  if (Number.isInteger(n) && n >= 1 && n <= 200)
    hit(n, `X(${String(n)})${named === undefined ? '' : ` ${named.names[0] ?? ''}`}`, 2);
  for (const k of KIMBERLING_NAMES) {
    if (k.index === n) continue;
    const exact = k.names.find((name) => searchWords(name) === q);
    const start = k.names.find((name) => startsWords(parts, name));
    const within = k.names.find((name) => holds(parts, name));
    const name = exact ?? start ?? within;
    const rank = exact !== undefined ? 2 : start !== undefined ? 4 : 6;
    if (name !== undefined) hit(k.index, `X(${String(k.index)}) ${name}`, rank);
  }
  return out;
}

/**
 * The hits for `query` among `tools` (in palette order) and the recipes built from them, best
 * first, at most SEARCH_LIMIT (see the module comment).
 */
export function searchTools(tools: readonly ToolUI[], query: string): SearchHit[] {
  const q = searchWords(query);
  const parts = q.split(' ').filter(Boolean);
  if (parts.length === 0) return [];
  const ranked: Ranked[] = [];
  tools.forEach((tool, order) => {
    const r = toolRank(tool, q, parts);
    if (r === undefined) return;
    const hit: SearchHit =
      r.also === undefined ? { kind: 'tool', tool } : { kind: 'tool', tool, also: r.also };
    ranked.push({ hit, rank: r.rank, order });
  });
  const ids = new Set(tools.map((t) => t.id));
  RECIPES.forEach((recipe, i) => {
    if (!recipe.steps.every((s) => ids.has(s.tool))) return;
    const rank = recipeRank(recipe, q, parts);
    if (rank !== undefined)
      ranked.push({ hit: { kind: 'recipe', recipe }, rank, order: tools.length + i });
  });
  const kimberling = tools.find((t) => t.id === 'kimberling');
  if (kimberling !== undefined)
    ranked.push(...kimberlingHits(kimberling, q, parts, tools.length + RECIPES.length));
  return ranked
    .sort((a, b) => a.rank - b.rank || a.order - b.order)
    .slice(0, SEARCH_LIMIT)
    .map((r) => r.hit);
}
