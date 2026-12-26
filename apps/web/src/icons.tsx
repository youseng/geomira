/**
 * Static tool symbols on a 24 × 24 grid (ADR-0101). Inputs use the text colour, the
 * construction or action uses blue. The Record requires an icon for every GUI tool.
 * Buttons provide their own accessible names, so the symbols are decorative.
 */
import type { ReactNode } from 'react';
import type { TableTool, ToolId } from '@geomira/editor/tool-state';
import { dot, guide, resultDot, resultPath } from './icon-parts';
import { CENTER_ICONS } from './icons-centers';
import { MAP_ICONS } from './icons-inversion';
import { MARK_ICONS } from './icons-marks';
import { PROJECTIVE_ICONS } from './icons-projective';
import { SIMILITUDE_ICONS } from './icons-similitude';

const TOOL_PARTS: Readonly<Record<TableTool, ReactNode>> = {
  ...CENTER_ICONS,
  ...MAP_ICONS,
  ...MARK_ICONS,
  ...PROJECTIVE_ICONS,
  ...SIMILITUDE_ICONS,
  move: (
    <>
      {resultDot(5, 4.5, 2.7)}
      <path
        d="M7.4 7 L21 13.7 15 15 18.3 20.2 15.6 21.8 12.3 16.6 8 21Z"
        fill="currentColor"
        stroke="none"
      />
    </>
  ),
  point: (
    <>
      <path d="M12 3V6 M12 18V21 M3 12H6 M18 12H21" />
      {resultDot(12, 12, 2.9)}
    </>
  ),
  glider: (
    <>
      <circle cx="12" cy="12" r="8" />
      {resultDot(17.657, 6.343)}
    </>
  ),
  intersection: (
    <>
      <path d="M3 18L21 6 M3 6L21 18" />
      {resultDot(12, 12)}
    </>
  ),
  second_intersection: (
    <>
      <circle cx="12" cy="12" r="7.5" />
      <path d="M2 9.5L22 14.5" />
      {dot(4.724, 10.181)}
      {resultDot(19.276, 13.819)}
    </>
  ),
  move_such_that: (
    <>
      <path d="M3 4Q10 4 20 20 M3 20Q10 20 20 4" />
      {guide('M4 12H14.4')}
      {dot(4, 12)}
      {resultDot(14.4, 12)}
    </>
  ),
  condition_point: (
    <>
      <path d="M2 18Q12 -1.608 22 18 M2 13H22" />
      {resultDot(5, 13, 2.15)}
      {resultDot(19, 13, 2.15)}
    </>
  ),
  midpoint: (
    <>
      <path d="M4 18L20 6" />
      {dot(4, 18)}
      {dot(20, 6)}
      {resultDot(12, 12)}
    </>
  ),
  foot: (
    <>
      <path d="M2 18H22 M12 14H16V18" />
      {guide('M12 4V18')}
      {dot(12, 4)}
      {resultDot(12, 18)}
    </>
  ),
  trace: (
    <>
      <path d="M3 17Q7.5 22 12 12" strokeWidth="2.75" strokeDasharray="0.1 4.4" />
      {resultPath('M12 12Q16.5 2 21 7')}
      {resultDot(21, 7)}
    </>
  ),
  line: (
    <>
      {resultPath('M2 20L22 4')}
      {dot(8, 15.2)}
      {dot(16, 8.8)}
    </>
  ),
  segment: (
    <>
      {resultPath('M4 18L20 6')}
      {dot(4, 18)}
      {dot(20, 6)}
    </>
  ),
  ray: (
    <>
      {resultPath('M4 18L21 5 M15 5.4L21 5 19.1 10.8')}
      {dot(4, 18)}
      {dot(11.65, 12.15, 1.55)}
    </>
  ),
  parallel: (
    <>
      <path d="M2 15L16 3" />
      {resultPath('M8 21L22 9')}
      {dot(15, 15)}
    </>
  ),
  perpendicular: (
    <>
      <path d="M2 16H22 M12 12H16V16" />
      {resultPath('M12 3V21')}
      {dot(12, 6)}
    </>
  ),
  perp_bisector: (
    <>
      <path d="M3 14H21 M6.8 11.6V16.4 M17.2 11.6V16.4" />
      {dot(3, 14, 1.55)}
      {dot(21, 14, 1.55)}
      {resultPath('M12 3V21')}
      <path d="M12 10H16V14" strokeWidth="1.15" />
    </>
  ),
  polygon: (
    <>
      {resultPath('M4 19H20L17 7 7 5Z')}
      {dot(4, 19)}
      {dot(20, 19)}
      {dot(17, 7)}
      {dot(7, 5)}
    </>
  ),
  circle: (
    <>
      <circle cx="12" cy="12" r="8" className="icon-accent-line" />
      {dot(12, 12)}
      {dot(20, 12)}
    </>
  ),
  circle_radius: (
    <>
      <circle cx="12" cy="12" r="8" className="icon-accent-line" />
      <path d="M12 12L17.657 6.343" />
      {dot(12, 12)}
    </>
  ),
  circle3: (
    <>
      <circle cx="12" cy="12" r="8.5" className="icon-accent-line" />
      {dot(3.5, 12)}
      {dot(17.1, 5.2)}
      {dot(17.1, 18.8)}
    </>
  ),
  conic5: (
    <>
      <ellipse cx="12" cy="12" rx="9.5" ry="6.5" className="icon-accent-line" />
      {dot(2.5, 12)}
      {dot(9, 5.833)}
      {dot(19.5, 8.01)}
      {dot(19.5, 15.99)}
      {dot(9, 18.167)}
    </>
  ),
  ellipse: (
    <>
      <ellipse cx="12" cy="12" rx="9.5" ry="6.5" className="icon-accent-line" />
      {dot(5, 12)}
      {dot(19, 12)}
      {dot(12, 5.5)}
    </>
  ),
  hyperbola: (
    <>
      {resultPath('M3 3Q16 12 3 21M21 3Q8 12 21 21')}
      {dot(5, 12)}
      {dot(19, 12)}
    </>
  ),
  parabola: (
    <>
      {resultPath('M3 3Q12 31 21 3')}
      {dot(12, 13)}
      <path d="M3 21H21" />
    </>
  ),
  foci: (
    <>
      <ellipse cx="12" cy="12" rx="9.5" ry="7" />
      {resultDot(5.6, 12)}
      {resultDot(18.4, 12)}
    </>
  ),
  arc_midpoint: (
    <>
      <path d="M3 16A9 9 0 0 1 21 16" />
      {guide('M12 7V19')}
      {dot(3, 16)}
      {dot(21, 16)}
      {resultDot(12, 7)}
    </>
  ),
  diameter_circle: (
    <>
      <circle cx="12" cy="12" r="8" className="icon-accent-line" />
      <path d="M4 12H20" />
      {dot(4, 12)}
      {dot(20, 12)}
    </>
  ),
  arc: (
    <>
      {resultPath('M3 16A9 9 0 0 1 21 16')}
      {dot(3, 16)}
      {dot(12, 7)}
      {dot(21, 16)}
    </>
  ),
};

/** Point labels sit above and to the right of the centre dot, as on the board. */
const CORNER: Readonly<Partial<Record<ToolId, string>>> = {
  centroid: 'G',
  kimberling: 'X',
  circumcenter: 'O',
  incenter: 'I',
  orthocenter: 'H',
  ninepoint_center: 'N',
  excenter: 'Iₐ',
  symmedian_point: 'K',
};

/** One symbol across the palette, quick bar, search, cards and selection suggestions. */
export function ToolIcon({ tool }: { tool: ToolId }) {
  const corner = CORNER[tool];
  return (
    <>
      {corner !== undefined && (
        <span className="ct" aria-hidden="true">
          {corner}
        </span>
      )}
      <ToolSvg tool={tool} />
    </>
  );
}

function ToolSvg({ tool }: { tool: ToolId }) {
  return (
    <svg
      className="icon"
      viewBox="0 0 24 24"
      data-tool-icon={tool}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.45"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      {tool === 'own' ? <path d="M12 3l8 4.5v9L12 21l-8-4.5v-9Z" /> : TOOL_PARTS[tool]}
    </svg>
  );
}

const ZOOM_PARTS = {
  in: <path d="M12 6 V18 M6 12 H18" />,
  out: <path d="M6 12 H18" />,
  fit: <path d="M6 18 L18 6 M12.5 6 H18 V11.5 M6 12.5 V18 H11.5" />,
} as const;

/**
 * The canvas's zoom and fit icons, drawn as paths (not text): they float on the canvas, and a
 * text glyph would look different with every platform's font.
 */
export function ZoomIcon({ kind }: { kind: keyof typeof ZOOM_PARTS }) {
  return (
    <svg
      className="icon"
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      {ZOOM_PARTS[kind]}
    </svg>
  );
}

/** Text for assistive technology only: an icon button's accessible name. */
export function SrOnly({ children }: { children: ReactNode }) {
  return <span className="sr-only">{children}</span>;
}
