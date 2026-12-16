/** Annotation tools use the same base angles as their numerical counterparts. */
import { dot, resultPath } from './icon-parts';

const angle = <path d="M3 20H21 M3 20L15 4" />;
const letter = <path d="M6 5H18 M12 5V15 M9.5 15H14.5" strokeWidth="1.8" />;

export const MARK_ICONS = {
  mark_angle: (
    <>
      {angle}
      {resultPath('M10 20A7 7 0 0 0 7.2 14.4 M14 20A11 11 0 0 0 9.6 11.2')}
    </>
  ),
  mark_right: (
    <>
      <path d="M4 4V20H21" />
      {resultPath('M4 13H11V20')}
    </>
  ),
  mark_segment: (
    <>
      <path d="M3 12H21" />
      {dot(3, 12, 1.45)}
      {dot(21, 12, 1.45)}
      {resultPath('M10 8V16 M14 8V16')}
    </>
  ),
  text: (
    <>
      {letter}
      {resultPath('M5 20H19')}
    </>
  ),
  text_box: (
    <>
      <rect
        x="2.5"
        y="3.5"
        width="19"
        height="17"
        rx="2"
        strokeDasharray="3 2"
        className="icon-accent-line"
      />
      <path d="M8 8H16 M12 8V16" />
    </>
  ),
  draw: (
    <>
      <path d="M12 13L12.8 9.3 19.3 2.8 22 5.5 15.5 12Z M17 5.1L19.7 7.8" />
      {resultPath('M2 18Q6 11 8 17T17 16')}
    </>
  ),
  measure_distance: (
    <>
      <path d="M3 6V18 M21 6V18" />
      {resultPath('M3 12H21 M7 8.5L3 12 7 15.5 M17 8.5L21 12 17 15.5')}
    </>
  ),
  measure_angle: (
    <>
      {angle}
      {resultPath('M11 20A8 8 0 0 0 7.8 13.6')}
      <circle cx="19.5" cy="6" r="2.15" className="icon-accent-line" />
    </>
  ),
  measure_ratio: (
    <>
      <path d="M2 7H10 M14 17H22" />
      {resultPath('M15.5 3L8.5 21')}
    </>
  ),
  measure_area: (
    <>
      <path d="M3 19H21L10 4Z" fillOpacity=".26" className="icon-accent" />
      {resultPath('M7 16L10 11 M11 16L13 12.7')}
    </>
  ),
  measure_power: (
    <>
      <circle cx="14" cy="12" r="7" />
      {resultPath('M3 12H21')}
      {dot(3, 12)}
      {dot(7, 12, 1.55)}
      {dot(21, 12, 1.55)}
    </>
  ),
  claim: (
    <>
      <path d="M3 18.4L21 5.6" strokeDasharray="2 2" />
      {dot(5, 17)}
      {dot(12, 12)}
      {dot(19, 7)}
      {resultPath('M14 18L16.5 20.5 21 15')}
    </>
  ),
} as const;
