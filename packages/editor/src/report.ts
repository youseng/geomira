/**
 * The debug report (SPEC §12): the document's text, the app version, the last edits (the
 * editor's log, at most LOG_LENGTH = 50) and the user agent, as one plain-text report a
 * user can paste into a bug report. Pure: the app passes its version and the user agent.
 * Edits are written as JSON (bigints as decimal strings, so exact literals survive).
 */
import { withoutNotes } from '@geomira/kernel/views';
import { print } from '@geomira/lang/print';
import type { Edit } from './edit';
import type { EditorState } from './state';

export interface ReportInfo {
  readonly appVersion: string;
  readonly userAgent: string;
}

/** Only these edits have payloads safe to serialize whole. New edits default to a summary. */
const PUBLIC_EDITS: readonly string[] = Object.freeze([
  'add',
  'remove',
  'rename',
  'redefine',
  'style',
  'liveStyle',
  'setLayers',
  'move',
  'addLayer',
  'updateLayer',
  'removeLayer',
  'addDerivedLayer',
  'updateRule',
  'removeRule',
  'addClaim',
  'removeClaim',
  'renameClaim',
  'addAssumption',
  'removeAssumption',
  'addStroke',
  'docViewport',
  'viewport',
  'select',
  'hover',
  'activeLayer',
  'tool',
  'toolValue',
  'toolMapOnly',
  'dragStart',
  'dragMove',
  'dragLabel',
  'dragEnd',
  'dragCancel',
  'undo',
  'redo',
  'setCommand',
  'removeCommand',
  'expandCommand',
  'addTextBox',
  'liveText',
  'finishText',
] satisfies Edit['kind'][]);

/**
 * Redact each historical event independently of the current document. A batch label can
 * contain user input. Neither the label nor any cached parse belongs in a public report.
 * Keep literal construction snippets for diagnostics, but summarize source with directives,
 * comments or quoted text wholesale. Never try to remove notes by parsing string escapes.
 */
function publicEdit(entry: unknown): object {
  if (
    typeof entry !== 'object' ||
    entry === null ||
    !('kind' in entry) ||
    typeof entry.kind !== 'string'
  )
    return { kind: 'unknown' };
  const { kind } = entry;
  if (kind === 'batch')
    return 'edits' in entry && Array.isArray(entry.edits)
      ? { kind, edits: entry.edits.map(publicEdit) }
      : { kind };
  if (kind === 'replaceText')
    return 'text' in entry && typeof entry.text === 'string' && !/[@#"]/u.test(entry.text)
      ? { kind, text: entry.text }
      : { kind };
  return PUBLIC_EDITS.includes(kind) ? entry : { kind };
}

function json(x: unknown): string {
  return JSON.stringify(x, (_k, v: unknown) => (typeof v === 'bigint' ? v.toString() : v));
}

export function debugReport(state: EditorState, info: ReportInfo): string {
  return [
    '# GEOMIRA debug report',
    `app version: ${info.appVersion}`,
    `user agent: ${info.userAgent}`,
    `edits (last ${String(state.log.length)}, oldest first):`,
    ...state.log.map((e, i) => `${String(i + 1)}. ${json(publicEdit(e))}`),
    'text:',
    print(withoutNotes(state.doc)),
  ].join('\n');
}
