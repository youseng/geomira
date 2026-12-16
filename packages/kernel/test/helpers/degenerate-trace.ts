import { FloatField } from '@geomira/num/float-field';
import { expect } from 'vitest';
import { REGISTRY, must } from './doc';
import { A, B, at, reason } from './degenerate';

export const TRACE_CASES = {
  trace: {
    'no moving path → Undefined': () => {
      expect(reason(at(FloatField, 'trace', A, B))).toMatch(/glider|path/u);
    },
  },
  trace_fit: {
    'unclassified trace → Undefined': () => {
      expect(
        reason(
          must(REGISTRY.get('trace_fit')).compute(
            FloatField,
            [
              {
                kind: 'trace',
                fit: { kind: 'unclassified' },
                paths: [],
                evaluations: 0,
                truncated: false,
                envelope: false,
              },
            ],
            { scale: 1 },
          ),
        ),
      ).toMatch(/^undefined: .*fit/u);
    },
  },
};
