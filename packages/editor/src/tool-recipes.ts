/**
 * Recipes (ADR-0089): constructions a solver names that are not tools of their own, each as
 * the tools that build it, for tool search. Only definitions and statements of standard
 * textbook facts, listed in STATUS for the maintainer's review; each step names a tool of the
 * table, and choosing a recipe chooses its first step's tool.
 */
import type { ToolId } from './tool-state';

export interface RecipeStep {
  readonly tool: ToolId;
  /** What to pick with the tool, in words ("B and C: their midpoint M"). */
  readonly picks: string;
}

export interface Recipe {
  readonly id: string;
  readonly title: string;
  readonly aliases: readonly string[];
  /** The definition the steps follow, one sentence. */
  readonly summary: string;
  readonly steps: readonly RecipeStep[];
}

export const RECIPES: readonly Recipe[] = Object.freeze([
  {
    id: 'median',
    title: 'Median',
    aliases: ['median of a triangle'],
    summary: 'The median from A of triangle ABC is the segment from A to the midpoint M of BC.',
    steps: [
      { tool: 'midpoint', picks: 'B and C: their midpoint M' },
      { tool: 'segment', picks: 'A and M' },
    ],
  },
  {
    id: 'altitude',
    title: 'Altitude',
    aliases: ['height of a triangle'],
    summary: 'The altitude from A of triangle ABC is the perpendicular from A to line BC.',
    steps: [
      { tool: 'perpendicular', picks: 'A and line BC' },
      { tool: 'foot', picks: 'A and line BC: the foot of the altitude' },
    ],
  },
  {
    id: 'euler_line',
    title: 'Euler line',
    aliases: [],
    summary:
      'The Euler line of triangle ABC is the line through its circumcenter O and orthocenter H.',
    steps: [
      { tool: 'circumcenter', picks: 'A, B, C: O' },
      { tool: 'orthocenter', picks: 'A, B, C: H' },
      { tool: 'line', picks: 'O and H' },
    ],
  },
  {
    id: 'antipode',
    title: 'Antipode',
    aliases: ['antipodal point', 'diametrically opposite point'],
    summary: 'The antipode of a point A on a circle with center O is the reflection of A in O.',
    steps: [{ tool: 'reflect', picks: 'A, then the center O as the mirror' }],
  },
  {
    id: 'arc_midpoint',
    title: 'Both arc midpoints',
    aliases: ['midpoint of arc', 'midpoint of an arc', 'midpoint of the arc'],
    summary: 'The perpendicular bisector of chord AB meets the circle at the two arc midpoints.',
    steps: [
      { tool: 'perp_bisector', picks: 'pick the endpoints A and B on the circle' },
      {
        tool: 'intersection',
        picks: 'pick the bisector and the circle, then use the point on the desired arc',
      },
    ],
  },
  {
    id: 'midline',
    title: 'Midline',
    aliases: ['midsegment', 'midparallel'],
    summary: 'The midline of triangle ABC opposite A joins the midpoints of AB and AC.',
    steps: [
      { tool: 'midpoint', picks: 'A and B' },
      { tool: 'midpoint', picks: 'A and C' },
      { tool: 'segment', picks: 'the two midpoints' },
    ],
  },
  {
    id: 'medial_triangle',
    title: 'Medial triangle',
    aliases: [],
    summary: 'The medial triangle of ABC has the midpoints of BC, CA and AB as vertices.',
    steps: [
      { tool: 'midpoint', picks: 'each side in turn: B and C, C and A, A and B' },
      { tool: 'polygon', picks: 'the three midpoints' },
    ],
  },
  {
    id: 'orthic_triangle',
    title: 'Orthic triangle',
    aliases: ['feet of the altitudes'],
    summary: 'The orthic triangle of ABC has the feet of its three altitudes as vertices.',
    steps: [
      { tool: 'foot', picks: 'each vertex and the opposite side line in turn' },
      { tool: 'polygon', picks: 'the three feet' },
    ],
  },
  {
    id: 'simson_line',
    title: 'Simson line',
    aliases: ['Wallace line', 'pedal line'],
    summary:
      'For P on the circumcircle of ABC, the feet of P on lines BC, CA and AB lie on one line, the Simson line.',
    steps: [
      { tool: 'foot', picks: 'P and each side line in turn' },
      { tool: 'line', picks: 'two of the three feet' },
    ],
  },
  {
    id: 'miquel_point',
    title: 'Miquel point',
    aliases: ['Miquel theorem', 'Miquel circles'],
    summary:
      'For D, E, F on lines BC, CA, AB, the circles AEF, BFD and CDE pass through one point, the Miquel point.',
    steps: [
      { tool: 'circle3', picks: 'A, E, F' },
      { tool: 'circle3', picks: 'B, F, D' },
      { tool: 'second_intersection', picks: 'the two circles, then F' },
    ],
  },
]);
