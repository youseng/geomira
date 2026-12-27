import { directed } from './command-angles';
import { call, curve, length, linear, one, origin } from './command-args';
import { closest } from './command-lines';
import { displacement } from './command-transforms';
import type { Context, Definition, GgbCommand } from './types';

const pi = String(Math.PI);

function distance(cmd: GgbCommand, ctx: Context): readonly Definition[] {
  const [a, b] = cmd.inputs;
  if (!a || !b || cmd.inputs.length !== 2) return [];
  if (ctx.type(a) === 'line' && ctx.type(b) === 'line') {
    const l = ctx.name(a);
    const m = ctx.name(b);
    return one(
      cmd,
      call(
        'otherwise',
        call('dist', call('intersect', l, m), m),
        call('dist', call('on', l, '0'), m),
      ),
    );
  }
  const [p, s] = ctx.type(a) === 'point' ? [a, b] : [b, a];
  if (ctx.type(p) !== 'point') return [];
  const point = ctx.name(p);
  const path = ctx.name(s);
  const kind = ctx.type(s);
  if (kind === 'point' || kind === 'line') return one(cmd, call('dist', point, path));
  if (kind === 'circle' || kind === 'conic') {
    const d = `(dist(${point}, center(${path})) - radius(${path}))`;
    return one(cmd, `sqrt(${d} * ${d})`);
  }
  const q = closest(kind, path, point);
  return q ? one(cmd, call('dist', point, q)) : [];
}

function arcLength(label: string, ctx: Context): string | undefined {
  const source = ctx.producer(label);
  if (!source) return undefined;
  const [a, b, c] = source.inputs;
  const radius = call('radius', ctx.name(label));
  if (source.name === 'Semicircle') return `${pi} * ${radius}`;
  if (!a || !b || !c) return undefined;
  let angle: string;
  if (source.name === 'CircleArc' || source.name === 'CircularArc') {
    angle = directed(ctx.name(b), ctx.name(a), ctx.name(c));
  } else if (source.name === 'CircumcircleArc' || source.name === 'CircumcircularArc') {
    // The inscribed angle subtends the complementary arc.
    angle = `(360 - 2 * angle(${ctx.name(a)}, ${ctx.name(b)}, ${ctx.name(c)}))`;
  } else {
    return undefined;
  }
  return `${angle} * ${pi} / 180 * ${radius}`;
}

function affineRatio(cmd: GgbCommand, ctx: Context): readonly Definition[] {
  if (cmd.inputs.length !== 3 || cmd.inputs.some((s) => ctx.type(s) !== 'point')) return [];
  const [a, b, c] = cmd.inputs.map((s) => ctx.name(s));
  if (!a || !b || !c) return [];
  if (a === c || b === c) return one(cmd, call('ratio', a, c, a, b));
  // The signed AC / AB is the cross ratio (A, infinity; C, B).
  const infinity = call('intersect', call('line', a, b), 'line_at_infinity()');
  return one(cmd, call('cross_ratio', a, infinity, c, b));
}

export function measureCommand(cmd: GgbCommand, ctx: Context): readonly Definition[] {
  if (cmd.name === 'Distance') return distance(cmd, ctx);
  if (cmd.name === 'AffineRatio') return affineRatio(cmd, ctx);
  if (
    cmd.name === 'Area' &&
    cmd.inputs.length >= 3 &&
    cmd.inputs.every((s) => ctx.type(s) === 'point')
  ) {
    return one(cmd, call('area', ...cmd.inputs.map((s) => ctx.name(s))));
  }
  const [key] = cmd.inputs;
  if (!key || cmd.inputs.length !== 1) return [];
  const type = ctx.type(key);
  const a = ctx.name(key);
  if (cmd.name === 'Slope' && linear(type)) {
    return one(cmd, call('tan', call('dangle', 'point(1, 0)', origin, displacement(a))));
  }
  if (cmd.name === 'Length') {
    if (type === 'segment') return one(cmd, length(a));
    if (type === 'point' || type === 'vector') return one(cmd, call('dist', origin, a));
    const arc = type === 'conicpart' ? arcLength(key, ctx) : undefined;
    return arc ? one(cmd, arc) : [];
  }
  if (cmd.name === 'Area' && type === 'polygon') return one(cmd, call('area', a));
  if (!curve(type)) return [];
  const r = call('radius', a);
  if (cmd.name === 'Radius') return one(cmd, r);
  if (type === 'conicpart') return [];
  if (cmd.name === 'Area') return one(cmd, `${pi} * ${r} * ${r}`);
  if (cmd.name === 'Circumference' || cmd.name === 'Perimeter') return one(cmd, `2 * ${pi} * ${r}`);
  return [];
}
