/** Read the edited, saved example. Geometry checks use the independent coordinate helpers. */
import { currentClaims } from '../src/claim-current';
import { registry } from './helpers';
import type { trial } from './contest-cases';

type Trial = ReturnType<typeof trial>;

export function measured({ figure }: Trial, name: string) {
  const item = figure.doc.objects.find((o) => o.name === name);
  const result = item && figure.evaluation.values.get(item.id);
  if (!result) throw new Error('Missing ' + name);
  return result;
}

export function scalar(d: Trial, name: string) {
  const v = measured(d, name);
  if (v.kind !== 'number') throw new Error('Expected a number at ' + name);
  return v.v;
}

export function verdicts({ figure }: Trial) {
  return [...currentClaims(figure.doc, registry).values()].map((c) => c.value);
}
