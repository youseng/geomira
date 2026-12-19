import { describe, expect, it } from 'vitest';
import { c, Figure, n } from '../../claims/test/helpers/build';
import { configurationLibrary } from '../src/configuration-library';
import { drain } from '../src/ticking';
import { environment } from './configuration-library-helpers';

/** 150 objects. A pencil of circles creates thousands of unsuccessful common-chord attempts. */
function dense(): Figure {
  const f = new Figure()
    .point('A', -4, 0)
    .point('B', 4, 0)
    .point('C', -2, 2)
    .point('D', 1, 3)
    .def('P', 'on', c('circle', 'A', 'B', 'C'), n(3), n(2))
    .def('X', 'foot', 'P', 'B', 'C')
    .def('Y', 'foot', 'P', 'A', 'C')
    .def('Z', 'foot', 'P', 'A', 'B')
    .def('K', 'divide', 'B', 'C', n('1/3'))
    .def('L', 'divide', 'C', 'A', n('5/4'))
    .def('M', 'midpoint', 'A', 'B')
    .def('u', 'circle', 'A', 'L', 'M')
    .def('v', 'circle', 'B', 'M', 'K')
    .def('H', 'other', 'u', 'v', 'M')
    .def('r', 'circle', 'A', 'C')
    .def('s', 'circle', 'B', 'C')
    .def('t', 'circle', 'C', n(1))
    .def('a', 'radical_axis', 'r', 's')
    .def('b', 'radical_axis', 's', 't')
    .def('h', 'radical_axis', 'r', 't');
  for (let i = 0; i < 64; i++) {
    const point = 'J' + String(i);
    f.point(point, i, -3).def('k_' + String(i), 'circle', point, 'D');
  }
  return f
    .def('T', 'intersect', c('line', 'A', 'C'), c('line', 'B', 'D'))
    .def('S', 'spiral_center', 'A', 'B', 'C', 'D');
}

const NAMES = [
  'Miquel point',
  'Radical axis',
  'Radical center',
  'Simson line',
  'Spiral similarity',
];

describe('bounded configuration search (ADR-0113)', () => {
  it('interleaves entries and reaches late definitions despite a dense family', () => {
    const f = dense();
    expect(f.doc.objects).toHaveLength(150);
    const env = environment(f);
    for (const patternLimit of [env.patternLimit, 300]) {
      const it = configurationLibrary({ ...env, patternLimit });
      let steps = 0;
      for (let r = it.next(); ; r = it.next()) {
        if (!r.done) {
          steps++;
          continue;
        }
        const result = r.value;
        expect(steps).toBeGreaterThanOrEqual(Math.floor(patternLimit / 16));
        expect(result.caps).toEqual([
          patternLimit === 300
            ? 'Configuration pattern limit reached (300)'
            : 'Configuration pattern limit reached (4,000)',
        ]);
        expect([...new Set(result.facts.map((p) => p.source.name))].sort()).toEqual(NAMES);
        expect(new Set(result.facts.map((p) => p.fact.key)).size).toBe(result.facts.length);
        break;
      }
    }
    const none = drain(configurationLibrary({ ...env, factLimit: 0 }));
    expect(none.facts).toEqual([]);
    expect(none.caps.join(' ')).toMatch(/fact limit/i);
  });
});
