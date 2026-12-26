# Coach checks for four Shortlist diagrams

These are exercises in reading hypotheses. Use them after the class has
worked through the configuration in the official diagram. The coordinates
below test specific interpretations of the English statements. They do
not change the text in the [problem archive](examples-source.md).

## ISL 2008 G2

[Paper and figure, PDF page 32](https://www.imo-official.org/assets/documents/problems/2008/IMO2008SL.pdf#page=32)
· [Lesson](https://youseng.github.io/geomira/#examples/walk-isl-2008-g2)

Ask which circle membership becomes automatic if I and K coincide.
The text places K off AB. It allows K on CD.

- Take A = (0, 0), B = (2, 0), C = (1, 1), D = (0, 1),
  E = (2/3, 4/3) and F = (0, 2/3). E is beyond C, F is internal to
  AD and the two acute angles have tangent 1/2. Intersecting EF with
  AB and CD gives J = (−2/3, 0) and I = K = (1/3, 1). Thus I belongs
  to (ABK), whereas K is strictly between C and D and misses (CDJ).
- To isolate a different issue, take A = (11, 0), B = (0, 22),
  C = (0, 2), D = (1, 0), E = (0, −3) and F = (6, 0).
  The two acute angles have tangent 3/11. E and B are on opposite
  sides of AD. Now I = (2, −2), J = (10, 2) and K = (3, −3/2).
  Substitution puts C, D, J and K on the circle
  2x² + 2y² − 20x − 13y + 18 = 0. But J lies between A and B and
  outside segment IK. The directed products JA · JB and JI · JK have
  opposite signs, ruling out I on (ABK).

The lesson checks the same-side argument with distinct points before
examining both exceptions.

## ISL 2009 G8

[Paper and figure, PDF page 67](https://www.imo-official.org/assets/documents/problems/2009/IMO2009SL.pdf#page=67)
· [Lesson](https://youseng.github.io/geomira/#examples/walk-isl-2009-g8)

Does N have to follow M on ray AM? In the pictured case the three
points are ordered A, M, N. The problem specifies a line. Changing
the order changes which bisectors lie on the same line.

Use the horizontal axis for g, A = (0, 0), B = (20, −21) and
M = (20, 0). Both configurations have an incircle with centre (10, 4)
and radius 10. The first incentre is (14, −6).

- With C = (20, 9) and D = (0, 24) we get N = (32, 0).
  The other incentres are (23, 3) and (8, 8). The orthocentre is (16, 0).
- With C = (20, 24) and D = (0, 9) we get N = (−12, 0).
  The inward signed distances to AB, BC, CD and DA are
  (21x + 20y)/29, 20 − x, (3x − 4y + 36)/5 and x.
  Each gives 10 at (10, 4). The other incentres are (12, 8) and (−3, 3).
  Two altitudes have equations 3x + y = 36 and −x + 7y = 24.
  Their intersection (114/11, 54/11) is off g.

## ISL 2024 G3

[Paper, PDF page 9](https://www.imo-official.org/assets/documents/problems/2024/IMO2024SL.pdf#page=9)
· [Figure, PDF page 70](https://www.imo-official.org/assets/documents/problems/2024/IMO2024SL.pdf#page=70)
· [Lesson](https://youseng.github.io/geomira/#examples/walk-isl-2024-g3)

The figure puts E, Q, P, C in order. If angles are ordinary unsigned
angles and P may be anywhere on line EC, try the other ray from D.

Take A = (−1, 0), B = (1, 0), M = (0, 0), C = (4, 4), D = (0, 7)
and E = (−4, 4). Circle CME has centre (0, 4), radius 4 and tangent
AB at M. The equations x² + y² ± x − 7y = 0 give the two other
circles through D. Take P = (351/44, 4) beyond C and Q = (−9/4, 4).
All three specified angles are acute with tangent 7/24.

We have K = (−7/8, 7/8) and L = (7/8, 7/8). Line LQ meets MD at
(0, 7/4). Joining this point to K gives slope 1, reaching EC at
(9/4, 4). This is the interior choice of P. It differs from the
exterior choice above.

## ISL 2024 G6

[Paper, PDF page 9](https://www.imo-official.org/assets/documents/problems/2024/IMO2024SL.pdf#page=9)
· [Figure, PDF page 80](https://www.imo-official.org/assets/documents/problems/2024/IMO2024SL.pdf#page=80)
· [Lesson](https://youseng.github.io/geomira/#examples/walk-isl-2024-g6)

In the figure U and V flank segment BC. What happens if TX and TY
are full lines, so one tangent may meet BC on its backward extension?

Take A = (−3, 7), B = (−4, 0), C = (4, 0). The circumcircle has
centre O = (0, 3) and radius 5. The triangle is acute, AB/AC = 5/7,
and the internal and external bisectors meet BC at (−2/3, 0) and
L = (−24, 0). Choose T = (−49/30, 116/15). This point lies above BC
and OT² = 25 + 65/900. The dot product of vectors OL and OT is 25,
so L lies on the chord of contact XY.

The distance from O to a tangent of slope s through T gives
(142 + 49s)² = 22500(1 + s²). Hence 20099s² − 13916s + 2336 = 0.
Both roots are positive and sum to less than 1. Both lines meet BC at
x = −49/30 − 116/(15s) < −4. The perpendicular projection of the
T-excentre lies between these two cuts. Below BC the internal bisector
has x > −2/3, so it cannot contain this excentre.
