/** The projective tools and projective maps. */
import { dot, resultDot, resultPath } from './icon-parts';

// Circle centre (9,12), radius 6. The pole's abscissa 21 gives polar x = 9 + 36/12.
const circle = <circle cx="9" cy="12" r="6" />;
const polar = 'M12 3V21';

export const PROJECTIVE_ICONS = {
  polar: (
    <>
      {circle}
      {resultPath(polar)}
      {dot(21, 12)}
    </>
  ),
  pole: (
    <>
      {circle}
      <path d={polar} />
      {resultDot(21, 12)}
    </>
  ),
  // A, B, C, D have abscissas 2.5, 13, 10, 20 respectively, with (A,B;C,D) = −1.
  harmonic_point: (
    <>
      <path d="M2 15H22 M2.5 11V8H10V11 M13 11V8H20V11" strokeWidth="1.25" />
      {dot(2.5, 15)}
      {dot(10, 15, 1.35)}
      {dot(13, 15, 1.35)}
      {resultDot(20, 15)}
    </>
  ),
  harmonic_line: (
    <>
      <path d="M2 12H22 M5 5L19 19 M5 19L19 5" />
      {resultPath('M12 2V22')}
    </>
  ),
  projective_map: (
    <>
      <path d="M3 6L10 5 11 12 4 13Z M8 17Q12 23 17 19 M13 18L17 19 16 15" />
      {resultPath('M14 3L21 7 20 16 15 12Z')}
    </>
  ),
  send_to_infinity: (
    <>
      <path d="M3 20H21 M12 6C8 1 5 7 8 8Q10 9 12 6C16 1 19 7 16 8Q14 9 12 6" />
      {resultPath('M12 17V11 M9 14L12 11 15 14')}
    </>
  ),
  cross_ratio: (
    <>
      <circle cx="12" cy="12" r="8" />
      {dot(4.5, 9.216)}
      {dot(12, 4)}
      {dot(19.5, 9.216)}
      {resultDot(12, 20)}
    </>
  ),
  cross_ratio_lines: (
    <>
      <path d="M3 4L12 21 9 3 M16 3L12 21 22 6" />
      {resultDot(12, 21)}
    </>
  ),
  line_at_infinity: (
    <>
      <path d="M2 5H22" strokeDasharray="2 2.5" className="icon-accent-line" />
      <path d="M12 15C5 4 0 21 8 19Q10 18.5 12 15C19 4 24 21 16 19Q14 18.5 12 15" />
    </>
  ),
} as const;
