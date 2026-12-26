/** ADR-0307. Identities with rational constructions in both ordered fields. */
import { call } from '../../src/expr';
import { num } from './doc';
import { onConic } from './conic-properties';
import { samePoints } from './figure';
import type { V11Property } from './v11-properties';

export const FOCAL_PROPERTIES: readonly V11Property[] = [
  {
    tools: ['ellipse', 'hyperbola'],
    name: 'focal ellipses and hyperbolas contain both axial vertices and share the focal midpoint',
    required: ['k', 'h', 'U', 'V'],
    build: (b, [A, B]) => {
      const M = b.call('M', 'midpoint', A, B);
      const P = b.call('P', 'apply', call('reflect', [B]), A);
      const X = b.call('X', 'midpoint', A, M);
      b.call('Q', 'apply', call('reflect', [A]), B);
      b.call('Y', 'midpoint', B, M);
      const k = b.call('k', 'ellipse', A, B, P);
      const h = b.call('h', 'hyperbola', A, B, X);
      b.call('U', 'conic_center', k);
      b.call('V', 'conic_center', h);
    },
    check: (f) =>
      samePoints(f, 'M', 'U') &&
      samePoints(f, 'M', 'V') &&
      onConic(f, 'P', 'k') &&
      onConic(f, 'Q', 'k') &&
      onConic(f, 'X', 'h') &&
      onConic(f, 'Y', 'h'),
  },
  {
    tools: ['parabola'],
    name: 'the parabola contains the vertex and has the specified focus',
    required: ['k', 'F'],
    build: (b, [A, B, C]) => {
      const l = call('line', [B, C]);
      const k = b.call('k', 'parabola', A, l);
      b.call('V', 'midpoint', A, call('foot', [A, l]));
      b.call('F', 'foci', k);
    },
    check: (f) => onConic(f, 'V', 'k') && samePoints(f, 'F', 'A'),
  },
  {
    tools: ['arc_midpoint'],
    name: 'a quarter turn locates the midpoint of the chosen semicircle',
    required: ['M', 'P'],
    build: (b, [A, B]) => {
      const D = b.call('D_1', 'apply', call('reflect', [A]), B);
      const P = b.call('P', 'apply', call('rotate', [A, num(90)]), B);
      b.call('M', 'arc_midpoint', call('circle', [A, B]), B, D, P);
    },
    check: (f) => samePoints(f, 'P', 'M'),
  },
];
