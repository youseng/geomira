@version 2
@writeup "## BMO 2018 P1\n\nA quadrilateral $ABCD$ is inscribed in a circle $k$, where $AB>CD$ and $AB$ is not parallel to $CD$. Point $M$ is the intersection of the diagonals $AC$ and $BD$ and the perpendicular from $M$ to $AB$ intersects the segment $AB$ at the point $E$. If $EM$ bisects the angle $CED$, prove that $AB$ is a diameter of the circle $k$.\n"
@title "BMO 2018 P1"
# A perpendicular that bisects an angle

A = (-5, 0)
B = (5, 0)
C = (1.4, 4.8)
k = circumcircle(A, B, C) [color=blue, label="k"]
O = circumcenter(A, B, C) [hidden]
D = on(k, 144)
q = polygon(A, B, C, D)
a = segment(A, C) [color=gray]
b = segment(B, D) [color=gray]
M = intersect(a, b)
E = foot(M, A, B)
h = segment(M, E) [color=purple]
c = segment(C, E) [color=teal]
d = segment(D, E) [color=teal]
# Move B such that angle(C, E, M) = angle(M, E, D)

claim O = midpoint(A, B)
