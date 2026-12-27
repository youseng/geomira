@version 2
@writeup "## ISL 2016 G7\n\nLet $I$ be the incentre of a non-equilateral triangle $ABC$, $I_A$ be the $A$-excentre, $I'_A$ be the reflection of $I_A$ in $BC$, and $l_A$ be the reflection of line $AI'_A$ in $AI$. Define points $I_B,I'_B$ and line $l_B$ analogously. Let $P$ be the intersection point of $l_A$ and $l_B$.\n\n(a) Prove that $P$ lies on line $OI$ where $O$ is the circumcentre of triangle $ABC$.\n\n(b) Let one of the tangents from $P$ to the incircle of triangle $ABC$ meet the circumcircle at points $X$ and $Y$.\n\nShow that $\\angle XIY=120^\\circ$.\n"
@title "ISL 2016 G7"
# Other tangent
# Keep the triangle non-equilateral and compare the cuts made by the other tangent from P.

A = (-2, 6)
B = (-4, 0)
C = (4, 0)
abc = polygon(A, B, C)
I = incenter(A, B, C) [label_angle=90, label_dist=10]
O = circumcenter(A, B, C) [label_angle=0, label_dist=10]
I_A = excenter(A, B, C)
I_B = excenter(B, C, A)
I_A' = reflect(I_A, line(B, C))
I_B' = reflect(I_B, line(A, C))
l_A = reflect(line(A, I_A'), line(A, I)) [color=teal]
l_B = reflect(line(B, I_B'), line(B, I)) [color=blue]
P = intersect(l_A, l_B)
s_1 = segment(I_A, I_A') [color=gray, dash=dashed]
s_2 = segment(I_B, I_B') [color=gray, dash=dashed]
s_3 = segment(A, I_A') [color=gray, dash=dashed]
s_4 = segment(B, I_B') [color=gray, dash=dashed]
v = incircle(A, B, C) [color=gray]
w = circumcircle(A, B, C) [color=gray]
m = tangent_from(P, v, orient(-)) [color=purple]
X = intersect(m, w, along(+)) [label_angle=135, label_dist=10]
Y = intersect(m, w, other(X))
s_5 = segment(X, I) [color=purple]
s_6 = segment(I, Y) [color=purple]

claim P, O, I collinear
claim ∠XIY = 120°
