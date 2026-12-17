@version 2
@writeup "## ISL 2016 G7\n\nLet $I$ be the incentre of a non-equilateral triangle $ABC$, $I_A$ be the $A$-excentre, $I'_A$ be the reflection of $I_A$ in $BC$, and $l_A$ be the reflection of line $AI'_A$ in $AI$. Define points $I_B,I'_B$ and line $l_B$ analogously. Let $P$ be the intersection point of $l_A$ and $l_B$.\n\n(a) Prove that $P$ lies on line $OI$ where $O$ is the circumcentre of triangle $ABC$.\n\n(b) Let one of the tangents from $P$ to the incircle of triangle $ABC$ meet the circumcircle at points $X$ and $Y$.\n\nShow that $\\angle XIY=120^\\circ$.\n"
@title "ISL 2016 G7"
# Reflected excentres and an incircle tangent

A = (-2, 6)
B = (-4, 0)
C = (4, 0)
abc = polygon(A, B, C)
I = incenter(A, B, C)
O = circumcenter(A, B, C)
I_A = excenter(A, B, C)
I_B = excenter(B, C, A)
J = reflect(I_A, line(B, C)) [label="I_A'"]
K = reflect(I_B, line(A, C)) [label="I_B'"]
a = reflect(line(A, J), line(A, I)) [color=teal]
b = reflect(line(B, K), line(B, I)) [color=blue]
P = intersect(a, b)
s_1 = segment(I_A, J) [color=gray, dash=dashed]
s_2 = segment(I_B, K) [color=gray, dash=dashed]
s_3 = segment(A, J) [color=gray, dash=dashed]
s_4 = segment(B, K) [color=gray, dash=dashed]
v = incircle(A, B, C) [color=gray]
w = circumcircle(A, B, C) [color=gray]
m = tangent_from(P, v, orient(+)) [color=purple]
X = intersect(m, w, along(+))
Y = intersect(m, w, other(X))
s_5 = segment(X, I) [color=purple]
s_6 = segment(I, Y) [color=purple]
