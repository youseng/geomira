/** ADR-0175. The directed equality used for AA has its own ordered rays. */
import { expect, it } from 'vitest';
import { Figure } from '../../claims/test/helpers/build';
import { givenKey } from '../src/provenance';
import { KINDS, checked, fact, read, trace } from './ratio-helpers';

it('replays an angle supplied by a displayed equality without overwriting that premise', () => {
  for (const sign of [-1, 1]) {
    const f = new Figure()
      .point('A', 0, 0)
      .point('B', 5, 0)
      .point('C', 1, 3)
      .point('D', 10, 0)
      .point('E', 10, 10)
      .point('F', 10 - 6 * sign, 2);
    const angles = [
      fact(f, 'dangle', sign === 1 ? 'B A C E D F' : 'B A C F D E', 1),
      fact(f, 'dangle', sign === 1 ? 'A B C D E F' : 'A B C F E D', 1),
    ];
    const target = fact(f, 'length_product', 'F E A B D E B C');
    for (const v of [...angles, target]) expect(checked(f, v).value).toBe('true');
    const d = trace(read(f, angles), target);
    const seen = new Set(angles.map((x) => givenKey(KINDS, x)));
    expect(new Set(d.parents)).toEqual(seen);
    const rows = new Set<string>();
    for (const s of d.steps) {
      for (const k of s.inputs) expect(seen.has(k)).toBe(true);
      expect(seen.has(s.output)).toBe(false);
      seen.add(s.output);
      if (s.rule === 'Angle chasing') rows.add(s.output);
    }
    const step = d.steps.find((s) => s.rule === 'AA similarity');
    expect(step?.inputs.filter((k) => rows.has(k))).toHaveLength(2);
    expect(rows.size).toBe(2);
  }
});
