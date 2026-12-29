import { call, choose, curve, direction, index, linear, number, one, signed } from './command-args';
import type { Context, Definition, GgbCommand } from './types';

function circle(cmd: GgbCommand, ctx: Context): readonly Definition[] {
  const [a, b] = cmd.inputs;
  if (!a || !b || ctx.type(a) !== 'point') return [];
  if (cmd.inputs.length === 3 && cmd.inputs.every((s) => ctx.type(s) === 'point')) {
    return one(cmd, call('circumcircle', ...cmd.inputs.map((s) => ctx.name(s))));
  }
  if (cmd.inputs.length !== 2) return [];
  const radius = ctx.type(b) === 'point' ? ctx.name(b) : number(ctx, b);
  return one(cmd, call('circle', ctx.name(a), radius));
}

function focalConic(cmd: GgbCommand, ctx: Context): readonly Definition[] {
  const [a, b, c] = cmd.inputs;
  if (
    !a ||
    !b ||
    !c ||
    cmd.inputs.length !== 3 ||
    ctx.type(a) !== 'point' ||
    ctx.type(b) !== 'point'
  )
    return [];
  const left = ctx.name(a);
  const right = ctx.name(b);
  // The third input is either a point or the semi-major axis. In the latter
  // case use the axial vertex as a witness, keeping both foci and the length.
  const point =
    ctx.type(c) === 'point'
      ? ctx.name(c)
      : call('divide', left, right, `1 / 2 + (${number(ctx, c)}) / ${call('dist', left, right)}`);
  return one(cmd, call(cmd.name === 'Ellipse' ? 'ellipse' : 'hyperbola', left, right, point));
}

function focus(cmd: GgbCommand, ctx: Context): readonly Definition[] {
  const [k] = cmd.inputs;
  if (!k || cmd.inputs.length !== 1 || !curve(ctx.type(k))) return [];
  const source = ctx.producer(k);
  const conic = ctx.name(k);
  if (source?.name === 'Ellipse' || source?.name === 'Hyperbola') {
    return choose(
      cmd,
      ctx,
      source.inputs.slice(0, 2).map((f) => call('foci', conic, call('near', ctx.name(f)))),
    );
  }
  const focus = source?.inputs[0];
  if (source?.name === 'Parabola' && focus) {
    return one(cmd, call('foci', conic, call('near', ctx.name(focus))));
  }
  return choose(cmd, ctx, [call('center', conic)]);
}

/** GeoGebra's CircleArc(O,A,B) starts at A and ends on ray OB even
 * when |OB| differs from the radius. For a CCW sweep in (0, 360), the
 * negative quarter turn of the chord always points toward the arc midpoint. */
function arc(cmd: GgbCommand, ctx: Context): readonly Definition[] {
  const [first, a, b] = cmd.inputs;
  if (!first || !a || !b || cmd.inputs.length !== 3) return [];
  const circular = cmd.name !== 'Arc';
  if (circular && !cmd.inputs.every((s) => ctx.type(s) === 'point')) return [];
  if (!circular && !curve(ctx.type(first))) return [];
  const c = circular ? call('circle', ctx.name(first), ctx.name(a)) : ctx.name(first);
  const o = circular ? ctx.name(first) : call('center', c);
  const endpoint = (s: string) =>
    ctx.type(s) === 'point'
      ? call('intersect', call('ray', o, ctx.name(s)), c, 'along(+)')
      : call('on', c, ctx.angle(s));
  const from = circular ? ctx.name(a) : endpoint(a);
  const to = endpoint(b);
  const mid = call('intersect', call('perp_bisector', from, to), c, 'along(-)');
  return one(cmd, call('arc', from, mid, to));
}

function semicircle(cmd: GgbCommand, ctx: Context): readonly Definition[] {
  const [a, b] = cmd.inputs;
  if (!a || !b || cmd.inputs.length !== 2 || ctx.type(a) !== 'point' || ctx.type(b) !== 'point')
    return [];
  const left = ctx.name(a);
  const right = ctx.name(b);
  const top = call('rotate', right, call('midpoint', left, right), '90');
  return one(cmd, call('arc', right, top, left));
}

/** Prefer a known geometric root to an orientation. When a secant through A
 * is dragged past tangency, the second point should still be the one other
 * than A. Require incidence by construction, never by saved proximity. */
function sharedPoint(ctx: Context, path: string, circle: string) {
  const producer = ctx.producer(path);
  if (!producer || ctx.producer(circle)?.name !== 'Circle') return;
  const keys = producer.inputs;
  const points =
    producer.name === 'Circle'
      ? keys.length === 3
        ? keys
        : keys.slice(1)
      : ['Line', 'Ray', 'Segment'].includes(producer.name)
        ? keys
        : [];
  return points.find((p) => ctx.type(p) === 'point' && incident(ctx, p, circle));
}

function sharedRoots(args: string[], point: string): string[] {
  const other = call('intersect', ...args, call('other', point));
  const near = call('intersect', ...args, call('near', point));
  // A distant input can put the gap between the two roots inside the
  // distance decision band. Recover the common point as the other root
  // of the already identified sibling, without a distance comparison.
  // Keep near live for a ray or segment whose other root can leave its range.
  const fallback = call('intersect', ...args, call('other', other));
  return [other, call('otherwise', near, fallback)];
}

function intersection(cmd: GgbCommand, ctx: Context): readonly Definition[] {
  const [a, b, which] = cmd.inputs;
  if (!a || !b || cmd.inputs.length > 3) return [];
  const kinds = [ctx.type(a), ctx.type(b)];
  if (!kinds.every((type) => linear(type) || curve(type))) return [];
  const args = [ctx.name(a), ctx.name(b)];
  if (kinds.every(linear)) return which === undefined ? one(cmd, call('intersect', ...args)) : [];
  if (which !== undefined) {
    if (ctx.type(which) === 'point')
      return one(cmd, call('intersect', ...args, call('near', ctx.name(which))));
    const i = index(which);
    if (!i || i > 4 || cmd.outputs.length !== 1) return [];
  }
  // XML output numbers are not geometric selectors. Choose by saved
  // coordinates, using a known common point for both roots when available.
  const shared = sharedPoint(ctx, a, b) ?? sharedPoint(ctx, b, a);
  const cases = shared
    ? sharedRoots(args, ctx.name(shared))
    : signed(kinds.some(linear) ? 'along' : 'orient', (s) => call('intersect', ...args, s));
  const roots = choose(cmd, ctx, cases);
  const [first, second] = roots;
  // At tangency both choices can reproduce the same point. Reserve one
  // branch for each output so a drag can separate them again.
  if (roots.length === 2 && first?.formula && second?.formula === first.formula) {
    const remaining = cases.filter((formula) => formula !== first.formula);
    return [first, { label: second.label, formula: ctx.choose(second.label, remaining) }];
  }
  return roots;
}

function conjugate(line: string, k: string): string {
  return call('polar', call('intersect', line, 'line_at_infinity()'), k);
}

function incident(ctx: Context, p: string, k: string): boolean {
  const point = ctx.producer(p);
  if (point?.name === 'Point' && point.inputs[0] === k) return true;
  if (point?.name === 'Intersect' && point.inputs.slice(0, 2).includes(k)) return true;
  const conic = ctx.producer(k);
  if (conic?.name === 'Circle') {
    return conic.inputs.length === 3 ? conic.inputs.includes(p) : conic.inputs[1] === p;
  }
  if (conic?.name === 'Ellipse' || conic?.name === 'Hyperbola') return conic.inputs[2] === p;
  return conic?.name === 'Conic' && conic.inputs.includes(p);
}

function tangent(cmd: GgbCommand, ctx: Context): readonly Definition[] {
  const [a, b] = cmd.inputs;
  if (!a || !b || cmd.inputs.length !== 2) return [];
  const [source, k] = curve(ctx.type(b)) ? [a, b] : [b, a];
  if (!curve(ctx.type(k))) return [];
  const type = ctx.type(source);
  const p = ctx.name(source);
  const c = ctx.name(k);
  if (type === 'point') {
    const atPoint = call('tangent', p, c);
    if (incident(ctx, source, k)) return choose(cmd, ctx, [atPoint]);
    return choose(cmd, ctx, [...signed('orient', (s) => call('tangent_from', p, c, s)), atPoint]);
  }
  if (linear(type)) {
    const diameter = conjugate(p, c);
    return choose(
      cmd,
      ctx,
      signed('along', (s) => call('tangent', call('intersect', diameter, c, s), c)),
    );
  }
  if (curve(type)) {
    const cases = ['along(-)', 'along(+)'].flatMap((pair) =>
      signed('orient', (side) => call('tangent', p, c, pair, side)),
    );
    return choose(cmd, ctx, cases);
  }
  return [];
}

function polar(cmd: GgbCommand, ctx: Context): readonly Definition[] {
  const [a, b] = cmd.inputs;
  if (!a || !b || cmd.inputs.length !== 2 || !curve(ctx.type(b))) return [];
  const k = ctx.name(b);
  const type = ctx.type(a);
  if (cmd.name === 'Diameter' || cmd.name === 'ConjugateDiameter') {
    return linear(type) || type === 'vector' ? one(cmd, conjugate(direction(ctx, a), k)) : [];
  }
  if (type === 'point') return one(cmd, call('polar', ctx.name(a), k));
  return linear(type) ? one(cmd, call('pole', ctx.name(a), k)) : [];
}

export function curveCommand(cmd: GgbCommand, ctx: Context): readonly Definition[] {
  switch (cmd.name) {
    case 'Circle':
      return circle(cmd, ctx);
    case 'Ellipse':
    case 'Hyperbola':
      return focalConic(cmd, ctx);
    case 'Focus':
      return focus(cmd, ctx);
    case 'CircleArc':
    case 'CircularArc':
    case 'Arc':
      return arc(cmd, ctx);
    case 'Semicircle':
      return semicircle(cmd, ctx);
    case 'Intersect':
      return intersection(cmd, ctx);
    case 'Tangent':
      return tangent(cmd, ctx);
    case 'Diameter':
    case 'ConjugateDiameter':
    case 'Polar':
      return polar(cmd, ctx);
    default:
      return [];
  }
}
