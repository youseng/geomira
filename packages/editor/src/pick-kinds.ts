/**
 * Which objects each kind of pick takes (ADR-0024, ADR-0042, ADR-0086): the scene hit kinds a
 * click takes, and whether an object's value fits a pick from the objects panel. Shared by the
 * tool machine (machine.ts) and pick guidance (pick-targets.ts, ADR-0089). Internal: no subpath.
 */
import type { Value } from '@geomira/kernel/value';
import type { PickKind } from './tool-ui';

/** The hit kinds (scene shapes) each pick kind accepts. */
export const HIT_KINDS: Readonly<Record<PickKind, readonly string[]>> = Object.freeze({
  point: ['point'],
  ppoint: ['point'],
  line: ['line'],
  pline: ['line'],
  line_or_points: ['line', 'point'],
  circle: ['circle'],
  oval: ['circle', 'conic'],
  // A conic is a curve too (ADR-0042); the words name it (ADR-0044).
  curve: ['line', 'circle', 'conic'],
  figure: ['point', 'line', 'circle', 'polygon'],
  mapped_figure: [
    'point',
    'line',
    'circle',
    'polygon',
    'conic',
    'angle_mark',
    'segment_mark',
    'text',
  ],
  mirror: ['point', 'line'],
  transform: [],
  conic: ['conic'],
  polygon: ['polygon'],
});

/** Whether an object's value fits a pick kind (panel choices). */
export function fits(v: Value<number> | undefined, pick: PickKind): boolean {
  const k = v?.kind;
  if (pick === 'mapped_figure' && k === 'ideal_point') return true;
  // Points at infinity and the line at infinity are not drawn: chosen in the panel (ADR-0086).
  if (pick === 'ppoint' && k === 'ideal_point') return true;
  if (k === 'ideal_line' && ['pline', 'curve', 'mapped_figure'].includes(pick)) return true;
  return pick === 'transform' ? k === 'transform' : k !== undefined && HIT_KINDS[pick].includes(k);
}
