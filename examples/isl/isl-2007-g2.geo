@version 2
@writeup "## ISL 2007 G2\n\nGiven an isosceles triangle $ABC$ with $AB=AC$. The midpoint of side $BC$ is denoted by $M$. Let $X$ be a variable point on the shorter arc $MA$ of the circumcircle of triangle $ABM$. Let $T$ be the point in the angle domain $BMA$, for which $\\angle TMX=90^\\circ$ and $TX=BX$.\n\nProve that $\\angle MTB-\\angle CTM$ does not depend on $X$.\n"
@title "ISL 2007 G2"
# A moving point on a short arc

B = (-4, 0)
C = (4, 0)
A = on(perp_bisector(B, C), 0.69)
M = midpoint(B, C)
abc = polygon(A, B, C)
w = circumcircle(A, B, M) [color=blue]
# Drag X strictly inside the shorter arc, away from both endpoints.
X = on(arc(M, arc_midpoint(w, M, A), A), 5)
T = intersect(perp(M, line(M, X)), circle(X, B), near(B))
s_1 = segment(M, A) [color=gray]
s_2 = segment(M, X) [color=gray]
s_3 = segment(B, X) [color=gray]
s_4 = segment(T, M) [color=teal]
s_5 = segment(T, X) [color=teal]
s_6 = segment(T, B) [color=teal]
s_7 = segment(T, C) [color=teal]
