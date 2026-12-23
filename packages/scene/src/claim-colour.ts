/**
 * The look of a claim's marks (ADR-0093, amended by ADR-0274). A mark states what is claimed;
 * its colour says how the claim stands in this figure, when that is known:
 *
 * - it holds, or has not been checked: a neutral accent (never red or green, which would read
 *   as a verdict). Every fourth claim of a family takes the next accent, so two independent
 *   equalities with the same arcs or ticks do not look alike;
 * - it fails: red, and dotted, so the difference does not rest on colour alone;
 * - it is undefined here: grey and dotted.
 *
 * Tick marks are too short to dot; the dashed segment they sit on is dotted instead.
 */
import { assertNever } from '@geomira/num/assert';
import type { Primitive, Scene } from './types';

/** How a claim stands in the current figure (packages/claims' three values). */
export type ClaimStanding = 'true' | 'false' | 'undefined';

/** The accents of claims that hold or are unchecked, in order of use. */
export const CLAIM_ACCENTS = ['#326a8f', '#854a96', '#1f7a6d', '#6b6420'] as const;

/** The colour of a claim that fails, and of one that is undefined, in this figure. */
export const CLAIM_FALSE = '#c0272d';
export const CLAIM_UNDEFINED = '#777777';

/** The accent of the claim at position `group` (0, 1, …) of its family. */
export function claimAccent(group: number): string {
  return CLAIM_ACCENTS[Math.floor(group / 3) % CLAIM_ACCENTS.length] ?? CLAIM_ACCENTS[0];
}

function restyled(mark: Primitive, color: string): Primitive {
  const dash = mark.shape.kind === 'segment_mark' ? mark.style.dash : 'dotted';
  return { ...mark, style: { ...mark.style, color, dash } };
}

function standing(mark: Primitive, value: ClaimStanding | undefined): Primitive {
  switch (value) {
    case undefined:
    case 'true':
      return mark;
    case 'false':
      return restyled(mark, CLAIM_FALSE);
    case 'undefined':
      return restyled(mark, CLAIM_UNDEFINED);
    default:
      return assertNever(value, 'claim standing');
  }
}

/**
 * The scene with its claim marks coloured by `standings` (claim id → value). A claim without
 * one keeps its accent; a scene without marks, or nothing to change, is returned as it is.
 */
export function withClaimStandings(
  scene: Scene,
  standings: ReadonlyMap<number, ClaimStanding>,
): Scene {
  const marks = scene.claimMarks;
  if (marks === undefined || standings.size === 0) return scene;
  const next = marks.map((m) => standing(m, standings.get(m.id)));
  return next.every((m, i) => m === marks[i]) ? scene : { ...scene, claimMarks: next };
}
