/**
 * The command bar (SPEC §15): one line of the language, or a GUI tool. A statement is
 * applied as the document's text with the line appended (one `replaceText` edit, so it is
 * exactly what typing the line at the end of the text panel does: same parser, same ids
 * kept, one history entry); its diagnostics come back on line 1, the command's own line.
 * A tool's id or label (optionally after `tool`) switches the active tool. A statement that
 * defines an object as the same construction as another object of the figure (m =
 * line(B, A) when l = line(A, B) exists) is refused with the language's message (ADR-0029).
 *
 * Completions come from the registry (the only enumeration of tools), the document's
 * object names, the statement keywords, the claim and assumption kinds of packages/claims
 * and the GUI tool table: data, never a hand-written list of tools.
 */
import { CLAIM_KINDS } from '@geomira/claims/kinds';
import { ASSUMPTION_KINDS } from '@geomira/claims/hypotheses';
import { sameConstruction } from '@geomira/kernel/construction-key';
import type { Document } from '@geomira/kernel/document';
import { exprEquals } from '@geomira/kernel/expr';
import type { Signature } from '@geomira/kernel/tool';
import { error, type Diagnostic } from '@geomira/lang/diagnostic';
import { print } from '@geomira/lang/print';
import { sameConstructionMessage } from '@geomira/lang/same-construction';
import { splitStatements, type StatementPiece } from '@geomira/lang/statements';
import type { Size } from '@geomira/scene/viewport';
import { commandName, unnamedRhs } from './command-names';
import { triangleCommand, triangleRequest } from './command-triangle';
import { applyEdit } from './edit';
import type { EditResult } from './result';
import { envFor, type EditorEnv, type EditorState } from './state';
import { moveCountError } from './move-config';
import { traceStatements } from './trace-command';
import { TOOLS, type ToolUI } from './tools';
import { withTyped } from './tool-library';

export type CommandResult =
  | { readonly kind: 'edit'; readonly result: Extract<EditResult, { ok: true }> }
  | {
      readonly kind: 'error';
      readonly reason: string;
      /** Diagnostics of the command, on line 1. */
      readonly diagnostics: readonly Diagnostic[];
    };

/** Statement keywords offered at the start of a line (SPEC §11.1). */
const KEYWORDS: readonly string[] = Object.freeze([
  'claim',
  'assume',
  'triangle',
  'points',
  'style',
  'label',
  'command',
  'result',
  'repeat',
  'end',
  '@layer',
  '@view',
  '@viewport',
  '@title',
  '@author',
]);

/** At most this many completions are offered. */
export const MAX_COMPLETIONS = 12;

function guiTool(line: string): ToolUI | undefined {
  const t = line
    .replace(/^tool\s+/u, '')
    .trim()
    .toLowerCase();
  return TOOLS.find((x) => x.id === t || x.label.toLowerCase() === t);
}

/**
 * The index of the printed line a single-valued directive command replaces (`@title`,
 * `@author`, `@viewport`: a document has at most one of each), or undefined. Strings are
 * printed with their newlines escaped, so a line that starts with the directive is it.
 */
function replacedLine(lines: readonly string[], command: string): number | undefined {
  const m = /^@(title|author|viewport)(?=\s|$)/u.exec(command);
  if (m === null) return undefined;
  const i = lines.findIndex((l) => new RegExp(`^${m[0]}(?=\\s|$)`, 'u').test(l));
  return i >= 0 ? i : undefined;
}

/**
 * The language's diagnostic, on the command's line, for an object the command defined (new,
 * or with a new definition) that is the same construction as another user object of `neu`;
 * or undefined. Images (managed) are not compared.
 */
function duplicateDefinition(
  old: Document,
  neu: Document,
  width: number,
  env: EditorEnv,
): Diagnostic | undefined {
  const names = (id: number) => neu.objects.find((o) => o.id === id)?.name;
  for (const o of neu.objects) {
    const before = old.objects.find((x) => x.id === o.id);
    if (o.managedBy !== undefined || (before !== undefined && exprEquals(before.def, o.def)))
      continue;
    const same = sameConstruction(neu, o.def, env.registry.forDocument(neu), { except: o.id });
    if (same === undefined) continue;
    const m = sameConstructionMessage(o.name, same, names);
    return error({ line: 1, column: 1, endColumn: width + 1 }, m.message, m.hint);
  }
  return undefined;
}

/** Runs one command (see the module comment). Never throws. */
export function runCommand(
  state: EditorState,
  line: string,
  env: EditorEnv,
  size?: Size,
): CommandResult {
  const trimmed = line.trim();
  if (trimmed === '') return { kind: 'error', reason: 'type a statement', diagnostics: [] };
  const move = /^move\s+(\S+)\s+such\s+that\s+(.+)$/iu.exec(trimmed);
  if (move?.[1] && move[2]) {
    const conditions = move[2].split(/\s+and\s+/iu);
    const reason = moveCountError(conditions.length);
    if (reason) return { kind: 'error', reason, diagnostics: [] };
    const result = applyEdit(state, { kind: 'tool', tool: 'move_such_that' }, env);
    if (!result.ok) return { kind: 'error', reason: result.reason, diagnostics: [] };
    const toolState = { ...result.state.toolState, moveRequest: { point: move[1], conditions } };
    return { kind: 'edit', result: { ...result, state: { ...result.state, toolState } } };
  }
  const tool = guiTool(trimmed);
  if (tool !== undefined) {
    const r = applyEdit(state, { kind: 'tool', tool: tool.id }, env);
    return r.ok
      ? { kind: 'edit', result: r }
      : { kind: 'error', reason: r.reason, diagnostics: [] };
  }
  return statementsCommand(state, line, env, size);
}

type CommandOrigin = StatementPiece & { prefix?: number };
/** Parse ordinary batches once. Shorthands use earlier statements to resolve names and positions. */
function statementsCommand(
  state: EditorState,
  line: string,
  env: EditorEnv,
  size?: Size,
): CommandResult {
  // The user's own tools join the figure with the statement that calls them (ADR-0280).
  const typed = withTyped(state.doc, line, env.library ?? []);
  const own = typed === undefined ? state : { ...state, doc: typed };
  const lines = print(own.doc).trimEnd().split('\n');
  const origins = new Map<number, CommandOrigin>();
  const pieces = splitStatements(line).flatMap((piece) =>
    traceStatements(piece.text).map((text) => ({ ...piece, text })),
  );
  if (pieces.length === 0)
    return { kind: 'error', reason: 'the statement changes nothing', diagnostics: [] };
  for (const piece of pieces) {
    const index = replacedLine(lines, piece.text) ?? lines.length;
    const tri = triangleRequest(piece.text);
    const rhs = unnamedRhs(piece.text);
    let current = own;
    if (origins.has(index + 1) || (origins.size > 0 && (tri || rhs !== undefined))) {
      // Allocate names and locate vertices against the valid prefix, without committing it.
      const prefix = validateBatch(state, lines, origins, line.length, env);
      if (prefix.kind === 'error') return prefix;
      current = prefix.result.state;
    }
    if (tri) {
      const result = triangleCommand(current, tri, size ?? { width: 600, height: 400 });
      if (typeof result === 'string') return { kind: 'error', reason: result, diagnostics: [] };
      for (const definition of result) origins.set(lines.push(definition), piece);
    } else if (rhs !== undefined) {
      const prefix = commandName(current.doc, rhs, env.registry) + ' = ';
      lines[index] = prefix + rhs;
      origins.set(index + 1, { ...piece, prefix: prefix.length });
    } else {
      lines[index] = piece.text;
      origins.set(index + 1, piece);
    }
  }
  const result = validateBatch(state, lines, origins, line.length, env);
  if (result.kind === 'edit' && result.result.state.doc === state.doc)
    return { kind: 'error', reason: 'the statement changes nothing', diagnostics: [] };
  return result;
}

function validateBatch(
  state: EditorState,
  lines: readonly string[],
  origins: ReadonlyMap<number, CommandOrigin>,
  width: number,
  env: EditorEnv,
): CommandResult {
  const result = applyEdit(state, { kind: 'replaceText', text: `${lines.join('\n')}\n` }, env);
  if (!result.ok) {
    const diagnostics = (result.diagnostics ?? []).map((d) => {
      const origin = origins.get(d.line);
      const column = (n: number) => (origin?.start ?? 0) + Math.max(1, n - (origin?.prefix ?? 0));
      return { ...d, line: 1, column: column(d.column), endColumn: column(d.endColumn) };
    });
    return { kind: 'error', reason: result.reason, diagnostics };
  }
  const duplicate = duplicateDefinition(state.doc, result.state.doc, width, env);
  return duplicate === undefined
    ? { kind: 'edit', result }
    : { kind: 'error', reason: duplicate.message, diagnostics: [duplicate] };
}

export interface Completion {
  readonly label: string;
  /** What replaces the word before the cursor. */
  readonly insert: string;
  readonly detail: string;
  readonly kind: 'tool' | 'object' | 'keyword' | 'claim' | 'assumption' | 'gui';
}

function signatureText(name: string, s: Signature): string {
  const params = [...s.params, ...(s.rest === undefined ? [] : [`${s.rest}…`])];
  return `${name}(${params.join(', ')})`;
}

/** The word being typed before the cursor and where it starts. */
function wordAt(text: string, cursor: number): { word: string; start: number } {
  const before = text.slice(0, Math.max(0, Math.min(cursor, text.length)));
  const m = /[@\\\p{L}_][\p{L}\p{N}_']*$/u.exec(before);
  return m === null ? { word: '', start: before.length } : { word: m[0], start: m.index };
}

/** The figure's tools and the user's own, for completions. */
function typingEnv(state: EditorState, env: EditorEnv): EditorEnv {
  const library = env.library ?? [];
  const names = library.map((c) => `${c.name}(`).join(' ');
  return envFor(withTyped(state.doc, names, library) ?? state.doc, env);
}

function toolCompletions(env: EditorEnv): Completion[] {
  return env.registry.tools.map((t) => ({
    label: t.name,
    insert: `${t.name}(`,
    detail: t.signatures.map((s) => signatureText(t.name, s)).join(' | '),
    kind: 'tool',
  }));
}

function lineStart(state: EditorState, env: EditorEnv): Completion[] {
  const keywords: Completion[] = KEYWORDS.map((k) => ({
    label: k,
    insert: `${k} `,
    detail: 'statement',
    kind: 'keyword',
  }));
  const gui: Completion[] = TOOLS.map((t) => ({
    label: t.label,
    insert: t.id,
    detail: `tool (key ${t.key}): ${t.help}`,
    kind: 'gui',
  }));
  return [...keywords, ...gui, ...toolCompletions(env), ...objects(state)];
}

function objects(state: EditorState): Completion[] {
  return state.doc.objects.map((o) => ({
    label: o.name,
    insert: o.name,
    detail: 'object',
    kind: 'object',
  }));
}

/** The candidates for the position: after claim / assume, at the start, or in an expression. */
function candidates(state: EditorState, head: string, env: EditorEnv): Completion[] {
  if (/^\s*claim\s+[\p{L}_]*$/u.test(head))
    return CLAIM_KINDS.map((k) => ({
      label: k.name,
      insert: `${k.name}(`,
      detail: `claim ${k.name}(${[...k.params, ...(k.rest === undefined ? [] : [`${k.rest}…`])].join(', ')})`,
      kind: 'claim',
    }));
  if (/^\s*assume\s+[\p{L}_]*$/u.test(head))
    return ASSUMPTION_KINDS.map((k) => ({
      label: k,
      insert: `${k}(`,
      detail: `assume ${k}(…)`,
      kind: 'assumption',
    }));
  if (/^\s*[@\\\p{L}_][\p{L}\p{N}_']*$/u.test(head) || head.trim() === '')
    return lineStart(state, env);
  return [...toolCompletions(env), ...objects(state)];
}

/** Completions of the word before `cursor` in `text` (prefix matches, best first). */
export function completions(
  state: EditorState,
  text: string,
  cursor: number,
  env: EditorEnv,
): Completion[] {
  const { word, start } = wordAt(text, cursor);
  const head = text.slice(0, start + word.length);
  const w = word.toLowerCase();
  const seen = new Set<string>();
  return candidates(state, head, typingEnv(state, env))
    .filter((c) => c.label.toLowerCase().startsWith(w) && c.label !== word)
    .filter((c) => {
      const key = `${c.kind}:${c.label}`;
      if (seen.has(key)) return false;
      seen.add(key);
      return true;
    })
    .sort((a, b) => a.label.length - b.label.length || (a.label < b.label ? -1 : 1))
    .slice(0, MAX_COMPLETIONS);
}

/** The text and cursor after accepting `c` for the word before `cursor`. */
export function acceptCompletion(
  text: string,
  cursor: number,
  c: Completion,
): { text: string; cursor: number } {
  const { word, start } = wordAt(text, cursor);
  const end = start + word.length;
  return {
    text: text.slice(0, start) + c.insert + text.slice(end),
    cursor: start + c.insert.length,
  };
}
