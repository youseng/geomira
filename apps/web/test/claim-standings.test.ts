import { describe, expect, it } from 'vitest';
import { buildScene } from '@geomira/scene/build';
import { CLAIM_FALSE, withClaimStandings } from '@geomira/scene/claim-colour';
import { exportFrame } from '@geomira/export/frame';
import { toSvg } from '@geomira/export/svg';
import type { Document } from '@geomira/kernel/document';
import { currentClaims, currentStandings } from '../src/claim-current';
import { standingsFor, standingsOf } from '../src/claim-standings';
import { loadFigure } from '../src/figure';
import { registry } from './helpers';

/** ADR-0274: the verdicts reach the marks of their own claim, on the canvas and in exports. */

const text = (m: string, claim = 'AM = MB') =>
  `@version 1\nA=(-2,0)\nB=(2,0)\nM=(${m},0)\nclaim ${claim}\nclaim angle AAB = angle ABM\n`;
const figure = (source: string) => loadFigure(source, registry);
const judged = (doc: Document) => standingsOf(1, { doc, values: currentClaims(doc, registry) });

describe('claim standings', () => {
  it('follow the claim through a drag and leave with its statement or its document', () => {
    const before = figure(text('1'));
    const moved = figure(text('0'));
    const other = figure(text('1', 'AM = AB'));
    const s = judged(before.doc);
    const ids = before.doc.claims.map((c) => c.id);
    expect([...standingsFor(before.doc, 1, s)]).toEqual([
      [ids[0], 'false'],
      [ids[1], 'undefined'],
    ]);
    // Until the moved figure is judged, the same statement keeps its last verdict.
    expect(standingsFor(moved.doc, 1, s).get(ids[0] ?? -1)).toBe('false');
    expect(standingsFor(moved.doc, 1, judged(moved.doc)).get(ids[0] ?? -1)).toBe('true');
    expect(standingsFor(other.doc, 1, s).has(ids[0] ?? -1)).toBe(false);
    expect(standingsFor(before.doc, 2, s).size).toBe(0);
    expect(standingsFor(before.doc, 1, null).size).toBe(0);
  });

  it('an export draws the marks as the canvas does', () => {
    for (const [m, red] of [
      ['1', true],
      ['0', false],
    ] as const) {
      const f = figure(text(m));
      const standings = currentStandings(f.doc, registry);
      const r = exportFrame(f.doc, f.evaluation.values, { standings });
      if (!r.ok) throw new Error(r.problem);
      expect(r.frame.scene.claimMarks).toEqual(
        withClaimStandings(buildScene(f.doc, f.evaluation.values), standings).claimMarks,
      );
      expect(toSvg(r.frame).text.toLowerCase().includes(CLAIM_FALSE)).toBe(red);
    }
  });
});
