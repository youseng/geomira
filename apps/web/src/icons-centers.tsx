/**
 * Icons of the triangle centres and the tools around them (ADR-0089), in the style of
 * icons.tsx (24 × 24, strokes in currentColor, the accent in the accent colour). Each centre
 * draws its own construction faintly (medians for G, the circumcircle for O, the incircle for
 * I, altitudes for H, the nine-point circle for N, the excircle for Iₐ, symmedians for K) and
 * the centre as the accent dot; the letter beside it is icons.tsx's (CORNER). Every figure is
 * exact for its triangle (the coordinates were computed, then rounded to 0.1), and keeps the
 * top-left corner clear for the letter. Decorative.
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

/** A construction line or circle, drawn thin and faint behind the figure. */
const faint = { strokeWidth: 1, strokeOpacity: 0.5 } as const;

const centre = (cx: number, cy: number): ReactNode => (
  <circle key="centre" cx={cx} cy={cy} r="2.3" className="icon-accent" stroke="none" />
);
const dot = (key: string, cx: number, cy: number): ReactNode => (
  <circle key={key} cx={cx} cy={cy} r="1.5" fill="currentColor" stroke="none" />
);

/** The scalene triangle of G, I and N: (5, 21), (22, 21), (14, 6). */
const TRIANGLE = 'M5 21 L22 21 L14 6 Z';

/** A narrow triangle and its two sides at (2, 13) extended, which hold the excircle. */
const EX_TRIANGLE = 'M2 13 L10 9.5 L10 16.5 Z';
const EX_SIDES = 'M10 9.5 L22 4.2 M10 16.5 L22 21.8';

export const CENTER_ICONS: Readonly<Record<CenterTool, readonly ReactNode[]>> = {
  centroid: [
    <path key="medians" d="M5 21 L18 13.5 M22 21 L9.5 13.5 M14 6 L13.5 21" {...faint} />,
    <path key="triangle" d={TRIANGLE} />,
    centre(13.7, 16),
  ],
  circumcenter: [
    <circle key="circle" cx="14" cy="13.5" r="8" {...faint} />,
    <path key="triangle" d="M7.1 17.5 L21.3 16.9 L12.9 5.6 Z" />,
    centre(14, 13.5),
  ],
  incenter: [
    <circle key="circle" cx="13.7" cy="16" r="5" {...faint} />,
    <path key="triangle" d={TRIANGLE} />,
    centre(13.7, 16),
  ],
  orthocenter: [
    <path key="altitudes" d="M5 21 L16.3 13 M22 21 L8.4 14.2 M12 7 L12 21" {...faint} />,
    <path key="triangle" d="M5 21 L22 21 L12 7 Z" />,
    centre(12, 16),
  ],
  ninepoint_center: [
    <circle key="circle" cx="13.8" cy="16.1" r="5" strokeDasharray="2 1.6" {...faint} />,
    <path key="triangle" d={TRIANGLE} />,
    dot('m1', 13.5, 21),
    dot('m2', 18, 13.5),
    dot('m3', 9.5, 13.5),
    centre(13.8, 16.1),
  ],
  // The excircle opposite (2, 13): tangent to the side and to the other two sides extended.
  excenter: [
    <circle key="circle" cx="15.4" cy="13" r="5.4" {...faint} />,
    <path key="sides" d={EX_SIDES} {...faint} />,
    <path key="triangle" d={EX_TRIANGLE} />,
    centre(15.4, 13),
  ],
  symmedian_point: [
    <path key="symmedians" d="M4 21 L14.7 12.5 M22 21 L6.3 14.2 M9 6 L11 21" {...faint} />,
    <path key="triangle" d="M4 21 L22 21 L9 6 Z" />,
    centre(10.3, 16),
  ],
  // Any of the encyclopedia's centres: the triangle with a few of them, one chosen.
  kimberling: [
    <path key="triangle" d={TRIANGLE} />,
    <circle key="a" cx="11" cy="17.5" r="1" fill="currentColor" stroke="none" opacity=".5" />,
    <circle key="b" cx="16.5" cy="17" r="1" fill="currentColor" stroke="none" opacity=".5" />,
    <circle key="c" cx="13.5" cy="12" r="1" fill="currentColor" stroke="none" opacity=".5" />,
    centre(14.2, 15.6),
  ],
  // The symmedian from A: the median (dashed) reflected in the bisector at A.
  symmedian: [
    <path key="median" d="M6 4 L12.5 20" strokeDasharray="2 1.6" {...faint} />,
    <path key="triangle" d="M6 4 L3 20 L22 20 Z" />,
    <path key="symmedian" d="M6 4 L9.5 20" />,
    <circle key="foot" cx="9.5" cy="20" r="2.2" className="icon-accent" stroke="none" />,
  ],
  // P and its isogonal conjugate: cevians from A symmetric in the bisector at A.
  isogonal: [
    <path key="cevians" d="M12 3 L9.4 12.7 M12 3 L15.6 16.5" strokeDasharray="2 1.6" {...faint} />,
    <path key="triangle" d="M12 3 L3 20 L21 20 Z" />,
    dot('p', 9.4, 12.7),
    <circle key="q" cx="15.6" cy="16.5" r="2.2" className="icon-accent" stroke="none" />,
  ],
  excircle: [
    <path key="sides" d={EX_SIDES} {...faint} />,
    <path key="triangle" d={EX_TRIANGLE} />,
    <circle key="circle" cx="15.4" cy="13" r="5.4" />,
  ],
};
