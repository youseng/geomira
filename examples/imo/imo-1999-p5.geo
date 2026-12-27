@version 2
@writeup "## IMO 1999 P5\n\nTwo circles $G_1$ and $G_2$ are contained inside the circle $G$, and are tangent to $G$ at the distinct points $M$ and $N$, respectively. $G_1$ passes through the center of $G_2$. The line passing through the two points of intersection of $G_1$ and $G_2$ meets $G$ at $A$ and $B$. The lines $MA$ and $MB$ meet $G_1$ at $C$ and $D$, respectively. Prove that $CD$ is tangent to $G_2$.\n"
@title "IMO 1999 P5"
# A common chord of two circles tangent to a third circle

O = (0, 0) [hidden]
G = circle(O, 4) [color=gray, label="G", label_angle=90, label_dist=18]
U = (-1, 0) [label=""]
M = intersect(G, ray(O, U), near(U))
G_1 = circle(U, M) [color=blue, label="G_1"]
V = on(G_1, 25) [label=""]
N = intersect(G, ray(O, V), near(V))
G_2 = circle(V, N) [color=teal, label="G_2", label_angle=210, label_dist=29]
# Require the positive inner radii and distinct contacts M and N.
# Keep both common points visible to verify the chord is real and nonzero.
xy = radical_axis(G_2, G_1) [color=gray]
X = intersect(xy, G_1, along(-)) [label=""]
Y = intersect(xy, G_1, along(+)) [label=""]
A = intersect(xy, G, along(-))
B = intersect(xy, G, other(A))
ma = segment(M, A)
mb = segment(M, B)
C = intersect(ma, G_1, other(M)) [label_angle=255, label_dist=14]
D = intersect(mb, G_1, other(M)) [label_angle=255, label_dist=14]
cd = line(C, D) [color=purple]

claim tangent(cd, G_2)
