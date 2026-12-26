@version 2
@writeup "## China TST 2017 P5\n\nIn the non-isosceles triangle $ABC$, $D$ is the midpoint of side $BC$, $E$ is the midpoint of side $CA$, $F$ is the midpoint of side $AB$. The line (different from line $BC$) that is tangent to the inscribed circle of triangle $ABC$ and passing through point $D$ intersects line $EF$ at $X$. Define $Y,Z$ similarly. Prove that $X,Y,Z$ are collinear.\n"
@title "China TST 2017 P5 · A weighted sum of three tangent intercepts"
@layer medial [visible=true]
@layer contact [visible=false]
@layer height [visible=false]
@layer weights [visible=false]
@layer cycle [visible=false]
@layer goal [visible=false]
@view step_1 [layers=main,medial,-contact,-height,-weights,-cycle,-goal] [ask="Use opposite side lengths a,b,c and semiperimeter s. Let T be the contact on BC. In coordinates based at D, where are T and I?"] [note="Take D = (0,0), B = (−a/2,0), C = (a/2,0) and A = (x,h) above the base. Since BT = s−b, we have T = (d,0) where d = (c−b)/2, and I = (d,r) with r the inradius. The sign of d records the order on the base."]
@view step_2 [layers=main,medial,contact,-height,-weights,-cycle,-goal] [ask="The second tangent reflects BC across DI. What direction vector does it have? Use the height of EF to locate X."] [note="Reflecting (1,0) across the direction (d,r) gives (d²−r²,2dr)/(d²+r²). Since d is nonzero and EF has height h/2, we get X = (u,h/2) with u = h(d²−r²)/(4dr). Area gives h = 2rs/a."]
@view step_3 [layers=main,medial,contact,height,-weights,-cycle,-goal] [ask="Let M be the midpoint of EF. As x = d(b+c)/a, how can we simplify the signed offset u−x/2 using Heron’s formula?"] [note="Subtract the two squared distances from A to get x = (c²−b²)/(2a). Thus u−x/2 = [(a−s)d²−sr²]/(2ad). Heron gives sr² = (s−a)(s−b)(s−c) = (s−a)(a²/4−d²). The d² terms cancel and u−x/2 = −a(s−a)/(8d)."]
@view step_4 [layers=main,medial,-contact,height,weights,-cycle,-goal] [ask="E and F are a/4 to either side of M. Set w(a) = 2a−s and define w(b),w(c) likewise. Can you express X as a weighted average?"] [note="We have [w(b)−w(c)]X = w(b)E−w(c)F as position vectors. Indeed the offset of this weighted average is (a/4)[w(b)+w(c)]/[w(b)−w(c)] = −a(s−a)/(8d). This affine equation is independent of our choice of axes."]
@view step_5 [layers=main,medial,-contact,-height,weights,cycle,-goal] [ask="Write down the other two vector equations. What cancels on summing them?"] [note="They are [w(c)−w(a)]Y = w(c)F−w(a)D and [w(a)−w(b)]Z = w(a)D−w(b)E. The three right sides sum to zero. Divide by 2 and collect terms to get (b−c)(X−Z)+(c−a)(Y−Z) = 0. Since the three sides are distinct, this gives collinearity."]
@view step_6 [layers=main,medial,-contact,-height,-weights,cycle,goal] [ask="Why work with weighted sums? Would a zero weight, for example 2b = s, invalidate the conclusion?"] [note="Only differences of weights were used as divisors. If w(b) = 0 then X = F and Z = D. The remaining point Y is on FD by definition, exactly as the relation predicts. A directed-ratio calculation that divided by the weight itself would need this extra case."]
# Three tangents from the midpoints of the sides
# Source: https://artofproblemsolving.com/community/c6h1397197p7805816
# Test 1, Day 2, Problem 5.

A = (0.84, 5.28)
B = (-4, 0)
C = (4, 0)
abc = polygon(A, B, C)
D = midpoint(B, C)
E = midpoint(C, A)
F = midpoint(A, B)
I = incenter(A, B, C) [color=orange, layers=contact]
u = incircle(A, B, C) [color=blue]
X = intersect(line(D, reflect(B, line(I, D))), line(E, F)) [color=purple]
Y = intersect(line(E, reflect(C, line(I, E))), line(F, D)) [color=purple]
Z = intersect(line(F, reflect(A, line(I, F))), line(D, E)) [color=purple, label_angle=250]
dx = segment(D, X) [color=teal, width=2]
ey = segment(E, Y) [color=teal, width=2]
fz = segment(F, Z) [color=teal, width=2]
ex = segment(E, X) [color=gray, dash=dashed, layers=medial]
fy = segment(F, Y) [color=gray, dash=dashed, layers=medial]
ez = segment(E, Z) [color=gray, dash=dashed, layers=medial]

T = foot(I, B, C) [color=orange, layers=contact]
S = reflect(T, line(D, I)) [color=orange, layers=contact]
radius_IT = segment(I, T) [color=orange, layers=contact]
radius_IS = segment(I, S) [color=orange, layers=contact]
radius_ID = segment(I, D) [color=orange, layers=contact]
radius_DS = segment(D, S) [color=orange, layers=contact]

M = midpoint(E, F) [color=orange, layers=height]
mid_XM = segment(X, M) [color=orange, layers=height]
mid_AM = segment(A, M) [color=orange, layers=height]
mid_MD = segment(M, D) [color=orange, layers=height]

base_XE = segment(X, E) [color=teal, layers=weights]
base_XF = segment(X, F) [color=teal, layers=weights]

cyc_YF = segment(Y, F) [color=orange, layers=cycle]
cyc_YD = segment(Y, D) [color=orange, layers=cycle]
cyc_ZD = segment(Z, D) [color=orange, layers=cycle]
cyc_ZE = segment(Z, E) [color=orange, layers=cycle]

final = line(X, Z) [color=purple, width=2, layers=goal]
