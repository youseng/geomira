import { expect, it } from 'vitest';
import { explain } from '../src/explain';
import type { Knowledge } from '../src/derive';
import type { Derivation, DerivationStep, Fact } from '../src/types';
import { createRng } from '@geomira/num/rng';

const fact = (key: string): Fact => ({ key, kind: 'angle_eq', objects: [], args: [] });
const step = (output: string, ...inputs: string[]): DerivationStep => ({
  output,
  inputs,
  rule: 'Incidence',
});
const link = (support: string, label: string): Derivation => ({
  rule: 'angles',
  cost: 4,
  parents: [support],
  steps: [
    step('on-' + support, support),
    step('same-line', 'on-' + support),
    step(label, 'same-line'),
  ],
});

// One shared line can use different pairs of marked points after more facts are
// inserted. Replacing the first witness in place would cite a later incidence.
it('keeps the first complete path to a shared line when assembling the class', () => {
  const rng = createRng(8895);
  for (let n = 2; n <= 20; n++) {
    const links = Array.from({ length: n }, (_, i) => fact('link' + String(i)));
    const paths = new Map(
      links.map((x) => [x.key, link('parent' + String(rng.nextInt(1234)), x.key)]),
    );
    const k = { explain: (f: Fact) => paths.get(f.key) } as unknown as Knowledge;
    const d = explain(k, { ...fact('class'), chain: links });
    if (!d) throw new Error('class');
    const seen = new Set(d.parents);
    for (const row of d.steps) {
      for (const key of row.inputs) expect(seen.has(key), key).toBe(true);
      expect(seen.has(row.output)).toBe(false);
      seen.add(row.output);
    }
    expect(d.parents).toEqual(paths.get('link0')?.parents);
    expect(d.steps.at(-1)).toEqual({
      ...step('class', ...links.map((x) => x.key)),
      rule: 'Equality class',
    });
    expect(d.steps).toHaveLength(3 + n);
  }
});
