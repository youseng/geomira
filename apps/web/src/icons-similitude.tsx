/** Two-circle constructions. The common tangents meet at the highlighted similitude centre. */
import { dot, resultDot, resultPath } from './icon-parts';

export const SIMILITUDE_ICONS = {
  radical_axis: (
    <>
      <circle cx="8" cy="12" r="5.5" />
      <circle cx="16" cy="12" r="5.5" />
      {resultPath('M12 2V22')}
    </>
  ),
  radical_center: (
    <>
      <circle cx="8" cy="9" r="5" />
      <circle cx="16" cy="9" r="5" />
      <circle cx="12" cy="16" r="5" />
      {resultDot(12, 11.357)}
    </>
  ),
  exsimilicenter: (
    <>
      <circle cx="16" cy="12" r="4.9" />
      <circle cx="9.5" cy="12" r="2.45" />
      <path d="M22 4.268L3 12 22 19.732" />
      {resultDot(3, 12, 2.2)}
    </>
  ),
  insimilicenter: (
    <>
      <circle cx="6" cy="12" r="4" />
      <circle cx="18" cy="12" r="4" />
      <path d="M5 5.739L19 18.261 M5 18.261L19 5.739" />
      {resultDot(12, 12, 2.2)}
    </>
  ),
  tangent: (
    <>
      <circle cx="8" cy="15" r="6" />
      {resultPath('M5.987 9.348L21 4 13.241 17.921')}
      {dot(21, 4)}
    </>
  ),
} as const;
