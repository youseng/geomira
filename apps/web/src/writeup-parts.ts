import MarkdownIt, { type StateBlock, type StateCore } from 'markdown-it';
import { sourceLines } from './writeup-positions';

function displayPair(text: string): number {
  for (let i = 0; i < text.length; i++) {
    if (text[i] === '\\') i++;
    else if (text.startsWith('$$', i)) return i;
  }
  return -1;
}

// Give a complete display formula priority over headings, including immediately after
// prose. Markdown-it then owns the whole block and will not parse its interior as rules.
function displayFormula(state: StateBlock, start: number, end: number, silent: boolean): boolean {
  const line = (n: number) =>
    state.src.slice((state.bMarks[n] ?? 0) + (state.tShift[n] ?? 0), state.eMarks[n]).trim();
  const opening = line(start);
  if (!opening.startsWith('$$') || opening.includes('$$', 2)) return false;
  let close = start + 1;
  for (; close < end; close++) {
    if ((state.sCount[close] ?? 0) < state.blkIndent && !state.isEmpty(close)) return false;
    const text = line(close);
    const pair = displayPair(text);
    if (pair < 0) continue;
    // A later, self-contained equation must not finish an incomplete opener.
    if (pair !== text.length - 2) return false;
    break;
  }
  if (close === end) return false;
  if (silent) return true;
  const token = state.push('formula', '', 0);
  token.markup = '$$';
  token.content =
    opening === '$$' && line(close) === '$$'
      ? state.getLines(start + 1, close, state.blkIndent, false)
      : state
          .getLines(start, close + 1, state.blkIndent, false)
          .trim()
          .slice(2, -2);
  token.map = [start, close + 1];
  state.line = close + 1;
  return true;
}

/** Only the block parser decides which dashes are markup. It emits either an hr or
 * a three-token Setext heading. Keep the inline token intact when restoring prose. */
function sectionBreaks(state: StateCore): void {
  if (!state.src.includes('---')) return;
  const rows = state.src.split('\n');
  const blocks = state.tokens;
  state.tokens = [];
  for (let i = 0; i < blocks.length; i++) {
    const token = blocks[i];
    if (!token) continue;
    if (token.level === 0 && token.map && token.markup.startsWith('-')) {
      const row = token.map[1] - 1;
      const line = rows[row]?.trim() ?? '';
      // Markdown also accepts spaced-out dashes as a drawn rule.
      if (token.type === 'hr' && line === token.markup) {
        token.type = 'section_break';
      } else if (token.type === 'heading_open' && line.length >= 3) {
        const body = blocks[i + 1];
        const close = blocks[i + 2];
        if (body && close) {
          token.type = 'paragraph_open';
          close.type = 'paragraph_close';
          token.tag = close.tag = 'p';
          token.markup = close.markup = '';
          token.map[1] = row;
          const divider = new state.Token('section_break', '', 0);
          divider.map = [row, row + 1];
          divider.block = true;
          state.tokens.push(token, body, close, divider);
          i += 2;
          continue;
        }
      }
    }
    state.tokens.push(token);
  }
}

/** Live, article rendering and PDF sections share the exact same block rules. */
export function writeUpMarkdown() {
  const md = new MarkdownIt({ html: false, linkify: false, maxNesting: 32 });
  // Offline notes never fetch linked media or turn user HTML into active elements.
  md.disable(['image', 'link', 'autolink', 'reference']);
  md.block.ruler.before('lheading', 'display_formula', displayFormula, { alt: ['paragraph'] });
  md.core.ruler.after('block', 'section_breaks', sectionBreaks);
  md.renderer.rules['section_break'] = () => '';
  return md;
}

const blocks = writeUpMarkdown();
blocks.core.ruler.enableOnly(['normalize', 'block', 'section_breaks']);

/** Use original source offsets, never Markdown-it's normalized text. Between breaks
 * discard only empty boundary lines, preserving indentation and Markdown hard breaks. */
export function writeUpParts(source: string): readonly string[] {
  if (!source.trim()) return [];
  if (!source.includes('---')) return [source];
  const breaks = blocks.parse(source, {}).filter((t) => t.type === 'section_break');
  if (!breaks.length) return [source];
  const { rows, starts } = sourceLines(source);
  const parts: string[] = [];
  let first = 0;
  function add(end: number) {
    while (first < end && !rows[first]?.trim()) first++;
    while (end > first && !rows[end - 1]?.trim()) end--;
    if (first >= end) return;
    const to = (starts[end - 1] ?? 0) + (rows[end - 1]?.length ?? 0);
    parts.push(source.slice(starts[first], to));
  }
  for (const token of breaks) {
    if (!token.map) continue;
    add(token.map[0]);
    first = token.map[1];
  }
  add(rows.length);
  return parts;
}
