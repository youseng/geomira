import { call, choose, index, linear, one, origin } from './command-args';
import { orientation, vertices } from './command-polygons';
import { displacement } from './command-transforms';
import type { Context, Definition, GgbCommand } from './types';

const axis = 'point(1, 0)';

/** dangle is measured counterclockwise modulo 180°. The angle to the
 * bisector, also modulo 180°, is precisely half the full directed angle.
 * The kernel constructs the perpendicular for a straight angle and BA for
 * a zero angle, so these give 180° and 0° respectively. */
export function directed(a: string, b: string, c: string): string {
  const mid = call('on', call('bisector', a, b, c), '1');
  return `(2 * ${call('dangle', a, b, mid)})`;
}

function style(ctx: Context, label: string): string {
  const mode = ctx.attr(label, 'angleStyle', 'val');
  if (mode) return mode;
  if (ctx.attr(label, 'forceReflexAngle', 'val') === 'true') return '2';
  return ctx.attr(label, 'allowReflexAngle', 'val') === 'false' ? '1' : '0';
}

function angle(mode: string, a: string, b: string, c: string): string {
  if (mode === '1') return call('angle', a, b, c);
  if (mode === '2') return `360 - ${call('angle', a, b, c)}`;
  if (mode === '3') {
    // atan2's signed range (-180, 180], via the complementary half-angle.
    const mid = call('on', call('bisector', a, b, c), '1');
    return `180 - 2 * ${call('dangle', mid, b, call('rotate', a, b, '90'))}`;
  }
  return directed(a, b, c);
}

function fixed(
  cmd: GgbCommand,
  ctx: Context,
  a: string,
  b: string,
  value: string,
): readonly Definition[] {
  const [label, target] = cmd.outputs;
  if (!label || cmd.outputs.length > 2) return [];
  const formula = call('rotate', a, b, ctx.angle(value));
  const point = target ? ctx.name(target) : formula;
  const result = { label, formula: angle(style(ctx, label), a, b, point) };
  return target ? [{ label: target, formula }, result] : [result];
}

function polygonAngles(cmd: GgbCommand, ctx: Context, key: string): readonly Definition[] {
  const points = vertices(ctx, key);
  if (!points || cmd.outputs.length !== points.length) return [];
  const convex = points.length === 3 || !!index(ctx.producer(key)?.inputs[2] ?? '');
  const sign =
    cmd.name === 'InteriorAngles' && !convex ? orientation(points, ctx.name(key)) : undefined;
  return cmd.outputs.flatMap((label, i) => {
    const a = points[(i + 1) % points.length];
    const b = points[i];
    const c = points[(i + points.length - 1) % points.length];
    if (!label || !a || !b || !c) return [];
    const mode = style(ctx, label);
    const forward = angle(mode, a, b, c);
    if (cmd.name === 'Angle' || mode === '1' || mode === '2') return [{ label, formula: forward }];
    if (convex) return [{ label, formula: call('angle', a, b, c) }];
    if (!sign) return [];
    // InteriorAngles reverses the arm order on clockwise polygons. The
    // orientation must update even when the entire shape is reflected.
    const formula = mode === '3' ? `${sign} * (${forward})` : `180 + ${sign} * (${forward} - 180)`;
    return [{ label, formula }];
  });
}

function unary(cmd: GgbCommand, ctx: Context, key: string, mode: string): readonly Definition[] {
  const type = ctx.type(key);
  if (type === 'polygon') return polygonAngles(cmd, ctx, key);
  if (cmd.name !== 'Angle') return [];
  if (type === 'point' || type === 'vector')
    return one(cmd, angle(mode, axis, origin, ctx.name(key)));
  const degrees = ctx.angle(key);
  if (mode === '3') return one(cmd, degrees);
  return one(cmd, angle(mode, axis, origin, call('rotate', axis, origin, degrees)));
}

export function angleCommand(cmd: GgbCommand, ctx: Context): readonly Definition[] {
  const [a, b, c] = cmd.inputs;
  const label = cmd.outputs.find(Boolean);
  if (!a || !label || cmd.inputs.length > 3) return [];
  const mode = style(ctx, label);
  if (!b) return unary(cmd, ctx, a, mode);
  if (cmd.name !== 'Angle') return [];
  const u = ctx.name(a);
  const v = ctx.name(b);
  if (c) {
    if (ctx.type(a) !== 'point' || ctx.type(b) !== 'point') return [];
    return ctx.type(c) === 'point'
      ? one(cmd, angle(mode, u, v, ctx.name(c)))
      : fixed(cmd, ctx, u, v, c);
  }
  if (ctx.type(a) === 'vector' && ctx.type(b) === 'vector')
    return one(cmd, angle(mode, u, origin, v));
  if (!linear(ctx.type(a)) || !linear(ctx.type(b))) return [];
  const x = displacement(u);
  const y = displacement(v);
  return choose(cmd, ctx, [
    angle(mode, x, origin, y),
    angle(mode, x, origin, call('reflect', y, origin)),
  ]);
}
