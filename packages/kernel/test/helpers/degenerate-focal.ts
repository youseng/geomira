/** ADR-0307. Boundary cases for the focal loci and circular bisector. */
import { FloatField } from '@geomira/num/float-field';
import { ModPField } from '@geomira/num/modp';
import { RationalField } from '@geomira/num/rational-field';
import { expect } from 'vitest';
import { call, type Expr } from '../../src/expr';
import { pointOf } from '../../src/value';
import { at, line, ORDERED } from './degenerate';
import { REGISTRY, must, pt } from './doc';

const O = pt(0, 0),
  A = pt(-2, 0),
  B = pt(2, 0),
  P = pt(0, 2);
const c = call('circle', [O, A]);

function rejects(tool: string, ...args: Expr[]) {
  return () => {
    for (const F of ORDERED) expect(at(F, tool, ...args).kind).toBe('undefined');
  };
}

function radical(tool: string, ...args: Expr[]) {
  return () => {
    expect(at(RationalField, tool, ...args).kind).toBe('inexact');
    expect(at(ModPField, tool, ...args).kind).toBe('inexact');
    expect(at(FloatField, tool, ...args).kind).toBe(tool === 'arc_midpoint' ? 'point' : 'conic');
  };
}

export const FOCAL_CASES: Record<string, Record<string, () => void>> = {
  ellipse: {
    'P on the closed focal segment → Undefined': rejects('ellipse', A, B, O),
    'an unavailable square root → Inexact': radical('ellipse', A, B, pt(1, 1)),
  },
  hyperbola: {
    'equal focal distances → Undefined': rejects('hyperbola', A, B, P),
    'P at a focus or on an exterior focal ray → Undefined': rejects('hyperbola', A, B, pt(4, 0)),
    'an unavailable square root → Inexact': radical('hyperbola', A, B, pt(1, 1)),
  },
  parabola: {
    'a directrix without a direction → Undefined': () => {
      const v = must(REGISTRY.get('parabola')).compute(
        FloatField,
        [
          pointOf(0, 1),
          {
            kind: 'line',
            p: { x: 1, y: 0 },
            d: { x: 0, y: 0 },
            lo: null,
            hi: null,
            chiral: false,
          },
        ],
        { scale: 1 },
      );
      expect(v).toMatchObject({ kind: 'undefined', reason: 'the line has no direction' });
    },
    'the focus on the directrix → Undefined': rejects('parabola', O, line(A, B)),
  },
  arc_midpoint: {
    'a full circle without two endpoints → Undefined': rejects('arc_midpoint', c),
    'coincident endpoints or a point off the circle → Undefined': rejects('arc_midpoint', c, A, A),
    'a diameter without a point choosing the semicircle → Undefined': rejects(
      'arc_midpoint',
      c,
      A,
      B,
    ),
    'a witness at an endpoint → Undefined': rejects('arc_midpoint', c, A, P, A),
    'three collinear points → Undefined': rejects('arc_midpoint', A, O, B),
    'an unavailable square root or order → Inexact': radical('arc_midpoint', c, A, P),
  },
};
