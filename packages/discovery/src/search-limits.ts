/** ADR-0154. The parameters are independent of how much of the search ran.
 * Keep these out of the report of caps actually reached. */
import { MAX_CIRCLE_POINTS } from './angles';
import { CONTACT_REFINEMENTS, SIDE_STEPS } from './contact-challenges';
import { ratioLimitText } from './ratio';
import { nearbyLimit } from './recognition';
import { triangleChecks } from './recognition-triangles';
import { REFLECTION_PAIRS } from './tangent-bisector';
import { grouped } from './text';
import type { FindBudget } from './types';

export function searchLimits(b: Required<FindBudget>): string[] {
  const first = Math.min(b.firstLook, b.candidatesPerKind);
  return [
    `Per relation, count up to ${grouped(b.countLimit)} tuples and check up to ${grouped(b.candidatesPerKind)} candidates, starting with ${grouped(first)}.`,
    `Check up to ${grouped(triangleChecks(b.triangleLimit))} candidate triples and keep ${grouped(b.triangleLimit)} base triangles.`,
    `Compare up to ${grouped(b.centerLimit)} standard positions with ${grouped(nearbyLimit(b))} nearby points in total. Keep up to ${grouped(b.matchLimit)} point matches.`,
    `Check up to ${grouped(b.patternLimit)} patterns and keep up to ${grouped(b.factLimit)} facts per library scan. Use up to ${grouped(MAX_CIRCLE_POINTS)} marks per circle for angles and additional parallel chords.`,
    `Use up to ${grouped(b.probeLimit)} point pairs for new lines and midpoints. Check up to ${grouped(b.inlineLimit)} auxiliary candidates and keep up to ${grouped(b.factLimit)} matches.`,
    `Use up to ${grouped(MAX_CIRCLE_POINTS)} tangents per circle and check up to ${grouped(REFLECTION_PAIRS)} line pairs per round for reflected tangents.`,
    `For tangents and merging intersections, try up to ${grouped(CONTACT_REFINEMENTS)} refinements per motion of a single input and up to ${grouped(SIDE_STEPS)} steps on each side of a contact.`,
    ratioLimitText(),
    `Run up to ${grouped(b.tests)} local tests with ${grouped(b.n)} samples each and show up to ${grouped(b.results)} results.`,
  ];
}
