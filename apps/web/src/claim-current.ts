import type { ClaimValue } from '@geomira/claims/eval-claim';
import type { Document } from '@geomira/kernel/document';
import type { Registry } from '@geomira/kernel/registry';
import type { ClaimStanding } from '@geomira/scene/claim-colour';
import { placementIssue, withPlacement } from './contest-placement';
import { rawClaims } from './raw-claims';

export function currentClaims(doc: Document, registry: Registry): Map<number, ClaimValue> {
  return withPlacement(rawClaims(doc, registry), placementIssue(doc, registry));
}

/** How the claims stand in a figure that is not being dragged (exports, ADR-0274). */
export function currentStandings(doc: Document, registry: Registry): Map<number, ClaimStanding> {
  return new Map([...currentClaims(doc, registry)].map(([id, v]) => [id, v.value]));
}
