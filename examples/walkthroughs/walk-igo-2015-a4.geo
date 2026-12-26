@version 2
@writeup "## IGO 2015 Advanced P4\n\nIn triangle $ABC$, we draw the circle with center $A$ and radius $AB$. This circle intersects $AC$ at two points. Also we draw the circle with center $A$ and radius $AC$ and this circle intersects $AB$ at two points. Denote these four points by $A_1, A_2, A_3, A_4$. Find the points $B_1, B_2, B_3, B_4$ and $C_1, C_2, C_3, C_4$ similarly. Suppose that these $12$ points lie on two circles. Prove that the triangle $ABC$ is isosceles.\n"
@title "IGO 2015 Advanced P4 · Multiply the powers before pairing the points"
@layer construction [visible=false]
@layer example [visible=true]
@layer trial [visible=false]
@layer ab [visible=false]
@layer abline [visible=false]
@layer ac [visible=false]
@layer acline [visible=false]
@view read [layers=main,-construction,example,-trial,-ab,-abline,-ac,-acline] [ask="Some names can coincide here. To test a possible counterexample, suppose a = BC, b = CA and c = AB satisfy a > b > c. Why may we?"] [note="An isosceles triangle already satisfies the conclusion. If all sides were different, we could relabel them in this order. The following drawings show the points a scalene candidate would need to cover, without assuming we can actually draw the two circles."]
@view ab [layers=main,-construction,-example,trial,ab,-abline,-ac,-acline] [ask="Along AB, put A at 0 and B at c. The A-centred construction gives ±b. Which two positions come from B?"] [note="The B-centred circle of radius a contributes c−a and c+a. There are four distinct points since 0<a−c<b by the strict triangle inequality, and c+a>b. None is a vertex."]
@view pairs [layers=main,-construction,-example,trial,ab,abline,-ac,-acline] [ask="A circle meets a line at most twice. Do we need to know which two positions belong to which circle?"] [note="Each covering circle must use two points on AB. Its power at A is the product of their signed coordinates. Multiplying both powers removes the unknown pairing. The four factors give (−b²)(c²−a²)=b²(a²−c²)."]
@view ac [layers=main,-construction,-example,trial,-ab,-abline,ac,acline] [ask="The product at A is b²(a²−c²). On AC the positions are ±c and b±a. What do these four positions give?"] [note="They are again distinct since 0<a−b<c and a+b>c. Taking the product gives c²(a²−b²). Every circle has the same power at A no matter which secant we use."]
@view compare [layers=main,-construction,-example,trial,ab,abline,ac,acline] [ask="Equate b²(a²−c²) and c²(a²−b²). Once the mixed terms cancel, which two lengths must agree?"] [note="We get a²(b²−c²)=0. The side a has positive length, so b=c, contradicting the assumed strict order. No scalene triangle admits the covering."]
@view finish [layers=main,construction,example,-trial,-ab,-abline,-ac,-acline] [ask="A scalene triangle is impossible. Do the four positions on a side remain distinct without the ordering assumption?"] [note="Yes. The strict inequalities |c−a|<b<c+a keep ±b and c±a distinct even when one position is a vertex. Thus the same product identity proves b=c without an ordering. Cycling the argument forces all three lengths equal."]
# Twelve intersections on the side lines of a triangle

# The shared positions carry all their names.
# Toggle construction in Layers for the circles centered at A, B and C.
B = (-2, 0) [label="B=C_1=A_3", label_angle=150, label_dist=15, layers=example]
C = (2, 0) [label="C=A_1=B_3", label_angle=30, label_dist=15, layers=example]
A = rotate(C, B, 60) [label="A=B_1=C_3", label_angle=18, label_dist=17, layers=example]
abc = polygon(A, B, C) [layers=example]

c_AB = circle(A, B) [color=gray, opacity=0.6, dash=dashed, layers=construction]
c_AC = circle(A, C) [hidden]
A_1 = intersect(line(A, C), c_AB, along(+)) [hidden]
A_2 = intersect(line(A, C), c_AB, along(-)) [layers=example]
A_3 = intersect(line(A, B), c_AC, along(+)) [hidden]
A_4 = intersect(line(A, B), c_AC, along(-)) [layers=example]

c_BC = circle(B, C) [color=gray, opacity=0.6, dash=dashed, layers=construction]
c_BA = circle(B, A) [hidden]
B_1 = intersect(line(B, A), c_BC, along(+)) [hidden]
B_2 = intersect(line(B, A), c_BC, along(-)) [layers=example]
B_3 = intersect(line(B, C), c_BA, along(+)) [hidden]
B_4 = intersect(line(B, C), c_BA, along(-)) [label_angle=240, label_dist=13, layers=example]

c_CA = circle(C, A) [color=gray, opacity=0.6, dash=dashed, layers=construction]
c_CB = circle(C, B) [hidden]
C_1 = intersect(line(C, B), c_CA, along(+)) [hidden]
C_2 = intersect(line(C, B), c_CA, along(-)) [label_angle=300, label_dist=13, layers=example]
C_3 = intersect(line(C, A), c_CB, along(+)) [hidden]
C_4 = intersect(line(C, A), c_CB, along(-)) [layers=example]

s_1 = segment(A_2, A) [color=gray, layers=example]
s_2 = segment(A_4, A) [color=gray, layers=example]
s_3 = segment(B_2, B) [color=gray, layers=example]
s_4 = segment(B_4, B) [color=gray, layers=example]
s_5 = segment(C_2, C) [color=gray, layers=example]
s_6 = segment(C_4, C) [color=gray, layers=example]
u = circumcircle(A_1, B_1, C_1) [color=teal, layers=example]
v = circumcircle(A_2, B_2, C_2) [color=blue, layers=example]

J = (-0.8, 3) [label="A", layers=trial]
K = (-3.5, 0) [label="B", layers=trial]
L = (3.5, 0) [label="C", layers=trial]
tri = polygon(J, K, L) [layers=trial]

U_3 = intersect(line(J, K), circle(J, L), along(+)) [label="A_3", color=blue, layers=ab]
U_4 = reflect(U_3, J) [label="A_4", color=blue, layers=ab]
V_1 = intersect(line(K, J), circle(K, L), along(+)) [label="B_1", color=teal, layers=ab]
V_2 = reflect(V_1, K) [label="B_2", color=teal, layers=ab]
lineAB = line(J, K) [color=gray, layers=ab]

showAB = segment(U_4, V_2) [color=orange, layers=abline]

U_1 = intersect(line(J, L), circle(J, K), along(+)) [label="A_1", color=blue, layers=ac]
U_2 = reflect(U_1, J) [label="A_2", color=blue, layers=ac]
W_3 = intersect(line(L, J), circle(L, K), along(+)) [label="C_3", color=teal, layers=ac]
W_4 = reflect(W_3, L) [label="C_4", color=teal, layers=ac]
lineAC = line(J, L) [color=gray, layers=ac]

showAC = segment(U_2, W_4) [color=purple, layers=acline]
claim dist(J, U_3) = dist(J, L)
claim dist(J, U_1) = dist(J, K)
