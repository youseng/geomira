/**
 * The first line of a command (ADR-0279):
 *   command name(A: point, l: line, k: number = 2) "what it makes"
 * An input written with a point's name needs no kind: `command medial(A, B, C)`. The lines up to
 * `end` are ordinary definitions, `result c = …` for what the command gives.
 */
import type { InputKind } from '@geomira/kernel/document';
import { MAX_COMMAND_STEPS } from '@geomira/kernel/limits';
import type { InputNode, NameRef, Statement } from './ast';
import { describe, expect, fail, isPunct, next, peek, since, type Cursor } from './cursor';

/** The words an input's kind may be written with. */
export const KIND_WORDS: Readonly<Record<string, InputKind>> = Object.freeze({
  point: 'point',
  line: 'line',
  ray: 'line',
  segment: 'line',
  circle: 'circle',
  conic: 'conic',
  polygon: 'polygon',
  triangle: 'polygon',
  number: 'number',
});

const HINT = 'write command name(A: point, k: number = 2), its steps, then end';

/** `= 2`, `= -3/4`: the number an input has when a call leaves it out. */
function defaultValue(c: Cursor): NameRef | undefined {
  next(c);
  const minus = isPunct(c, '-') ? next(c) : undefined;
  const t = peek(c);
  if (t?.kind !== 'number') {
    fail(c, `expected a number, found ${describe(t)}`, 'write k: number = 2');
    return undefined;
  }
  next(c);
  return { name: `${minus === undefined ? '' : '-'}${t.text}`, span: minus ?? t };
}

function input(c: Cursor): InputNode | undefined {
  const t = peek(c);
  if (t?.kind !== 'point' && t?.kind !== 'name') {
    fail(c, `expected the name of an input, found ${describe(t)}`, HINT);
    return undefined;
  }
  next(c);
  const base = { name: t.value, span: t };
  let type: InputKind | undefined = t.kind === 'point' ? 'point' : undefined;
  if (isPunct(c, ':')) {
    next(c);
    const k = next(c);
    type =
      k?.kind === 'name' && Object.hasOwn(KIND_WORDS, k.value) ? KIND_WORDS[k.value] : undefined;
    if (type === undefined) {
      const kinds = 'point, line, circle, conic, polygon or number';
      fail(c, `expected a kind of input, found ${describe(k)}`, `write ${kinds}`, k);
      return undefined;
    }
  }
  if (type === undefined) {
    fail(c, `say what ${t.value} is`, `write ${t.value}: number, ${t.value}: line, …`, t);
    return undefined;
  }
  if (!isPunct(c, '=')) return { ...base, type };
  const value = defaultValue(c);
  return value === undefined ? undefined : { ...base, type, value };
}

/** `repeat 5`: the steps up to its `end`, five times (ADR-0281). */
export function repeat(c: Cursor): Statement | undefined {
  const start = next(c);
  const t = next(c);
  const times = t?.kind === 'number' && /^\d+$/u.test(t.text) ? Number(t.text) : 0;
  if (start !== undefined && times >= 1 && times <= MAX_COMMAND_STEPS)
    return { kind: 'repeat', times, span: since(c, start) };
  const most = String(MAX_COMMAND_STEPS);
  fail(c, `expected how many times, 1 to ${most}, found ${describe(t)}`, 'write repeat 5', t);
  return undefined;
}

/** After the word `command`. */
export function parseCommandHead(c: Cursor): Statement | undefined {
  const start = next(c);
  const t = next(c);
  if (start === undefined || t?.kind !== 'name') {
    fail(c, `expected the command's name, found ${describe(t)}`, HINT, t);
    return undefined;
  }
  if (expect(c, '(', HINT) === undefined) return undefined;
  const inputs: InputNode[] = [];
  while (!isPunct(c, ')')) {
    if (inputs.length > 0 && expect(c, ',', HINT) === undefined) return undefined;
    const i = input(c);
    if (i === undefined) return undefined;
    inputs.push(i);
  }
  next(c);
  const about = peek(c);
  const target = { name: t.value, span: t };
  if (about?.kind !== 'string') return { kind: 'command', target, inputs, span: since(c, start) };
  next(c);
  return { kind: 'command', target, inputs, about: about.value, span: since(c, start) };
}
