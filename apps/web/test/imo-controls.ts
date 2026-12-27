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

/** Invert the 2022 P4 slider on the saved base and its reflection.
 * TB and TC give dot 3 and unsigned determinant 11. The first limiting
 * position is AB parallel to CD here, so the width is angle TCD. */
export function pentagonSetting(degrees: number) {
  const beta = Math.atan2(11, 3);
  const gamma = (126 * Math.PI) / 180 - Math.atan2(3, 2);
  const width = Math.atan2(
    Math.sqrt(10) * Math.sin(gamma),
    Math.sqrt(13) - Math.sqrt(10) * Math.cos(gamma),
  );
  return 1 - (beta - (degrees * Math.PI) / 180) / width;
}
