/**
 * Icons of the Projective group (ADR-0086), in the style of icons.tsx (24 × 24, strokes in
 * currentColor, the accent in the accent colour); icons.tsx spreads them into its Record, so
 * the compiler still requires one per tool. Decorative.
 */
import type { ReactNode } from 'react';
import type { ToolId } from '@geomira/editor/tool-state';

type ProjectiveTool = Extract<
  ToolId,
  | 'polar'
  | 'pole'
  | 'harmonic_point'
  | 'harmonic_line'
  | 'projective_map'
  | 'send_to_infinity'
  | 'cross_ratio'
  | 'cross_ratio_lines'
  | 'line_at_infinity'
>;

const dot = (key: string, cx: number, cy: number): ReactNode => (
  <circle key={key} cx={cx} cy={cy} r="1.7" fill="currentColor" stroke="none" />
);
const accent = (key: string, cx: number, cy: number): ReactNode => (
  <circle key={key} cx={cx} cy={cy} r="2.2" className="icon-accent" stroke="none" />
);

export const PROJECTIVE_ICONS: Readonly<Record<ProjectiveTool, readonly ReactNode[]>> = {
  // ADR-0089: the polar is the line (accent), the pole the point (accent dot).
  polar: [
    <circle key="0" cx="9" cy="12" r="6" />,
    <line key="1" x1="14.5" y1="3" x2="14.5" y2="21" className="icon-accent-line" />,
    <circle key="2" cx="21" cy="12" r="1.9" fill="currentColor" stroke="none" />,
  ],
  pole: [
    <circle key="0" cx="9" cy="12" r="6" />,
    <line key="1" x1="14.5" y1="3" x2="14.5" y2="21" />,
    <circle key="2" cx="21" cy="12" r="2.4" className="icon-accent" stroke="none" />,
  ],
  harmonic_point: [
    <line key="0" x1="2" y1="16" x2="22" y2="16" />,
    dot('1', 4, 16),
    dot('2', 10, 16),
    dot('3', 14, 16),
    accent('4', 20, 16),
    <path key="5" d="M4 10 h16 M7 8 v4 M17 8 v4" strokeWidth="1" />,
  ],
  harmonic_line: [
    <line key="0" x1="3" y1="21" x2="21" y2="3" />,
    <line key="1" x1="3" y1="21" x2="21" y2="14" />,
    <line key="2" x1="3" y1="21" x2="14" y2="3" />,
    <line key="3" x1="3" y1="21" x2="22" y2="9" strokeDasharray="3 2" />,
    accent('4', 3, 21),
  ],
  projective_map: [
    <path key="0" d="M3 6 L10 5 L11 12 L4 13 Z" />,
    <path key="1" d="M14 4 L21 8 L20 19 L15 14 Z" />,
    <path key="2" d="M8 17 C11 21 15 21 17 18 M17 18 l-3 0 M17 18 l0 -3" />,
    accent('3', 21, 8),
  ],
  send_to_infinity: [
    <line key="0" x1="3" y1="18" x2="21" y2="18" />,
    <path key="1" d="M12 15 L12 7 M9 10 L12 7 L15 10" />,
    <text key="2" x="6.5" y="6" fontSize="7" fill="currentColor" stroke="none">
      ∞
    </text>,
    accent('3', 19, 4),
  ],
  cross_ratio: [
    <circle key="0" cx="12" cy="12" r="8" />,
    dot('1', 4.5, 9.3),
    dot('2', 12, 4),
    dot('3', 19.5, 9.3),
    accent('4', 12, 20),
  ],
  cross_ratio_lines: [
    <line key="0" x1="12" y1="21" x2="3" y2="4" />,
    <line key="1" x1="12" y1="21" x2="9" y2="3" />,
    <line key="2" x1="12" y1="21" x2="16" y2="3" />,
    <line key="3" x1="12" y1="21" x2="22" y2="6" />,
    accent('4', 12, 21),
  ],
  line_at_infinity: [
    <path key="0" d="M2 5 L22 5" strokeDasharray="2 2" />,
    <text key="1" x="6" y="19" fontSize="12" fill="currentColor" stroke="none">
      ∞
    </text>,
  ],
};
