/**
 * Run command translations through the real kernel. The XML reader, including its
 * comparison against saved values, is covered separately. Here branch choices are
 * specified so even less common alternate outputs are exercised on a second drawing.
 */
import { expect } from 'vitest';
import type { Value } from '@geomira/kernel/value';
import { loadFigure } from '../src/figure';
import { translateCommand } from '../src/geogebra/commands';
import type { Context, Definition, GgbCommand } from '../src/geogebra/types';
import { createRegistry } from '@geomira/kernel/registry';

const registry = createRegistry();

export function command(name: string, args: string, results: string): GgbCommand {
  return { name, inputs: args.split(' '), outputs: results.split(' ') };
}

export function context(
  types: Record<string, string> = {},
  changes: Partial<Context> = {},
): Context {
  return {
    name: (s) => s,
    type: (s) => types[s] ?? (/^[A-Z]/u.test(s) ? 'point' : ''),
    point: () => undefined,
    producer: () => undefined,
    value: (s) => s,
    angle: (s) => s.replace('°', ''),
    attr: () => undefined,
    choose: (_, cases) => cases[0] ?? '',
    glider: (_, path) => `on(${path}, 10)`,
    ...changes,
  };
}

export function translate(ctx: Context, ...commands: GgbCommand[]): readonly Definition[] {
  return commands.flatMap((c) => {
    const defs = translateCommand(c, ctx);
    expect(defs.map((d) => d.label).sort()).toEqual(c.outputs.filter(Boolean).sort());
    return defs;
  });
}

export function evaluate(base: string, defs: readonly Definition[]) {
  const src = ['@version 1', base, ...defs.map((d) => `${d.label} = ${d.formula}`)].join('\n');
  const f = loadFigure(src + '\n', registry);
  expect(f.diagnostics, src).toEqual([]);
  const result = new Map<string, Value<number>>();
  for (const obj of f.doc.objects) {
    const val = f.evaluation.values.get(obj.id);
    if (!val || val.kind === 'undefined' || val.kind === 'inexact') {
      throw Error(`${obj.name} = ${JSON.stringify(val)} in\n${src}`);
    }
    result.set(obj.name, val);
  }
  return (label: string) => result.get(label);
}

// Vitest leaves asymmetric matchers untyped. Keep their values opaque.
export function closeTo(value: number, digits: number): unknown {
  const matcher: unknown = expect.closeTo(value, digits);
  return matcher;
}

export function point(x: number, y: number) {
  return { kind: 'point', x: closeTo(x, 8), y: closeTo(y, 8) };
}

export const base = 'A = (0, 0)\nB = (4, 0)\nC = (0, 3)';
export const pair = (label: string, cases: readonly string[]) => cases[label === 'Y' ? 1 : 0] ?? '';
