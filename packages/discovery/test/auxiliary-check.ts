import { claimKindRegistry } from '@geomira/claims/kind-registry';
import { type Figure, REGISTRY as registry } from '../../claims/test/helpers/build';
import { asFact } from '../src/confirm';
import { knowledgeSteps } from '../src/derive';
import { drain } from '../src/ticking';
import { screenFigure } from '@geomira/claims/screen';
import { auxiliaryUnits } from '../src/auxiliary';
import { begin } from '../src/find-state';
import { DEFAULT_FIND_BUDGET } from '../src/types';
const kinds = claimKindRegistry();
export function scan(f: Figure) {
  const doc = f.doc;
  const screen = screenFigure(doc, registry, 444);
  if ('reason' in screen) throw Error(screen.reason);
  const k = drain(knowledgeSteps(doc, registry, kinds, { values: screen.values }));
  const s = begin(doc, DEFAULT_FIND_BUDGET, kinds, screen, k);
  return drain(auxiliaryUnits({ kind: 'find', doc, seed: 47 }, { registry }, s)).map(asFact);
}
