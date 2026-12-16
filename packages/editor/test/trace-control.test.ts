import { expect, it } from 'vitest';
import { reverseTrace, tracePlan } from '@geomira/kernel/trace';
import { print } from '@geomira/lang/print';
import { chooseTool } from '../src/selection-tool';
import {
  drawTraces,
  configureTrace,
  traceHints,
  traceInput,
  addTraceFit,
  traceOptions,
  moveTrace,
  restoreTrace,
  EMPTY_TRACE,
} from '../src/trace';
import { edit, editorOf, env, idOf, ok, valueOf } from './helpers/editor';

const base = 'A=(0,0)\nB=(4,0)\nD=on(segment(A,B),1/4)\nX=midpoint(A,D)\nY=midpoint(D,B)';
const opened = (text: string) => ok(chooseTool(editorOf(text), 'trace', env));

it('restoring a preview preserves exact inputs and an existing redo operation', () => {
  const s = opened(base + '\nk=trace(X,D)');
  const view = { id: idOf(s, 'k') };
  const start = ok(configureTrace(s, view));
  const before = edit(ok(moveTrace(start, env, view, 0.625)), { kind: 'undo' });
  const drag = edit(before, { kind: 'dragStart', id: idOf(s, 'D') });
  const moving = ok(moveTrace(drag, env, view, 0.235));
  const restored = ok(restoreTrace(moving, env, view));
  expect(restored.doc).toEqual(before.doc);
  expect(restored.history).toEqual(before.history);
  expect(restored.drag).toBeNull();
  expect(print(edit(restored, { kind: 'redo' }).doc)).toContain('D = on(segment(A, B), 0.625)');
});

it('a circle close to the angular seam has one nearby configuration, including the seam itself', () => {
  const s = opened('A=(0,0)\nB=(3,0)\nD=on(circle(A,B),0)\nk=trace(D,D)');
  const k = idOf(s, 'k'),
    v = valueOf(s, 'k'),
    plan = tracePlan(s.doc, s.values, k);
  if (typeof plan === 'string' || v.kind !== 'trace') throw new Error('expected a trace');
  for (const t of [0, 0.002, 0.005, 0.25, 0.995, 0.998, 1]) {
    const q = plan.contact(t);
    if (!q) throw new Error('expected circle contact');
    const choices = reverseTrace(plan, v, q, 0.22, s.values.ctx.scale);
    expect(choices, 'fraction ' + String(t)).toHaveLength(1);
    expect(choices[0]?.x).toBeCloseTo(q.x, 7);
    expect(choices[0]?.y).toBeCloseTo(q.y, 7);
  }
});

it('a repeated Draw restores a hidden trace and its hidden fit as editable objects with the same IDs', () => {
  const s = opened(base + '\nk=trace(X,D) [hidden, width=4]\nl=trace_fit(k,"line") [hidden]');
  const setup = { ...EMPTY_TRACE, targets: [idOf(s, 'X')], driver: idOf(s, 'D') };
  const start = ok(configureTrace(s, setup)),
    drawn = ok(drawTraces(start, env));
  expect(drawn.doc.objects.length).toBe(s.doc.objects.length);
  const k = idOf(drawn, 'k');
  expect(k).toBe(idOf(s, 'k'));
  expect(drawn.doc.objects.find((o) => o.id === k)?.style.hidden).not.toBe(true);
  expect(drawn.doc.objects.find((o) => o.id === k)?.style.width).toBe(4);
  const fitted = ok(addTraceFit(drawn, k, env));
  expect(fitted.doc.objects.length).toBe(s.doc.objects.length);
  expect(fitted.doc.objects.find((o) => o.name === 'l')?.style.hidden).not.toBe(true);
  const undone = edit(edit(fitted, { kind: 'undo' }), { kind: 'undo' });
  expect(undone.doc).toEqual(s.doc);
});

it('can add a hint as a current-figure claim without including moving coincidences or duplicating hints', () => {
  const s = opened(base + '\np=perp(A,line(A,B))\nk=trace(X,D)');
  const hints = traceHints(s, idOf(s, 'k'));
  expect(hints.map((h) => h.label)).toEqual([
    'Passes through A',
    'Passes through B',
    'Perpendicular to p',
  ]);
  const h = hints[0];
  if (!h) throw new Error('expected incidence');
  const changed = edit(s, { kind: 'addClaim', claim: h.claim });
  const r = editorOf(print(changed.doc));
  expect(traceHints(r, idOf(r, 'k')).map((h) => h.saved)).toEqual([true, false, false]);
});

it('keeps every existing object and the picks if any requested trace fails', () => {
  const s = opened(base + '\ng=line(A,B)');
  const f = ok(
    configureTrace(s, {
      ...EMPTY_TRACE,
      targets: [idOf(s, 'X'), idOf(s, 'g')],
      driver: idOf(s, 'D'),
    }),
  );
  const result = drawTraces(f, env);
  expect(result.ok).toBe(false);
  expect(result.state).toBe(f);
  expect(traceOptions(result.state).traces).toHaveLength(0);
  const pick = { ...EMPTY_TRACE, targets: [idOf(s, 'X')] };
  const one = ok(configureTrace(s, pick));
  const two = ok(traceInput(one, env, [idOf(s, 'D')]));
  const drawn = ok(drawTraces(two, env));
  const id = idOf(drawn, 'locus');
  for (const bad of [-1, Number.NaN, 2]) {
    const rejected = moveTrace(drawn, env, { id }, bad);
    expect(rejected.ok).toBe(false);
    expect(rejected.state).toBe(drawn);
  }
  expect(traceInput(drawn, env, [id], { x: 4, y: 5 }).ok).toBe(false);
  expect(traceInput(drawn, env, []).ok).toBe(false);
  expect(traceOptions(edit(drawn, { kind: 'undo' })).traces).toHaveLength(0);
});

it('refuses invalid target, driver, path and setup combinations before editing', () => {
  const s = opened(base + '\nabc=polygon(A,D,B)\nq=dist(A,B)');
  const x = idOf(s, 'X'),
    q = idOf(s, 'q');
  for (const opt of [
    { id: 0 },
    { ...EMPTY_TRACE, targets: [q] },
    { ...EMPTY_TRACE, targets: [x, x] },
    { ...EMPTY_TRACE, driver: x },
    { ...EMPTY_TRACE, path: q },
  ]) {
    const r = configureTrace(s, opt);
    expect(r.ok).toBe(false);
    expect(r.state).toBe(s);
  }
  const selected = ok(traceInput(s, env, [x]));
  expect(drawTraces(selected, env).ok).toBe(false);
  const free = ok(traceInput(selected, env, [idOf(s, 'A')]));
  expect(drawTraces(free, env).ok).toBe(false);
  expect(traceInput(free, env, [x]).ok).toBe(false);
});
