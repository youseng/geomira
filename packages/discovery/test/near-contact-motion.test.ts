/** ADR-0250. The two tangents can coalesce between the ordinary motion probes. */
import { expect, it } from 'vitest';
import { evalClaim } from '@geomira/claims/eval-claim';
import { claimKindRegistry } from '@geomira/claims/kind-registry';
import { claimKey } from '@geomira/claims/symmetry';
import { c, Figure, n, q, type Sel } from '../../claims/test/helpers/build';
import { find } from '../src/find';
import { inspectHidden } from '../src/inspect';
import { checkFact, withFact } from '../src/local-check';
import { objectKey } from '../src/terms';
import { drain } from '../src/ticking';
import { REGISTRY as registry } from './helpers';

const kinds = claimKindRegistry();
const env = { registry, kinds };
const far: Sel = { sel: (f) => ({ kind: 'far_from', p: f.expr('T') }) };

function twoTangents(t: string, turn = 60, projected = false) {
  const f = new Figure()
    .point('O', 0, 0)
    .point('P', 0, -3)
    .def('c', 'circle', 'O', 'P')
    .def('T', 'rotate', 'P', 'O', n(turn))
    .def('m', 'tangent', 'P', 'c')
    .def('n', 'tangent', 'T', 'c');
  if (projected) {
    f.def('R', 'rotate', 'T', 'O', n(90))
      .def('S', 'on', c('line', 'T', 'R'), n(t))
      .def('A', 'intersect', 'n', c('line', 'O', 'S'));
  } else f.def('A', 'on', 'n', n(t));
  f.def('B', 'intersect', 'm', c('tangent_from', 'A', 'c', far));
  const kind = 'dangle';
  const spec = kinds.get(kind);
  if (!spec) throw Error(kind);
  const ids = Array.from('ABOOBP', (x) => f.id(x));
  const lit = q(1);
  const args = [{ lit }, ...ids.map((id) => ({ id }))];
  const key = claimKey(spec, [{ lit }, ...ids.map((id) => ({ key: objectKey(id) }))]);
  const target = { kind, args, key, objects: [...new Set(ids)] };
  const job = { kind: 'find' as const, doc: f.doc, seed: 473 };
  const check = () => drain(checkFact({ job, env, kinds, n: 200 }, target, 0));
  const current = () => {
    const w = withFact(f.doc, target);
    return evalClaim(w.doc, w.id, registry).value;
  };
  return { f, job, target, check, current };
}

it('vetoes a numerical disagreement between two ordinary samples', () => {
  const run = twoTangents('0.06');
  expect(run.current()).toBe('true');
  expect(twoTangents('0.00031').current()).toBe('false');
  expect(run.check()).toBe('unresolved near a tangent contact');
});

it('checks the same motion before revealing a hidden angle', () => {
  const { job, target } = twoTangents('0.06');
  const result = find(job, env);
  if (result.kind !== 'found') throw Error(result.kind);
  const { shown, remaining } = result.construction;
  const index = [...shown, ...(remaining ?? [])].findIndex((x) => x.key === target.key);
  expect(index).toBeGreaterThanOrEqual(0);
  const hidden = drain(inspectHidden(job.doc, result, { owner: 'construction', index }, env));
  expect(hidden).toEqual({ reason: 'unresolved near a tangent contact' });
}, 60000);

it('keeps a well-separated tangent and a resolved exact identity', () => {
  expect(twoTangents('0.16').check()).toMatchObject({ kind: 'holds' });
  expect(twoTangents('0.06', 90).check()).toMatchObject({ kind: 'holds' });
});

// Central projection onto the tangent changes the glider parameter from t to t / (1 − t).
it('locates the conflict along a nonlinear path, in both directions', () => {
  expect(twoTangents('0.00031', 60, true).current()).toBe('false');
  for (const t of ['0.035', '-0.035']) {
    const trial = twoTangents(t, 60, true);
    expect(trial.current()).toBe('true');
    expect(trial.check()).toBe('unresolved near a tangent contact');
  }
  expect(twoTangents('0.12', 60, true).check()).toMatchObject({ kind: 'holds' });
});

it('does not count a placement outside the hypotheses against the claim', () => {
  const { f, job, target } = twoTangents('0.06');
  f.assume('greater', c('dist', 'A', 'T'), n('0.1'));
  const value = drain(checkFact({ job: { ...job, doc: f.doc }, env, kinds, n: 200 }, target, 0));
  expect(value).toMatchObject({ kind: 'holds', tested: 200 });
});

it('checks the contact radius and keeps a stable radius on the same drawing', () => {
  const test = (t: string, name: string) => {
    const { f, job } = twoTangents(t);
    f.def('X', 'tangent_point', 'A', 'c', far);
    const ids = ['O', name, 'O', 'P'].map((x) => f.id(x));
    const args = [...ids.map((id) => ({ id })), { lit: q(1) }];
    const target = { kind: 'length', objects: [...new Set(ids)], key: 'length', args };
    const w = withFact(f.doc, target);
    return {
      value: evalClaim(w.doc, w.id, registry).value,
      check: () => drain(checkFact({ job: { ...job, doc: f.doc }, env, kinds, n: 200 }, target, 0)),
    };
  };
  expect(test('0.00031', 'X').value).toBe('false');
  expect(test('0.06', 'X').check()).toBe('unresolved near a tangent contact');
  expect(test('0.06', 'T').check()).toMatchObject({ kind: 'holds' });
});

it('does not turn an ambiguous incidence into a counterexample', () => {
  const test = (t: string) => {
    const { f, job } = twoTangents(t);
    f.def('X', 'tangent_point', 'A', 'c', far);
    const objects = [f.id('X'), f.id('c')];
    const target = { kind: 'on', objects, key: 'on', args: objects.map((id) => ({ id })) };
    const w = withFact(f.doc, target);
    return {
      value: evalClaim(w.doc, w.id, registry).value,
      check: () => drain(checkFact({ job: { ...job, doc: f.doc }, env, kinds, n: 200 }, target, 0)),
    };
  };
  expect(test('0.00031').value).toBe('undefined');
  expect(test('0.06').check()).toMatchObject({ kind: 'holds' });
});
