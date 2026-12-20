/** Every documented predicate is tied to the searchable or skipped registry entry. */
import { readFileSync } from 'node:fs';
import { expect, it } from 'vitest';
import { claimKindRegistry } from '../../packages/claims/src/kind-registry';
import { createRegistry } from '../../packages/kernel/src/registry';
import { readFigure } from './measure';

const guide = readFileSync('docs/discovery.md', 'utf8');
const kinds = claimKindRegistry().kinds;
function rows(section: string) {
  return [...section.matchAll(/^\| `(\w+)`\s*\|(.+)\|$/gm)].map(([, kind, examples]) => ({
    kind,
    claims: [...(examples ?? '').matchAll(/`([^`]+)`/g)].map((m) => m[1]),
  }));
}
it('lists every searched and every skipped kind in the correct part of the guide', () => {
  const [search, manual] = guide.split('## Other claims you can write');
  for (const [section, searched] of [
    [search, true],
    [manual, false],
  ] as const) {
    const expected = kinds.filter((k) => (k.finder?.notSearched === undefined) === searched);
    expect(rows(section ?? '').map((r) => r.kind)).toEqual(expected.map((k) => k.name));
  }
});

it('reads every example with the indicated claim kind', () => {
  const registry = createRegistry();
  const figure = [
    '@version 1',
    ...Array.from('ABCDEFGHMNOPQ', (x, i) => x + ' = (' + String(i) + ', ' + String(i * i) + ')'),
    'l=line(A,B)',
    'm=line(A,C)',
    'n=line(A,D)',
    'r=line(A,E)',
    'w=circumcircle(A,B,C)',
  ].join('\n');
  for (const row of rows(guide)) {
    expect(row.claims.length).toBeGreaterThan(0);
    for (const expression of row.claims) {
      const { goals } = readFigure(figure + '\nclaim ' + String(expression) + '\n', registry);
      expect(
        goals.map((g) => g.kind),
        expression,
      ).toEqual([row.kind]);
    }
  }
});
