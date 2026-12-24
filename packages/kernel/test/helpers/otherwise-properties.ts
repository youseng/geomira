/** Property tests of otherwise (ADR-0281), spread into tools.property.test.ts's PROPERTIES. */
import { call } from '../../src/expr';
import { samePoints } from './figure';
import type { V11Property } from './v11-properties';

export const OTHERWISE_PROPERTIES: readonly V11Property[] = [
  {
    tools: ['otherwise', 'intersect'],
    name: 'two medians meet at the centroid, which stands in for a meeting point that does not exist',
    build: (b, [A, B, C]) => {
      const m = call('line', [A, call('midpoint', [B, C])]);
      const n = call('line', [B, call('midpoint', [C, A])]);
      b.call('G', 'centroid', A, B, C);
      b.call('X', 'otherwise', call('intersect', [m, n]), A);
      b.call('Y', 'otherwise', call('intersect', [m, m]), call('centroid', [A, B, C]));
    },
    required: ['X', 'Y'],
    check: (f) => samePoints(f, 'X', 'G') && samePoints(f, 'Y', 'G'),
  },
];
