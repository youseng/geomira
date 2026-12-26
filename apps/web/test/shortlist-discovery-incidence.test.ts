import { expect, it } from 'vitest';
import { claimKindRegistry } from '@geomira/claims/kind-registry';
import { find } from '@geomira/discovery/find';
import { parsePortable } from '@geomira/lang/portable';
import { ISL_EXAMPLES } from '../src/examples';
import { registry } from './helpers';

/** Isolate the two competing claims. Run real screening, confirmation, ranking and listing. */
function results(segment: string) {
  const file = ISL_EXAMPLES.find((x) => x.id === 'isl-2022-g4');
  if (!file) throw new Error('ISL 2022 G4');
  const { doc } = parsePortable(file.text.replace('segment(D, Z)', segment), registry);
  const kinds = claimKindRegistry().kinds.filter((k) => k.name === 'on' || k.name === 'collinear');
  const result = find(
    {
      kind: 'find',
      doc,
      seed: 224,
      budget: {
        n: 8,
        tests: 12,
        triangleLimit: 0,
        centerLimit: 0,
        matchLimit: 0,
        patternLimit: 0,
        factLimit: 0,
        probeLimit: 0,
        inlineLimit: 0,
      },
    },
    { registry, kinds: { kinds, get: (name) => kinds.find((k) => k.name === name) } },
  );
  if (result.kind !== 'found') throw new Error(result.kind);
  const names = new Map(doc.objects.map((o) => [o.id, o.name]));
  const label = (f: { objects: readonly number[] }) =>
    f.objects
      .map((id) => names.get(id))
      .sort()
      .join(',');
  const relevant = result.facts.filter((f) => ['D,O,Z', 'O,s_5'].includes(label(f)));
  return { relevant, label };
}

it.each(['segment(D, Z)', 'segment(Z, D)', 'ray(D, Z)'])(
  'ISL 2022 G4 displays membership of %s once, with collinearity as its consequence',
  (segment) => {
    const { relevant, label } = results(segment);
    expect(relevant.map((f) => [f.kind, label(f)])).toEqual([['on', 'O,s_5']]);
    const [stronger] = relevant;
    expect(stronger?.verdict.kind).toBe('holds');
    const links = stronger?.consequences?.shown ?? [];
    const consequence = links.find((f) => f.kind === 'collinear' && label(f) === 'D,O,Z');
    expect(consequence?.parents).toContain(stronger?.key);
  },
);

it('does not infer a ray range from collinearity or suppress the true triple outside the ray', () => {
  const { relevant, label } = results('ray(D, reflect(Z, D))');
  expect(relevant.map((f) => [f.kind, label(f)])).toEqual([['collinear', 'D,O,Z']]);
});
