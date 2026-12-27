import { call, choose, curve, direction, linear, number, one, origin } from './command-args';
import { decimal } from './objects';
import type { Context, Definition, GgbCommand } from './types';

/** A length tool leaves exactly one freedom: the direction from the given
 * endpoint. Restore that angle on a glider and keep the live radius expression. */
function fixedLength(
  cmd: GgbCommand,
  ctx: Context,
  start: string,
  size: string,
): readonly Definition[] {
  const end = cmd.outputs.find((label) => ctx.type(label) === 'point');
  const segment = cmd.outputs.find((label) => ctx.type(label) === 'segment');
  if (!end || !segment || cmd.outputs.length !== 2) return [];
  const a = ctx.point(start);
  const b = ctx.point(end);
  if (!a || !b || (a.x === b.x && a.y === b.y)) return [];
  const angle = decimal((Math.atan2(b.y - a.y, b.x - a.x) * 180) / Math.PI);
  const circle = call('circle', ctx.name(start), number(ctx, size));
  return [
    { label: end, formula: call('on', circle, angle) },
    { label: segment, formula: call('segment', ctx.name(start), ctx.name(end)) },
  ];
}

function through(cmd: GgbCommand, ctx: Context, a: string, b: string): readonly Definition[] {
  if (ctx.type(a) !== 'point') return [];
  const kind = ctx.type(b);
  const p = ctx.name(a);
  switch (cmd.name) {
    case 'Segment':
      return kind === 'point'
        ? one(cmd, call('segment', p, ctx.name(b)))
        : fixedLength(cmd, ctx, a, b);
    case 'Ray':
      if (kind === 'point') return one(cmd, call('ray', p, ctx.name(b)));
      return kind === 'vector'
        ? one(cmd, call('ray', p, call('translate', p, origin, ctx.name(b))))
        : [];
    case 'Line':
      if (kind === 'point') return one(cmd, call('line', p, ctx.name(b)));
      return linear(kind) || kind === 'vector'
        ? one(cmd, call('parallel', p, direction(ctx, b)))
        : [];
    case 'OrthogonalLine':
    case 'PerpendicularLine':
      return linear(kind) || kind === 'vector' ? one(cmd, call('perp', p, direction(ctx, b))) : [];
    default:
      return [];
  }
}

function midpointOrBisector(cmd: GgbCommand, ctx: Context): readonly Definition[] {
  const [a, b] = cmd.inputs;
  if (!a || cmd.inputs.length > 2) return [];
  const mid = cmd.name === 'Midpoint' || cmd.name === 'Center';
  const tool = mid ? 'midpoint' : 'perp_bisector';
  const arg = ctx.name(a);
  if (b && ctx.type(a) === 'point' && ctx.type(b) === 'point') {
    return one(cmd, call(tool, arg, ctx.name(b)));
  }
  if (b) return [];
  if (ctx.type(a) === 'segment') {
    return one(cmd, call(tool, call('on', arg, '0'), call('on', arg, '1')));
  }
  if (!mid || !curve(ctx.type(a))) return [];
  const kind = ctx.producer(a)?.name;
  if (kind === 'Circle' || kind === 'Incircle' || ctx.type(a) === 'conicpart') {
    return one(cmd, call('center', arg));
  }
  if (kind === 'Ellipse' || kind === 'Hyperbola' || kind === 'Conic') {
    return one(cmd, call('conic_center', arg));
  }
  return choose(cmd, ctx, [call('center', arg), call('conic_center', arg)]);
}

function carrier(ctx: Context, key: string): string {
  const s = ctx.name(key);
  return ctx.type(key) === 'line' ? s : call('line', call('on', s, '0'), call('on', s, '1'));
}

function angularBisector(cmd: GgbCommand, ctx: Context): readonly Definition[] {
  const [a, b] = cmd.inputs;
  if (cmd.inputs.length === 3 && cmd.inputs.every((key) => ctx.type(key) === 'point')) {
    return one(cmd, call('bisector', ...cmd.inputs.map((key) => ctx.name(key))));
  }
  if (!a || !b || cmd.inputs.length !== 2 || !linear(ctx.type(a)) || !linear(ctx.type(b)))
    return [];
  const vertex = call('intersect', carrier(ctx, a), carrier(ctx, b));
  const arm = (s: string) => call('translate', vertex, call('on', s, '0'), call('on', s, '1'));
  const args = [arm(ctx.name(a)), vertex, arm(ctx.name(b))];
  const inside = call('bisector', ...args);
  const outside = call('ext_bisector', ...args);
  // A parallel pair has just one finite bisector, halfway between the
  // carriers. The surviving slot depends on their relative orientation.
  const m = call('midpoint', call('on', ctx.name(a), '0'), call('on', ctx.name(b), '0'));
  const middle = call('parallel', m, ctx.name(a));
  return cmd.outputs.flatMap((label, i) => {
    if (!label) return [];
    const fallback = call('otherwise', i === 0 ? inside : outside, middle);
    return [{ label, formula: ctx.choose(label, [inside, outside, fallback]) }];
  });
}

/** The signed affine coordinate of the foot of P on AB, by the cosine law. */
function projection(a: string, b: string, p: string): string {
  const x = call('ratio', a, p, a, b);
  const y = call('ratio', b, p, a, b);
  return `((1 + ${x} * ${x} - ${y} * ${y}) / 2)`;
}

export function closest(type: string, path: string, p: string): string | undefined {
  if (type === 'line') return call('foot', p, path);
  if (type === 'segment' || type === 'ray') {
    // on(s, t) clamps the projected coordinate to the proper parameter range.
    return call('on', path, projection(call('on', path, '0'), call('on', path, '1'), p));
  }
  if (type === 'conic' || type === 'circle') {
    return call('intersect', call('ray', call('center', path), p), path, 'along(+)');
  }
  return undefined;
}

function closestPoint(cmd: GgbCommand, ctx: Context, a: string, b: string): readonly Definition[] {
  const [path, point] = ctx.type(a) === 'point' ? [b, a] : [a, b];
  if (ctx.type(point) !== 'point') return [];
  const formula = closest(ctx.type(path), ctx.name(path), ctx.name(point));
  return formula ? one(cmd, formula) : [];
}

/** Point[path, t] uses a normalized parameter. Unlike a one-input Point it is
 * controlled by t, not a free glider. Keep the arithmetic even for literal t. */
function parameter(ctx: Context, path: string, t: string): string | undefined {
  const s = ctx.name(path);
  const raw = number(ctx, t);
  if (ctx.type(path) === 'segment') return call('on', s, `(${raw}) + 0`);
  // Path parameters are first clamped to [0, 1], including for circles.
  const unit = call('segment', origin, 'point(1, 0)');
  const u = call('dist', origin, call('on', unit, raw));
  switch (ctx.type(path)) {
    case 'ray':
      return call('on', s, `${u} / (1 - ${u})`);
    case 'line': {
      const source = ctx.producer(path);
      if (source?.name !== 'Line' || !source.inputs.every((key) => ctx.type(key) === 'point'))
        return undefined;
      // GeoGebra's unbounded path normalization x / (1 - |x|), x = 2t - 1.
      const x = `(2 * ${u} - 1)`;
      return call('on', s, `${x} / (1 - sqrt(${x} * ${x}))`);
    }
    case 'circle':
    case 'conic':
      return call('on', s, `360 * ${u} - 180`);
    default:
      return undefined;
  }
}

function pathPoint(cmd: GgbCommand, ctx: Context): readonly Definition[] {
  const [a, b] = cmd.inputs;
  const [label] = cmd.outputs;
  if (!a || !label || cmd.outputs.length !== 1) return [];
  if (cmd.inputs.length === 1) return one(cmd, ctx.glider(label, a));
  if (!b || cmd.inputs.length !== 2) return [];
  if (ctx.type(a) === 'point' && ctx.type(b) === 'vector') {
    return one(cmd, call('translate', ctx.name(a), origin, ctx.name(b)));
  }
  const formula = parameter(ctx, a, b);
  return formula ? one(cmd, formula) : [];
}

export function lineCommand(cmd: GgbCommand, ctx: Context): readonly Definition[] {
  if (cmd.name === 'Point') return pathPoint(cmd, ctx);
  if (['Midpoint', 'Center', 'LineBisector', 'PerpendicularBisector'].includes(cmd.name)) {
    return midpointOrBisector(cmd, ctx);
  }
  if (cmd.name === 'AngularBisector' || cmd.name === 'AngleBisector')
    return angularBisector(cmd, ctx);
  const [a, b] = cmd.inputs;
  if (!a || !b || cmd.inputs.length !== 2) return [];
  return cmd.name === 'ClosestPoint' ? closestPoint(cmd, ctx, a, b) : through(cmd, ctx, a, b);
}
