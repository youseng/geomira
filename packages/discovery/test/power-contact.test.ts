/** ADR-0144. Transfer a contact only along witnessed equal powers. */
import { evalClaim } from '@geomira/claims/eval-claim';
import { claimKindRegistry } from '@geomira/claims/kind-registry';
import { createRng } from '@geomira/num/rng';
import { expect, it } from 'vitest';
import { c, Figure, n, near } from '../../claims/test/helpers/build';
import { withFact } from '../src/confirm';
import { knowledgeSteps } from '../src/derive';
import { drain } from '../src/ticking';
import { REGISTRY as registry } from './helpers';

const kinds = claimKindRegistry();

function sample(x: number, y: number, k: number, through: boolean, slope = false) {
  const f = new Figure()
    .point('B', x + 4 * k, y)
    .point('C', x + 9 * k, y)
    .point('O', x + 3 * k, y + 6 * k)
    .point('T', x, y + 6 * k)
    .def('a', 'circle', 'O', n(3 * Math.abs(k)))
    .def('b', 'diameter_circle', 'B', 'C')
    .def('axis', 'radical_axis', 'a', 'b');
  if (through) f.def('P', 'intersect', 'axis', c('line', 'B', 'C'));
  else f.def('P', 'foot', 'T', 'B', 'C');
  f.def('X', 'tangent_point', 'P', 'a', near('T'))
    .def('l', 'segment', 'X', 'P')
    .def('wrong', 'line', 'P', 'O');
  if (slope) f.def('Y', 'on', 'b', n(60)).def('w', 'circumcircle', 'Y', 'C', 'X');
  else f.def('w', 'circumcircle', 'B', 'C', 'X');
  return f;
}

function inspect(f: Figure, shown = false) {
  const at = (...labels: string[]) => labels.map((s) => ({ id: f.id(s) }));
  const input = { kind: 'on', args: at('P', 'axis'), key: 'equal power' };
  if (shown) {
    const test = withFact(f.doc, input);
    expect(evalClaim(test.doc, test.id, registry).value).toBe('true');
  }
  const k = drain(knowledgeSteps(f.doc, registry, kinds, { extra: shown ? [input] : [] }));
  return (a: string, b: string) => {
    const goal = { kind: 'tangent', args: at(a, b) };
    const test = withFact(f.doc, goal);
    const checked = evalClaim(test.doc, test.id, registry);
    const d = k.explain(goal);
    if (d) expect(checked.value).toBe('true');
    return { d, checked };
  };
}

it('transfers a contact across a common chord when the source lies on the radical axis', () => {
  const rng = createRng(14401);
  for (let i = 0; i < 80; ++i) {
    const s = (1 + rng.nextInt(12)) * (i % 2 ? -1 : 1);
    const f = sample(rng.nextInt(40) - 20, rng.nextInt(40) - 20, s, true);
    const ask = inspect(f);
    for (const other of ['a', 'l']) {
      const { d, checked } = i % 3 ? ask('w', other) : ask(other, 'w');
      expect(checked).toEqual({ value: 'true', rung: 'exact over Q' });
      expect(d?.parents).toEqual([]);
      expect(d?.steps.at(-1)?.rule).toMatch(/power/i);
      expect(d?.steps.some((r) => r.rule.includes('chord'))).toBe(true);
    }
    expect(ask('w', 'wrong').d).toBeUndefined();
  }
});

it('requires the shown incidence and records it even when the numerics agree without it', () => {
  const f = sample(-5, 8, 2, false);
  expect(inspect(f)('w', 'a').d).toBeUndefined();
  for (const other of ['a', 'l']) {
    const { checked, d } = inspect(f, true)('w', other);
    expect(checked.value).toBe('true');
    expect(d?.parents).toEqual(['equal power']);
  }
});

it('rejects a shared chord missing the external point, or a repeated endpoint', () => {
  for (const f of [
    sample(2, 4, 3, true, true),
    sample(-1, 2, 3, true).def('z', 'circumcircle', 'B', 'B', 'X'),
  ]) {
    const w = f.doc.objects.at(-1)?.name ?? '';
    for (const other of ['l', 'a']) {
      const { d, checked } = inspect(f)(w, other);
      expect(checked.value).not.toBe('true');
      expect(d).toBeUndefined();
    }
  }
});

it('uses an unnamed direct axis only when the other circle contains the contact', () => {
  const rng = createRng(14402);
  for (let i = 0; i < 40; i++) {
    const h = (3 + rng.nextInt(24)) * (i % 2 ? 1 : -1);
    const f = new Figure()
      .point('U', -4, 0)
      .point('V', 3, 0)
      .point('Z', 0, 0)
      .point('A', -6, h)
      .point('B', 5, h)
      .def('a', 'circle', 'U', n(4))
      .def('b', 'circle', 'V', n(3))
      .def('P', 'intersect', c('line', 'A', 'B'), c('radical_axis', 'b', 'a'))
      .def('X', 'tangent_point', 'P', 'a', near('Z'))
      .def('l', 'line', 'P', 'X');
    const args = (...marks: string[]) => marks.map((x) => ({ id: f.id(x) }));
    const input = { kind: 'on', args: args('X', 'b'), key: 'common point' };
    const goal = { kind: 'tangent', args: args('l', 'b') };
    for (const g of [input, goal]) {
      const w = withFact(f.doc, g);
      expect(evalClaim(w.doc, w.id, registry)).toEqual({ value: 'true', rung: 'exact over Q' });
    }
    const base = drain(knowledgeSteps(f.doc, registry, kinds));
    expect(base.explain(goal)).toBeUndefined();
    const next = drain(knowledgeSteps(f.doc, registry, kinds, { extra: [input], previous: base }));
    const d = next.explain(goal);
    expect(d?.parents).toEqual(['common point']);
    expect(d?.steps.at(-1)?.rule).toMatch(/power/i);
  }
});

it('transfers a known tangent length to a second marked radius endpoint, never just an equal segment', () => {
  const rng = createRng(14403);
  for (let i = 0; i < 50; i++) {
    const s = 5 * (1 + rng.nextInt(15)) * (i % 2 ? 1 : -1);
    const f = new Figure()
      .point('P', 0, 0)
      .point('O', 5 * s, 0)
      .def('a', 'circle', 'O', n(3 * Math.abs(s)))
      .point('Z', 0, 5 * s)
      .def('X', 'tangent_point', 'P', 'a', near('Z'))
      .point('A', (16 * s) / 5, (-12 * s) / 5)
      .point('Y', 4 * s, 0)
      .def('l', 'line', 'P', 'A')
      .def('m', 'line', 'P', 'Y');
    const args = (...marks: string[]) => marks.map((x) => ({ id: f.id(x) }));
    const known = (y: string) => [
      { kind: 'on', args: args('A', 'a'), key: 'on circle' },
      { kind: 'length', args: [...args('P', 'X', 'P', y), { lit: n(1).value }], key: 'equal legs' },
    ];
    const goal = (l: string) => ({ kind: 'tangent', args: args(l, 'a') });
    for (const g of [...known('A'), ...known('Y'), goal('l')]) {
      const w = withFact(f.doc, g);
      expect(evalClaim(w.doc, w.id, registry)).toEqual({ value: 'true', rung: 'exact over Q' });
    }
    const both = known('A');
    for (const extra of [both.slice(1), both.slice(0, 1), known('Y'), both]) {
      const k = drain(knowledgeSteps(f.doc, registry, kinds, { extra }));
      expect(k.explain(goal('m'))).toBeUndefined();
      const d = k.explain(goal('l'));
      if (extra === both) expect(d?.parents.slice().sort()).toEqual(['equal legs', 'on circle']);
      else expect(d).toBeUndefined();
    }
  }
});
