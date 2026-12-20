/** ADR-0263. A new third point on the line of the two common marks. */
import { expect, it } from 'vitest';
import { evalClaim } from '@geomira/claims/eval-claim';
import { claimKindRegistry } from '@geomira/claims/kind-registry';
import { createRng } from '@geomira/num/rng';
import { screenFigure } from '@geomira/claims/screen';
import { c, n, Figure, REGISTRY } from '../../claims/test/helpers/build';
import { lawCount } from '../../claims/test/helpers/laws';
import { withFact, asFact } from '../src/confirm';
import { knowledgeSteps } from '../src/derive';
import { ProbePool } from '../src/probe-pool';
import { rankFacts } from '../src/rank';
import { drain } from '../src/ticking';
import type { Fact, FoundFact } from '../src/types';
import { statement } from './configuration-library-helpers';

const kinds = claimKindRegistry();

function circles(x: number, y: number, a: number, b: number, mode: 'free' | 'on' = 'free') {
  const f = new Figure()
    .point('O', x, y)
    .point('P', x + a, y + b)
    .point('U', x + b, y - a)
    .point('V', x - 2 * b, y + 2 * a)
    .def('u', 'circumcircle', 'O', 'P', 'U')
    .def('v', 'circumcircle', 'V', 'P', 'O');
  return mode === 'on'
    ? f.def('T', 'on', c('line', 'P', 'O'), n(3))
    : f.point('T', x + 3 * a, y + 3 * b);
}

function confirmed(f: Figure, t: Fact): FoundFact {
  const w = withFact(f.doc, t);
  expect(evalClaim(w.doc, w.id, REGISTRY)).toEqual({ value: 'true', rung: 'exact over Q' });
  return { ...t, exact: true, rungs: 'exact over Q', verdict: {} as FoundFact['verdict'] };
}

function ranking(f: Figure, show = true, point = 'T', reverse = false) {
  const pool = new ProbePool(f.doc, REGISTRY);
  const axis = pool.add(f.expr(c('radical_axis', ...(reverse ? ['v', 'u'] : ['u', 'v']))));
  const args = [{ id: f.id(point) }, { id: axis }];
  const on = kinds.get('on');
  if (!on) throw Error('on');
  const target = asFact(pool.candidate(on, args));
  const doc = pool.document();
  const screen = screenFigure(doc, REGISTRY, 123);
  if ('reason' in screen) throw Error(screen.reason);
  const { values } = screen;
  const k = drain(knowledgeSteps(doc, REGISTRY, kinds, { values }));
  const env = {
    doc,
    registry: REGISTRY,
    kinds,
    values,
    order: new Map(),
    arguments: new Map([[target.key, args]]),
  };
  const line = statement(f, ['collinear', 'T', 'O', 'P']);
  const rows = [confirmed(f, target)];
  if (show) rows.push(confirmed(f, line));
  const r = drain(rankFacts(rows, env, k));
  return { r, target, line, axis: r.shown.find((x) => x.key === target.key) };
}

it('keeps an independently checked radical-axis interpretation of a discovered chord', () => {
  const rng = createRng(26301);
  for (let i = 0; i < lawCount(24); i++)
    for (const s of [1, -1]) {
      const f = circles(rng.nextInt(13), rng.nextInt(13), s * (1 + rng.nextInt(7)), rng.nextInt(7));
      const { r, target, line, axis } = ranking(f, true, 'T', s < 0);
      expect(r.shown[0]?.key).toBe(line.key);
      expect(axis?.tier).toBe(4);
      expect(axis?.standard?.name).toBe('Radical axis');
      expect(axis?.standard?.parents).toEqual([line.key]);
      expect(axis?.derivation?.parents).toEqual([line.key]);
      expect(axis?.derivation?.steps.at(-1)?.output).toBe(target.key);
      expect(r.hidden.some((x) => x.fact.key === target.key)).toBe(false);
    }
}, 60_000);

it('retains an unexplained equal power as a discovery and ignores a chord supplied by the drawing', () => {
  const x = ranking(circles(1, -2, 3, 4), false);
  expect(x.axis?.tier).toBe(1);
  const y = ranking(circles(1, -2, 3, 4, 'on'), false);
  expect(y.r.hidden.some((h) => h.fact.key === y.target.key)).toBe(true);
  expect(y.axis).toBeUndefined();
});

it('does not label an existing common endpoint as a newly discovered third point', () => {
  for (const p of ['P', 'O']) {
    const { axis } = ranking(circles(2, 3, -4, 5), true, p);
    expect(axis?.standard).toBeUndefined();
  }
});
