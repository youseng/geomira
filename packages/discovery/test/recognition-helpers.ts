import { evalClaim } from '@geomira/claims/eval-claim';
import { testClaim } from '@geomira/claims/job';
import { claimKindRegistry } from '@geomira/claims/kind-registry';
import { screenFigure } from '@geomira/claims/screen';
import { ref } from '@geomira/kernel/expr';
import { Figure } from '../../claims/test/helpers/build';
import { withFact } from '../src/confirm';
import { knowledgeSteps } from '../src/derive';
import type { RecognitionEnv } from '../src/patterns';
import { recognitionSteps } from '../src/recognition';
import { drain } from '../src/ticking';
import type { Recognition } from '../src/types';

type Limits = Partial<Pick<RecognitionEnv, 'triangleLimit' | 'centerLimit' | 'matchLimit'>>;

/** A well-separated, scalene triangle. */
export function base(): Figure {
  return new Figure().point('A', 1, 6).point('B', -4, -1).point('C', 6, 1);
}

export function environment(f: Figure, limits: Limits = {}): RecognitionEnv {
  const { doc, registry } = f;
  const kinds = claimKindRegistry();
  const screen = screenFigure(doc, registry, 1);
  if ('reason' in screen) throw new Error(screen.reason);
  const knowledge = drain(knowledgeSteps(doc, registry, kinds, { values: screen.values }));
  return {
    doc,
    registry,
    kinds,
    screen,
    knowledge,
    triangleLimit: 16,
    centerLimit: 16 * 215,
    matchLimit: 512,
    ...limits,
  };
}

export function recognize(f: Figure, limits: Limits = {}) {
  return drain(recognitionSteps(environment(f, limits)));
}

export function check(f: Figure, m: Recognition) {
  const { doc, id } = withFact(f.doc, {
    kind: 'equal',
    args: [],
    expressions: [ref(m.point), m.expression],
  });
  const current = evalClaim(doc, id, f.registry);
  const result = testClaim(
    { kind: 'testClaim', regime: 'local', doc, claim: id, seed: 17, n: 12 },
    { registry: f.registry },
  );
  if (result.kind !== 'verdict') throw new Error(result.kind);
  return { current, verdict: result.verdict };
}
