/**
 * The data behind the web app's Objects and Claims panels (SPEC §15), computed from the
 * editor's state with the owners' functions: objects grouped by layer with the Undefined
 * and Inexact reasons of their values (SPEC §4: shown as undefined, never as garbage);
 * the claims with their live three-valued badges for the CURRENT figure (packages/claims'
 * evalClaim: never a sampler, SPEC §10.2); the assume lines with the current figure's
 * status (claims' hypothesesInFigure, note B of Run 8b); and the line of each claim and
 * assumption in the printed text, so the panel can say where a statement is.
 */
import { evalClaim, type ClaimValue } from '@geomira/claims/eval-claim';
import { hypothesesInFigure, type FigureStatus } from '@geomira/claims/figure-hypotheses';
import type { Document } from '@geomira/kernel/document';
import type { Registry } from '@geomira/kernel/registry';
import { solutionFamilies } from '@geomira/kernel/condition';
import { atInfinityText } from '@geomira/kernel/ideal';
import { refsOf } from '@geomira/kernel/expr';
import { formatExpr } from '@geomira/kernel/selector';
import { documentStyles } from '@geomira/scene/style';
import { print } from '@geomira/lang/print';
import { printShort } from '@geomira/lang/print-short';
import { scriptDocument } from './script-ink';
import { dragBase } from './drag';
import type { EditorEnv, EditorState } from './state';

export interface ObjectRow {
  readonly id: number;
  readonly name: string;
  /** The definition as text, with names. */
  readonly definition: string;
  /** The value's kind (point, line, …, undefined, inexact). */
  readonly kind: string;
  readonly status: 'ok' | 'undefined' | 'inexact';
  /** Why the value is Undefined or Inexact. */
  readonly reason?: string;
  /** What the panel shows for a value that is not drawn: "at infinity, direction θ°" (ADR-0040). */
  readonly note?: string;
  /** A managed image of a derived layer. */
  readonly managed: boolean;
  readonly hidden: boolean;
  /** Other drawing restrictions; the object eye changes style, never a layer. */
  readonly visibilityNote?: string;
  /** The colour it is drawn in; null: the ink. */
  readonly colour: string | null;
  /** Whether the Move tool can drag it (drag.ts), for the row's mark. */
  readonly movable: boolean;
  /** The objects its definition names, ringed on the canvas while the row is hovered. */
  readonly parents: readonly number[];
}

export interface LayerGroup {
  readonly id: string;
  readonly name: string;
  readonly derived: boolean;
  readonly visible: boolean;
  readonly rows: readonly ObjectRow[];
}

function rowOf(
  state: EditorState,
  o: Document['objects'][number],
  names: Names,
  style: import('@geomira/kernel/document').Style,
  note: string | undefined,
): ObjectRow {
  const v = state.values.values.get(o.id);
  const row = {
    id: o.id,
    name: o.name,
    definition: formatExpr(o.def, names),
    managed: o.managedBy !== undefined,
    hidden: style.hidden === true,
    colour: style.color ?? null,
    movable: typeof dragBase(state.doc, o.id, state.values) === 'number',
    parents: [...new Set(refsOf(o.def))],
    ...(note === undefined ? {} : { visibilityNote: note }),
  };
  if (v === undefined)
    return { ...row, kind: 'undefined', status: 'undefined', reason: 'not evaluated' };
  if (v.kind === 'undefined' || v.kind === 'inexact')
    return { ...row, kind: v.kind, status: v.kind, reason: v.reason };
  if (v.kind === 'ideal_point')
    return { ...row, kind: v.kind, status: 'ok', note: atInfinityText(v.d) };
  if (v.kind === 'ideal_line')
    return { ...row, kind: v.kind, status: 'ok', note: 'the line at infinity (not drawn)' };
  return { ...row, kind: v.kind, status: 'ok' };
}

type Names = (id: number) => string | undefined;

function conditionInternals(state: EditorState): Set<number> {
  const hidden = new Set<number>();
  const byId = new Map(state.doc.objects.map((o) => [o.id, o]));
  for (const { name, members } of solutionFamilies(state.doc)) {
    const first = members[0];
    for (const o of members) {
      const path = o.def.kind === 'call' ? o.def.args[0] : undefined;
      const helper = path?.kind === 'ref' ? byId.get(path.id) : undefined;
      if (!helper || helper.def.kind !== 'call') continue;
      hidden.add(helper.id);
      const desc = helper.def.args[0];
      if (o !== first && desc?.kind === 'str' && desc.value.endsWith('/unbound')) hidden.add(o.id);
    }
    const alias = state.doc.objects.find((o) => o.name === name);
    if (alias?.def.kind === 'ref' && alias.def.id === first?.id) hidden.add(alias.id);
  }
  for (const o of state.doc.objects) {
    const desc =
      o.def.kind === 'call' && o.def.tool === 'condition_path' ? o.def.args[0] : undefined;
    const [family, mode] = desc?.kind === 'str' ? desc.value.split('/') : [];
    if (mode === 'region' || (family === 'shared-angle' && mode === 'locus')) {
      const v = state.values.values.get(o.id);
      if (v?.kind === 'undefined' || v?.kind === 'inexact') hidden.add(o.id);
    }
  }
  return hidden;
}

/** Every layer with its objects, in construction order (an object in two layers is in both). */
export function objectsByLayer(state: EditorState): LayerGroup[] {
  const styles = documentStyles(state.doc);
  const internal = conditionInternals(state);
  const byId = new Map(state.doc.objects.map((x) => [x.id, x.name]));
  const names: Names = (id) => byId.get(id);
  return state.doc.layers.map((l) => ({
    id: l.id,
    name: l.name,
    derived: l.rule !== undefined,
    visible: l.visible,
    rows: state.doc.objects
      .filter((o) => o.layers.includes(l.id) && !internal.has(o.id))
      .map((o) => rowOf(state, o, names, styles.effective(o), styles.restriction(o))),
  }));
}

export interface StatementLine {
  /** 1-based line in print(doc). */
  readonly line: number;
  readonly text: string;
}

/**
 * The line of every claim and assumption in the printed text. The printer writes the
 * assumptions, then the claims, each on one line starting with `assume ` / `claim `, in the
 * document's order (comment lines start with `#`, object lines with a name).
 */
export function statementLines(
  doc: Document,
  registry?: Registry,
): {
  claims: Map<number, StatementLine>;
  assumptions: Map<number, StatementLine>;
} {
  const script = scriptDocument(doc);
  const lines = print(script).split('\n');
  // The text panel shows the short notation (ADR-0061), where two branches may share a line:
  // the line NUMBERS are that text's; the statements' own text is the same in both.
  const shown = registry === undefined ? lines : printShort(script, registry).split('\n');
  const numbers = (prefix: string) =>
    shown.flatMap((text, i) => (text.startsWith(prefix) ? [i + 1] : []));
  const at = (prefix: string) => {
    const ns = numbers(prefix);
    return lines
      .filter((text) => text.startsWith(prefix))
      .map((text, k) => ({ line: ns[k] ?? 0, text }));
  };
  const [a, c] = [at('assume '), at('claim ')];
  return {
    claims: new Map(doc.claims.flatMap((x, i) => (c[i] === undefined ? [] : [[x.id, c[i]]]))),
    assumptions: new Map(
      doc.assumptions.flatMap((x, i) => (a[i] === undefined ? [] : [[x.id, a[i]]])),
    ),
  };
}

export interface ClaimRow {
  readonly id: number;
  readonly line: number;
  readonly text: string;
  readonly badge: ClaimValue;
}

/** The claims with their badges for the current figure (evalClaim, deterministic). */
export function claimRows(state: EditorState, env: EditorEnv): ClaimRow[] {
  const lines = statementLines(state.doc, env.registry).claims;
  return state.doc.claims.map((c) => ({
    id: c.id,
    line: lines.get(c.id)?.line ?? 0,
    text: lines.get(c.id)?.text ?? `claim ${c.kind}`,
    badge: evalClaim(state.doc, c.id, env.registry),
  }));
}

export interface HypothesisRow {
  readonly id: number;
  readonly line: number;
  readonly text: string;
  readonly status: FigureStatus;
  /** The plain sentence when the current figure does not satisfy the line. */
  readonly message: string | null;
}

/** The assume lines and whether the current figure satisfies each (note B of Run 8b). */
export function hypothesisRows(state: EditorState, env: EditorEnv): HypothesisRow[] {
  const lines = statementLines(state.doc, env.registry).assumptions;
  return hypothesesInFigure(state.doc, env.registry).map((h) => ({
    id: h.id,
    line: lines.get(h.id)?.line ?? 0,
    text: lines.get(h.id)?.text ?? `assume ${h.text}`,
    status: h.status,
    message: h.message,
  }));
}

/** The groups with the rows whose name, definition or kind holds every word of `query`. */
export function searchObjects(groups: readonly LayerGroup[], query: string): LayerGroup[] {
  const words = query
    .toLowerCase()
    .split(/\s+/u)
    .filter((w) => w !== '');
  if (words.length === 0) return [...groups];
  return groups.flatMap((g) => {
    const rows = g.rows.filter((r) => {
      const text = `${r.name} ${r.definition} ${r.kind} ${r.reason ?? ''}`.toLowerCase();
      return words.every((w) => text.includes(w));
    });
    return rows.length === 0 ? [] : [{ ...g, rows }];
  });
}
