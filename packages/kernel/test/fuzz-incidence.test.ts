import { createRng, deriveSeed } from '@geomira/num/rng';
import { ModPField } from '@geomira/num/modp';
import { describe, expect, it } from 'vitest';
import { contextOf, evalDoc, REGISTRY } from './helpers/doc';
import { fuzzDocument } from './helpers/fuzz';

describe('the L13 incidence generator', () => {
  it('adds a usable carrier without replacing a random call or consuming a similarity draw', () => {
    const opts = { points: 4, calls: 14, degenerate: false, maxDepth: 3 };
    for (let i = 0; i < 75; i += 1) {
      const seed = deriveSeed(1301, i);
      const rng = createRng(seed);
      const before = createRng(seed);
      const random = fuzzDocument(before, REGISTRY, opts);
      const doc = fuzzDocument(rng, REGISTRY, { ...opts, incidence: true });
      expect(doc.objects.slice(0, -1)).toEqual(random.objects);
      expect(rng.nextFloat()).toBe(before.nextFloat());
      const carrier = doc.objects.at(-1);
      if (!carrier) throw new Error('missing carrier');
      expect(evalDoc(doc, ModPField, contextOf(doc)).values.get(carrier.id)?.kind).toBe('line');
    }
  });
});
