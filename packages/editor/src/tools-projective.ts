/**
 * The Projective group's tools (ADR-0086): harmonic conjugates of three collinear points or
 * three concurrent lines, the projective map of four points to four points, the map sending a
 * line to infinity, the cross ratio of four points or of a pencil of four lines, and the line
 * at infinity. Points at infinity and the line at infinity are not drawn: the steps that take
 * them (PP, PL) also take them from the objects panel. Every letter is taken by a tool, so the
 * keys are the symbols ! @ # $ % ^ ~ (as typed: the shifted digits on a US layout).
 */
import { call, described, PL, PP, shown, type ToolUI } from './tool-ui';

const FOUR = ['A', 'B', 'C', 'D'] as const;

export const PROJECTIVE_TOOLS: readonly ToolUI[] = [
  described(
    call(
      'harmonic_point',
      'Harmonic conjugate (points)',
      '!',
      'harmonic_conjugate',
      'point',
      [PP('first point A'), PP('second point B'), PP('point C on line AB')],
      'The harmonic conjugate D of C with respect to A and B: (A, B; C, D) = −1. C may be a point at infinity (then D is the midpoint).',
    ),
    { prefix: 'H', picks: 'all' },
  ),
  described(
    call(
      'harmonic_line',
      'Harmonic conjugate (lines)',
      '@',
      'harmonic_conjugate',
      'line',
      [PL('first line a'), PL('second line b'), PL('third line c, through the meeting point')],
      'The harmonic conjugate d of c with respect to a and b, three concurrent (or parallel) lines; c may be the line at infinity.',
    ),
    { prefix: 'h', picks: 'all' },
  ),
  {
    ...described(
      call(
        'projective_map',
        'Projective map (4 → 4 points)',
        '#',
        'projective',
        'transform',
        [
          ...FOUR.map((n, i) => PP(`source point ${n} (${String(i + 1)} of 4)`)),
          ...FOUR.map((n) => PP(`image of ${n} (a source point may be its own image)`)),
        ],
        'The projective map taking A, B, C, D to A′, B′, C′, D′: pick the four source points, then their four images in the same order (no three of either four collinear). Apply it with Apply transformation.',
      ),
      { prefix: 'proj', picks: 'all' },
    ),
    repeats: true,
  },
  described(
    call(
      'send_to_infinity',
      'Send line to infinity',
      '$',
      'send_to_infinity',
      'transform',
      [PL('the line to send to infinity')],
      'The projective map sending a line to the line at infinity (fixing the perpendicular through the origin’s foot). Apply it with Apply transformation.',
    ),
    { prefix: 'inf', picks: 'all' },
  ),
  shown(
    described(
      call(
        'cross_ratio',
        'Cross ratio (points)',
        '%',
        'cross_ratio',
        'number',
        [PP('A'), PP('B'), PP('C'), PP('D')],
        '(A, B; C, D) = ((a − c)(b − d)) / ((a − d)(b − c)) of four distinct collinear or concyclic points, in the order picked (a point at infinity by the limit). Other points: undefined.',
      ),
      { prefix: 'cr', picks: 'all' },
    ),
  ),
  shown(
    described(
      call(
        'cross_ratio_lines',
        'Cross ratio (lines)',
        '^',
        'cross_ratio',
        'number',
        [PL('a'), PL('b'), PL('c'), PL('d')],
        'The cross ratio (a, b; c, d) of four distinct concurrent (or parallel) lines, in the order picked: that of their points on any transversal.',
      ),
      { prefix: 'cr', picks: 'all' },
    ),
  ),
  described(
    call(
      'line_at_infinity',
      'Line at infinity',
      '~',
      'line_at_infinity',
      'line',
      [],
      'The line at infinity (not drawn: it is in the objects panel). Join two points at infinity with Line, or intersect it with a line or a conic.',
    ),
    { prefix: 'l', picks: 'all', fixed: 'l_inf' },
  ),
];
