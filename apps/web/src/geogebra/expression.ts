/** A small expression reader, deliberately independent of the script language.
 * Only typed operators, known inputs and generated literals reach the builder. */
import { decimal, numberOf } from './objects';
import type { Context } from './types';

type Unit = 'scalar' | 'degrees' | 'point';
interface Term {
  readonly text: string;
  readonly unit: Unit;
}
function term(text: string, unit: Unit = 'scalar'): Term {
  if (text.length > 4096) throw new Error('Expression expands beyond the import limit.');
  return { text, unit };
}

function unsupported(): never {
  throw new Error('Unsupported GeoGebra expression.');
}

function tokenize(source: string): string[] {
  if (source.length > 2048) throw new Error('Expression too long.');
  const raw = source
    .replaceAll('−', '-')
    .replace(/[·⋅×]/gu, '*')
    .replaceAll('²', '^2')
    .replaceAll('³', '^3');
  const token =
    /\s+|(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?|[\p{L}][\p{L}0-9_]*(?:\{[a-zA-Z0-9]+\})?'*|[-+*/^(),°]/guy;
  const result: string[] = [];
  while (token.lastIndex < raw.length) {
    const m = token.exec(raw);
    if (!m || result.length >= 128) unsupported();
    if (m[0].trim()) result.push(m[0]);
  }
  return result;
}

function degrees(value: Term): string {
  if (value.unit === 'point') unsupported();
  return value.unit === 'degrees'
    ? value.text
    : '(' + value.text + ' * 180 / ' + decimal(Math.PI) + ')';
}

function scalar(value: Term): string {
  if (value.unit === 'point') unsupported();
  return value.unit === 'degrees'
    ? '(' + value.text + ' * ' + decimal(Math.PI) + ' / 180)'
    : value.text;
}

function scaled(p: string, k: string): Term {
  return term('divide(point(0, 0), ' + p + ', ' + k + ')', 'point');
}

function combine(a: Term, op: string, b: Term): Term {
  if (a.unit === 'point' || b.unit === 'point') {
    if (op === '*')
      return a.unit === 'point' ? scaled(a.text, scalar(b)) : scaled(b.text, scalar(a));
    if (a.unit !== 'point') unsupported();
    if (op === '/') return scaled(a.text, '(1 / ' + scalar(b) + ')');
    if (b.unit !== 'point') unsupported();
    const move = op === '+' ? 'point(0, 0), ' + b.text : b.text + ', point(0, 0)';
    return term('translate(' + a.text + ', ' + move + ')', 'point');
  }
  if (op === '+' || op === '-') {
    const angle = a.unit === 'degrees' || b.unit === 'degrees';
    const read = angle ? degrees : scalar;
    return term('(' + read(a) + ' ' + op + ' ' + read(b) + ')', angle ? 'degrees' : 'scalar');
  }
  if ((b.unit === 'degrees' && op === '/') || (a.unit === 'degrees' && b.unit === 'degrees'))
    return term('(' + scalar(a) + ' ' + op + ' ' + scalar(b) + ')');
  return term(
    '(' + a.text + ' ' + op + ' ' + b.text + ')',
    a.unit === 'degrees' || b.unit === 'degrees' ? 'degrees' : 'scalar',
  );
}

function reference(label: string, ctx: Context): Term {
  const type = ctx.type(label);
  if ((label === 'π' || label === 'pi') && !type) return term(decimal(Math.PI));
  const name = ctx.name(label);
  if (type === 'point' || type === 'vector') return term(name, 'point');
  if (type === 'angle') return term(name, 'degrees');
  if (type === 'polygon') return term('area(' + name + ')');
  if (type === 'segment') return term('dist(on(' + name + ', 0), on(' + name + ', 1))');
  if (type !== 'numeric') unsupported();
  return term(name);
}

function negate(value: Term): Term {
  if (value.unit === 'point') return scaled(value.text, '-1');
  if (numberOf(value.text) !== undefined) return term(decimal(-Number(value.text)), value.unit);
  return term('(-' + value.text + ')', value.unit);
}

const precedence = new Map([
  ['+', 1],
  ['-', 1],
  ['*', 2],
  ['/', 2],
  ['^', 3],
]);

class Reader {
  private readonly tokens: string[];
  private at = 0;
  constructor(
    source: string,
    private readonly ctx: Context,
  ) {
    this.tokens = tokenize(source);
  }
  private take(token: string): boolean {
    if (this.tokens[this.at] !== token) return false;
    this.at++;
    return true;
  }
  read(): Term {
    const result = this.parse(0);
    if (this.at !== this.tokens.length) unsupported();
    return result;
  }
  private parse(priority: number): Term {
    let first = this.atom();
    while (this.at < this.tokens.length) {
      const token = this.tokens[this.at];
      if (!token || token === ')' || token === ',') break;
      if (this.take('°')) {
        first = term(scalar(first), 'degrees');
        continue;
      }
      const order = precedence.get(token) ?? 2;
      if (order <= priority) break;
      const op = precedence.has(token) ? token : '*';
      if (precedence.has(token)) this.at++;
      const second = this.parse(order);
      if (op === '^') {
        const n = numberOf(second.text);
        if (second.unit !== 'scalar' || !n || n < 1 || n > 6 || !Number.isInteger(n)) unsupported();
        first = term('(' + Array.from({ length: n }, () => scalar(first)).join(' * ') + ')');
        if (this.tokens[this.at] === '^') unsupported();
      } else first = combine(first, op, second);
    }
    return first;
  }

  private atom(): Term {
    const token = this.tokens[this.at++];
    if (!token) unsupported();
    if (token === '-') return negate(this.parse(2));
    if (token === '+') return this.parse(2);
    if (token === '(') {
      let arg = this.parse(0);
      if (this.take(',')) {
        const y = this.parse(0);
        arg = term('point(' + scalar(arg) + ', ' + scalar(y) + ')', 'point');
      }
      if (!this.take(')')) unsupported();
      return arg;
    }
    const n = numberOf(token);
    if (n !== undefined) return term(decimal(n));
    if (['sin', 'cos', 'tan', 'sqrt', 'abs'].includes(token) && this.take('(')) {
      const arg = this.parse(0);
      if (!this.take(')')) unsupported();
      if (token === 'abs' && arg.unit === 'point')
        return term('dist(point(0, 0), ' + arg.text + ')');
      if (token === 'abs') return term('sqrt(' + scalar(arg) + ' * ' + scalar(arg) + ')');
      return term(token + '(' + (token === 'sqrt' ? scalar(arg) : degrees(arg)) + ')');
    }
    if (!/^\p{L}/u.test(token)) unsupported();
    return reference(token, this.ctx);
  }
}

export function expression(source: string, ctx: Context, output?: string): string {
  const value = new Reader(source, ctx).read();
  if (output === 'angle') return degrees(value);
  if (output === 'numeric') return scalar(value);
  if ((output === 'point' || output === 'vector') && value.unit !== 'point') unsupported();
  return value.text;
}
