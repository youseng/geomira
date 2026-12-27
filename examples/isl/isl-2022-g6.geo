@version 2
@writeup "## ISL 2022 G6\n\nIn an acute-angled triangle $ABC$, point $H$ is the foot of the altitude from $A$. Let $P$ be a moving point such that the bisectors $k$ and $\\ell$ of angles $PBC$ and $PCB$, respectively, intersect each other on the line segment $AH$. Let $k$ and $AC$ meet at $E$, let $\\ell$ and $AB$ meet at $F$, and let $EF$ and $AH$ meet at $Q$.\n\nProve that, as $P$ varies, the line $PQ$ passes through a fixed point.\n"
@title "ISL 2022 G6"
# A moving point and two angle bisectors

A = (-1, 7)
B = (-4, 0)
C = (4, 0)
abc = polygon(A, B, C)
H = foot(A, B, C)
# Move M along AH to vary P.
# The acute triangle puts the upper limit strictly between H and A.
W_0 = intersect(ray(H, A), circle(H, sqrt(dist(B, H) * dist(H, C))), near(A)) [hidden]
M = on(segment(H, W_0), 0.3614784456460256)
k = line(B, M) [color=blue]
u = line(C, M) [color=teal, label="ℓ"]
P = intersect(reflect(ray(B, C), k), reflect(ray(C, B), u))
s_1 = segment(B, P) [color=gray]
s_2 = segment(C, P) [color=gray]
s_3 = segment(A, H) [color=gray]
E = intersect(k, line(A, C))
F = intersect(u, line(A, B))
Q = intersect(line(E, F), line(A, H)) [label_angle=0, label_dist=10]
s_4 = segment(E, F) [color=gray]
p = line(P, Q) [color=purple]
