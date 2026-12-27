/** The portable envelope wraps the unmodified version 1 construction. Version 2
 * adds the Markdown. Version 3 includes it (even if empty) and the handout layout. */
import type { Document } from '@geomira/kernel/document';
import type { Registry } from '@geomira/kernel/registry';
import { error, warning, type Diagnostic } from './diagnostic';
import { MAX_HANDOUT_CHARS, validateHandout, type PortableHandout } from './handout';
import { readVersion } from './migrate';
import { parse, type ParseOptions } from './parse';
import { print } from './print';

export { validateHandout } from './handout';
export type {
  PortableDiagram,
  PortableHandout,
  PortablePage,
  PortablePageBreak,
  PortableSection,
  PortableWriting,
} from './handout';

export interface PortableDocument extends Document {
  readonly writeUp?: string;
  readonly handout?: PortableHandout;
  /** Recovery message for this open only. Never serialized. */
  readonly handoutIssue?: string;
}

export function printPortable(doc: PortableDocument): string {
  const text = print(doc);
  const handout = doc.handout && validateHandout(doc.handout);
  if (!doc.writeUp && !handout) return text;
  const version = handout ? '3' : '2';
  const fields = ['@writeup ' + JSON.stringify(doc.writeUp ?? '')];
  if (handout) fields.push('@handout ' + JSON.stringify(handout));
  return text.replace(
    /(^|\n)@version 1([^\n]*)/u,
    (_line, beginning: string, suffix: string) =>
      `${beginning}@version ${version}${suffix}\n${fields.join('\n')}`,
  );
}

function readWriteUp(
  lines: string[],
  header: { line: number; version: number },
  diagnostics: Diagnostic[],
): string {
  let source: string | undefined;
  let seen = false;
  function reject(line: number, message: string): void {
    diagnostics.push(
      error(
        { line, column: 1, endColumn: 9 },
        message,
        'Use one @writeup followed by a JSON string.',
      ),
    );
  }
  for (const [i, raw] of lines.entries()) {
    if (!/^[ \t]*@writeup\b/u.test(raw)) continue;
    lines[i] = '';
    if (seen) reject(i + 1, 'Duplicate @writeup');
    seen = true;
    try {
      const value: unknown = JSON.parse(raw.replace(/^[ \t]*@writeup[ \t]*/u, ''));
      if (typeof value === 'string') source = value;
      else reject(i + 1, 'Expected write-up text');
    } catch {
      reject(i + 1, 'Invalid write-up string');
    }
  }
  if (!seen) reject(header.line, `Version ${String(header.version)} requires a write-up field`);
  return source ?? '';
}

function readHandout(
  lines: string[],
  header: number,
  diagnostics: Diagnostic[],
): Pick<PortableDocument, 'handout' | 'handoutIssue'> {
  let line = header,
    column = 1;
  let value: string | undefined;
  let duplicate = false;
  for (const [i, raw] of lines.entries()) {
    if (!/^[ \t]*@handout\b/u.test(raw)) continue;
    lines[i] = '';
    if (value !== undefined) duplicate = true;
    line = i + 1;
    column = raw.indexOf('@handout') + 1;
    value = raw.replace(/^[ \t]*@handout[ \t]*/u, '').replace(/\r$/u, '');
  }
  function recover(reason: string) {
    const handoutIssue = 'The saved handout layout ' + reason + '. Using the default layout.';
    diagnostics.push(
      warning(
        { line, column, endColumn: column + 8 },
        handoutIssue,
        'Use one @handout with valid layout data or set up the handout again.',
      ),
    );
    return { handoutIssue };
  }
  if (duplicate) return recover('appears more than once');
  if (value === undefined) return recover('is missing');
  if (value.length > MAX_HANDOUT_CHARS) return recover('is too large');
  try {
    const data: unknown = JSON.parse(value);
    const handout = validateHandout(data);
    return handout ? { handout } : recover('has invalid settings');
  } catch {
    return recover('contains invalid JSON');
  }
}

export function parsePortable(
  text: string,
  registry: Registry,
  options?: ParseOptions,
): {
  readonly doc: PortableDocument;
  readonly diagnostics: readonly Diagnostic[];
} {
  const header = readVersion(text);
  if (header?.version !== 2 && header?.version !== 3) return parse(text, registry, options);
  const lines = text.replace(/^\uFEFF/u, '').split('\n');
  const diagnostics: Diagnostic[] = [];
  // Blank the envelope rows instead of removing them so source line numbers survive.
  const at = header.line - 1;
  lines[at] = (lines[at] ?? '').replace(/@version[ \t]+[0-9]+/u, '@version 1');
  const writeUp = readWriteUp(lines, header, diagnostics);
  const layout = header.version === 3 ? readHandout(lines, header.line, diagnostics) : {};
  const result = parse(lines.join('\n'), registry, options);
  return {
    doc: { ...result.doc, writeUp, ...layout },
    diagnostics: [...diagnostics, ...result.diagnostics].sort(
      (a, b) => a.line - b.line || a.column - b.column,
    ),
  };
}
