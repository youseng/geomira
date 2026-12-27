/** Secondary constructions on conics whose focal data is known from the
 * original command. No axes are read back as fixed lines from XML. */
import { call, choose, one, origin, signed } from './command-args';
import type { Context, Definition, GgbCommand } from './types';

interface Frame {
  readonly major: string;
  readonly minor: string;
  readonly a?: string;
  readonly b?: string;
  readonly focalDistance: string;
  readonly eccentricity: string;
  readonly parameter?: string;
  readonly vertices: readonly string[];
  readonly directrices: readonly string[];
}

function ends(axis: string, k: string): string[] {
  return signed('along', (s) => call('intersect', axis, k, s));
}

function parabola(k: string, focus: string, line: string): Frame {
  const vertex = call('midpoint', focus, call('foot', focus, line));
  const focalDistance = call('dist', vertex, focus);
  return {
    major: call('perp', focus, line),
    minor: call('parallel', vertex, line),
    parameter: call('dist', focus, line),
    focalDistance,
    eccentricity: `${focalDistance} / dist(${vertex}, ${line})`,
    vertices: [vertex],
    directrices: [call('polar', focus, k)],
  };
}

function circle(k: string): Frame {
  const o = call('center', k);
  const major = call('parallel', o, call('line', origin, 'point(1, 0)'));
  const minor = call('perp', o, major);
  const r = call('radius', k);
  const focalDistance = call('dist', o, call('foci', k));
  return {
    major,
    minor,
    a: r,
    b: r,
    focalDistance,
    eccentricity: `${focalDistance} / ${r}`,
    vertices: [...ends(major, k), ...ends(minor, k)],
    directrices: [],
  };
}

function central(k: string, f: string, g: string, ellipse: boolean): Frame {
  const o = call('conic_center', k);
  const major = call('line', f, g);
  const minor = call('perp_bisector', f, g);
  const a = call('dist', o, call('intersect', major, k, 'along(+)'));
  const c = call('dist', o, f);
  const b = ellipse
    ? call('dist', o, call('intersect', minor, k, 'along(+)'))
    : `sqrt(${c} * ${c} - ${a} * ${a})`;
  return {
    major,
    minor,
    a,
    b,
    focalDistance: c,
    eccentricity: `${c} / ${a}`,
    vertices: ellipse ? [...ends(major, k), ...ends(minor, k)] : ends(major, k),
    // The directrix corresponding to a finite focus is its polar.
    directrices: [call('polar', f, k), call('polar', g, k)],
  };
}

function frame(ctx: Context, label: string): Frame | undefined {
  const source = ctx.producer(label);
  if (!source) return undefined;
  const k = ctx.name(label);
  if (source.name === 'Circle' || source.name === 'Incircle') return circle(k);
  const [a, b] = source.inputs;
  if (!a || !b) return undefined;
  if (source.name === 'Parabola') return parabola(k, ctx.name(a), ctx.name(b));
  if (source.name === 'Ellipse' || source.name === 'Hyperbola') {
    return central(k, ctx.name(a), ctx.name(b), source.name === 'Ellipse');
  }
  return undefined;
}

function property(name: string, data: Frame): string | undefined {
  switch (name) {
    case 'MajorAxis':
    case 'FirstAxis':
      return data.major;
    case 'MinorAxis':
    case 'SecondAxis':
      return data.minor;
    case 'SemiMajorAxisLength':
    case 'FirstAxisLength':
      return data.a;
    case 'SemiMinorAxisLength':
    case 'SecondAxisLength':
      return data.b;
    case 'Eccentricity':
      return data.eccentricity;
    case 'LinearEccentricity':
    case 'Excentricity':
      return data.focalDistance;
    case 'Parameter':
      return data.parameter;
    default:
      return undefined;
  }
}

export function conicCommand(cmd: GgbCommand, ctx: Context): readonly Definition[] {
  const [key] = cmd.inputs;
  if (!key || cmd.inputs.length !== 1) return [];
  const data = frame(ctx, key);
  if (!data) return [];
  if (cmd.name === 'Axes') return choose(cmd, ctx, [data.major, data.minor]);
  if (cmd.name === 'Vertex') return choose(cmd, ctx, data.vertices);
  if (cmd.name === 'Directrix')
    return data.directrices.length ? choose(cmd, ctx, data.directrices) : [];
  const formula = property(cmd.name, data);
  return formula ? one(cmd, formula) : [];
}
