/**
 * How the claims stand, for the colour of their marks on the canvas (ADR-0274). The verdicts
 * are the worker's (claim-results.tsx), which trails a drag by a frame or so: until the next
 * one arrives a mark keeps its claim's last verdict in this figure, so it does not flicker.
 */
import { useCallback, useMemo, useState } from 'react';
import type { Claim, Document } from '@geomira/kernel/document';
import { withClaimStandings, type ClaimStanding } from '@geomira/scene/claim-colour';
import type { Scene } from '@geomira/scene/types';
import { sameStatement } from './claim-announcements';
import type { Judged } from './claim-results';

interface Standing {
  readonly claim: Claim;
  readonly value: ClaimStanding;
}
export interface Standings {
  /** The opened document they belong to (Snapshot.openCount): ids repeat between documents. */
  readonly openCount: number;
  /** Drafts can share a file and statement while changing its truth value. */
  readonly draft?: Document;
  readonly list: readonly Standing[];
}

export function standingsOf(openCount: number, r: Judged, draft?: Document): Standings {
  const list = r.doc.claims.flatMap((claim) => {
    const value = r.values.get(claim.id)?.value;
    return value === undefined ? [] : [{ claim, value }];
  });
  return { openCount, list, ...(draft ? { draft } : {}) };
}

function alike(a: Standings | null, b: Standings): boolean {
  return (
    a?.openCount === b.openCount &&
    a.draft === b.draft &&
    a.list.length === b.list.length &&
    a.list.every((x, i) => {
      const y = b.list[i];
      return y?.value === x.value && y.claim.id === x.claim.id && sameStatement(x.claim, y.claim);
    })
  );
}

/** The standings that still speak of a claim of `doc`: same document, same statement. */
export function standingsFor(
  doc: Document,
  openCount: number,
  judged: Standings | null,
  draft?: Document,
): Map<number, ClaimStanding> {
  if (judged?.openCount !== openCount || judged.draft !== draft) return new Map();
  return new Map(
    doc.claims.flatMap((c) => {
      const s = judged.list.find((x) => x.claim.id === c.id && sameStatement(x.claim, c));
      return s === undefined ? [] : [[c.id, s.value]];
    }),
  );
}

/** The scene the canvas draws, with its claim marks coloured, and the receiver of verdicts. */
export function useClaimStandings(
  scene: Scene,
  doc: Document,
  openCount: number,
  draft?: Document,
) {
  const [judged, setJudged] = useState<Standings | null>(null);
  const onJudged = useCallback(
    (r: Judged) => {
      if (draft && draft !== r.doc) return;
      const next = standingsOf(openCount, r, draft);
      // A drag judges every frame; the page renders again only when a verdict changed.
      setJudged((old) => (alike(old, next) ? old : next));
    },
    [openCount, draft],
  );
  const shown = useMemo(
    () => withClaimStandings(scene, standingsFor(doc, openCount, judged, draft)),
    [scene, doc, openCount, judged, draft],
  );
  return { shown, onJudged };
}
