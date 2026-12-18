@version 2
@writeup "## ISL 2024 G4\n\nLet $ABCD$ be a quadrilateral with $AB$ parallel to $CD$ and $AB<CD$. Lines $AD$ and $BC$ intersect at a point $P$. Point $X\\ne C$ on the circumcircle of triangle $ABC$ is such that $PC=PX$. Point $Y\\ne D$ on the circumcircle of triangle $ABD$ is such that $PD=PY$. Lines $AX$ and $BY$ intersect at $Q$.\n\nProve that $PQ$ is parallel to $AB$.\n"
@title "ISL 2024 G4"
# Equal distances from the apex of a trapezoid

D = (-5, 0)
C = (5, 0)
A = (1, 6)
B = on(parallel(A, line(D, C)), 1/2)
q = polygon(A, B, C, D)
P = intersect(line(A, D), line(B, C))
s_1 = segment(P, D) [color=gray]
s_2 = segment(P, C) [color=gray]
u = circumcircle(A, B, C) [color=blue]
v = circumcircle(A, B, D) [color=teal]
X = intersect(u, circle(P, C), other(C))
Y = intersect(v, circle(P, D), other(D))
Q = intersect(line(A, X), line(B, Y))
s_3 = segment(P, X) [color=blue]
s_4 = segment(A, X) [color=blue]
s_5 = segment(A, Q) [color=blue]
s_6 = segment(P, Y) [color=teal]
s_7 = segment(B, Y) [color=teal]
s_8 = segment(B, Q) [color=teal]
s_9 = segment(P, Q) [color=purple]

claim PQ ∥ AB
