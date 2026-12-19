/** Fixed points of reflected lines and circles (ADR-0146). */
import { evalClaim } from '@geomira/claims/eval-claim';
import { claimKindRegistry } from '@geomira/claims/kind-registry';
import { ONE } from '@geomira/num/rational';
import { createRng } from '@geomira/num/rng';
import { expect, it } from 'vitest';
import { c, Figure, n, REGISTRY } from '../../claims/test/helpers/build';
import { withFact } from '../src/confirm';
import { knowledgeSteps } from '../src/derive';
import { drain } from '../src/ticking';

const kinds = claimKindRegistry();

function inspect(f: Figure, supplied = false) {
  const args = (...s: string[]) => s.map((x) => ({ id: f.id(x) }));
  const extras = supplied ? [{ kind: 'on', args: args('D', 'm'), key: 'shown incidence' }] : [];
  const k = drain(knowledgeSteps(f.doc, REGISTRY, kinds, { extra: extras }));
  return (kind: string, ...s: string[]) => {
    const fact = { kind, args: kind === 'dangle' ? [{ lit: ONE }, ...args(...s)] : args(...s) };
    const w = withFact(f.doc, fact);
    const result = evalClaim(w.doc, w.id, REGISTRY);
    const d = k.explain(fact);
    if (d) expect(result.value, kind + ' ' + s.join(' ')).toBe('true');
    return { result, d };
  };
}

it('retains an axis point as an incidence and reads both reflected directions', () => {
  const rng = createRng(14601);
  for (let i = 0; i < 60; i++) {
    const x = rng.nextInt(65) - 32,
      y = rng.nextInt(65) - 32;
    const h = (i % 2 ? 1 : -1) * (3 + rng.nextInt(15));
    const f = new Figure()
      .point('D', x, y)
      .point('X', x + h, y)
      .point('P', x + 3, y + 2 + rng.nextInt(9))
      .def('m', 'line', 'D', 'X')
      .def('l', 'line', 'P', 'D')
      .def('k', 'circle', 'P', 'D');
    if (i % 4 < 2) f.def('s', 'reflect', 'l', 'm').def('r', 'reflect', 'k', 'm');
    else f.def('T', 'reflect', 'm').def('s', 'apply', 'T', 'l').def('r', 'apply', 'T', 'k');
    f.def('A', 'on', 's', n(2));
    const c = drain(knowledgeSteps(f.doc, REGISTRY, kinds)).closure;
    const axisPoint = c.points.find('#' + String(f.id('D')));
    const reflected = c.lines.find('#' + String(f.id('s')));
    expect(c.lineSets.get(reflected)?.has(axisPoint)).toBe(true);
    const ask = inspect(f);
    for (const [kind, ...names] of [
      ['on', 'D', 's'],
      ['on', 'D', 'r'],
      ['dangle', 'P', 'D', 'X', 'X', 'D', 'A'],
    ] as const) {
      const { d, result } = ask(kind, ...names);
      expect(result).toEqual({ value: 'true', rung: 'exact over Q' });
      expect(d?.parents).toEqual([]);
      if (kind === 'dangle')
        expect(d?.steps.some((step) => /mirror|reflect/i.test(step.rule))).toBe(true);
    }
  }
});

it('uses the actual mirror premise and preserves its address', () => {
  const f = new Figure()
    .point('P', 2, 5)
    .point('D', 0, 0)
    .point('X', 3, 0)
    .point('B', 9, 0)
    .def('m', 'segment', 'X', 'B')
    .def('l', 'line', 'D', 'P')
    .def('s', 'reflect', 'l', 'm');
  expect(inspect(f)('on', 'D', 's').d).toBeUndefined();
  const g = new Figure()
    .point('P', 2, 5)
    .point('D', 0, 0)
    .point('X', 3, 0)
    .point('B', -9, 0)
    .def('m', 'line', 'X', 'B')
    .def('l', 'line', 'D', 'P')
    .def('s', 'reflect', 'l', 'm');
  expect(inspect(g)('on', 'D', 's').d).toBeUndefined();
  expect(inspect(g, true)('on', 'D', 's').d?.parents).toEqual(['shown incidence']);
});

it('does not turn an incidence on a carrier into one on a segment', () => {
  const f = new Figure()
    .point('D', 0, 0)
    .point('X', 4, 0)
    .point('P', 3, 5)
    .def('m', 'line', 'D', 'X')
    .def('l', 'line', 'D', 'P')
    .def('Q', 'on', 'l', n(2))
    .def('s', 'reflect', c('segment', 'P', 'Q'), 'm');
  const { result, d } = inspect(f)('on', 'D', 's');
  expect(result.value).toBe('false');
  expect(d).toBeUndefined();
});

function meet(px: number, py: number, qx: number, qy: number) {
  const f = new Figure()
    .point('A', -1, 0)
    .point('B', 1, 0)
    .point('P', px, py)
    .point('Q', qx, qy)
    .def('l', 'line', 'P', 'Q')
    .def('m', 'line', 'A', 'B')
    .def('s', 'reflect', 'l', 'm');
  return inspect(f)('concurrent', 'm', 's', 'l');
}

it('recognizes a finite common intersection even when nobody marked it', () => {
  const rng = createRng(14602);
  for (let i = 0; i < 64; i++) {
    const x = rng.nextInt(33) - 16,
      y = rng.nextInt(33) - 16;
    const { d, result } = meet(
      x,
      y,
      x + 1 + rng.nextInt(9),
      y + (i % 2 ? 1 : -1) * (2 + rng.nextInt(16)),
    );
    expect(result).toEqual({ value: 'true', rung: 'exact over Q' });
    expect(d?.steps.some((s) => /reflect/i.test(s.rule))).toBe(true);
  }
});

it('excludes parallel, coincident, perpendicular and unavailable cases', () => {
  for (const [x, y, u, v] of [
    [1, 2, 3, 2],
    [1, 0, 3, 0],
    [1, 1, 1, 2],
    [0, 0, 0, 0],
  ] as const) {
    const { result, d } = meet(x, y, u, v);
    expect(result.value).toBe('undefined');
    expect(d).toBeUndefined();
  }
});

it('terminates when the fixed point supplies the very first mark on the image', () => {
  const f = new Figure()
    .point('D', 0, 0)
    .point('X', 1, 0)
    .point('P', 1, 2)
    .def('s', 'reflect', c('line', 'P', 'D'), c('line', 'D', 'X'));
  const it = knowledgeSteps(f.doc, REGISTRY, kinds);
  for (let i = 0; i < 1000; i++) {
    const r = it.next();
    if (!r.done) continue;
    const c = r.value.closure;
    const line = c.lines.find('#' + String(f.id('s')));
    expect(c.lineSets.get(line)?.has(c.points.find('#' + String(f.id('D'))))).toBe(true);
    return;
  }
  throw Error('the four-object closure did not settle');
});
