import { describe, expect, it } from 'vitest';
import { claimKindRegistry } from '@geomira/claims/kind-registry';
import { claimKey } from '@geomira/claims/symmetry';
import { c, Figure, n, q } from '../../claims/test/helpers/build';
import { type FactData, termArgs } from '../src/closure';
import { knowledgeSteps, type Knowledge } from '../src/derive';
import { drain } from '../src/ticking';
import type { Derivation } from '../src/types';
import { incenterExcenterFigure } from './figures';
import { REGISTRY } from './helpers';

const KINDS = claimKindRegistry();

function knowledge(f: Figure, extra: FactData[] = [], previous?: Knowledge): Knowledge {
  return drain(
    knowledgeSteps(f.doc, REGISTRY, KINDS, {
      extra,
      ...(previous === undefined ? {} : { previous }),
    }),
  );
}

function fact(f: Figure, kind: string, ...args: (string | number)[]): FactData {
  return {
    kind,
    args: args.map((a) => (typeof a === 'string' ? { id: f.id(a) } : { lit: q(a) })),
  };
}

function key(f: FactData): string {
  const kind = KINDS.get(f.kind);
  if (kind === undefined) throw new Error(f.kind);
  return f.key ?? claimKey(kind, termArgs(f.args));
}

/** Every input is present before use. The claimed statement is the last output. */
function trace(k: Knowledge, target: FactData, geometric = false): Derivation {
  const d = geometric ? k.geometric(target) : k.explain(target);
  if (d === undefined) throw new Error('No witness for ' + key(target));
  expect(d.steps.at(-1)?.output).toBe(key(target));
  const available = new Set(d.parents);
  for (const s of d.steps) {
    for (const source of s.inputs) expect(available.has(source), source).toBe(true);
    available.add(s.output);
  }
  expect(Number.isSafeInteger(d.cost) && d.cost >= 0).toBe(true);
  return d;
}

const triangle = () => new Figure().point('A', 1, 5).point('B', -3, 0).point('C', 4, 1);

describe('closure witnesses', () => {
  it('a midpoint guarantee has zero cost, is independent of spelling and has no shown premises', () => {
    const f = triangle().def('M', 'midpoint', 'A', 'B');
    const k = knowledge(f);
    const target = fact(f, 'collinear', 'M', 'B', 'A');
    const d = trace(k, target);
    expect(d.rule).toBe('incidence');
    expect(d.cost).toBe(0);
    expect(d.parents).toEqual([]);
    expect(d.steps.some((s) => s.rule.includes('midpoint'))).toBe(true);
    expect(d).toEqual(trace(knowledge(f), fact(f, 'collinear', 'A', 'B', 'M')));
    expect(k.explain(fact(f, 'collinear', 'A', 'C', 'M'))).toBeUndefined();
  });

  it('tracks both line incidences across a merge and omits unrelated shown premises', () => {
    const f = triangle()
      .point('X', -1, 2)
      .point('Y', 0, '7/2')
      .point('Z', -2, '1/2')
      .def('m', 'line', 'A', 'X')
      .def('l', 'line', 'X', 'Y');
    const unrelated = { ...fact(f, 'collinear', 'A', 'X', 'Z'), key: 'other' };
    const shown = { ...fact(f, 'on', 'Y', 'm'), key: 'displayed' };
    const k = knowledge(f, [unrelated, shown]);
    const target = fact(f, 'on', 'A', 'l');
    const d = trace(k, target);
    expect(d.cost).toBe(1);
    expect(d.parents).toEqual(['displayed']);
    expect(d.steps.some((s) => s.rule.includes('two points'))).toBe(true);
    expect(knowledge(f, [shown]).derives(target)).toBe('incidence');
    expect(knowledge(f, [unrelated]).derives(target)).toBeUndefined();
  });

  it('keeps the cheaper direct witness even if a length path was found first', () => {
    const f = new Figure()
      .point('O', 0, 0)
      .point('A', 3, 0)
      .def('w', 'circle', 'O', 'A')
      .add('B', c('on', 'w', n(1)))
      .add('C', c('on', 'w', n(2)));
    const target = fact(f, 'length', 'O', 'A', 'O', 'C', 1);
    const k = knowledge(f);
    const d = trace(k, target);
    expect(d.steps.some((s) => s.rule.includes('radii'))).toBe(true);
    expect(d.cost).toBe(1);
    expect(trace(k, fact(f, 'length', 'B', 'O', 'O', 'C', 1)).cost).toBe(1);
    const cheaper = trace(knowledge(f, [target], k), target);
    expect(cheaper.cost).toBe(0);
    expect(cheaper.parents).toEqual([key(target)]);
  });

  it('records midpoints, Thales circles and ratio transitivity', () => {
    const f = triangle()
      .def('M', 'midpoint', 'A', 'B')
      .def('N', 'midpoint', 'A', 'C')
      .def('L', 'midpoint', 'B', 'C')
      .def('D', 'foot', 'A', 'B', 'C');
    const k = knowledge(f);
    const middle = trace(k, fact(f, 'length', 'B', 'C', 'M', 'N', 2));
    expect(middle.cost).toBe(1);
    expect(middle.steps.some((s) => s.rule.includes('midline'))).toBe(true);
    const foot = trace(k, fact(f, 'length', 'M', 'D', 'M', 'A', 1));
    expect(foot.steps.some((s) => s.rule.includes('Thales'))).toBe(true);
    const target = fact(f, 'length', 'M', 'N', 'B', 'L', 1);
    const shortest = trace(k, target);
    expect(shortest.cost).toBe(1);
    expect(shortest.steps.at(-1)?.rule).toContain('vector multiplier');
    const sides = trace(k, target, true);
    expect(sides.cost).toBeGreaterThan(shortest.cost);
    expect(sides.steps.some((s) => s.rule.includes('ratio'))).toBe(true);
  });

  it('uses the actual shown group key when the claim is one link of a class', () => {
    const f = incenterExcenterFigure();
    const links = ['C', 'I', 'I_a'].map((p) => ({
      ...fact(f, 'length', 'M', 'B', 'M', p, 1),
      key: 'class:MB=MC=MI=MIa',
    }));
    const target = fact(f, 'length', 'I', 'I_a', 'M', 'B', 2);
    const d = trace(knowledge(f, links), target);
    expect(d.parents).toEqual(['class:MB=MC=MI=MIa']);
    expect(knowledge(f).derives(target)).toBeUndefined();
  });

  it('a direct instance does not depend on the choice of representative', () => {
    const f = triangle().point('X', 1, 5).point('Y', -1, '5/2');
    const coincidence = { ...fact(f, 'equal', 'A', 'X'), key: 'coincidence' };
    const shown = { ...fact(f, 'collinear', 'X', 'Y', 'B'), key: 'line' };
    const k = knowledge(f, [coincidence, shown]);
    const direct = trace(k, fact(f, 'collinear', 'B', 'X', 'Y'));
    expect(direct.cost).toBe(0);
    expect(direct.parents).toEqual(['line']);
    expect(new Set(trace(k, fact(f, 'collinear', 'B', 'A', 'Y')).parents)).toEqual(
      new Set(['coincidence', 'line']),
    );
  });

  it('follows a library premise to its tested identification', () => {
    const f = incenterExcenterFigure();
    const links = ['I', 'I_a'].map((p) => {
      const item = fact(f, 'length', 'M', 'B', 'M', p, 1);
      const derivation: Derivation = {
        rule: 'library',
        cost: 1,
        parents: ['identified'],
        steps: [{ rule: 'Incenter and excenter', inputs: ['identified'], output: key(item) }],
      };
      return { ...item, derivation };
    });
    const k = knowledge(f, links);
    const direct = trace(k, fact(f, 'length', 'M', 'B', 'M', 'I', 1));
    expect(direct.rule).toBe('library');
    expect(direct.cost).toBe(1);
    const d = trace(k, fact(f, 'length', 'I', 'I_a', 'M', 'B', 2));
    expect(d.parents).toEqual(['identified']);
    expect(d.steps.some((s) => s.rule === 'Incenter and excenter')).toBe(true);
  });
});

describe('angle and map witnesses', () => {
  it('records actual integer weights of an inscribed angle equality', () => {
    const f = triangle()
      .def('w', 'circumcircle', 'A', 'B', 'C')
      .add('P', c('on', 'w', n('1/3')));
    const d = trace(knowledge(f), fact(f, 'dangle', 1, 'A', 'P', 'B', 'A', 'C', 'B'));
    expect(d.rule).toBe('angles');
    expect(
      d.steps
        .filter((s) => s.coefficient !== undefined)
        .map((s) => s.coefficient)
        .sort(),
    ).toEqual([-1, -1, 1, 1]);
    expect(d.cost).toBe(4);
  });

  it('transports a tested statement through an actual map', () => {
    const f = new Figure()
      .point('O', 0, 0)
      .point('A', 3, 0)
      .point('B', 0, 4)
      .point('C', 3, 4)
      .def('r', 'rotate', 'O', n(90))
      .derived('rot', 'r');
    const shown = { ...fact(f, 'length', 'O', 'A', 'B', 'C', 1), key: 'metric' };
    const target = fact(f, 'length', 'O', 'A*', 'B*', 'C*', 1);
    const d = trace(knowledge(f, [shown]), target);
    expect(d.rule).toBe('transport');
    expect(d.parents).toEqual(['metric']);
    expect(d.cost).toBe(1);
  });
});
