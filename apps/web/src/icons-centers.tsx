/**
 * Icons of the triangle centres and the tools around them (ADR-0089), in the style of
 * icons.tsx (24 × 24, strokes in currentColor, the accent dot in the accent colour). A centre
 * is drawn as its letter alone, large (icons.tsx's CORNER, styled in panels.css): at palette
 * size a letter reads better than any construction. The symmedian, isogonal conjugate and
 * excircle keep the plain drawings they had before. Decorative.
 */
import type { ReactNode } from 'react';
import type { ToolId } from '@geomira/editor/tool-state';

type CenterTool = Extract<
  ToolId,
  | 'centroid'
  | 'circumcenter'
  | 'incenter'
  | 'orthocenter'
  | 'ninepoint_center'
  | 'excenter'
  | 'symmedian_point'
  | 'kimberling'
  | 'symmedian'
  | 'isogonal'
  | 'excircle'
>;

/** Nothing drawn: the letter is the icon. */
const LETTER_ONLY: readonly ReactNode[] = [];

export const CENTER_ICONS: Readonly<Record<CenterTool, readonly ReactNode[]>> = {
  centroid: LETTER_ONLY,
  circumcenter: LETTER_ONLY,
  incenter: LETTER_ONLY,
  orthocenter: LETTER_ONLY,
  ninepoint_center: LETTER_ONLY,
  excenter: LETTER_ONLY,
  symmedian_point: LETTER_ONLY,
  kimberling: LETTER_ONLY,
  symmedian: [
    <path key="0" d="M12 3 L3 20 L21 20 Z" />,
    <line key="1" x1="12" y1="3" x2="16" y2="20" />,
    <circle key="2" cx="16" cy="20" r="2.4" className="icon-accent" stroke="none" />,
  ],
  isogonal: [
    <path key="0" d="M3 20 L21 20 L10 5 Z" />,
    <circle key="1" cx="9" cy="16" r="1.6" fill="currentColor" stroke="none" />,
    <circle key="2" cx="14" cy="15" r="2.4" className="icon-accent" stroke="none" />,
  ],
  excircle: [<path key="0" d="M7 10 L17 10 L11 3 Z" />, <circle key="1" cx="12" cy="16" r="5.5" />],
};
