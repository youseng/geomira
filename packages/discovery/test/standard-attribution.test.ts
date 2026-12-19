import { expect, it } from 'vitest';
import { attribute } from '../src/standard-attribution';
import type { FoundFact } from '../src/types';

const source = {
  name: 'Nine-point circle',
  reason: 'The nine points lie on one circle.',
  parents: ['o'],
  triangle: [2, 3, 4] as const,
};
const facts = [
  { key: 'o', tier: 3, identification: { role: 'circumcenter' } },
  { key: 'p', tier: 1 },
  { key: 'n', tier: 4, standard: source },
  { key: 'm', tier: 4, standard: source },
  { key: 'other', tier: 4, standard: { ...source, triangle: [2, 4, 5] } },
  { key: 'different', tier: 4, standard: { ...source, name: 'Euler line' } },
] as unknown as FoundFact[];
it('attribution requires a single standard configuration to supply all non-identification premises', () => {
  for (const parents of [['n'], ['m', 'n'], ['o', 'm'], ['m', 'n', 'o']]) {
    const a = attribute(facts, parents);
    expect(a?.name).toBe(source.name);
    expect(a?.triangle).toEqual(source.triangle);
    expect(a?.parents).toEqual(['o']);
    expect(a?.reason).toContain('follows');
  }
  for (const parents of [[], ['o'], ['n', 'x'], ['p', 'n'], ['n', 'other'], ['n', 'different']])
    expect(attribute(facts, parents)).toBeUndefined();
});
