@version 2
@writeup "## Iran TST 2017 P18\n\nIn triangle $ABC$ denote by $O$ and $H$ be the circumcenter and the orthocenter. The point $P$ is the reflection of $A$ with respect to $OH$. Assume that $P$ is not on the same side of $BC$ as $A$. Points $E$ and $F$ lie on sides $AB$ and $AC$, respectively, such that $BE=PC$ and $CF=PB$. Let $K$ be the intersection point of $AP$ and $OH$. Prove that $\\angle EKF=90^\\circ$.\n"
@title "Iran TST 2017 P18"
# Closed sides
# Choose A with P across BC or on its boundary and check that both transferred lengths fit on the closed sides.
# Source: https://www.scribd.com/document/776868664/Iran-IMO-Booklet-2000-24

B = (-4, 0)
C = (4, 0)
A = (-5, 4.5)
abc = polygon(A, B, C)

O = circumcenter(A, B, C)
H = orthocenter(A, B, C)
oh = line(O, H) [color=gray]
P = reflect(A, oh)
ap = segment(A, P) [color=gray, dash=dashed]
s = ratio(P, C, B, A)
t = ratio(P, B, C, A)
E = divide(B, A, s)
F = divide(C, A, t) [label_angle=110, label_dist=12]
K = midpoint(A, P) [label_angle=285, label_dist=12]
ke = segment(K, E) [color=purple]
kf = segment(K, F) [color=purple]

claim EK perp KF
