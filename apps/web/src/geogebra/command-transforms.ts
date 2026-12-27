import { call, choose, curve, linear, number, one, origin } from './command-args';
import type { Context, Definition, GgbCommand } from './types';

/** Vectors are hidden displacement points in the import, with arrows reported
 * separately by the reader. Never put the saved displacement in the formula. */
function vector(cmd: GgbCommand, ctx: Context): readonly Definition[] {
  const [a, b] = cmd.inputs;
  if (!a || cmd.inputs.length > 2) return [];
  if (b) {
    if (ctx.type(a) !== 'point' || ctx.type(b) !== 'point') return [];
    return one(cmd, call('translate', origin, ctx.name(a), ctx.name(b)));
  }
  return ['point', 'vector'].includes(ctx.type(a)) ? one(cmd, ctx.name(a)) : [];
}

export function displacement(path: string): string {
  return call('translate', origin, call('on', path, '0'), call('on', path, '1'));
}

function directionVector(cmd: GgbCommand, ctx: Context): readonly Definition[] {
  const [a] = cmd.inputs;
  if (!a || cmd.inputs.length !== 1) return [];
  const isLine = linear(ctx.type(a));
  if (!isLine && !['point', 'vector'].includes(ctx.type(a))) return [];
  let v = isLine ? displacement(ctx.name(a)) : ctx.name(a);
  if (cmd.name.startsWith('Unit')) {
    v = call('divide', origin, v, `1 / dist(${origin}, ${v})`);
  }
  if (cmd.name.includes('Orthogonal') || cmd.name.includes('Perpendicular')) {
    v = call('rotate', v, origin, '90');
  }
  // A line carries an orientation in GeoGebra. Constructions such as bisectors
  // may represent the same line with the opposite direction in GeoMira.
  return isLine ? choose(cmd, ctx, [v, call('reflect', v, origin)]) : one(cmd, v);
}

function translate(cmd: GgbCommand, ctx: Context, a: string, b: string): readonly Definition[] {
  if (cmd.inputs.length !== 2) return [];
  if (ctx.type(a) === 'vector' && ctx.type(b) === 'point') {
    // Relocating an arrow preserves its displacement.
    return one(cmd, ctx.name(a));
  }
  if (ctx.type(b) !== 'vector') return [];
  if (ctx.type(a) === 'vector') return one(cmd, ctx.name(a));
  return one(cmd, call('translate', ctx.name(a), origin, ctx.name(b)));
}

function mirror(cmd: GgbCommand, ctx: Context, a: string, b: string): readonly Definition[] {
  if (cmd.inputs.length !== 2) return [];
  const object = ctx.name(a);
  const base = ctx.name(b);
  const kind = ctx.type(b);
  if (ctx.type(a) === 'vector') {
    if (kind === 'point') return one(cmd, call('reflect', object, origin));
    if (linear(kind)) return one(cmd, call('reflect', object, call('parallel', origin, base)));
    return [];
  }
  if (curve(kind)) return one(cmd, call('apply', call('inversion', base), object));
  return kind === 'point' || linear(kind) ? one(cmd, call('reflect', object, base)) : [];
}

export function transformCommand(cmd: GgbCommand, ctx: Context): readonly Definition[] {
  if (cmd.name === 'Vector') return vector(cmd, ctx);
  if (cmd.name.endsWith('Vector') || cmd.name === 'Direction') return directionVector(cmd, ctx);
  const [a, b, c] = cmd.inputs;
  if (!a || !b || cmd.inputs.length > 3) return [];
  if (cmd.name === 'Translate') return translate(cmd, ctx, a, b);
  if (cmd.name === 'Mirror' || cmd.name === 'Reflect') return mirror(cmd, ctx, a, b);
  if (c !== undefined && ctx.type(c) !== 'point') return [];
  const pivot = c && ctx.type(a) !== 'vector' ? ctx.name(c) : origin;
  if (cmd.name === 'Rotate') return one(cmd, call('rotate', ctx.name(a), pivot, ctx.angle(b)));
  if (cmd.name === 'Dilate') return one(cmd, call('homothety', ctx.name(a), pivot, number(ctx, b)));
  return [];
}
