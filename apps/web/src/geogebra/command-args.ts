/** Helpers for converting arguments of the 2D commands. Labels remain XML keys
 * until looked up in the context. Only trusted tool names enter a call directly. */
import type { Context, Definition, GgbCommand } from './types';

export const origin = 'point(0, 0)';

export function call(tool: string, ...args: string[]): string {
  return `${tool}(${args.join(', ')})`;
}

export function one(cmd: GgbCommand, formula: string): readonly Definition[] {
  const [label] = cmd.outputs;
  return label && cmd.outputs.length === 1 ? [{ label, formula }] : [];
}

export function choose(
  cmd: GgbCommand,
  ctx: Context,
  cases: readonly string[],
): readonly Definition[] {
  return cmd.outputs.filter(Boolean).map((label) => ({ label, formula: ctx.choose(label, cases) }));
}

export function linear(type: string): boolean {
  return type === 'line' || type === 'ray' || type === 'segment';
}

export function curve(type: string): boolean {
  return type === 'conic' || type === 'conicpart' || type === 'circle';
}

export function direction(ctx: Context, label: string): string {
  const name = ctx.name(label);
  return ctx.type(label) === 'vector' ? call('line', origin, name) : name;
}

export function length(s: string): string {
  return call('dist', call('on', s, '0'), call('on', s, '1'));
}

/** Segments and polygons are also numeric (length and area) in GeoGebra. */
export function number(ctx: Context, expr: string): string {
  if (ctx.type(expr) === 'segment') return length(ctx.name(expr));
  if (ctx.type(expr) === 'polygon') return call('area', ctx.name(expr));
  return ctx.value(expr);
}

/** Two choices specified by a geometric selector in GeoMira. */
export function signed(selector: 'along' | 'orient', build: (s: string) => string): string[] {
  return [build(call(selector, '+')), build(call(selector, '-'))];
}

/** Accept fixed indices written as integer literals, including "3.0" in XML.
 * A variable index must not become the one branch selected at the time of saving. */
export function index(value: string): number | undefined {
  return /^\d+(?:\.0+)?$/u.test(value) && Number.isSafeInteger(Number(value))
    ? Number(value)
    : undefined;
}
