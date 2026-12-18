import { expect, it } from 'vitest';
import { createEditor } from '@geomira/editor/state';
import { runCommand } from '@geomira/editor/command';
import { prepareMove, applyMove, refineMove } from '@geomira/editor/move-such-that';
import { parsePortable, printPortable } from '@geomira/lang/portable';
import { ISL_EXAMPLES, IMO_EXAMPLES } from '../src/examples';
import { registry } from './helpers';

it('lists all diagram problems in descending year and numeric problem order', () => {
  const counts = [10, 8, 7, 8, 7, 8, 8, 6, 7, 8, 8, 8, 7, 8, 9, 8, 8, 8, 8, 7];
  const excluded = new Set(['2008-g5', '2017-g8', '2020-g9', '2021-g3']);
  const targets = counts
    .map((n, i) => Array.from({ length: n }, (_, g) => String(i + 2006) + '-g' + String(g + 1)))
    .reverse()
    .flat()
    .filter((id) => !excluded.has(id));
  expect(ISL_EXAMPLES.map((e) => e.id)).toEqual(targets.map((id) => 'isl-' + id));
});
const shared = [
  ['isl-2025-g4', 'imo-2025-p2'],
  ['isl-2023-g4', 'imo-2023-p2'],
  ['isl-2023-g8', 'imo-2023-p6'],
  ['isl-2022-g1', 'imo-2022-p4'],
  ['isl-2021-g7', 'imo-2021-p3'],
  ['isl-2019-g3', 'imo-2019-p2'],
  ['isl-2018-g6', 'imo-2018-p6'],
  ['isl-2015-g2', 'imo-2015-p4'],
  ['isl-2015-g6', 'imo-2015-p3'],
] as const;
it.each(shared)('%s has the same construction as %s and its own statement', (isl, imo) => {
  const source = ISL_EXAMPLES.find((e) => e.id === isl);
  const original = IMO_EXAMPLES.find((e) => e.id === imo);
  if (!source || !original) throw new Error(isl);
  const parse = (text: string) => parsePortable(text, registry).doc;
  expect(parse(source.text).objects).toEqual(parse(original.text).objects);
  expect(parse(source.text).writeUp).not.toEqual(parse(original.text).writeUp);
});

it('keeps the specified coordinates in 2016 G3 fixed while the input triangle is movable', () => {
  const sample = ISL_EXAMPLES.find((example) => example.id === 'isl-2016-g3');
  if (!sample) throw new Error('Missing ISL 2016 G3');
  const { doc } = parsePortable(printPortable(parsePortable(sample.text, registry).doc), registry);
  const fixed = doc.layers.filter((layer) => layer.locked).map((layer) => layer.id);
  const names = doc.objects
    .filter((o) => o.layers.some((l) => fixed.includes(l)))
    .map((o) => o.name);
  expect(names).toEqual(['B', 'C']);
});

const moves = ISL_EXAMPLES.flatMap(({ text, title }) =>
  Array.from(text.matchAll(/^# (Move \S+ such that .+)$/gmu), (m) => ({
    cmd: m[1] ?? '',
    title,
    text,
  })),
);
it.each(moves)('$title accepts the documented $cmd', ({ cmd, text }) => {
  const env = { registry };
  const doc = parsePortable(text, registry).doc;
  const saved = printPortable(doc);
  const state = createEditor(parsePortable(saved, registry).doc, env);
  const r = runCommand(state, cmd, env);
  if (r.kind !== 'edit') throw new Error(cmd);
  const request = r.result.state.toolState.moveRequest;
  const point = state.doc.objects.find((o) => o.name === request?.point);
  if (!point || !request) throw new Error(cmd);
  const p = prepareMove(state, env, point.id, request.conditions);
  if (typeof p === 'string') throw new Error(p);
  const result = applyMove(state, env, p, p.start);
  if (!result.ok) throw new Error(result.reason);
  expect(saved).toContain(cmd);
  // A repeatable command must find a nearby snap even when the input has
  // moved off the saved solution. Try seeds on both sides of the curves.
  const { x, y } = p.start;
  const box = { minX: x - 9, maxX: x + 9, minY: y - 6, maxY: y + 6 };
  for (const [dx, dy] of [
    [0.025, 0.032],
    [-0.03, -0.018],
    [-0.02, 0.035],
    [0.04, -0.022],
  ] as const) {
    const point = refineMove(p.sample, box, { x: x + dx, y: y + dy });
    if (!point) throw new Error('No nearby position for ' + cmd);
    expect(applyMove(state, env, p, point).ok).toBe(true);
  }
});
