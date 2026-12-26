import type { RecoveryState, Revision } from '@geomira/editor/persistence';
import type { Diagnostic } from '@geomira/lang/diagnostic';
import { lexLine } from '@geomira/lang/lexer';
import type { RecoveryEntry } from './persistence-types';

/** Each row keeps the head and conflicts observed when its actions were offered (ADR-0067). */
export function recoveryEntries(
  state: RecoveryState,
  pending: readonly Revision[],
): readonly RecoveryEntry[] {
  const heads = new Map(state.revisions.map((r) => [r.documentId, r.id]));
  function row(r: Revision, inMemory: boolean): RecoveryEntry {
    return {
      ...r,
      id: inMemory ? `pending:${r.sessionId}` : r.id,
      pending: inMemory,
      conflict: !inMemory && state.conflicts.includes(r.id),
      observation: { headId: heads.get(r.documentId) ?? null, conflicts: state.conflicts },
    };
  }
  return [
    ...state.revisions.map((r) => row(r, false)),
    ...pending.map((r) => row(r, true)),
  ].reverse();
}

/** Identify just the broken view directives, once per line, without quoting any note. */
function omittedViews(text: string, errors: readonly Diagnostic[]): string[] {
  const lines = text.split('\n');
  const broken = new Set(errors.map((d) => d.line));
  const omitted: string[] = [];
  for (const line of broken) {
    const [directive, name] = lexLine(lines[line - 1] ?? '', line).tokens;
    if (directive?.kind !== 'directive' || directive.value !== 'view') continue;
    const at = `line ${String(line)}`;
    omitted.push(name?.kind === 'name' ? `${name.text} (${at})` : at);
  }
  return omitted;
}

/** Only a whole parse can continue editing the selected revision. Keep the raw bytes for repair. */
export function partialNotice(text: string, diagnostics: readonly Diagnostic[]) {
  const errors = diagnostics.filter((d) => d.severity === 'error');
  if (errors.length === 0) return null;
  const views = omittedViews(text, errors);
  const missing = views.length > 0 ? ` Omitted views — ${views.join(', ')}.` : '';
  return {
    tone: 'error' as const,
    text: `Some lines had errors and were left out.${missing}`,
    diagnostics: errors,
    originalText: text,
  };
}
