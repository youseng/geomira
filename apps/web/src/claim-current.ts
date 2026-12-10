import { evalClaim, type ClaimValue } from '@geomira/claims/eval-claim';
import type { Document } from '@geomira/kernel/document';
import type { Registry } from '@geomira/kernel/registry';

export function currentClaims(doc: Document, registry: Registry): Map<number, ClaimValue> {
  return new Map(doc.claims.map((c) => [c.id, evalClaim(doc, c.id, registry)]));
}
