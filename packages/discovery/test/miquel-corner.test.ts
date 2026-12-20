/** ADR-0186. The tag can point to a triangle that no center construction selected. */
import { expect, it } from 'vitest';
import { c, Figure, n } from '../../claims/test/helpers/build';
import { configurationLibrary } from '../src/configuration-library';
import { lemmaTagger, MIQUEL } from '../src/lemmas';
import { objectKey } from '../src/terms';
import { drain } from '../src/ticking';
import {
  checkEntry,
  checkHidden,
  environment,
  figures,
  statement,
} from './configuration-library-helpers';

const cyclic = ['concyclic', 'C', 'D', 'E', 'M'] as const;

function corners(f: Figure, tangent = false) {
  return f
    .def('D', 'divide', 'B', 'C', n(tangent ? '1/5' : '1/3'))
    .def('E', 'divide', 'A', 'C', n(tangent ? '1/3' : '5/4'))
    .def('F', 'midpoint', 'A', 'B')
    .def('r', 'circle', 'A', 'E', 'F')
    .def('s', 'circle', 'B', 'F', 'D')
    .def('M', 'other', 'r', 's', 'F');
}

function bases(f: Figure) {
  const env = environment(f, []);
  const miquelBases = new Map<string, readonly [string, string, string]>();
  const tag = lemmaTagger(env.knowledge.closure, miquelBases);
  expect(tag(statement(f, cyclic))).toBe(MIQUEL);
  expect(tag(statement(f, ['concyclic', 'D', 'E', 'M', 'C']))).toBe(MIQUEL);
  return { ...env, miquelBases };
}

it('rechecks the triangle from the tag on mirrored drawings with an external side point', () => {
  for (const f of figures(5462)) {
    corners(f);
    const env = bases(f);
    const facts = checkEntry(f, 'Miquel point', [cyclic], 'exact mod p', env);
    checkHidden(f, facts, [['dangle', 1, 'D', 'M', 'E', 'D', 'C', 'E']]);
    expect(env.triangles).toHaveLength(0);
    expect(env.miquelBases.size).toBe(1);
  }
});

function base() {
  return new Figure().point('A', 0, 0).point('B', 4, 0).point('C', 0, 3);
}

it('requires all the incidences again and observes the existing configuration budgets', () => {
  const f = corners(base());
  const env = bases(f);
  for (const limit of [{ patternLimit: 0 }, { factLimit: 0 }]) {
    const r = drain(configurationLibrary({ ...env, ...limit }));
    expect(r.facts).toHaveLength(0);
    expect(r.caps.join(' ')).toContain('limit reached');
  }
  const broken = base()
    .point('D', 5, 1)
    .point('E', 1, 2)
    .def('F', 'midpoint', 'A', 'B')
    .def('M', 'other', c('circle', 'A', 'E', 'F'), c('circle', 'B', 'F', 'D'), 'F');
  for (const g of [broken, corners(base(), true)]) {
    const hint = { ...environment(g, []), miquelBases: env.miquelBases };
    expect(
      drain(configurationLibrary(hint)).facts.filter((x) => x.source.name === 'Miquel point'),
    ).toHaveLength(0);
  }
  for (const p of [f.id('A'), 9999]) {
    const a = objectKey(f.id('A')),
      b = objectKey(f.id('B'));
    const hint = { ...env, miquelBases: new Map([['source', [a, b, objectKey(p)] as const]]) };
    expect(
      drain(configurationLibrary(hint)).facts.some((x) => x.source.name === 'Miquel point'),
    ).toBe(false);
  }
});
