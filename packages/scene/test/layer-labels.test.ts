import { expect, it } from 'vitest';
import { bandThreshold } from '@geomira/num/tolerance';
import { buildScene } from '../src/build';
import { conicShapesCoincide } from '../src/coincide';
import { layout } from '../src/display';
import { hitTest } from '../src/hit';
import { hitLabel } from '../src/label-hit';
import { parseLabel } from '../src/label-text';
import { Doc } from './helpers/docs';

const view = { viewport: { cx: 0, cy: 0, zoom: 40 }, size: { width: 640, height: 480 } };
const words = (t: Doc) =>
  layout(t.scene(), view)
    .labels.filter((l) => l.opacity > 0)
    .map((l) => l.text);

function swap() {
  const t = new Doc().point('A', -1, 3).point('B', -4, -1).point('C', 3, -1);
  return t.add('f', t.call('sqrt_bc', 'A', 'B', 'C')).derived('image', 'f');
}

it('√(bc) pairs the swapped images with the right source label and keeps both point handles', () => {
  const t = swap();
  const scene = t.scene();
  const d = layout(scene, view);
  expect(words(t)).toEqual(['A', 'B/C*', 'C/B*']);
  const b = d.labels.find((l) => l.id === t.id('B'));
  if (!b) throw new Error('missing B');
  expect(b.runs).toEqual(parseLabel('B/C*'));
  expect(hitTest(d, b.anchor).hits.map((h) => h.id)).toEqual([t.id('C*'), t.id('B')]);
  expect(scene.primitives.find((p) => p.name === 'C*')?.label?.text).toBe('C*');
  expect(words(t.visible('image', false))).toEqual(['A', 'B', 'C']);
  expect(words(t.visible('image', true).visible('main', false))).toEqual(['B*', 'C*']);
  expect(words(t.visible('main', true))).toEqual(['A', 'B/C*', 'C/B*']);
});

it('joins three layers in draw order and uses the first label’s offset and full hit box', () => {
  const t = new Doc().layer('second').layer('third');
  t.point('C', 0, 0, { layers: ['third'] });
  t.point('A', 0, 0, { style: { labelAngle: 0, labelDist: 20 } });
  t.point('B', 0, 0, { layers: ['second'] });
  const d = layout(t.scene(), view);
  expect(words(t)).toEqual(['A/B/C']);
  expect(d.labels[0]?.at).toEqual({ x: 340, y: 240 });
  expect(hitLabel(d, { x: 371, y: 240 })?.id).toBe(t.id('A'));
  expect(words(t.visible('second', false))).toEqual(['A/C']);
  expect(words(t.visible('main', false))).toEqual(['C']);
  expect(words(t.visible('second', true))).toEqual(['B/C']);
  expect(words(t.visible('main', true))).toEqual(['A/B/C']);
});

it('shares a fixed point’s visible names without bringing back the suppressed dot', () => {
  const t = new Doc().point('O', 0, 0).point('A', 2, 0);
  t.add('f', t.call('inversion', 'O', 4)).derived('image', 'f');
  expect(words(t)).toEqual(['O', 'A/A*']);
  expect(t.scene().coincident).toEqual([t.id('A*')]);
  expect(words(t.visible('main', false))).toEqual(['A*']);
  expect(words(t.visible('main', true).style('A*', { label: '' }))).toEqual(['O', 'A']);
});

it('preserves subscript runs, explicit image names and label visibility', () => {
  const t = swap().style('B', { label: 'M_12' }).style('C*', { label: 'Q_3' });
  const d = layout(t.scene(), view);
  expect(words(t)).toEqual(['A', 'M_12/Q_3', 'C/M_12*']);
  expect(d.labels[1]?.runs).toEqual(parseLabel('M_12/Q_3'));
  expect(d.labels[2]?.runs).toEqual(parseLabel('C/M_12*'));
  expect(words(t.style('C*', { label: 'M_12' }))).toEqual(['A', 'M_12', 'C/M_12*']);
  expect(words(t.style('C*', { hidden: true }))).toEqual(['A', 'M_12', 'C/M_12*']);
  expect(words(t.style('B*', { opacity: 0 }))).toEqual(['A', 'M_12', 'C']);
  expect(words(t.style('B', { label: '' }))).toEqual(['A', 'C']);
});

it('does not group a single layer, a lone object on two layers or a transparent layer', () => {
  const t = new Doc().layer('extra').layer('zero', { opacity: 0 });
  t.point('A', 0, 0)
    .point('B', 0, 0)
    .point('C', 0, 0, { layers: ['zero'] });
  t.point('D', 1, 0, { layers: ['main', 'extra'] });
  expect(words(t)).toEqual(['A', 'B', 'D']);
});

it('uses the existing world coincidence rule and does not bridge a chain of close points', () => {
  const t = new Doc()
    .point('R', -3, -4, { style: { label: '' } })
    .point('S', 3, 4, { style: { label: '' } });
  const unit = bandThreshold('length', t.scene());
  t.layer('second').layer('third');
  t.point('A', -0.25 * unit, 0).point('B', 0.5 * unit, 0, { layers: ['second'] });
  t.point('C', 1.25 * unit, 0, { layers: ['third'] });
  t.point('D', 0, 1).point('E', 0, 1 + 1.2 * unit, { layers: ['second'] });
  expect(words(t)).toEqual(['A/B', 'D', 'E', 'C']);
  const tiny = layout(t.scene(), { ...view, viewport: { ...view.viewport, zoom: 1 } });
  expect(tiny.labels.map((l) => l.text)).toEqual(words(t));
});

it('keeps an existing primed name distinct from the generated star suffix', () => {
  const t = swap().point("C'", -4, -1, { layers: ['main'], style: { noimage: true } });
  // The third point C′ is visible at B. The generated C* must not masquerade as that point.
  expect(words(t)).toEqual(['A', "B/C'/C*", 'C/B*']);
  expect(words(t.style("C'", { hidden: true }))).toEqual(['A', 'B/C*', 'C/B*']);
  t.point('Q', 1, 0, { style: { label: "C'", noimage: true } }); // different position
  expect(words(t)).toEqual(['A', 'B/C*', 'C/B*', "C'"]);
});

it('renders one copy of a repeated caption and keeps escapes inside their own name', () => {
  const t = new Doc().layer('second').layer('third');
  t.point('A', 0, 0, { style: { label: "H'" } });
  t.point('B', 0, 0, { layers: ['second'], style: { label: 'H′' } });
  t.point('C', 0, 0, { layers: ['third'], style: { label: 'C_1' } });
  expect(words(t)).toEqual(["H'/C_1"]);
  t.style('A', { label: 'Q_{abc' });
  expect(layout(t.scene(), view).labels[0]?.runs).toEqual(parseLabel('Q_{abc}/H′/C_1'));
});

it('keeps manually chosen offsets even when the shared text reaches the edge of the view', () => {
  const t = new Doc()
    .layer('other')
    .point('A', 7.8, 0, { style: { labelAngle: 0, labelDist: 10 } })
    .point('B', 7.8, 0, { layers: ['other'] });
  const label = layout(t.scene(), view).labels[0];
  expect(label?.text).toBe('A/B');
  expect(label?.at).toEqual({ x: 642, y: 240 });
});

it('shares names when inversion interchanges a circle through O with a line', () => {
  const t = new Doc();
  for (const [name, x, y] of [
    ['O', 0, 0],
    ['D', 1, 0],
    ['A', 2, 0],
    ['E', 2, 1],
  ] as const)
    t.point(name, x, y, { style: { noimage: true, label: '' } });
  t.add('g', t.call('circle', 'D', 'O'), { style: { label: 'g_1' } });
  t.add('l', t.call('line', 'A', 'E'), { style: { label: 'l' } });
  t.add('f', t.call('inversion', 'O', 4)).derived('image', 'f');
  expect(words(t)).toEqual(['g_1/l*', 'l/g_1*']);
  expect(
    t
      .scene()
      .primitives.map((p) => p.label?.text)
      .filter(Boolean),
  ).toEqual(['g_1', 'l', 'l*', 'g_1*']);
  expect(words(t.visible('image', false))).toEqual(['g_1', 'l']);
  expect(words(t.visible('image', true).visible('main', false))).toEqual(['l*', 'g_1*']);
  expect(words(t.visible('main', true).style('l*', { label: 'g_1' }))).toEqual(['g_1', 'l/g_1*']);
  expect(words(t.style('g*', { opacity: 0 }))).toEqual(['g_1', 'l']);
});

it('labels fixed lines and circles without drawing extra strokes or naming unlabelled objects', () => {
  const t = new Doc().point('O', 0, 0).point('A', 2, 0);
  t.add('l', t.call('line', 'O', 'A'), { style: { label: 'l' } });
  t.add('k', t.call('circle', 'O', 'A'), { style: { label: 'k' } });
  t.add('s', t.call('segment', 'O', 'A'));
  t.add('f', t.call('inversion', 'O', 4))
    .derived('image', 'f')
    .derived('again', 'f', 'image');
  expect(words(t)).toEqual(['k/k*/k**', 'l/l*/l**', 'O', 'A/A*/A**']);
  expect(t.scene().coincident).toEqual(
    expect.arrayContaining(['k*', 'k**', 'l*', 'l**'].map((n) => t.id(n))),
  );
  expect(words(t.visible('image', false))).toEqual(['k/k**', 'l/l**', 'O', 'A/A**']);
  expect(words(t.style('k**', { hidden: true }).style('l**', { label: '' }))).toEqual([
    'k',
    'l',
    'O',
    'A/A**',
  ]);
});

it('checks full extents, reversed segments, ray direction, polygon order and mark style', () => {
  const t = new Doc().layer('other');
  t.point('A', 0, 0).point('B', 2, 0).point('C', 0, 2).point('D', 4, 0).point('E', -2, 0);
  function add(name: string, other: boolean, tool: string, ...args: (string | number)[]) {
    t.add(name, t.call(tool, ...args), {
      layers: [other ? 'other' : 'main'],
      style: { label: name },
    });
  }
  add('s', false, 'segment', 'A', 'B');
  add('q', true, 'segment', 'B', 'A');
  add('v', true, 'segment', 'A', 'D');
  add('l', true, 'line', 'A', 'B');
  add('r', false, 'ray', 'A', 'B');
  add('u', true, 'ray', 'A', 'D');
  add('w', true, 'ray', 'A', 'E');
  add('p', false, 'polygon', 'A', 'B', 'C');
  add('h', true, 'polygon', 'B', 'A', 'C');
  add('m', false, 'mark_segment', 'A', 'B');
  add('n', true, 'mark_segment', 'B', 'A');
  add('j', true, 'mark_segment', 'A', 'B', 2);
  add('a', false, 'mark_angle', 'B', 'A', 'C');
  add('b', true, 'mark_angle', 'D', 'A', 'C');
  expect(words(t)).toEqual([
    'p/h',
    's/q',
    'r/u',
    'm/n',
    'a/b',
    'A',
    'B',
    'C',
    'D',
    'E',
    'v',
    'l',
    'w',
    'j',
  ]);
});

it('keeps complementary arcs, tangent circles and a full circle separate', () => {
  const t = new Doc().layer('other');
  const quiet = { style: { label: '' } };
  t.point('O', 0, 0, quiet).point('A', 1, 0, quiet).point('B', 0, 1, quiet);
  t.point('C', -1, 0, quiet).point('D', 0, -1, quiet).point('E', 2, 0, quiet);
  const other = (label: string) => ({ layers: ['other'], style: { label } });
  t.add('p', t.call('arc', 'A', 'B', 'C'), { style: { label: 'p' } });
  t.add('k', t.call('circle', 'O', 'B'), { style: { label: 'k' } });
  t.add('q', t.call('arc', 'C', 'B', 'A'), other('q'));
  t.add('r', t.call('arc', 'A', 'D', 'C'), other('r'));
  t.add('u', t.call('circle', 'E', 'A'), other('u'));
  t.add('v', t.call('circle', 'O', 'C'), other('v'));
  expect(words(t)).toEqual(['p/q', 'k/v', 'r', 'u']);
  expect(words(t.visible('other', false))).toEqual(['p', 'k']);
});

it('respects the first line’s offset and separates names when the lines cross', () => {
  const t = new Doc().layer('other');
  const quiet = { style: { label: '' } };
  t.point('A', 0, 0, quiet).point('B', 1, 0, quiet).point('C', 2, 0, quiet);
  t.point('D', 2, 1, quiet);
  t.add('g', t.call('line', 'A', 'B'), { style: { label: 'g', labelAngle: 0, labelDist: 20 } });
  t.add('h', t.call('line', 'C', 'A'), { layers: ['other'], style: { label: "h'" } });
  t.add('j', t.call('line', 'D', 'B'), { layers: ['other'], style: { label: 'j' } });
  const d = layout(t.scene(), view);
  expect(words(t)).toEqual(["g/h'", 'j']);
  expect(d.labels[0]).toMatchObject({ id: t.id('g'), angle: 0, at: { x: 340, y: 240 } });
  const moved = new Map(t.values());
  moved.set(t.id('h'), { kind: 'line', p: { x: 0, y: 0 }, d: { x: 2, y: 1 }, lo: null, hi: null });
  expect(layout(buildScene(t.doc, moved), view).labels.map((l) => l.text)).toEqual([
    'g',
    "h'",
    'j',
  ]);
});

it('matches a reflected ellipse by its axes and leaves a concentric ellipse separate', () => {
  const t = new Doc().layer('other');
  const quiet = { style: { label: '', noimage: true } };
  t.point('F', -2, 0, quiet)
    .point('G', 2, 0, quiet)
    .point('P', 0, 2, quiet)
    .point('Q', 0, 3, quiet);
  t.add('e', t.call('ellipse', 'F', 'G', 'P'), { style: { label: 'e' } });
  t.add('k', t.call('ellipse', 'G', 'F', 'Q'), { layers: ['other'], style: { label: 'k' } });
  t.add('s', t.call('reflect', t.call('line', 'F', 'G'))).derived('image', 's');
  expect(words(t)).toEqual(['e/e*', 'k']);
  expect(words(t.visible('image', false))).toEqual(['e', 'k']);
});

it('requires matching samples for traces and leaves measurements as separate values', () => {
  const t = new Doc().layer('other');
  const quiet = { style: { label: '' } };
  t.point('A', 0, 0, quiet).point('B', 6, 0, quiet);
  t.add('D', t.call('on', t.call('segment', 'A', 'B'), 0.25), quiet);
  t.add('X', t.call('midpoint', 'A', 'D'), quiet);
  t.add('Y', t.call('midpoint', 'B', 'D'), quiet);
  t.add('u', t.call('trace', 'X', 'D'), { style: { label: 'u' } });
  t.add('v', t.call('trace', 'X', 'D'), { layers: ['other'], style: { label: 'v' } });
  t.add('w', t.call('trace', 'Y', 'D'), { layers: ['other'], style: { label: 'w' } });
  t.add('d', t.call('dist', 'A', 'B'), { style: { show: true } });
  t.add('j', t.call('dist', 'A', 'B'), { layers: ['other'], style: { show: true } });
  expect(words(t)).toEqual(['u/v', '6.00', 'w', '6.00']);
});

it('respects a parabola’s opening and a hyperbola’s transverse axis', () => {
  const ctx = { scale: 1 };
  const base = { kind: 'conic', c: { x: 0, y: 0 }, u: { x: 1, y: 0 }, a: 2, b: 1 } as const;
  const parabola = { ...base, type: 'parabola', b: 0 } as const;
  const backwards = { x: -1, y: 0 };
  expect(conicShapesCoincide(parabola, parabola, ctx)).toBe(true);
  expect(conicShapesCoincide(parabola, { ...parabola, u: backwards }, ctx)).toBe(false);
  expect(conicShapesCoincide(parabola, { ...parabola, a: 1 }, ctx)).toBe(false);
  const rotated = { ...base, a: 1, b: 2, u: { x: 0, y: 1 } };
  for (const type of ['ellipse', 'hyperbola'] as const) {
    const shape = { ...base, type };
    expect(conicShapesCoincide(shape, { ...shape, u: backwards }, ctx)).toBe(true);
    expect(conicShapesCoincide(shape, { ...rotated, type }, ctx)).toBe(type === 'ellipse');
  }
});
