/** Focal definitions and circular bisection (ADR-0307). */
import { anyOrder, C, call, L, OVAL, P, type ToolUI } from './tool-ui';

export const FOCAL_TOOLS: readonly ToolUI[] = [
  call(
    'ellipse',
    'Ellipse',
    ')',
    'ellipse',
    'circle',
    [P('first focus'), P('second focus'), P('point on the ellipse')],
    'Pick both foci and a point on the ellipse. The sum of distances to the foci stays constant.',
  ),
  call(
    'hyperbola',
    'Hyperbola',
    '>',
    'hyperbola',
    'circle',
    [P('first focus'), P('second focus'), P('point on either branch')],
    'Pick both foci and a point on either branch. Both branches have the same absolute difference of distances to the foci.',
  ),
  anyOrder(
    call(
      'parabola',
      'Parabola',
      '<',
      'parabola',
      'circle',
      [P('focus'), L('directrix')],
      'Pick the focus and a directrix in either order. A segment or ray supplies its entire supporting line.',
    ),
  ),
  {
    id: 'foci',
    label: 'Focus',
    key: '&',
    steps: [OVAL('conic or circle')],
    build: { kind: 'focus' },
    help: 'Pick a conic to find all its finite foci. A parabola has one and a circle gives its center. Existing defining foci are selected together.',
  },
  anyOrder(
    call(
      'arc_midpoint',
      'Arc midpoint',
      '|',
      'arc_midpoint',
      'point',
      [
        C('circular arc or circle'),
        P('first endpoint on the circle'),
        P('second endpoint on the circle'),
      ],
      'Pick a circular arc to bisect it, or a circle and two endpoints for the shorter arc. For a major arc or semicircle, draw the desired arc with Arc (3 points) first.',
    ),
  ),
];
