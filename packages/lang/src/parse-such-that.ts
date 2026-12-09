/**
 * "A point satisfying a condition" (ADR-0087):
 *   `P on <carrier> such that <condition>[, <selector or phrase>…]`
 *   `P such that <condition>`                      (locus mode: the locus and P on it)
 * The targets are one name (P: P, or P_1, P_2, … for several solutions) or one name per
 * solution. The carrier is an expression, or `segment XY`, `ray XY`, `line XY`, `circle XYZ`;
 * a bare `XY` here is the SEGMENT XY (ADR-0087; elsewhere it is the line). The condition is a
 * relation of the claim notation's sides (`PA = PE`, `∠APB = 45°`, `∡PAB = ∡PCD`,
 * `PA = 2·PB`, `[PAB] = 5`, …) or a Geomdraw form (`PA ⟂ PB`, `A, P, X collinear`,
 * `P, A, B, C concyclic`, `PA ∥ ℓ`, `PA tangent ω`). After it, selectors (`near(B)`,
 * `same_side(C, AB)`, …) or the phrases `closer to B`, `farther from B`, `inside ω`,
 * `outside ω`, `on the same side of AB as C`, `on the opposite side of AB as C`.
 */
import type { ExprNode, NameRef, SelectorNode, Statement, SuchCondition } from './ast';
import { join } from './diagnostic';
import {
  cursor,
  describe,
  fail,
  here,
  isPunct,
  isWord,
  next,
  peek,
  since,
  type Cursor,
} from './cursor';
import { parseExpr, parseSelector } from './parse-expr';
import { geomdrawClaim } from './parse-geomdraw';
import { parseSide } from './parse-notation';
import { selectorSyntax } from './selectors';

/** Whether the line is a such-that statement (the words "such that" outside brackets). */
export function isSuchThat(c: Cursor): boolean {
  return thatIndex(c) >= 0;
}

/** The index of "that" after "such", or −1. */
function thatIndex(c: Cursor): number {
  for (let k = c.i; k + 1 < c.tokens.length; k++) {
    const [t, u] = [c.tokens[k], c.tokens[k + 1]];
    if (t?.kind === 'name' && t.value === 'such' && u?.kind === 'name' && u.value === 'that')
      return k + 1;
  }
  return -1;
}

const CARRIER_WORDS: Readonly<Record<string, string>> = Object.freeze({
  segment: 'segment',
  ray: 'ray',
  line: 'line',
  circle: 'circle',
});

/** `segment BD` / `ray BD` / `line BD` / `circle ABC`: glued or spaced point names. */
function wordCarrier(c: Cursor): ExprNode | undefined {
  const t = peek(c);
  if (t?.kind !== 'name' || !Object.hasOwn(CARRIER_WORDS, t.value) || isPunct(c, '(', 1))
    return undefined;
  next(c);
  const names: ExprNode[] = [];
  for (let u = peek(c); u?.kind === 'point'; u = peek(c)) {
    next(c);
    names.push({ kind: 'name', name: u.value, span: u });
  }
  const want = t.value === 'circle' ? 3 : 2;
  if (names.length !== want) {
    fail(
      c,
      `${t.value} takes ${String(want)} point names here`,
      `write ${t.value} ${want === 3 ? 'ABC' : 'BD'}`,
    );
    return undefined;
  }
  return {
    kind: 'call',
    tool: CARRIER_WORDS[t.value] ?? t.value,
    args: names,
    selectors: [],
    span: since(c, t),
  };
}

/** The carrier: a carrier word, or an expression (a bare run `BD` is the segment BD). */
function carrier(c: Cursor): ExprNode | undefined {
  const word = wordCarrier(c);
  if (word !== undefined || c.diags.length > 0) return word;
  const e = parseExpr(c);
  if (e?.kind === 'call' && e.glued === true && e.tool === 'line' && e.args.length === 2)
    return { ...e, tool: 'segment', glued: false };
  return e;
}

/** Whether the token at k starts a selector or a phrase after the condition. */
function tailAhead(c: Cursor, k: number): boolean {
  const t = c.tokens[k];
  if (t?.kind !== 'name') return false;
  const paren = c.tokens[k + 1]?.kind === 'punct' && c.tokens[k + 1]?.value === '(';
  if (paren) return selectorSyntax(t.value) !== undefined;
  return ['closer', 'nearer', 'near', 'farther', 'further', 'inside', 'outside', 'on'].includes(
    t.value,
  );
}

/** The end of the condition: the first top-level comma before a selector or phrase. */
function conditionEnd(c: Cursor): number {
  let depth = 0;
  for (let k = c.i; k < c.tokens.length; k++) {
    const t = c.tokens[k];
    if (t?.kind !== 'punct') continue;
    if (t.value === '(' || t.value === '[') depth += 1;
    else if (t.value === ')' || t.value === ']') depth -= 1;
    else if (t.value === ',' && depth === 0 && tailAhead(c, k + 1)) return k;
  }
  return c.tokens.length;
}

/** The condition, read from its own cursor (so a comma list inside it stays its own). */
function condition(c: Cursor): SuchCondition | undefined {
  const end = conditionEnd(c);
  const last = c.tokens[end - 1];
  const sub = cursor(c.tokens.slice(c.i, end), c.line, last === undefined ? c.end : last.endColumn);
  const out = conditionOf(sub);
  if (out !== undefined && sub.i < sub.tokens.length)
    fail(
      sub,
      `unexpected ${describe(peek(sub))} in the condition`,
      'write one relation, e.g. PA = PE',
    );
  c.diags.push(...sub.diags);
  c.i += sub.i;
  return sub.diags.length > 0 ? undefined : out;
}

function conditionOf(c: Cursor): SuchCondition | undefined {
  const claim = geomdrawClaim(c);
  if (claim !== undefined) return { kind: 'claim', claim };
  const l = parseSide(c);
  if (l === undefined) return undefined;
  if (!isPunct(c, '=')) {
    fail(
      c,
      `expected "=", found ${describe(peek(c))}`,
      'write a relation such as PA = PE or ∠APB = 45°',
    );
    return undefined;
  }
  next(c);
  const r = parseSide(c);
  return r === undefined ? undefined : { kind: 'sides', l, r, span: join(l.span, r.span) };
}

/** `closer to X`, `farther from X`, `inside ω`, `on the same side of AB as C`, … */
function phrase(c: Cursor): SelectorNode | undefined {
  const start = here(c);
  const t = next(c);
  const word = t?.value ?? '';
  const skip = (w: string) => {
    if (isWord(c, w)) next(c);
  };
  if (
    word === 'closer' ||
    word === 'nearer' ||
    word === 'near' ||
    word === 'farther' ||
    word === 'further'
  ) {
    skip(word === 'farther' || word === 'further' ? 'from' : 'to');
    const p = parseExpr(c);
    const kind = word === 'farther' || word === 'further' ? 'far_from' : 'near';
    return p === undefined ? undefined : { kind, args: [p], span: since(c, start) };
  }
  if (word === 'inside' || word === 'outside') {
    const w = parseExpr(c);
    return w === undefined ? undefined : { kind: word, args: [w], span: since(c, start) };
  }
  if (word === 'on') {
    skip('the');
    const same = isWord(c, 'same');
    if (!same && !isWord(c, 'opposite')) {
      fail(c, 'expected "same" or "opposite"', 'write on the same side of AB as C');
      return undefined;
    }
    next(c);
    for (const w of ['side', 'of']) skip(w);
    const l = parseExpr(c);
    skip('as');
    const q = l === undefined ? undefined : parseExpr(c);
    return l === undefined || q === undefined
      ? undefined
      : { kind: same ? 'same_side' : 'opposite_side', args: [q, l], span: since(c, start) };
  }
  fail(
    c,
    `unexpected ${describe(t)}`,
    'write a selector such as near(B), or closer to B',
    t ?? start,
  );
  return undefined;
}

function tail(c: Cursor): SelectorNode[] | undefined {
  const out: SelectorNode[] = [];
  while (isPunct(c, ',')) {
    next(c);
    const s = isPunct(c, '(', 1) ? parseSelector(c) : phrase(c);
    if (s === undefined) {
      if (c.diags.length === 0) fail(c, 'expected a selector', 'write near(B) or closer to B');
      return undefined;
    }
    out.push(s);
  }
  return out;
}

function targets(c: Cursor): NameRef[] | undefined {
  const out: NameRef[] = [];
  for (;;) {
    const t = next(c);
    if (t?.kind !== 'point' && t?.kind !== 'name') {
      fail(
        c,
        `expected a point name, found ${describe(t)}`,
        'write P on BD such that PA = PE',
        t ?? here(c),
      );
      return undefined;
    }
    out.push({ name: t.value, span: t });
    if (!isPunct(c, ',')) return out;
    next(c);
  }
}

/** The such-that statement (isSuchThat holds). */
export function suchThat(c: Cursor): Statement | undefined {
  const start = here(c);
  const names = targets(c);
  if (names === undefined) return undefined;
  let on: ExprNode | undefined;
  if (isWord(c, 'on')) {
    next(c);
    on = carrier(c);
    if (on === undefined) return undefined;
  }
  if (!isWord(c, 'such') || !isWord(c, 'that', 1)) {
    fail(c, `expected "such that", found ${describe(peek(c))}`, 'write P on BD such that PA = PE');
    return undefined;
  }
  next(c);
  next(c);
  const cond = condition(c);
  if (cond === undefined) return undefined;
  const selectors = tail(c);
  if (selectors === undefined) return undefined;
  const base = {
    kind: 'such_that',
    targets: names,
    condition: cond,
    selectors,
    span: since(c, start),
  } as const;
  return on === undefined ? base : { ...base, carrier: on };
}
