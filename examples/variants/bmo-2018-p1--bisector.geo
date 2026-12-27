@version 2
@writeup "## BMO 2018 P1\n\nA quadrilateral $ABCD$ is inscribed in a circle $k$, where $AB>CD$ and $AB$ is not parallel to $CD$. Point $M$ is the intersection of the diagonals $AC$ and $BD$ and the perpendicular from $M$ to $AB$ intersects the segment $AB$ at the point $E$. If $EM$ bisects the angle $CED$, prove that $AB$ is a diameter of the circle $k$.\n"
@title "BMO 2018 P1"
# Movable chord pair
# Keep E, M and G in order with C off EM. Require AB > CD and check that the chords and the angle bisector meet as stated.

# In the frame of EM, project C to G with E,M,G in that order.
E = (-2, 0)
M = (-2, 2.25)
C = (1.4, 4.8)
G = foot(C, E, M) [hidden]
m = dist(E, M)
p = dist(G, C) / dist(E, C)
d_0 = m + m * m * p * p / dist(G, M)
D = homothety(reflect(C, line(E, M)), E, d_0 / dist(E, G))
base = perp(E, line(E, M)) [hidden]
A = intersect(base, line(M, C))
B = intersect(base, line(M, D))
k = circumcircle(A, B, C) [color=blue, label="k"]
O = circumcenter(A, B, C) [hidden]
q = polygon(A, B, C, D)
a = segment(A, C) [color=gray]
b = segment(B, D) [color=gray]
h = segment(M, E) [color=purple]
c = segment(C, E) [color=teal]
d = segment(D, E) [color=teal]

claim O = midpoint(A, B)
