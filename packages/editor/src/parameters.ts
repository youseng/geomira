/** ADR-0326. Only a named param with a free third argument is adjustable. */
import { findObject, type DocObject, type Document } from '@geomira/kernel/document';
import { expressionValue } from '@geomira/kernel/evaluate';
import { call, lit, type Expr } from '@geomira/kernel/expr';
import { litText } from '@geomira/lang/print-expr';
import { decimalText } from '@geomira/num/decimal';
import {
  add,
  compare,
  div,
  formatRational,
  fromNumber,
  mul,
  parseRational,
  rational,
  sub,
  tryToNumber,
  type Rational,
} from '@geomira/num/rational';
import type { DocumentEdit } from './document-edit';
import { lockOf } from './locked';
import type { EditorState } from './state';

export interface LiveParameter {
  readonly kind: 'liveParameter';
  readonly id: number;
  readonly value: string;
  readonly session: 'start' | 'continue';
}

export const SLIDER_STEPS = 1000;

/** A short terminating decimal where possible, otherwise the exact fraction. */
function readable(r: Rational): string {
  return 10n ** 16n % r.den === 0n ? decimalText(r, -16) : formatRational(r);
}

function bound(state: EditorState, e: Expr) {
  if (e.kind === 'lit') return { value: e.value, text: litText(e) };
  const n = expressionValue(e, state.values);
  if (n.kind !== 'number') return;
  if (n.exact) return { value: n.exact, text: readable(n.exact) };
  const parsed = parseRational(String(n.v));
  return { value: parsed.ok ? parsed.value : fromNumber(n.v), text: String(n.v) };
}

function free(o: DocObject) {
  const { def } = o;
  if (def.kind !== 'call' || def.tool !== 'param' || o.managedBy !== undefined) return;
  const [min, max, value] = def.args;
  return min && max && value?.kind === 'lit' ? { min, max, value } : undefined;
}

/** Slider edits keep the original bound expressions by identity. Stop at a new
 * definition (including a Text rewrite), or at the start of the available history. */
function initialValue(earlier: readonly Document[], o: DocObject) {
  const start = free(o);
  if (!start) return '';
  let first = start;
  for (let i = earlier.length - 1; i >= 0; i--) {
    const doc = earlier[i];
    const obj = doc && findObject(doc, o.id);
    const prev = obj && free(obj);
    if (!prev || prev.min !== start.min || prev.max !== start.max) break;
    first = prev;
  }
  return litText(first.value);
}

function parameter(state: EditorState, o: DocObject) {
  const args = free(o);
  if (!args || lockOf(state.doc, o)) return;
  const low = bound(state, args.min),
    high = bound(state, args.max);
  if (!low || !high || compare(low.value, high.value) >= 0) return;
  const size = sub(high.value, low.value);
  const t = tryToNumber(div(sub(args.value.value, low.value), size));
  const position = Math.round(SLIDER_STEPS * Math.max(0, Math.min(1, t ?? 0)));
  return { id: o.id, name: o.name, low, high, position, value: litText(args.value) };
}

export function parameterRows(state: EditorState, baseline?: Document) {
  const earlier = baseline ? [baseline] : state.history.past.map((h) => h.before);
  return state.doc.objects.flatMap((o) => {
    const row = parameter(state, o);
    return row ? [{ ...row, initial: initialValue(earlier, o) }] : [];
  });
}
export type ParameterRow = ReturnType<typeof parameterRows>[number];

/** Normalize the track to integer ticks so the browser never rounds a bound.
 * Endpoints keep their original spelling, including fractional bounds. */
export function sliderText({ low, high, value: current }: ParameterRow, tick: number): string {
  if (!Number.isInteger(tick) || tick < 0 || tick > SLIDER_STEPS) return current;
  const t = rational(BigInt(tick), BigInt(SLIDER_STEPS));
  const value = add(low.value, mul(sub(high.value, low.value), t));
  const text = tick === 0 ? low.text : tick === SLIDER_STEPS ? high.text : '';
  return text && !/[eE]/u.test(text) ? text : readable(value);
}

function numberText(value: string) {
  return value
    .trim()
    .replace(/^−/u, '-')
    .replace(/^\+/u, '')
    .replace(/^\./u, '0.')
    .replace(/^-\./u, '-0.');
}

/** Check both the exact interval and the ordinary evaluation. A value can be
 * indistinguishable from a boundary in doubles, or ambiguous at the current scale. */
export function parameterChange(state: EditorState, e: LiveParameter): DocumentEdit | string {
  const o = findObject(state.doc, e.id);
  const args = o && free(o);
  const row = o && parameter(state, o);
  if (!args || !row) return 'Choose an unlocked parameter with a numeric value.';
  const text = numberText(e.value);
  const parsed = parseRational(text.replace(/°$/u, ''));
  if (!parsed.ok) return 'Enter a number such as 0.5 or 1/3.';
  if (compare(parsed.value, row.low.value) < 0 || compare(parsed.value, row.high.value) > 0)
    return 'Enter a value from ' + row.low.text + ' to ' + row.high.text + '.';
  const def = call('param', [args.min, args.max, lit(parsed.value, text)]);
  if (expressionValue(def, state.values).kind !== 'number')
    return 'Choose a value farther from the bounds.';
  return { kind: 'redefine', id: e.id, def };
}
