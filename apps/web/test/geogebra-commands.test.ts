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

describe('GeoGebra construction commands', () => {
  it('keeps named polygon sides, its center and dependent constructions live', () => {
    const poly = command('Polygon', 'A B C', 'abc s t u');
    const ctx = context(
      { abc: 'polygon', s: 'segment', t: 'segment', u: 'segment', m: 'line' },
      { producer: (s) => (poly.outputs.includes(s) ? poly : undefined) },
    );
    const defs = translate(
      ctx,
      poly,
      command('Midpoint', 's', 'M'),
      command('LineBisector', 's', 'm'),
      command('Intersect', 'm t', 'N'),
      command('Centroid', 'abc', 'G'),
      command('Area', 'abc', 'a'),
      command('Perimeter', 'abc', 'b'),
      command('Length', 't', 'h'),
    );
    const draw = evaluate(base, defs);
    expect(draw('G')).toEqual(point(4 / 3, 1));
    expect(draw('a')).toMatchObject({ v: 6 });
    expect(draw('b')).toMatchObject({ v: 12 });
    expect(draw('h')).toMatchObject({ v: 5 });
    const moved = evaluate(base.replace('4', '6'), defs);
    expect(moved('M')).toEqual(point(3, 0));
    expect(moved('N')).toEqual(point(3, 1.5));
    expect(moved('G')).toEqual(point(2, 1));
  });

  it('builds the generated vertices before named edges of regular polygons', () => {
    const poly = command('Polygon', 'A B 4', 'sq s t u v D E');
    const ctx = context({ sq: 'polygon', u: 'segment' }, { producer: () => poly });
    const defs = translate(
      ctx,
      poly,
      command('Midpoint', 'u', 'M'),
      command('Centroid', 'sq', 'G'),
    );
    const draw = evaluate(base, defs);
    expect(draw('D')).toEqual(point(4, 4));
    expect(draw('E')).toEqual(point(0, 4));
    expect(draw('M')).toEqual(point(2, 4));
    expect(draw('G')).toEqual(point(2, 2));
    expect(evaluate(base.replace('4', '-5'), defs)('D')).toEqual(point(-5, -5));
  });

  it('retains gliders, fixed parameters and length-constrained endpoints', () => {
    const ctx = context(
      { s: 'segment', t: 'segment', c: 'conic', r: 'numeric' },
      { point: (s) => ({ x: 0, y: s === 'D' ? 3 : 0 }) },
    );
    const defs = translate(
      ctx,
      command('Segment', 'A B', 's'),
      command('Segment', 'A r', 't D'),
      command('Point', 's w', 'P'),
      command('Circle', 'B t', 'c'),
      command('Point', 'c', 'Q'),
    );
    for (const r of [3, 5]) {
      const draw = evaluate(base + `\nr = ${String(r)}\nw = 1/4`, defs);
      expect(draw('P')).toEqual(point(1, 0));
      expect(draw('D')).toEqual(point(0, r));
      expect(draw('c')).toMatchObject({ r2: closeTo(r * r, 8) });
      expect(draw('Q')).toEqual(point(4 + r * Math.cos(Math.PI / 18), r * Math.sin(Math.PI / 18)));
    }
  });

  it('distinguishes an unrestricted foot from a closest point on a bounded path', () => {
    const ctx = context({ s: 'segment', r: 'ray', l: 'line', n: 'line' });
    const defs = translate(
      ctx,
      command('Segment', 'A B', 's'),
      command('Ray', 'A B', 'r'),
      command('Line', 'A B', 'l'),
      command('OrthogonalLine', 'C l', 'n'),
      command('Intersect', 'l n', 'F'),
      command('ClosestPoint', 's C', 'P'),
      command('ClosestPoint', 'r C', 'Q'),
      command('ClosestPoint', 'l C', 'H'),
    );
    for (const x of [-3, 2, 6]) {
      const draw = evaluate(base.replace('(0, 3)', `(${String(x)}, 3)`), defs);
      expect(draw('F')).toEqual(point(x, 0));
      expect(draw('H')).toEqual(point(x, 0));
      expect(draw('P')).toEqual(point(Math.min(4, Math.max(0, x)), 0));
      expect(draw('Q')).toEqual(point(Math.max(0, x), 0));
    }
  });

  it('preserves both angular bisectors and ordinary triangle centers', () => {
    const ctx = context({ l: 'line', m: 'line', i: 'conic', b: 'line' }, { choose: pair });
    const defs = translate(
      ctx,
      command('Line', 'A B', 'l'),
      command('Line', 'A C', 'm'),
      command('AngularBisector', 'l m', 'X Y'),
      command('AngularBisector', 'B A C', 'b'),
      command('Incircle', 'A B C', 'i'),
      command('Center', 'i', 'I'),
      command('TriangleCenter', 'A B C 3', 'O'),
      command('Radius', 'i', 'r'),
    );
    const draw = evaluate(base, defs);
    expect(draw('I')).toEqual(point(1, 1));
    expect(draw('O')).toEqual(point(2, 1.5));
    expect(draw('r')).toMatchObject({ v: closeTo(1, 8) });
    const x = draw('X'),
      y = draw('Y');
    if (x?.kind !== 'line' || y?.kind !== 'line') throw Error('missing bisectors');
    expect(x.d.x * y.d.x + x.d.y * y.d.y).toBeCloseTo(0);
  });

  it('preserves the selected roots of intersections and tangents across a drag', () => {
    const ctx = context({ l: 'line', c: 'conic', d: 'conic' }, { choose: pair });
    for (const other of ['l', 'd']) {
      const defs = translate(
        ctx,
        command('Line', 'A B', 'l'),
        command('Circle', 'A C', 'c'),
        command('Circle', 'B C', 'd'),
        command('Intersect', `c ${other}`, 'X Y'),
      );
      const draw = evaluate(base, defs);
      expect(draw('X')).not.toEqual(draw('Y'));
    }
    const defs = translate(ctx, command('Circle', 'A C', 'c'), command('Tangent', 'B c', 'X Y'));
    for (const x of [4, 8]) {
      const draw = evaluate(base.replace('4', String(x)), defs);
      expect(draw('X')).not.toEqual(draw('Y'));
      for (const label of ['X', 'Y']) {
        const l = draw(label);
        if (l?.kind !== 'line') throw Error('missing tangent');
        expect((l.p.x - x) * l.d.y - l.p.y * l.d.x).toBeCloseTo(0);
        expect(Math.abs(l.p.x * l.d.y - l.p.y * l.d.x) / Math.hypot(l.d.x, l.d.y)).toBeCloseTo(3);
      }
    }
  });

  it('retains all four common tangents of disjoint circles', () => {
    const ctx = context(
      { c: 'conic', d: 'conic' },
      {
        choose: (s, cases) => cases['fghi'.indexOf(s)] ?? '',
      },
    );
    const draw = evaluate(
      base,
      translate(
        ctx,
        command('Circle', 'A 1', 'c'),
        command('Circle', 'B 1', 'd'),
        command('Tangent', 'c d', 'f g h i'),
      ),
    );
    const intercepts = new Set<number>();
    for (const label of 'fghi') {
      const l = draw(label);
      if (l?.kind !== 'line') throw Error('missing tangent');
      intercepts.add(l.p.y - (l.p.x * l.d.y) / l.d.x);
    }
    expect(intercepts.size).toBe(4);
  });

  it('keeps CCW circular arcs on their intended side, including major arcs', () => {
    const ctx = context();
    const defs = translate(
      ctx,
      command('Semicircle', 'A B', 's'),
      command('CircleArc', 'A B C', 't'),
      command('CircumcircleArc', 'A C B', 'u'),
    );
    for (const y of [-3, 3]) {
      const draw = evaluate(base.replace('3', String(y)), defs);
      expect(draw('s')).toMatchObject({ arc: { from: pointXY(4, 0), to: pointXY(0, 0) } });
      expect(draw('t')).toMatchObject({
        arc: { from: pointXY(4, 0), to: pointXY(0, Math.sign(y) * 4) },
      });
    }
  });

  it('retains vector displacement, rotation, dilation, reflection and inversion', () => {
    const ctx = context({ v: 'vector', c: 'conic' });
    const defs = translate(
      ctx,
      command('Vector', 'B C', 'v'),
      command('Translate', 'A v', 'P'),
      command('Rotate', 'B 90° A', 'Q'),
      command('Dilate', 'C 2 A', 'R'),
      command('Mirror', 'A B', 'S'),
      command('Circle', 'A C', 'c'),
      command('Mirror', 'B c', 'T'),
    );
    const draw = evaluate(base, defs);
    expect(draw('P')).toEqual(point(-4, 3));
    expect(draw('Q')).toEqual(point(0, 4));
    expect(draw('R')).toEqual(point(0, 6));
    expect(draw('S')).toEqual(point(8, 0));
    expect(draw('T')).toEqual(point(9 / 4, 0));
  });

  it.each([
    [0, [0, 90, 180, 270]],
    [1, [0, 90, 180, 90]],
    [2, [360, 270, 180, 270]],
    [3, [0, 90, 180, -90]],
  ])(
    'keeps angleStyle %i live through reflex, right, straight and zero angles',
    (style, expected) => {
      const ctx = context(
        {},
        { attr: (_, tag) => (tag === 'angleStyle' ? String(style) : undefined) },
      );
      const defs = translate(ctx, command('Angle', 'B A C', 'alpha'));
      ['(3, 0)', '(0, 3)', '(-3, 0)', '(0, -3)'].forEach((c, i) => {
        const draw = evaluate(base.replace('(0, 3)', c), defs);
        expect(draw('alpha')).toMatchObject({ v: expected[i] });
      });
    },
  );

  it('never splices a raw label or drops a varying branch or unknown direction', () => {
    const ctx = context({ l: 'line', c: 'conic', r: 'numeric' }, { name: () => 'safe' });
    expect(translate(ctx, command('Line', 'A]) B', 'l'))).toEqual([
      { label: 'l', formula: 'line(safe, safe)' },
    ]);
    for (const c of [
      command('Intersect', 'l c r', 'M'),
      command('Polygon', 'A B r', 'p'),
      command('OrthogonalLine', 'A l plane', 't'),
      command('Line', 'A B C', 'n'),
      command('Unknown', 'A B', 's'),
    ]) {
      expect(translateCommand(c, ctx)).toEqual([]);
    }
  });
});

function pointXY(x: number, y: number) {
  return { x: closeTo(x, 8), y: closeTo(y, 8) };
}

describe('Triangle and image checks independent of the saved drawing', () => {
  it('uses the Kimberling index in both orientations, including a live index', () => {
    const named = [
      'incenter',
      'centroid',
      'circumcenter',
      'orthocenter',
      'ninepoint_center',
      'symmedian_point',
    ];
    const ctx = context({ n: 'numeric' });
    const defs = translate(ctx, command('TriangleCenter', 'A B C n', 'K'));
    for (const y of [3, -4]) {
      const src = `A = (0, 0)\nB = (5, 0)\nC = (1, ${String(y)})`;
      named.forEach((tool, i) => {
        const draw = evaluate(src + `\nn = ${String(i + 1)}\nP = ${tool}(A, B, C)`, defs);
        const p = draw('P');
        if (p?.kind !== 'point') throw Error('missing independent center');
        expect(draw('K')).toEqual(point(p.x, p.y));
      });
      const sides = [Math.hypot(4, y), Math.hypot(1, y), 5];
      const semi = sides.reduce((a, b) => a + b, 0) / 2;
      for (const n of [7, 8]) {
        const weights = sides.map((s) => (n === 7 ? 1 / (semi - s) : semi - s));
        const [, u = 0, v = 0] = weights;
        const total = weights.reduce((a, b) => a + b, 0);
        const draw = evaluate(src + `\nn = ${String(n)}`, defs);
        expect(draw('K')).toEqual(point((5 * u + v) / total, (y * v) / total));
      }
    }
  });

  it('preserves segment bounds, polygon vertices and inverted carriers', () => {
    const ctx = context({
      s: 'segment',
      q: 'polygon',
      l: 'line',
      m: 'line',
      c: 'conic',
      d: 'polygon',
    });
    const defs = translate(
      ctx,
      command('Segment', 'B C', 's'),
      command('Polygon', 'A B C', 'q'),
      command('Rotate', 's 90° A', 't'),
      command('Dilate', 'q -2 A', 'd'),
      command('Line', 'A C', 'l'),
      command('Reflect', 'B l', 'P'),
      command('Circle', 'A C', 'c'),
      command('Line', 'B C', 'm'),
      command('Mirror', 'm c', 'k'),
    );
    const draw = evaluate(base, defs);
    expect(draw('t')).toMatchObject({
      kind: 'line',
      p: pointXY(0, 4),
      d: pointXY(-3, -4),
      lo: 0,
      hi: 1,
    });
    expect(draw('d')).toMatchObject({
      kind: 'polygon',
      pts: [pointXY(0, 0), pointXY(-8, 0), pointXY(0, -6)],
    });
    expect(draw('P')).toEqual(point(-4, 0));
    expect(draw('k')).toMatchObject({
      kind: 'circle',
      c: pointXY(9 / 8, 3 / 2),
      r2: closeTo(225 / 64, 8),
    });
  });

  it('rotates and dilates about the origin when the center is omitted', () => {
    const draw = evaluate(
      base,
      translate(context(), command('Rotate', 'C -90°', 'D'), command('Dilate', 'C 3', 'E')),
    );
    expect(draw('D')).toEqual(point(3, 0));
    expect(draw('E')).toEqual(point(0, 9));
  });

  it('uses the incident tangent for defining points on a circumcircle', () => {
    const c = command('Circle', 'A B C', 'c');
    const ctx = context({ c: 'conic' }, { producer: (s) => (s === 'c' ? c : undefined) });
    const defs = translate(ctx, c, command('Tangent', 'A c', 'l '));
    expect(defs.at(-1)?.formula).toBe('tangent(A, c)');
    for (const y of [-2, 3]) {
      const draw = evaluate(base.replace('3', String(y)), defs);
      const l = draw('l');
      if (l?.kind !== 'line') throw Error('missing tangent');
      expect(l.d.x * 4 + l.d.y * y).toBeCloseTo(0);
    }
  });
});

it('keeps the finite bisector of two parallel lines and ignores an unnamed polygon angle', () => {
  const q = command('Polygon', 'A B C', 'q');
  const ctx = context(
    { l: 'line', m: 'line', h: 'line', q: 'polygon' },
    { producer: (s) => (s === 'q' ? q : undefined), choose: (_, cases) => cases.at(-1) ?? '' },
  );
  const defs = translate(
    ctx,
    command('Line', 'A B', 'l'),
    command('Line', 'C l', 'm'),
    command('AngularBisector', 'l m', 'h '),
    command('Distance', 'A h', 'd'),
    q,
    command('Angle', 'q', ' u v'),
  );
  const draw = evaluate(base, defs);
  expect(draw('d')).toMatchObject({ v: closeTo(1.5, 8) });
  expect(draw('u')).toMatchObject({ v: closeTo((Math.atan(3 / 4) * 180) / Math.PI, 8) });
  expect(draw('v')).toMatchObject({ v: closeTo((Math.atan(4 / 3) * 180) / Math.PI, 8) });
});
