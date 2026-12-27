import { describe, expect, it } from 'vitest';
import { translateCommand } from '../src/geogebra/commands';
import {
  base,
  closeTo,
  command,
  context,
  evaluate,
  pair,
  point,
  translate,
} from './geogebra-command-helpers';

describe('GeoGebra command overloads and saved branches', () => {
  it('omits blank slots without shifting the named roots of intersections and tangents', () => {
    const labels: string[] = [];
    const ctx = context(
      { c: 'conic', d: 'conic', l: 'line' },
      {
        choose: (label, cases) => {
          labels.push(label);
          return pair(label, cases);
        },
      },
    );
    translate(
      ctx,
      command('Intersect', 'c d', 'X Y  '),
      command('Tangent', 'B c', 't '),
      command('Tangent', 'c d', ' m n '),
      command('Intersect', 'c l 2', 'J'),
    );
    expect(labels).toEqual(['X', 'Y', 't', 'm', 'n', 'J']);
    expect(translateCommand(command('Intersect', 'unknown c', '   '), ctx)).toEqual([]);
  });

  it('keeps the point in a nearest-root selector as a geometric dependency', () => {
    const ctx = context({ c: 'conic', l: 'line' });
    const defs = translate(
      ctx,
      command('Circle', 'A C', 'c'),
      command('Line', 'A B', 'l'),
      command('Intersect', 'l c D', 'P'),
    );
    for (const x of [-5, 5]) {
      const draw = evaluate(base + `\nD = (${String(x)}, 2)`, defs);
      expect(draw('P')).toEqual(point(3 * Math.sign(x), 0));
    }
  });

  it('maps normalized parameters on lines, rays and circles including closed path endpoints', () => {
    const l = command('Line', 'A B', 'l');
    const ctx = context(
      { l: 'line', r: 'ray', c: 'conic' },
      { producer: (s) => (s === 'l' ? l : undefined) },
    );
    const defs = translate(
      ctx,
      l,
      command('Ray', 'A B', 'r'),
      command('Circle', 'A B', 'c'),
      command('Point', 'l t', 'M'),
      command('Point', 'r t', 'P'),
      command('Point', 'c t', 'U'),
      command('Point', 'c 2', 'V'),
      command('Point', 'c -0.5', 'W'),
    );
    for (const t of [0.25, 0.75]) {
      const draw = evaluate(base + `\nt = ${String(t)}`, defs);
      expect(draw('M')).toEqual(point(t < 0.5 ? -4 : 4, 0));
      expect(draw('P')).toEqual(point((4 * t) / (1 - t), 0));
      expect(draw('U')).toEqual(point(0, t < 0.5 ? -4 : 4));
      expect(draw('V')).toEqual(point(-4, 0));
      expect(draw('W')).toEqual(point(-4, 0));
    }
  });

  it('keeps fixed angles, rotations and directed line angles live', () => {
    const ctx = context({ l: 'line', m: 'line', a: 'angle' });
    const defs = translate(
      ctx,
      command('Angle', 'B A beta', 'a P'),
      command('Rotate', 'B a A', 'Q'),
      command('Line', 'A B', 'l'),
      command('Line', 'C A', 'm'),
      command('Angle', 'l m', 'h'),
    );
    for (const value of [30, 225, -70]) {
      const draw = evaluate(base + `\nbeta = ${String(value)}`, defs);
      const radians = (value * Math.PI) / 180;
      expect(draw('P')).toEqual(point(4 * Math.cos(radians), 4 * Math.sin(radians)));
      expect(draw('Q')).toEqual(point(4 * Math.cos(radians), 4 * Math.sin(radians)));
      expect(draw('a')).toMatchObject({ v: closeTo((value + 360) % 360, 8) });
      expect(draw('h')).toMatchObject({ v: 270 });
    }
  });

  it('computes area centroids, named vertices and interior angles of a concave polygon', () => {
    const q = command('Polygon', 'A B D C', 'q s t u v');
    const ctx = context({ q: 'polygon' }, { producer: (s) => (s === 'q' ? q : undefined) });
    const defs = translate(
      ctx,
      q,
      command('Centroid', 'q', 'G'),
      command('Vertex', 'q 3', 'V'),
      command('InteriorAngles', 'q', 'i j k h'),
    );
    for (const sign of [1, -1]) {
      const draw = evaluate(
        base.replace('4', String(sign * 4)) + `\nD = (${String(sign * 2)}, 1)`,
        defs,
      );
      expect(draw('V')).toEqual(point(2 * sign, 1));
      expect(draw('G')).toEqual(point((6 / 5) * sign, 14 / 15));
      expect(draw('k')).toMatchObject({
        v: closeTo(225 - (Math.atan(1 / 2) * 180) / Math.PI, 8),
      });
    }
  });

  it('supports negative barycentric weights, trilinears and Kimberling centers', () => {
    const ctx = context();
    const draw = evaluate(
      base,
      translate(
        ctx,
        command('Barycenter', '{A,B,C} {1,-1,2}', 'P'),
        command('Trilinear', 'A B C 1 1 1', 'I'),
        command('TriangleCenter', 'A B C 6', 'K'),
      ),
    );
    expect(draw('P')).toEqual(point(-2, 3));
    expect(draw('I')).toEqual(point(1, 1));
    expect(draw('K')).toEqual(point(36 / 50, 48 / 50));
  });

  it('preserves focus and axis definitions of conics and named foci', () => {
    const e = command('Ellipse', 'A B 3', 'e');
    const g = command('Parabola', 'B l', 'g');
    const ctx = context(
      { e: 'conic', h: 'conic', g: 'conic', l: 'line' },
      { producer: (s) => (s === 'e' ? e : s === 'g' ? g : undefined), choose: pair },
    );
    const draw = evaluate(
      base,
      translate(
        ctx,
        e,
        command('Focus', 'e', 'X Y'),
        command('Hyperbola', 'A B 1', 'h'),
        command('Line', 'A C', 'l'),
        g,
        command('Focus', 'g', 'F'),
        command('ConjugateDiameter', 'l e', 'm'),
      ),
    );
    expect(draw('X')).toEqual(point(0, 0));
    expect(draw('Y')).toEqual(point(4, 0));
    expect(draw('F')).toEqual(point(4, 0));
    expect(draw('h')).toMatchObject({ kind: 'conic' });
    expect(draw('m')).toMatchObject({ kind: 'line', d: { y: closeTo(0, 8) } });
  });

  it('retains poles, polars and two parallel tangents', () => {
    const ctx = context(
      { c: 'conic', l: 'line', m: 'line', X: 'line', Y: 'line' },
      { choose: pair },
    );
    const draw = evaluate(
      base,
      translate(
        ctx,
        command('Circle', 'A C', 'c'),
        command('Line', 'A B', 'l'),
        command('Polar', 'B c', 'm'),
        command('Polar', 'm c', 'D'),
        command('Tangent', 'l c', 'X Y'),
        command('Distance', 'X Y', 'd'),
        command('Distance', 'C c', 'h'),
      ),
    );
    expect(draw('D')).toEqual(point(4, 0));
    expect(draw('d')).toMatchObject({ v: closeTo(6, 8) });
    expect(draw('h')).toMatchObject({ v: closeTo(0, 8) });
  });

  it('uses signed affine and cross ratios, including a point beyond an endpoint', () => {
    const draw = evaluate(
      base + '\nD = (-2, 0)\nE = (2, 0)',
      translate(
        context(),
        command('AffineRatio', 'A B D', 'a'),
        command('CrossRatio', 'A B D E', 'b'),
      ),
    );
    expect(draw('a')).toMatchObject({ v: closeTo(-1 / 2, 8) });
    expect(draw('b')).toMatchObject({ v: closeTo(-1 / 3, 8) });
  });

  it('retains a circular arc sweep, circumference and area when the defining angle changes', () => {
    const arc = command('CircularArc', 'A B C', 's');
    const ctx = context(
      { s: 'conicpart', c: 'conic' },
      { producer: (k) => (k === 's' ? arc : undefined) },
    );
    const defs = translate(
      ctx,
      arc,
      command('Length', 's', 'f'),
      command('Circle', 'A B', 'c'),
      command('Circumference', 'c', 'g'),
      command('Area', 'c', 'h'),
    );
    for (const y of [3, -3]) {
      const draw = evaluate(base.replace('3', String(y)), defs);
      expect(draw('f')).toMatchObject({ v: closeTo((y > 0 ? 2 : 6) * Math.PI, 8) });
      expect(draw('g')).toMatchObject({ v: closeTo(8 * Math.PI, 8) });
      expect(draw('h')).toMatchObject({ v: closeTo(16 * Math.PI, 8) });
    }
  });

  it('keeps vector references live when drawing parallels, perpendiculars and translating', () => {
    const ctx = context({ v: 'vector', u: 'vector', w: 'vector', l: 'line', m: 'line' });
    const defs = translate(
      ctx,
      command('Vector', 'A B', 'v'),
      command('UnitVector', 'v', 'u'),
      command('PerpendicularVector', 'v', 'w'),
      command('Line', 'C v', 'l'),
      command('PerpendicularLine', 'B v', 'm'),
      command('Intersect', 'l m', 'I'),
      command('Point', 'C w', 'P'),
      command('Angle', 'v w', 'alpha'),
    );
    for (const x of [4, -5]) {
      const draw = evaluate(base.replace('4', String(x)), defs);
      expect(draw('I')).toEqual(point(x, 3));
      expect(draw('P')).toEqual(point(0, 3 + x));
      expect(draw('u')).toEqual(point(Math.sign(x), 0));
      expect(draw('alpha')).toMatchObject({ v: closeTo(90, 8) });
    }
  });
});

describe('Axis, vertex and directrix constructions', () => {
  it('retains lengths, eccentricities and both directrices through focal moves', () => {
    for (const kind of ['Ellipse', 'Hyperbola']) {
      const a = kind === 'Ellipse' ? 3 : 1;
      const e = command(kind, `A B ${String(a)}`, 'e');
      const ctx = context(
        { e: 'conic', l: 'line', m: 'line', X: 'line', Y: 'line' },
        { producer: (s) => (s === 'e' ? e : undefined), choose: pair },
      );
      const defs = translate(
        ctx,
        e,
        command('FirstAxis', 'e', 'l'),
        command('SecondAxis', 'e', 'm'),
        command('Directrix', 'e', 'X Y'),
        command('Intersect', 'X l', 'P'),
        command('Intersect', 'Y l', 'Q'),
        command('FirstAxisLength', 'e', 'u'),
        command('SecondAxisLength', 'e', 'v'),
        command('LinearEccentricity', 'e', 'w'),
        command('Eccentricity', 'e', 'z'),
      );
      for (const x of [4, 5]) {
        const c = x / 2;
        const draw = evaluate(base.replace('4', String(x)), defs);
        expect(draw('u')).toMatchObject({ v: closeTo(a, 8) });
        expect(draw('v')).toMatchObject({
          v: closeTo(Math.sqrt(Math.abs(c * c - a * a)), 8),
        });
        expect(draw('w')).toMatchObject({ v: closeTo(c, 8) });
        expect(draw('z')).toMatchObject({ v: closeTo(c / a, 8) });
        expect([draw('P'), draw('Q')]).toEqual(
          expect.arrayContaining([point(c - (a * a) / c, 0), point(c + (a * a) / c, 0)]),
        );
      }
    }
  });

  it('selects all four vertices of an ellipse from its live axes', () => {
    const e = command('Ellipse', 'A B 3', 'e');
    const ctx = context(
      { e: 'conic' },
      {
        producer: (s) => (s === 'e' ? e : undefined),
        choose: (s, options) => options['PQRS'.indexOf(s)] ?? '',
      },
    );
    const draw = evaluate(base, translate(ctx, e, command('Vertex', 'e', 'P Q R S')));
    expect(['P', 'Q', 'R', 'S'].map(draw)).toEqual(
      expect.arrayContaining([
        point(-1, 0),
        point(5, 0),
        point(2, Math.sqrt(5)),
        point(2, -Math.sqrt(5)),
      ]),
    );
  });

  it('keeps parabola parameter, focus distance and vertex as separate quantities', () => {
    const g = command('Parabola', 'B l', 'g');
    const ctx = context(
      { g: 'conic', l: 'line', d: 'line', m: 'line' },
      { producer: (s) => (s === 'g' ? g : undefined) },
    );
    const draw = evaluate(
      base,
      translate(
        ctx,
        command('Line', 'A C', 'l'),
        g,
        command('Directrix', 'g', 'd '),
        command('Parameter', 'g', 'p'),
        command('Excentricity', 'g', 'q'),
        command('Vertex', 'g', 'V   '),
        command('MajorAxis', 'g', 'm'),
        command('Intersect', 'm d', 'P'),
      ),
    );
    expect(draw('V')).toEqual(point(2, 0));
    expect(draw('P')).toEqual(point(0, 0));
    expect(draw('p')).toMatchObject({ v: closeTo(4, 8) });
    expect(draw('q')).toMatchObject({ v: closeTo(2, 8) });
  });

  it('retains the sign of a line slope', () => {
    const ctx = context({ l: 'line' });
    const defs = translate(ctx, command('Line', 'B C', 'l'), command('Slope', 'l', 'm'));
    for (const x of [4, -4])
      expect(evaluate(base.replace('4', String(x)), defs)('m')).toMatchObject({
        v: closeTo(-3 / x, 8),
      });
  });
});

it('keeps circular semiaxes and eccentricity measurements attached to the circle', () => {
  const c = command('Circle', 'A B', 'c');
  const ctx = context({ c: 'conic' }, { producer: (s) => (s === 'c' ? c : undefined) });
  const defs = translate(
    ctx,
    c,
    command('SemiMinorAxisLength', 'c', 'b'),
    command('Eccentricity', 'c', 'e'),
  );
  for (const x of [4, 6]) {
    const draw = evaluate(base.replace('4', String(x)), defs);
    expect(draw('b')).toMatchObject({ v: x });
    expect(draw('e')).toMatchObject({ v: 0 });
  }
});
