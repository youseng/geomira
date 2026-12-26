# IGO classroom notes

These notes contain spoilers. Use [Contest Problems](https://youseng.github.io/geomira/#examples/igo)
to share only the questions. [Lessons](https://youseng.github.io/geomira/#examples/lesson-igo)
has one guided sequence for each of the 148 archive entries. The
[paper table](examples-source.md#iranian-geometry-olympiad) records wording,
translations and diagrams. The [references](lesson-references.md#igo-elementary-and-intermediate)
list resources for preparing the lessons.

## Plan a discussion

| Classroom aim             | First question                                                                                                                            | Follow-up                                                                                              |
| ------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------ |
| Read a supplied diagram   | In the [Isfahan panel](https://youseng.github.io/geomira/#examples/walk-igo-2025-e1), which polygon angles are already known?             | Keep only the neighbours of the marked hexagon. Ask which vertex equation gives new information.       |
| Choose an auxiliary point | In [2018 E3](https://youseng.github.io/geomira/#examples/walk-igo-2018-e3), how could a side of length 1 + √3 use the given midpoint?     | Split it after one unit. Let students look for the second isosceles triangle before showing its ticks. |
| Transfer a method         | In [2019 E2](https://youseng.github.io/geomira/#examples/walk-igo-2019-e2), what converts equal areas into equal slopes?                  | Try the reverse. Which equality of products follows from a common line of midpoints?                   |
| Prove a strict inequality | In [2020 E3](https://youseng.github.io/geomira/#examples/walk-igo-2020-e3), can the unfolded path really be straight?                     | If both joints were on the diameter, identify the pair of original sides that would overlap.           |
| Change representations    | In [2019 I3](https://youseng.github.io/geomira/#examples/walk-igo-2019-i3), where does the centre of a circle project onto a chord?       | Start with one tangent, then ask which vector can be added without changing that projection.           |
| Check sufficiency         | In [2019 I2](https://youseng.github.io/geomira/#examples/walk-igo-2019-i2), where could a largest angle occur in a concave quadrilateral? | Once the class gets a rectangle, ask whether it must be a square.                                      |

## Positions worth testing

Try these positions after the main discussion. Each Write-up keeps the
original wording. The coordinates may differ from the starting file.
A numerical claim checks one position. It cannot establish the general result.

### 2015 Intermediate P1 · Which angle is meant?

The [paper](https://youseng.github.io/geomira/#examples/igo-2015-i1) says
“in the figure below”. Reflect P across QA to R. In the indicated arrangement,
B lies across QA from P, on the same side of PA as Q. Ask the class to place QR
inside the smaller angle AQB before subtracting ordinary angle measures.
The [lesson](https://youseng.github.io/geomira/#examples/walk-igo-2015-i1)
returns to that order at the end.

### 2018 Elementary P2 · Does the area argument need a tidy dissection?

In the [nested hexagons](https://youseng.github.io/geomira/#examples/walk-igo-2018-e2),
the two triangles on each inner edge have the same altitude. Ask students
to justify cancellation even if the strips in their drawing overlap. Using
signed determinants, parallelism gives
[A₁,B₂] − [B₁,A₂] = [A₁,B₁] + [A₂,B₂]. The second strip contributes the
negative of [A₂,B₂] + [A₃,B₃]. Each endpoint cancels. Simplicity lets us
take absolute values at the end.

### 2019 Elementary P1 · Exactly six or at most six?

In the [billiard lesson](https://youseng.github.io/geomira/#examples/walk-igo-2019-e1)
a hole ends the path. Hitting the corner adds no reflection. In a reflected
grid of 8 by 5 rectangles, count the horizontal and vertical grid lines
crossed strictly before the first corner.

| Shot            | Reflections | By six | Exactly six |
| --------------- | ----------: | ------ | ----------- |
| A upward        |           9 | No     | No          |
| A downward      |           1 | Yes    | No          |
| B left or right |           5 | Yes    | No          |
| C upward        |           6 | Yes    | Yes         |
| C downward      |           4 | Yes    | No          |

### 2019 Elementary P4 · Can the quadrilateral be concave?

The [angle comparison](https://youseng.github.io/geomira/#examples/walk-igo-2019-e4)
uses the pictured convex order. If AB = 5 and AD = 1 with the same two
60° angles, AC = √31 − 5. With A at the origin and AB horizontal,
AE = AC/(1 − AC) is less than 5. Now E lies between A and B. Reversing
the ray EB replaces the required angle by its supplement.

### 2020 Elementary P4 · What if two constructed points coincide?

In the [parallel slices](https://youseng.github.io/geomira/#examples/walk-igo-2020-e4)
put P at the centroid. E and F are midpoints and EF is parallel to BC.
Both M and N become the midpoint of EF. Their line is undefined, though
the line joining P to the midpoint of BC still supplies the limiting line.

### 2020 Intermediate P4 · Which side of a chord contains the centre?

Before showing the [projection argument](https://youseng.github.io/geomira/#examples/walk-igo-2020-i4),
mark the signed distances from J to AB and AC, positive towards C and B
respectively. In the picture both are positive. If “same order” just matches
the vertices, the stated side conditions on X and Y alone do not force
these signs for J.

For an independent check take A = (0,0), B = (1,0), C = (12/5,9/5),
F = (1/2,0), E = C/18. Both secant products at A equal 1/2. The centre
J = (3/4,59/36) has signed height −31/36 above AC. The prescribed triangles
and sides give X = (3/4,31/204), Y = (1231/180,−3499/540). With
H = (12/5,−28/15) the determinant of X−H and Y−H is −1457/1080.
This is a counterexample to that reading. Ask which sign changes in the
height comparison. Keeping J inside angle BAC recovers the diagram case.

### 2022 Intermediate P2 · Must different letters be distinct?

For the [two equal circles](https://youseng.github.io/geomira/#examples/walk-igo-2022-i2),
take centres (−1,0) and (1,0), radius √5, E = (0,2), X = (0,−2).
Set C = (√5−1,0) and D = (1−√5,0). The parallels give A = D and B = C.
The other intersections are P = (−1−√5,0) and Q = (1+√5,0). Now A,B,P,Q
are four distinct collinear points. The usual distinct-letter convention
excludes this position. Ask what a circle construction does here.

### 2023 Intermediate P4 · Can the three lines be parallel?

In the [two parallelograms](https://youseng.github.io/geomira/#examples/walk-igo-2023-i4),
put A = (−24,−7), B = (−20,−15), C = (20,−15), P = (0,25) on the circle
of radius 25 about the origin. The construction gives H = (−24,−37),
Q = (0,−5), S = (−44,3), T = (−12,−6), R = (−55/4,−5/2).
Both parallelograms are nondegenerate. AB, SH and TR all have slope −2
with distinct intercepts −55, −85 and −30. Ask students to state both
outcomes before using a finite intersection.
