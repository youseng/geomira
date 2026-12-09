/**
 * Icons of Run 14's GUI tools (ADR-0032 decision 16, ADR-0034; the symmedian point's moved
 * to icons-centers.tsx, ADR-0089), in the style of icons.tsx (24 × 24, strokes in currentColor, the accent dot in
 * the accent colour); icons.tsx spreads them into its Record, so the compiler still requires
 * one per tool. Decorative.
 */
import type { ReactNode } from 'react';
import type { ToolId } from '@geomira/editor/tool-state';

export const INVERSION_ICONS: Readonly<
  Record<
    Extract<ToolId, 'inversion' | 'sqrt_bc' | 'sqrt_bc2' | 'feet_inversion' | 'inversion_fixing'>,
    readonly ReactNode[]
  >
> = {
  inversion: [
    <circle key="0" cx="12" cy="12" r="7.5" strokeDasharray="2.5 2" />,
    <circle key="1" cx="12" cy="12" r="1.9" fill="currentColor" stroke="none" />,
    <line key="2" x1="12" y1="12" x2="21" y2="6" />,
    <circle key="3" cx="15.8" cy="9.5" r="1.6" fill="currentColor" stroke="none" />,
    <circle key="4" cx="20.2" cy="6.5" r="2.4" className="icon-accent" stroke="none" />,
  ],
  // ADR-0089: the bisector at A (dashed) tells it from the √(bc/2) map's icon.
  sqrt_bc: [
    <path key="0" d="M4 20 L12 4 L20 20" />,
    <path
      key="bisector"
      d="M12 4 V21"
      strokeDasharray="1.5 1.6"
      strokeWidth="1"
      strokeOpacity=".5"
    />,
    <path key="1" d="M7.5 13 Q12 21 16.5 13" strokeDasharray="2.5 2" />,
    <circle key="2" cx="12" cy="4" r="1.9" fill="currentColor" stroke="none" />,
    <circle key="3" cx="7.5" cy="13" r="2.4" className="icon-accent" stroke="none" />,
    <circle key="4" cx="16.5" cy="13" r="2.4" className="icon-accent" stroke="none" />,
  ],
  // ADR-0034: the √(bc/2) map sends B and C to the midpoints of the sides at A (ADR-0089:
  // ticks mark the equal halves).
  sqrt_bc2: [
    <path key="0" d="M4 20 L12 4 L20 20" />,
    <path
      key="ticks"
      d="M8.7 7.3 L11.3 8.7 M4.7 15.3 L7.3 16.7 M12.7 8.7 L15.3 7.3 M16.7 16.7 L19.3 15.3"
      strokeWidth="1"
    />,
    <path key="1" d="M8 12 Q12 17 16 12" strokeDasharray="2.5 2" />,
    <circle key="2" cx="12" cy="4" r="1.9" fill="currentColor" stroke="none" />,
    <circle key="3" cx="8" cy="12" r="2.4" className="icon-accent" stroke="none" />,
    <circle key="4" cx="16" cy="12" r="2.4" className="icon-accent" stroke="none" />,
  ],
  // ADR-0034: the feet inversion sends B and C to the feet of the altitudes from C and B.
  feet_inversion: [
    <path key="0" d="M12 4 L4 20 L20 20 Z" />,
    <path key="1" d="M4 20 L16.8 13.6 M20 20 L7.2 13.6" strokeDasharray="2 1.6" />,
    <circle key="2" cx="12" cy="4" r="1.9" fill="currentColor" stroke="none" />,
    <circle key="3" cx="16.8" cy="13.6" r="2.2" className="icon-accent" stroke="none" />,
    <circle key="4" cx="7.2" cy="13.6" r="2.2" className="icon-accent" stroke="none" />,
  ],
  inversion_fixing: [
    <circle key="0" cx="10" cy="13" r="7" />,
    <circle key="1" cx="20" cy="5" r="1.9" fill="currentColor" stroke="none" />,
    <path key="2" d="M20 5 L15 8.5" strokeDasharray="2 1.6" />,
    <circle key="3" cx="15" cy="8.5" r="2.4" className="icon-accent" stroke="none" />,
  ],
};
