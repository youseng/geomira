# Coaching the Malaysian contests

Start with [Malaysia contests](https://youseng.github.io/geomira/#examples/malaysia)
to give students the original questions. Use [the lessons](https://youseng.github.io/geomira/#examples/lesson-malaysia)
for the guided diagrams. The [source table](examples-source.md#malaysia-contests)
lists the papers and the omitted questions. This page discusses solutions.

## Four classroom activities

- **A converse in two directions.** In [JOM 2023 P3](https://youseng.github.io/geomira/#examples/walk-jom-2023-p3),
  ask which two angles at J and K might force a reflection. Start off-centre,
  then compare with the midpoint. Use the supporting lines even when K
  lies beyond A. For the converse, ask students to construct a candidate
  and then identify it with O. At an endpoint M can coincide with O, so
  treating repeated points as automatically collinear would spoil the converse.
- **A fixed point that disappears.** Pause [Camp 2024 P2](https://youseng.github.io/geomira/#examples/walk-mapmo-2024-p2)
  when a denominator tends to zero. Before showing the second diagram,
  ask the group to predict what happens to the chords. For B and C at
  (0, ±1) and O at (−u, 0), the fixed point is (−2u/(1−u²), 0).
  At u = 1 the chords are parallel at different heights. This is the
  exceptional value k = √2.
- **Two uses of an angle bisector.** In [IMO TST 2026 P2](https://youseng.github.io/geomira/#examples/walk-mytst-2026-p2),
  assign one group the powers at M and N and another the image of BC
  under inversion at J. Have each group explain why 2/JI = 1/JA + 1/JH,
  where H is the intersection of AJ and BC. The first group needs a
  midpoint identity and the second needs a reflection.
- **Two pairings of four points.** In [IMO TST 2026 P12](https://youseng.github.io/geomira/#examples/walk-mytst-2026-p12),
  have students choose partners for each of the two triangles before showing D.
  After the quarter-turn, ask which centres must lie on the perpendicular
  bisector of BC. The angle slider shows a whole family for the displayed
  triangle. Use the sign of the product of the two roots to handle
  arbitrary acute triangles, including the isosceles case. Omit the two
  bisector directions even if one of them is horizontal.

## Check the printed hypotheses

### Squad Selection 2025 P2

The [second drawing](https://youseng.github.io/geomira/#examples/walk-msst-2025-p2)
uses A = (30, 45), B = (−15, 0), C = (15, 0), M = (0, 0),
D = (0, 5) and E = (−6, −3). The dot product of AC and CD is zero.
The vectors BE and CD are parallel, and E is on AD. Angle ABC is 45°,
while angle BEM is 135°. The second angle is obtuse because EB · EM = −45.

Ask students which step controls the signs of the dot products. The angle
between two lines alone does not determine the angle of two rays.
The two angles can be equal or supplementary. The first position illustrates
equality. The original question remains as printed.

### Camp 2023 P3

In [the diameter-circle argument](https://youseng.github.io/geomira/#examples/walk-mapmo-2023-p3)
membership of Z in the circle is useful even when an angle is undefined.
Let b = 1 + √13 and take A = (0, 0), B = (b, 0), C = (3, 3√3).
Then AB < AC and the constructions give H = (3, (b−3)/√3),
X = (3, √3) and Y = (−b/2, √3 b/2).
Four times the power of M in (BHX) is 12 + 2b − b² = 0.
The second circle also contains M, so Z = M. The usual right-angle
conclusion needs Z distinct from M.

### IMO TST 2025 P8 and P12

In [P8](https://youseng.github.io/geomira/#examples/walk-mytst-2025-p8),
try putting P at an incircle contact. The circle through the corresponding
vertex tangent to that side cannot also pass through this other point of
the same side. Use a position where the three circles exist.

In [P12](https://youseng.github.io/geomira/#examples/walk-mytst-2025-p12),
check equal radii before invoking an incircle. X and Y are then at the same
height, and one tangent from each is the same segment XY. There are only
three supporting lines. The common circle in part a still exists, but a
nondegenerate quadrilateral in part b requires unequal radii.

For unequal radii u and v the shared perpendicular distance is r = uv/(u+v).
Each original tangent segment extends 2r past its point of contact with
the incircle. Write w = (u+v)/√(uv). The two other corners require
extensions r(w−2)/(w−1) and r(w+2)/(w+1). Both are positive and less
than 2r. This checks that the four segments themselves enclose the circle.
