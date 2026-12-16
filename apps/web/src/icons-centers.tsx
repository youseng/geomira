/** Triangle tools. Each centre has the same blue point with its own black letter (icons.tsx). */
import { dot, guide, resultDot, resultPath } from './icon-parts';

const centre = resultDot(3.5, 18.5, 2.3);
const triangle = <path d="M9 3L2 19H22Z" />;
// Both bisectors use these arms at 60°. The blue directions differ by 90°.
const arms = <path d="M22 17H10L17 4.876" />;

export const CENTER_ICONS = {
  centroid: centre,
  circumcenter: centre,
  incenter: centre,
  orthocenter: centre,
  ninepoint_center: centre,
  excenter: centre,
  symmedian_point: centre,
  kimberling: centre,
  circumcircle: (
    <>
      <circle cx="12" cy="12" r="9.5" className="icon-accent-line" />
      <path d="M12 2.5L4.4 17.7H19.6Z" />
    </>
  ),
  incircle: (
    <>
      {triangle}
      <circle cx="10.424" cy="13.49" r="5.51" className="icon-accent-line" />
    </>
  ),
  excircle: (
    <>
      <path d="M8.5 10L12 2 15.5 10Z" />
      {guide('M8.5 10L5 18 M15.5 10L19 18')}
      <circle cx="12" cy="15.352" r="5.352" className="icon-accent-line" />
    </>
  ),
  ninepoint_circle: (
    <>
      {triangle}
      <circle cx="10.5" cy="13.578" r="5.626" className="icon-accent-line" />
      {dot(5.5, 11, 1.55)}
      {dot(15.5, 11, 1.55)}
      {dot(12, 19, 1.55)}
    </>
  ),
  // BD / DC = AB² / AC² = 265 / 512 on this scalene triangle. The dashed line is its median.
  symmedian: (
    <>
      <path d="M6 4L3 20H22Z" />
      {guide('M6 4L12.5 20')}
      {resultPath('M6 4L9.48 20')}
      {resultDot(9.48, 20, 1.7)}
    </>
  ),
  bisector: (
    <>
      {arms}
      {resultPath('M10 17L22 10.072')}
      {dot(10, 17, 1.5)}
    </>
  ),
  ext_bisector: (
    <>
      {guide('M1.5 17H10')}
      {arms}
      {resultPath('M2.6 4.183L10 17 13 22.196')}
      {dot(10, 17, 1.5)}
    </>
  ),
  isogonal: (
    <>
      <path d="M12 3L2 20H22Z" />
      {guide('M8 15L12 3 15.994 14.982')}
      {dot(8, 15)}
      {resultDot(15.994, 14.982, 2.1)}
    </>
  ),
} as const;
