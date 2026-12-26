# Testing the hypotheses in contest lessons

These notes give away parts of the arguments. Use a **Problem** link
for students. Open the **Lesson** on the coach’s screen to decide when
to challenge an assumption. In each case the Write-up retains the
question as it appeared in the archive.

## IGO 2023 Advanced P5

[Problem](https://youseng.github.io/geomira/#examples/igo-2023-a5)
· [Lesson](https://youseng.github.io/geomira/#examples/walk-igo-2023-a5)

**Ask what locates P.** The angle bisector theorem gives PB/PC = DB/DC.
When AB = AC, the perpendicular bisector of BC may already be the line
KD. The ratio then leaves many choices of P. Keep P, D, K in that
order so that the ray PK points into angle BPC.

Take A = (0, 6), B = (−2√3, 0), C = (2√3, 0). Then D = (0, 0),
O = (0, 2), M = (√3, 3) and N = (−√3, 3).

1. The circles BOC and DMN have respective centres (0, −2), (0, 2)
   and radii 4 and 2. Subtract the circle equations to find
   R = (−√15/2, 3/2) and T = (√15/2, 3/2).
2. Hence F = (−√15, 3), E = (√15, 3) and BR meets CT at
   K = (0, 6/(4 − √5)). Take P = (0, −3). The ray PK passes
   through the midpoint D of the base of isosceles triangle BPC.
3. The circle ART has centre (0, 10/3) and radius 8/3. The circle
   PEF has centre (0, 5/4) and radius 17/4. The distance 25/12
   between centres exceeds the radius difference 19/12 and is below
   their sum 83/12. The circles meet twice.

The lesson proves tangency for AB ≠ AC before testing the symmetric
case. The calculation above gives a counterexample to the unrestricted
claim.

## IGO 2021 Advanced P2

[Problem](https://youseng.github.io/geomira/#examples/igo-2021-a2)
· [Lesson](https://youseng.github.io/geomira/#examples/walk-igo-2021-a2)

**Ask whether the first two lines meet.** Put C = (0, 0), A = (3, 0),
D = (5, 0) and B = (3, 4). The first circle has centre (3/2, 2)
and radius 5/2. The second has centre (4, 2) and radius √5.

The tangent at A to the second circle meets the first again at
E = (−1, 2). Take F = (6, 3) on the second circle. The values
of 2x + y at A and F are 6 and 15, on opposite sides of 10.
The acute angles AFC and ABC have tangents 1/3 and 3/4.
The double-angle formula gives the required equality.

Now CE, BD and the tangent at F have equations 2x + y = 0, 10 and
15 respectively. They are distinct parallels. The lesson shows why
concurrence follows if the lines meet, and how to detect the parallel
case in the same argument.

## EGMO 2020 P3

[Problem](https://youseng.github.io/geomira/#examples/egmo-2020-p3)
· [Lesson](https://youseng.github.io/geomira/#examples/walk-egmo-2020-p3)

**Ask which bisector a signed distance selects.** The internal bisector
line of a convex angle is determined by equality of the two signed
distances, each taken positive on the inside of the corresponding side.
The equality persists on the extension behind the vertex.

Let s = √3. In the following convex hexagon the angles alternate between
90° and 150°. The first three bisectors at A, C, E meet at the origin.

| Vertex | x         | y         |
| ------ | --------- | --------- |
| A      | −1/2      | s/2       |
| B      | 1 − s     | 0         |
| C      | −1/2      | −s/2      |
| D      | (s − 3)/4 | (s − 5)/4 |
| E      | 1/2       | 0         |
| F      | (s − 3)/4 | (5 − s)/4 |

The internal bisector at D has slope −s. Together with its reflection
at F it cuts the x-axis at x = −(3 + s)/6, strictly to the left of B.
The internal bisector ray from B points right. The full lines concur,
but the rays miss one another.

## USA TST 2026 P5

[Problem](https://youseng.github.io/geomira/#examples/usatst-2026-p5)
· [Lesson](https://youseng.github.io/geomira/#examples/walk-usatst-2026-p5)

**Ask what equality of powers means for coincident circles.** Write
s = √6. Take B = (−1, 0), C = (1, 0) and A = (2s/5, s/5).
The triangle is acute and scalene. The centres of ABM and ACM are
(−1/2, 1 + s/2) and (1/2, −1 + s/2) respectively.

Their external centre of homothety is T = (s/3, −s/6). Check that
the radii to B and C are perpendicular to TB and TC respectively.
The two common external tangents therefore meet BC at B and C.
The circumcentre of ABC is (0, s/12). Its squared distances to T
and B both equal 25/24. Thus the two circles ω and Γ coincide.

Equality of powers holds throughout the plane in this case. For
distinct circles the equal-power locus is the usual radical axis.
