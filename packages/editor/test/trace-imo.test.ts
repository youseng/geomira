import { readFileSync } from 'node:fs';
import { expect, it } from 'vitest';
import { driverKind } from '@geomira/kernel/trace';
import { parsePortable, printPortable } from '@geomira/lang/portable';
import { print } from '@geomira/lang/print';
import { chooseTool } from '../src/selection-tool';
import { addTraceFit, configureTrace, drawTraces, EMPTY_TRACE, moveTrace } from '../src/trace';
import { editorOf, env, idOf, ok, registry, valueOf, xyOf } from './helpers/editor';

// Prefer an existing glider. In fixed diagrams vary a free vertex on an independent
// short segment centred on its original position. These are explorations of the
// drawings. Moving a free vertex can change the givens of the original problem.
const cases = [
  ['2015-p3', 'H', 'A', 'hyperbola'],
  ['2015-p4', 'O', 'A', 'line'],
  ['2016-p1', 'm', 'F', 'parabola'],
  ['2017-p4', 'k', 'S', 'ellipse'],
  ['2018-p1', 'G', 'D', 'circle'],
  ['2018-p6', 'dx', 'A', 'point'],
  ['2019-p2', 'pp', 'A_1', 'point'],
  ['2019-p6', 'D', 'A', 'line'],
  ['2020-p1', 'dp', 'A', 'point'],
  ['2021-p3', 'O_2', 'D', 'hyperbola'],
  ['2021-p4', 'dy', 'I', 'point'],
  ['2022-p4', 'E', 'D', 'circle'],
  ['2023-p2', 'S', 'A', 'line'],
  ['2023-p6', 'B_2', 'A_1', 'circle'],
  ['2024-p4', 'X', 'A', 'line'],
  ['2025-p2', 'pn', 'M', 'point'],
  ['2026-p2', 'onl', 'L', 'point'],
] as const;

it.each(cases)(
  'IMO %s traces %s as %s moves and reopens the %s fit',
  (file, target, driver, fit) => {
    const source = readFileSync('examples/imo/imo-' + file + '.geo', 'utf8');
    const { doc, diagnostics } = parsePortable(source, registry);
    expect(diagnostics).toEqual([]);
    const base = editorOf(print(doc));
    const free = driverKind(doc.objects.find((o) => o.name === driver)) === 'free';
    const [x, y] = xyOf(base, driver);
    const a = '(' + String(x - 1.25) + ', ' + String(y + 0.45) + ')';
    const b = '(' + String(x + 1.25) + ', ' + String(y - 0.45) + ')';
    const input = free ? editorOf(print(doc) + '\ntrial = segment(' + a + ', ' + b + ')') : base;
    const start = ok(chooseTool(input, 'trace', env));
    const setup = ok(
      configureTrace(start, {
        ...EMPTY_TRACE,
        targets: [idOf(start, target)],
        driver: idOf(start, driver),
        path: free ? idOf(start, 'trial') : null,
      }),
    );
    const drawn = ok(drawTraces(setup, env));
    const view = drawn.toolState.trace;
    if (!view || !('id' in view)) throw new Error('missing trace');
    const locus = drawn.values.values.get(view.id);
    if (locus?.kind !== 'trace') throw new Error('undefined trace');
    expect(locus.fit.kind).toBe(fit);
    expect(locus.envelope).toBe(valueOf(base, target).kind === 'line');
    const samples = locus.paths.flat();
    const q = samples[Math.floor(samples.length / 3)];
    if (!q) throw new Error('missing sample');
    const moved = ok(moveTrace(drawn, env, view, q.t));
    const p = valueOf(moved, target);
    if (p.kind === 'point') {
      expect(p.x).toBeCloseTo(q.x, 6);
      expect(p.y).toBeCloseTo(q.y, 6);
    } else if (p.kind === 'line') {
      const residual = (p.p.x - q.x) * p.d.y - (p.p.y - q.y) * p.d.x;
      expect(residual / Math.hypot(p.d.x, p.d.y)).toBeCloseTo(0, 6);
    } else throw new Error('target missing after moving');
    const fitted = ok(addTraceFit(moved, view.id, env));
    const saved = printPortable({ ...fitted.doc, ...(doc.writeUp && { writeUp: doc.writeUp }) });
    expect(saved).toContain('trace_fit(locus, "' + fit + '")');
    const reopened = parsePortable(saved, registry);
    expect(reopened.diagnostics).toEqual([]);
    expect(printPortable(reopened.doc)).toBe(saved);
    const restored = editorOf(print(reopened.doc));
    expect(valueOf(restored, 'locus')).toMatchObject({ kind: 'trace', fit: { kind: fit } });
    const name = restored.doc.objects.at(-1)?.name;
    if (!name) throw new Error('missing fit');
    expect(valueOf(restored, name).kind).toBe(
      fit === 'point' || fit === 'line' || fit === 'circle' ? fit : 'conic',
    );
  },
);
