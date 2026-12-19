/**
 * For the direct similarity with center S sending A to C and B to D, let X = AC ∩ BD.
 * With six distinct finite points and proper XAB and XCD, S lies on (XAB) and (XCD).
 */
import { describe, expect, it } from 'vitest';
import { c, Figure, n } from '../../claims/test/helpers/build';
import { configurationLibrary } from '../src/configuration-library';
import { drain } from '../src/ticking';
import {
  checkEntry,
  checkHidden,
  environment,
  figures,
  proposals,
} from './configuration-library-helpers';

const NAME = 'Spiral similarity';
const BOTH = [
  ['concyclic', 'X', 'A', 'B', 'S'],
  ['concyclic', 'X', 'C', 'D', 'S'],
] as const;

function meet(f: Figure): Figure {
  return f.def('X', 'intersect', c('line', 'A', 'C'), c('line', 'B', 'D'));
}

function spiral(f: Figure): Figure {
  return meet(f).def('S', 'spiral_center', 'A', 'B', 'C', 'D');
}

function quad(): Figure {
  return new Figure().point('A', -4, 0).point('B', 4, 0).point('C', -2, 2).point('D', 1, 3);
}

describe('direct spiral similarity (ADR-0113)', () => {
  it('checks both circles, including named circles and reflected figures, over Q and mod p', () => {
    for (const f of figures(71, true)) {
      spiral(f).def('k', 'circle', 'B', 'X', 'A').def('l', 'circumcircle', 'C', 'D', 'X');
      checkEntry(f, NAME, [...BOTH, ['on', 'S', 'k'], ['on', 'S', 'l']]);
    }
  });

  it('the companion pairing uses AB ∩ CD and gives true inscribed angles', () => {
    const f = spiral(quad()).def('Y', 'intersect', c('line', 'A', 'B'), c('line', 'C', 'D'));
    const facts = checkEntry(f, NAME, [
      ...BOTH,
      ['concyclic', 'Y', 'A', 'C', 'S'],
      ['concyclic', 'Y', 'B', 'D', 'S'],
    ]);
    checkHidden(f, facts, [['dangle', 1, 'A', 'X', 'B', 'A', 'S', 'B']]);
  });

  it('accepts two images of one direct map with a fixed point', () => {
    const f = new Figure()
      .point('A', 2, 1)
      .point('B', 1, 4)
      .point('S', 0, 0)
      .def('r', 'rotate', 'S', n(90))
      .def('C', 'apply', 'r', 'A')
      .def('D', 'apply', 'r', 'B');
    // Rotation uses trigonometry, excluding mod p even at an exact right angle (ADR-0008).
    checkEntry(meet(f), NAME, BOTH, 'exact over Q');
  });

  it('a coincident free intersection or free center gives no theorem premise', () => {
    const f = quad().point('X', 0, 4).def('S', 'spiral_center', 'A', 'B', 'C', 'D');
    expect(proposals(f, NAME)).toEqual([]);
    const g = meet(quad()).point('S', '-20/13', '48/13');
    expect(proposals(g, NAME)).toEqual([]);
  });

  it('ignores translations, parallels, homotheties with X = S and collapsed endpoints', () => {
    const base = () => new Figure().point('A', -4, 0).point('B', 4, 0);
    for (const f of [
      base().point('C', -4, 2).point('D', 4, 2),
      base().point('C', -4, 2).point('D', 4, 3),
      base().point('C', -2, 2).point('D', 2, 2),
      base().point('C', -4, 0).point('D', 4, 2),
      base().point('C', 0, 2).point('D', 0, 2),
      new Figure().point('A', -12, -7).point('B', 11, -5).point('C', -3, 2).point('D', 6, 11),
    ])
      expect(proposals(spiral(f), NAME)).toEqual([]);
  });

  it('keeps a proper triangle after shrinking it or translating it far from the origin', () => {
    const tiny = new Figure()
      .point('A', '-1/25000', 0)
      .point('B', '1/25000', 0)
      .point('C', '-1/50000', '1/50000')
      .point('D', '1/100000', '3/100000');
    const k = 10_000_000;
    const far = new Figure()
      .point('A', k - 4, k)
      .point('B', k + 4, k)
      .point('C', k - 2, k + 2)
      .point('D', k + 1, k + 3);
    for (const f of [tiny, far]) checkEntry(spiral(f), NAME, BOTH);
  });

  it('reports both bounds, yields to its caller and keeps canonical claim keys deterministic', () => {
    const env = environment(spiral(quad()));
    const noWork = drain(configurationLibrary({ ...env, patternLimit: 0 }));
    expect(noWork.facts).toEqual([]);
    expect(noWork.caps.join(' ')).toMatch(/pattern/i);
    const few = drain(configurationLibrary({ ...env, factLimit: 1 }));
    expect(few.facts).toHaveLength(1);
    expect(few.caps.join(' ')).toMatch(/fact/i);
    expect(drain(configurationLibrary({ ...env, factLimit: 1 }))).toEqual(few);
    const f = spiral(quad());
    for (let i = 0; i < 100; i++) f.point('K' + String(i), i, 5);
    const search = configurationLibrary(environment(f));
    expect(search.next().done).toBe(false);
    expect(drain(search).facts).toHaveLength(2);
  });
});
