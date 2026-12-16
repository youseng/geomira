/** Similarities, inversions and their images (ADR-0101). */
import { dot, guide, resultDot, resultPath } from './icon-parts';

const spiral = 'M12 12C14 9 18 12 16 15C13 21 4 17 5 10C6 3 15 1 21 7';
const arms = <path d="M4 20L12 4 20 20" />;

export const MAP_ICONS = {
  reflect: (
    <>
      {guide('M12 2V22 M5 11H19')}
      {dot(5, 11)}
      {resultDot(19, 11)}
      {resultPath('M6 16Q12 22 18 16 M14 16H18V20')}
    </>
  ),
  rotate: (
    <>
      {dot(12, 12)}
      {resultPath('M18.4 16.8A8 8 0 1 1 18.4 7.2 M14 7.2H18.4V2.8')}
    </>
  ),
  translate: (
    <>
      {dot(4, 19)}
      <path d="M7 16.6L16.2 8.55 M12 9L16.2 8.55 15.4 12.7" />
      {resultDot(20, 5)}
    </>
  ),
  homothety: (
    <>
      <path d="M19 8L3 20H19 M11 14V20" />
      {dot(3, 20)}
      {dot(11, 14, 1.55)}
      {dot(11, 20, 1.55)}
      {resultPath('M19 8V20')}
      {resultDot(19, 8, 1.85)}
      {resultDot(19, 20, 1.85)}
    </>
  ),
  spiral: (
    <>
      {resultPath(spiral + ' M16.5 7H21V2.5')}
      {dot(12, 12)}
    </>
  ),
  spiral_center: (
    <>
      <path d={spiral} />
      {resultDot(12, 12)}
    </>
  ),
  // Distances 5 and 10 from the centre multiply to the square of this radius.
  inversion: (
    <>
      <circle cx="12" cy="12" r="7.071" strokeDasharray="2.5 2" />
      <path d="M12 12L20 6" />
      {dot(12, 12)}
      {dot(16, 9, 1.55)}
      {resultDot(20, 6, 2.15)}
    </>
  ),
  inversion_fixing: (
    <>
      {guide('M21 4L7.404 7.184')}
      <circle cx="9" cy="14" r="7" className="icon-accent-line" />
      {dot(21, 4)}
      {dot(7.404, 7.184, 1.5)}
    </>
  ),
  sqrt_bc: (
    <>
      {arms}
      {guide('M12 4V20')}
      {dot(12, 4)}
      {resultPath('M4 20Q12 12 20 20')}
      {resultDot(4, 20, 2.1)}
      {resultDot(20, 20, 2.1)}
    </>
  ),
  sqrt_bc2: (
    <>
      {arms}
      {dot(12, 4)}
      {dot(4, 20, 1.5)}
      {dot(20, 20, 1.5)}
      {resultPath('M8 12H16')}
      {resultDot(8, 12, 2.1)}
      {resultDot(16, 12, 2.1)}
    </>
  ),
  feet_inversion: (
    <>
      <path d="M12 4L4 20H20Z" />
      {guide('M4 20L16.8 13.6 M20 20L7.2 13.6')}
      {dot(12, 4, 1.5)}
      {resultDot(16.8, 13.6, 2.1)}
      {resultDot(7.2, 13.6, 2.1)}
    </>
  ),
  apply_map: (
    <>
      <text x="4" y="11" fontSize="12" fontStyle="italic" fill="currentColor" stroke="none">
        f
      </text>
      {dot(4, 16)}
      <path d="M8 16H16 M13 13L16 16 13 19" />
      {resultDot(20, 16)}
    </>
  ),
  derived_layer: (
    <>
      <path d="M3 8L12 3.5 21 8 12 12.5Z" />
      {resultPath('M3 13L12 17.5 21 13 M3 17L12 21.5 21 17')}
    </>
  ),
} as const;
