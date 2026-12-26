# Teacher notes for China, Vietnam and Iran

These checks can give away a solution. For the class, choose **Problem**
from the [lesson preview](https://youseng.github.io/geomira/#examples/lesson)
and share the paper link. Keep this page for preparation. The [references](lesson-references.md#china-vietnam-and-iran)
identify related discussions and the [source tables](examples-source.md#national-contests-and-selection-tests)
identify the papers and translations.

For an exercise in reading a statement, do the general case first.
Then try a symmetric position, move a point to an endpoint or reverse
a ray. Ask students to distinguish a construction that ceases to exist
from a well-defined picture where the conclusion fails. Coordinates below
are independent of zoom and may use a different scale from the lesson.

## CMO

### [2027 P10](https://youseng.github.io/geomira/#examples/walk-cmo-2027-p10) · What does “again” mean?

The tie-break was held in November 2026. With distinct second intersections,
one point always works and two are possible. To see how a candidate can
be lost, take A = (0,0), B = (9,0), C = (10,4√14). The side lengths are
9, 15 and 18. We have O = (9/2,117/(4√14)), I = (6,6√14/7),
and the tangent at A meets BC at S = (26/3,−4√14/3).

Measure signed distance t from O towards I, write d = OI and let R and r
be the circumradius and inradius. Off the three side lines, preserving the
three tangencies gives

$$
dt^2-(d^2+R^2-r^2)t+dR^2=0.
$$

One root lies in (0,R) and the other beyond R. In this example
S − O = (25/9)(I − O). Substitution gives the exterior root, but AS
has no second distinct intersection. The lesson also shows a triangle
where neither root is lost. If tangency counts twice, the three intersections
of vertex tangents with opposite sides also qualify, with a possible overlap
with the exterior root. That convention gives four or five points.

### [2016 P2](https://youseng.github.io/geomira/#examples/walk-cmo-2016-p2) · Order on the extensions

Use the extensions of AB, DC, AD and BC in the directions named, as in
the [problem discussion](https://artofproblemsolving.com/community/c6h1174705p5660092).
Then B lies between A and E, D between A and F, C between D and E and
between B and F. Ask students to check these orders before subtracting
the tangent lengths on EF. They determine which incircles touch EF from
the same side.

## China TST

### [2024 P2](https://youseng.github.io/geomira/#examples/walk-chinatst-2024-p2) · apexes of the isosceles triangles

The intended equalities marked in the diagram are AC₁ = BC₁ and CB₁ = AB₁. If the adjective “isosceles” is allowed to refer to different apexes, the conclusion can fail even in a strictly acute triangle with A > B > C. Use complex coordinates A = 0, B = 1, C = (16+72i)/55 and C₁ = (32−40i)/41. The direct similarity z ↦ C(1−z) gives B₁ = (−2736+1288i)/2255, so BC₁ = AB = 1 and AB₁ = AC. The squared side lengths, multiplied by 3025, are 6705, 5440, 3025 in descending order. They give the required acute angles. The intersection T = (112+24i)/205 lies on both lines, as the ratios (T−1)/(B₁−1) and (T−C)/(C₁−C) are real. Direct multiplication gives Re[T·conj(T−C)] = 0. All six points are distinct. The ordinary reading of the marked equalities avoids this case.

### [2024 P8](https://youseng.github.io/geomira/#examples/walk-chinatst-2024-p8) · minor arc and major arc

The minor-arc reading gives 45°. So does requiring CY to be a segment through F. If the arc can be major and CY means the supporting line, the other branch 135° is realized. Take C = (0,0), A = (3,0), B = (−9/√2,9/√2). Form the remaining points exactly as stated, taking the extended line CY through C to meet AB at F. With a,b,c the opposite side lengths and r = (√5−1)/2, ordinary homogeneous barycentric weights of P are (a²,rb²,−r²c²). The parallel to BO reaches AC at R with weights (a²+r(b²−c²),0,r³c²) of the same sum. Here a²=81, b²=9, c²=90+27√2, so the first weight of R is strictly positive. Q=(1−r)P+rR has zero third weight and lies on AB. Since PQ/PR=r and r²=1−r the given length condition follows exactly. Numerically Q=(2.4709,0.3596), R=(0.5857,0), P=(5.5213,0.9414) after constructing to scale. The last figure of the lesson contains this independent major-arc case.

### [2023 P15](https://youseng.github.io/geomira/#examples/walk-chinatst-2023-p15) · a bound attained

In a symmetric trapezoid take A=(−5,19), B=(−10,0), C=(10,0), D=(5,19). There are exactly three balanced points, all on the vertical axis, of heights (193−√1149)/19, (193+√1149)/19, and 336/19. The first two are in the sector facing the longer base and have t²−(386/19)t+100 = 0, 0<t<38/3. The third is in the sector facing the shorter base, at distance t=25/19 from that base and satisfying t²−(386/19)t+25=0, 0<t<19/3. The walkthrough's last figure is a scaled translate.

### [2019 P7](https://youseng.github.io/geomira/#examples/walk-chinatst-2019-p7) · midpoint of the minor arc

Write O = (0,0), B = (c,s), C = (c,−s) on the unit circle, c,s > 0 and P = (x,y). The two tangent intersections have abscissae d = (sx+cy)/(s+y) and e = (sx−cy)/(s−y). Both M and N satisfy cY = y(2c−X) and have respective abscissae d and e. At P = (1,0) the two equal P, so MN is undefined there. Its limit is the horizontal line through the fixed point (2c,0).

### [2019 P11](https://youseng.github.io/geomira/#examples/walk-chinatst-2019-p11) · distinct parallel lines

Let B = −1, C = 1, M = 0, A = iy with y > 1 and y+1/y = 1+√5. Take P = i(y−1/y)/2. This is strictly inside, and (A−P)/(C−P) = (B−P)/(A−P) verifies the two angles. With α = ∠BAC, DE = 2 cos α = 2(y²−1)/(y²+1), so MP·DE = (y−1/y)²/(y+1/y) = 2. If XM may coincide with AP, every X = ih with h > 1 outside the unit circle satisfies the ratio and supplies a different angle at X. Distinct parallels exclude the ambiguity.

### [2019 P17](https://youseng.github.io/geomira/#examples/walk-chinatst-2019-p17) · ordering the equal distances, allowing coincidence

Use A = 4i, B = −3, C = 3, O = 7i/8, radius 25/8, I = 3i/2, J = −6i. Along BA take E = (−6+12i)/5 towards A and F = (−24−12i)/5 away. For the two similarity orientations write Q = J+(F−J)λ with λ = (P−I)/(E−I) or its conjugate. Equal chords require Q = −conj(P) or Q = O+(P−O)(C−O)/(B−O). Equating the real and imaginary parts gives four nonsingular 2 × 2 systems (first direct then reverse, reflection first in each pair). Their powers |P−O|²−625/64 are 0, −10000/1649, −3600/481, −121616/15625. Only P = Q = 4i lies on the circle. After swapping E and F the respective powers are 100, 138750/31417, −3600/2081, 2276518/15625. Thus the order really matters, and distinct P,Q cannot always be demanded. The walkthrough takes signed BE = AB cos B along BA and BF opposite.

### [2018 P21](https://youseng.github.io/geomira/#examples/walk-chinatst-2018-p21) · centres may coincide

In a right isosceles configuration A = (0,1), B = (−1,0), C = (1,0), D = (−1/2,0), the parallelogram AEDF is a rectangle, so the second circle has diameter AD. Directly E = (1/4,3/4), F = (−3/4,1/4), G = (−4/5,3/5), K = D, L = A, M = (−3/4,3/4). Both P and Q are the centre (−1/4,1/2) of the second circle. All labels A,G,P,Q belong to a circle, although P and Q need not be distinct.

### [2017 P14](https://youseng.github.io/geomira/#examples/walk-chinatst-2017-p14) · the common chord line

Take B = (0,0), C = (1,0), A = (1/10,1/10), D = (3/5,1/10). With B as origin the required feet are P = (1/10,0), Y = (3/5,0), Q = (7/37)D on BD, X = A+(45/82)(C−A) on AC, Z = (7/2)A beyond A and R = C+(37/17)(D−C) beyond D. The bases are parallel but not centred, so the trapezoid is noncyclic. The orthocentre H = (0,7/10) gives M = (0,7/20). Circle PQR has centre (−1/15,2/15), and XYZ has centre (11/60,−1/30). Their intersections are N = (−7/30,0), V = (−1/130,22/65). The common power at M is 7/1200 > 0. Thus the common chord’s supporting line bisects BH. If the actual segment is required to contain M, the assertion fails.

### [2016 P7](https://youseng.github.io/geomira/#examples/walk-chinatst-2016-p7) · When does the first circle exist?

Place P on the A-altitude. Its reflection D in BC and the far end L of
the chord AP now lie on that altitude. At the orthocentre, D = L.
In an equilateral triangle the centre gives all three coincidences at
once. The inversion argument requires the three named circles to exist.

### [2015 P1](https://youseng.github.io/geomira/#examples/walk-chinatst-2015-p1) · Can a side intersection be an endpoint?

E and F are interior to the sides in the given picture. If F = B is
allowed, the second common point P is B itself. Reflection in EF then
fixes P for any such circle. For example take A = (0,3), B = (−3,0),
C = (3,0), E = (3/2,3/2) and F = B. The circle through A, E and F
has centre (−3/4,3/4) and squared radius 45/8. It misses the
circumcentre O = (0,0), whose squared distance from this centre is 9/8.

## Vietnam TST

### [2024 P5](https://youseng.github.io/geomira/#examples/walk-vntst-2024-p5) · Angles at an obtuse vertex

The stated claim holds for directed angles modulo 180°. For ordinary angles it additionally needs A acute. Take A=(0,3), B=(−4,0), C=(36/5,0). Then I=(1/5,7/5), O=(8/5,−33/10), and the intersection on ray EF is M=(−488/325,784/325). The indicated tangents give S=(−63/80,14/5) and T=(8/5,1568/165). Intersect TI with OA to obtain J=(112/395,744/395). The angle between A−S and J−S is 54.8024967°, while that between I−S and T−S is 125.1975033°. This example is the final view. The argument shows that the sign depends only on which side of BC contains the circumcentre relative to A.

### [2023 P3](https://youseng.github.io/geomira/#examples/walk-vntst-2023-p3) · Tangents and MK can be parallel

A common point at infinity is possible. Take A=(−1/2,2), B=(−1,0), C=(1,0), O=(0,13/16), P=(−599/617,1024/617), Q=(599/617,1024/617). All three angles are acute, all sides differ, and P,Q lie on the specified minor arcs, with y<2 and |x|>1/2. With λ=(599/617−1)/(1024/617)=−9/512 the tangency criterion gives 2(13/16−λ)=425/256=1+(13/16)². Consequently both tangents are parallel to MK and there is no ordinary point of concurrence. The lesson includes an explicit parallel figure.

### [2022 P3](https://youseng.github.io/geomira/#examples/walk-vntst-2022-p3)(b) · Three parallel lines

Take I=(0,0), A=(cos 37.5°,sin 37.5°), B=(cos 37.5°,−sin 37.5°), C=−A, D=−B. The common deviation t=15° gives G=(sin 15°/sin 52.5°,0) in the interior, and differs from the excluded 26.25°. With δ=67.5° the feet are E=(−cos δ,−sin δ), F=(−cos δ,sin δ). L=(sin 52.5°/sin 15°,0), J=(2sin δ,0). The circumcentres M=(sin δ,−sin δ) and N=(sin δ,sin δ) follow from cos 2δ+sin 2δ=0. Hence EM and FN are distinct horizontal lines. The centres of (GAB) and (KCD) lie on the horizontal axis by symmetry. There is no ordinary point of concurrence. The lesson includes a scaled version and verifies both parallelisms.

### [2021 P3](https://youseng.github.io/geomira/#examples/walk-vntst-2021-p3)(b) · Nine-point centre on the circumcircle

On the unit circumcircle take complex a=(4+3i)/5, b,c=(6−3i)(1±i√11/3)/10. Their sum is h=2 so N=1 is the nine-point centre and is distinct from the vertices. The three reflected lines are defined. With r=abc≠1, the line reflected in BC has equation z+r z̄=2(1−ar)/(1−a) and the other two cycle the letters. The left side is common and the constants are distinct. Hence the lines are parallel. The final view uses the fivefold dilate and verifies both parallelisms. This is the case of a nine-point centre lying on the triangle’s circumcircle. If the input is equilateral the original perpendicular constructions already fail because reflected pairs coincide.

### [2018 P1](https://youseng.github.io/geomira/#examples/walk-vntst-2018-p1)(b) · Missing intersections

For acute ABC the Euler centre O′ lies inside DEF. Taking P=O′ is allowed by that interior condition, but sends D′ to the midpoint of AH, and cyclically. Then A′=B′=C′=H. Reflecting H across the perpendicular bisectors gives XH∥BC and both analogous parallels. Thus the named M,N,K are undefined. The argument treats the configurations where those intersections exist.

### [2015 P5](https://youseng.github.io/geomira/#examples/walk-vntst-2015-p5)(b) · A different order on AP

The printed hypotheses allow M behind P on AP. For a nondegenerate counterexample take A=(1,8), B=(0,0), C=(16,0), α=135°. Triangle ABC is acute by dot products and ∠BAC≈69.05°. Set P=(648,1656)/305, E=(−896,2944)/289, F=(144,1152)/65 and Q=(933256,53763208)/5729425. P and Q are interior in the required triangles, with positive barycentric coordinates (207/305,1127/4880,441/4880) in the orders ABC and AEF. For all four required angles the dot product of the two rays equals the negative absolute determinant, giving 135° exactly. E and F are the indicated circle intersections.
Reflect Q over EF to obtain D=(−5674264,14886680)/1145885. Then M=(12520,−7912)/2013, N=(−118152,869256)/58255. Side-length-weighted incentres give I=(1.4098190,4.9167316), J=(0.3180309,14.2279517), U=(−2.7330653,12.5372586) for PEM, PFN, DMN respectively. K=(−1.3097889,9.3174626) and H=(3.4829332,11.2649007). The distance from U to HK is 3.5187294. Rounding every coordinate within 0.001 still gives |det(K−H,U−H)|>18. The last view shows the second configuration. The argument in part b covers E,D,M and F,N,D with P,N,M in order and its mirror.

## Iran TST

### [2023 P10](https://youseng.github.io/geomira/#examples/walk-irantst-2023-p10) · How many fixed points?

Inversion at A sends (XYZ) to the circle with diameter KX∗, with K the circumcenter of AB∗C∗. Its two fixed points are K and the projection of K on ℓ. If ℓ ∥ BC the projection is A, hence X,Y,Z are collinear. If ℓ ⟂ BC, the projection is K and only one distinct common point survives.

Take A = (0,0), B = (−1,1), C = (1,1), X = (0,t) on the vertical axis. The two given circle centers are (±t/2,t/2), with the plus sign for B. For t = 1 the contacts Y,Z are (±2/5,6/5). For t = 1/2 they are (±6/17,10/17). Each circle XYZ has diameter from X to D = (0,2). Their centers are a quarter unit apart and their radii are 1/2 and 3/4, so they share only D.

### [2021 P1](https://youseng.github.io/geomira/#examples/walk-irantst-2021-p1) · An external bisector

ND always lies along one angle bisector of the lines NY and NZ. X,Y,Z in order does not force the internal one. Take A = (−61/87,80/87), B = (−1,0), C = (1,0), X = (−3,0), Y = (−3/2,30/11), Z = (3,120/11). Then ABC is acute scalene, AB/AC = XB/XC = 1/2, and Y = X + (Z−X)/4. The circumcenter is (0,11/60) and D = (0,−60/11). Intersecting the two circles gives N = (−9150/3839,12000/3839). The cross products of D−N with Y−N and Z−N are 279990/42229 and 2734020/42229. Both are positive. The squared distances from D to NY and NZ each equal 36 ND²/61, so this is the external angle bisector.

### [2021 P6](https://youseng.github.io/geomira/#examples/walk-irantst-2021-p6) · Two lines perpendicular to BC

When XP and EF intersect at a finite point it lies on the A-altitude. Parallel lines can occur even when all given circles and points exist. Take A = (0,0), B = (132,0), C = (484/3,44√23/3), E = (154/3,14√23/3), F = (105,0). Then BE and CF meet at D = (26488/241,308√23/241), inside ABC and on its Euler line. The reflected circle (AEF) across EF has center (623/6,91√23/6). Its intersection X with AD on the A side of EF has ordinate y = (18557√23 − 7√11478863)/14838 and abscissa 86y/√23. Reflecting the circle gives exactly the required supplementary angle. The other intersection of (BXE) and (CXF) is P = X + h(E−F), where h = (270243119 − 375013√499081)/351170946 ≠ 0. Thus XP ∥ EF and both are perpendicular to BC.

### [2020 P2](https://youseng.github.io/geomira/#examples/walk-irantst-2020-p2) · Reflected parallel lines

The two lines are reflections across AO, so any unique intersection lies on AO. A parallel case exists. Take A = (0,0), O = (169/2,0), B = (52,−78), C = (52,78), E = (40,−60), D = (40,60), P = (0,−10), Q = (0,10), R = (25,−60), S = (25,60). Both ordered similarities follow by SSS. The three angles have cosine −5/13. The two required circles have equations x²+y²−145x ± 10y = 0. RS and PQ are vertical, while RE, SD and AO are distinct horizontal lines.

### [2019 P4](https://youseng.github.io/geomira/#examples/walk-irantst-2019-p4) · A second choice of ray

The intended rays put E,M,F on the perpendicular to MH at M. For obtuse A the unqualified ordinary angle also allows another ray. Take A = (1,2), B = (−3,0), C = (3,0). Then M = (0,0), H = (1,4), N = (1,3), D = (1/2,2), K = (1,−9/2) and F = (−2,1/2). Both E = (4,−1) and E′ = (−1/4,13/4) lie on line AC with ∠EHM = ∠E′HM = 45°. The circle through D,F,K has equation (x−1)(x−1/2)+(y−2)(y+9/2)=0. E lies on it and E′ has power 85/8.

### [2017 P14](https://youseng.github.io/geomira/#examples/walk-irantst-2017-p14) · A reflex vertex

The standard convex interpretation of quadrilateral is essential. To see what changes if a reflex vertex is allowed, take A = (20,0), B = (7,1), C = (−4,28), D = (−2,−14), P = (0,0). The polygon is simple with a reflex angle at B, and P lies strictly to the left of all four oriented edges. Angle BPC is 90° and BAC is 45°. The other two angle conditions follow by direct dot and determinant checks. The tangents of PCA and BCA are 7/11 and 1/3. The tangent of their absolute difference is 1/4, whereas that of PBD is 16/13.

### [2017 P7](https://youseng.github.io/geomira/#examples/walk-irantst-2017-p7) · Where the common chord lines meet

The two common chords refer to their supporting lines. The lines meet at M, the midpoint of AD. With P as origin, power in the circumcircle of BPC is |Z|²−ℓ(Z) for a linear function ℓ. Since ℓ(B) = PB² and ℓ(C) = PC², the opposite rays give ℓ(A) = −PA·PC and ℓ(D) = −PD·PB. Thus ℓ(M) < 0 and M is outside that circle, so neither closed chord segment reaches it.

### [2016 P17](https://youseng.github.io/geomira/#examples/walk-irantst-2016-p17) · An altitude foot outside BC

If the altitude foot D is outside BC, the claim can fail. Take A=(−8,4), B=(−4,0), C=(4,0). Then D=(−8,0), E=(0,−4), F=(−16/5,12/5). Use Q=F+DE·(F−E)/EF, P=E−DF·(F−E)/EF. Intersect the required perpendicular bisectors with the side lines to obtain X=(−28/3,16/3), Y=(8/5,4/5). The midpoint M of BC is the origin, but det(X,Y)=−16. The lesson derives the result whenever D is interior and XY defined, including the obtuse-at-A case. The final view reconstructs the failed configuration.

### [2015 P18](https://youseng.github.io/geomira/#examples/walk-irantst-2015-p18) · Angles of lines or rays?

The identity holds for directed angles modulo 180° where defined.
For ordinary angles, acuteness suffices. Try A = (1/2,1/4), B = (−1,0)
and C = (1,0). The given construction yields X = (0,8/11),
Y = (−49/82,11/164) and Z = (−9/2,11/4). The ordinary angles
are about 11.82° and 168.18°. This is the last figure in the lesson.

### [2015 P6](https://youseng.github.io/geomira/#examples/walk-irantst-2015-p6) · Which of the two Apollonius points?

The angle-bisector theorem already makes E′ satisfy the condition on X,
and F′ the one on Y. The argument uses the **other** point of each
line, the inverse in the circumcircle. Choosing just one of E′, F′
instead can break coaxiality.

Take A = (1,−1), B = (1,2), C = (−7/5,1/5) and D = (−1/2,−1).
Their circumcircle has O = (1/4,1/2) and squared radius 45/16. The
unit circle centred at the origin touches the sides at (1,0), (−3/5,4/5),
(−4/5,−3/5) and (0,−1). Then E = (−3,−1), F = (1,−3),
E′ = (1,1/3) and F′ = (1/3,−1).

Invert in the circumcircle. The circle with diameter OS maps to EF
and (OAM) to AM. These lines have equations y = −x/2 − 5/2 and
y = x − 2. Their intersection V = (−1/3,−7/3) lies on E′F′,
the line y = 2x − 5/3. Hence V is the common point of all three
image lines for the intended choice.

Now take X = E′ and keep Y equal to the inverse of F′. The third
image line joins F′ to the inverse of E′. Since O lies off E′F′ and
E′ is interior to the circumcircle, that inverse lies off E′F′ too.
The new line meets E′F′ only at F′ and misses V. The three circles
therefore lack a common radical axis.
