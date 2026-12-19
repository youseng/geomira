/** Claim kinds available to the map transport step (ADR-0159). */
import { assertNever } from '@geomira/num/assert';
import type { MapRecord } from './terms';

/**
 * Kinds an inversion or another Möbius map keeps (with their objects' images): a Möbius map also
 * keeps the complex cross ratio of four points up to conjugation, so their real cross ratio
 * (ADR-0040).
 */
const MOEBIUS_KINDS: readonly string[] = [
  'equal',
  'on',
  'tangent',
  'concyclic',
  'cross_ratio',
  'harmonic',
];

/**
 * Kinds a projective map keeps (ADR-0040): equal points, the incidence of points and lines, and
 * cross ratios on a line or in a pencil. Point ratios on circles need not survive.
 */
const PROJECTIVE_KINDS: readonly string[] = [
  'equal',
  'on',
  'collinear',
  'concurrent',
  'cross_ratio',
  'harmonic',
  'cross_ratio_lines',
  'harmonic_lines',
  // ADR-0042: a projective map sends a conic to a conic.
  'conconic',
];

/** Whether a map of this type keeps facts of this kind. */
export function keeps(type: MapRecord['type'], kind: string): boolean {
  switch (type) {
    case 'similarity':
    case 'anti-similarity':
      return true;
    case 'inversion':
    case 'moebius':
      return MOEBIUS_KINDS.includes(kind);
    case 'projective':
      return PROJECTIVE_KINDS.includes(kind);
    default:
      return assertNever(type, 'map type');
  }
}
