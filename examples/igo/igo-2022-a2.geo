@version 2
@writeup "## IGO 2022 Advanced P2\n\nWe are given an acute triangle $ABC$ with $AB\\neq AC$. Let $D$ be a point on $BC$ such that $DA$ is tangent to the circumcircle of triangle $ABC$. Let $E$ and $F$ be the circumcenters of triangles $ABD$ and $ACD$, respectively, and let $M$ be the midpoint of $EF$. Prove that the line tangent to the circumcircle of $AMD$ through $D$ is also tangent to the circumcircle of $ABC$.\n"
@title "IGO 2022 Advanced P2"
# A common tangent through the intersection of two lines

B = (-4, 0) [label_angle=150]
C = (4, 0)
A = (-3.4, 3)
abc = polygon(A, B, C)
u = circumcircle(A, B, C) [color=blue]
D = intersect(line(B, C), tangent(A, u))
ad = segment(A, D)
bd = segment(B, D)
E = circumcenter(A, B, D)
F = circumcenter(A, C, D)
ef = segment(E, F) [color=gray]
M = midpoint(E, F) [label_angle=20, label_dist=12]
v = circumcircle(A, M, D) [color=teal]
t = tangent(D, v) [color=purple]

claim tangent(t, u)
