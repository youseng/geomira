@version 2
@writeup "## IGO 2023 Advanced P5\n\nIn triangle $ABC$ points $M$ and $N$ are the midpoints of sides $AC$ and $AB$, respectively and $D$ is the projection of $A$ into $BC$. Point $O$ is the circumcenter of $ABC$ and circumcircles of $BOC$, $DMN$ intersect at points $R, T$. Lines $DT$, $DR$ intersect line $MN$ at $E$ and $F$, respectively. Lines $CT$, $BR$ intersect at $K$. A point $P$ lies on $KD$ such that $PK$ is the angle bisector of $\\angle BPC$. Prove that the circumcircles of $ART$ and $PEF$ are tangent.\n"
@title "IGO 2023 Advanced P5"
# The midline, two secants and an angle bisector

A = (-1, 9)
B = (-5, 0)
C = (5, 0)
abc = polygon(A, B, C)
M = midpoint(A, C)
N = midpoint(A, B)
D = foot(A, B, C)
ad = segment(A, D) [color=gray, dash=dashed]
O = circumcenter(A, B, C)
u = circumcircle(B, O, C) [color=gray]
v = circumcircle(D, M, N) [color=gray]
R = intersect(u, v, orient(+))
T = intersect(u, v, other(R)) [label_angle=285, label_dist=11]
E = intersect(line(D, T), line(M, N))
F = intersect(line(D, R), line(M, N))
ef = segment(E, F) [color=gray]
de = segment(D, E) [color=teal]
df = segment(D, F) [color=teal]
K = intersect(line(C, T), line(B, R))
ck = segment(C, K) [color=blue]
bk = segment(B, K) [color=blue]
k = line(K, D) [hidden]
# D already has the required distance ratio. Take its other intersection with the ratio circle.
P = intersect(k, diameter_circle(D, harmonic_conjugate(B, C, D)), other(D))
pk = segment(P, K) [color=purple]
pb = segment(P, B) [color=gray, dash=dashed]
pc = segment(P, C) [color=gray, dash=dashed]
w = circumcircle(A, R, T) [color=blue]
z = circumcircle(P, E, F) [color=teal]

claim tangent(w, z)
