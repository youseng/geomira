import { describe, expect, it } from 'vitest';
import {
  CLAIM_ACCENTS,
  CLAIM_FALSE,
  CLAIM_UNDEFINED,
  claimAccent,
  withClaimStandings,
  type ClaimStanding,
} from '../src/claim-colour';
import type { Primitive, Scene } from '../src/types';

/** ADR-0274: a claim's marks show how it stands in this figure, and not by colour alone. */

function mark(id: number, shape: Primitive['shape'], dash: 'solid' | 'dashed'): Primitive {
  const style = { color: claimAccent(0), width: 1.7, dash, opacity: 1 } as const;
  return { id, name: `claim ${String(id)}`, layer: 'main', label: null, shape, style };
}
const line = { kind: 'line', p: { x: 0, y: 0 }, u: { x: 1, y: 0 }, lo: 0, hi: 1 } as const;
const ticks = { kind: 'segment_mark', p: { x: 0, y: 0 }, q: { x: 1, y: 0 }, ticks: 1 } as const;
const scene: Scene = {
  claimMarks: [mark(1, line, 'dashed'), mark(1, ticks, 'solid'), mark(2, line, 'dashed')],
  primitives: [],
  unavailable: [],
  coincident: [],
  scale: 1,
};
const styles = (s: Scene) => s.claimMarks?.map((m) => [m.style.color, m.style.dash]);
const as = (...pairs: [number, ClaimStanding][]) => new Map(pairs);

describe('claim marks by standing', () => {
  it('a claim that holds looks like an unchecked one: the accent says nothing by itself', () => {
    expect(withClaimStandings(scene, new Map())).toBe(scene);
    expect(withClaimStandings(scene, as([1, 'true'], [2, 'true']))).toBe(scene);
  });

  it('a claim that fails is red and dotted; its ticks stay whole', () => {
    expect(styles(withClaimStandings(scene, as([1, 'false'], [2, 'true'])))).toEqual([
      [CLAIM_FALSE, 'dotted'],
      [CLAIM_FALSE, 'solid'],
      [CLAIM_ACCENTS[0], 'dashed'],
    ]);
  });

  it('an undefined claim is neither: grey and dotted', () => {
    expect(styles(withClaimStandings(scene, as([2, 'undefined'])))?.[2]).toEqual([
      CLAIM_UNDEFINED,
      'dotted',
    ]);
  });

  it('a standing of no claim here, or a scene without marks, changes nothing', () => {
    expect(withClaimStandings(scene, as([9, 'false']))).toBe(scene);
    const bare: Scene = { primitives: [], unavailable: [], coincident: [], scale: 1 };
    expect(withClaimStandings(bare, as([1, 'false']))).toBe(bare);
  });

  it('claims of a family that would share arcs or ticks take different accents', () => {
    expect([0, 1, 2].map(claimAccent)).toEqual([0, 0, 0].map((i) => CLAIM_ACCENTS[i]));
    expect(new Set([0, 3, 6, 9].map(claimAccent)).size).toBe(CLAIM_ACCENTS.length);
    expect(CLAIM_ACCENTS).not.toContain(CLAIM_FALSE);
  });
});
