/** Source helpers use the existing lexer, statement splitter and registry. */
import { lexLine } from '@geomira/lang/lexer';
import { splitStatements } from '@geomira/lang/statements';
import type { Registry } from '@geomira/kernel/registry';
import type { Diagnostic } from '@geomira/lang/diagnostic';
import { offsetOf } from './caret';

export interface SourcePart {
  readonly text: string;
  readonly kind: string;
}

/** The words that shape a command's block (docs/language.md, Commands). */
const COMMAND_WORDS: readonly string[] = ['command', 'result', 'repeat', 'end'];

export function highlightSource(text: string): readonly (readonly SourcePart[])[] {
  return text.split('\n').map((line, index) => {
    const result: SourcePart[] = [];
    let end = 0;
    const lexed = lexLine(line, index + 1);
    const [first, second] = lexed.tokens;
    const heads = first !== undefined && COMMAND_WORDS.includes(first.value);
    const keyword = heads && second?.value !== '=' ? first : undefined;
    for (const token of lexed.tokens) {
      const start = token.column - 1;
      if (start > end) result.push({ text: line.slice(end, start), kind: 'plain' });
      end = token.endColumn - 1;
      result.push({
        text: line.slice(start, end),
        kind: token === keyword ? 'keyword' : token.kind,
      });
    }
    if (end < line.length)
      result.push({
        text: line.slice(end),
        kind: lexed.comment === undefined ? 'plain' : 'comment',
      });
    return result;
  });
}

/** Explicit conversion only: nested separators, quoted strings and comments stay intact. */
export function commandLines(text: string): string {
  return text
    .split('\n')
    .map((line) => {
      const parts = splitStatements(line);
      return parts.length < 2 ? line : parts.map((p) => p.text).join('\n');
    })
    .join('\n');
}

export function diagnosticRange(text: string, d: Diagnostic): readonly [number, number] {
  return [
    offsetOf(text, { line: d.line - 1, column: d.column - 1 }),
    offsetOf(text, { line: d.line - 1, column: d.endColumn - 1 }),
  ];
}

/** Innermost open call at the caret; signatures are always read from the tool registry. */
export function signatureAt(text: string, cursor: number, registry: Registry): string | null {
  const line = text.slice(0, cursor).split('\n').at(-1) ?? '';
  const tokens = lexLine(line, 1).tokens;
  const calls: (string | null)[] = [];
  for (let i = 0; i < tokens.length; i++) {
    const token = tokens[i];
    if (token?.value === '(') {
      const name = tokens[i - 1]?.value;
      calls.push(name !== undefined && registry.get(name) !== undefined ? name : null);
    } else if (token?.value === ')') calls.pop();
  }
  const name = [...calls].reverse().find((x) => x !== null);
  if (name === undefined) return null;
  return (
    registry
      .get(name)
      ?.signatures.map(
        (s) =>
          `${name}(${[...s.params, ...(s.rest === undefined ? [] : [`${s.rest}…`])].join(', ')})`,
      )
      .join(' · ') ?? null
  );
}

/** The current physical source line and its offset, without changing surrounding text. */
export function lineAt(text: string, cursor: number) {
  const at = Math.max(0, Math.min(cursor, text.length));
  const start = at === 0 ? 0 : text.lastIndexOf('\n', at - 1) + 1;
  const end = text.indexOf('\n', at);
  return { start, text: text.slice(start, end < 0 ? text.length : end), cursor: at - start };
}

/** Do not offer executable-looking tokens inside comments or incomplete quoted literals. */
export function sourceCompletionsAllowed(text: string, cursor: number): boolean {
  const line = lineAt(text, cursor);
  const prefix = line.text.slice(0, line.cursor);
  const lexed = lexLine(prefix, 1);
  return (
    lexed.comment === undefined && !lexed.diagnostics.some((d) => prefix[d.column - 1] === '"')
  );
}
