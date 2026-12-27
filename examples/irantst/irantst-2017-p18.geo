@version 2
@writeup "## Iran TST 2017 P18\n\nIn triangle $ABC$ denote by $O$ and $H$ be the circumcenter and the orthocenter. The point $P$ is the reflection of $A$ with respect to $OH$. Assume that $P$ is not on the same side of $BC$ as $A$. Points $E$ and $F$ lie on sides $AB$ and $AC$, respectively, such that $BE=PC$ and $CF=PB$. Let $K$ be the intersection point of $AP$ and $OH$. Prove that $\\angle EKF=90^\\circ$.\n"
@title "Iran TST 2017 P18"
# Reflection in the Euler line
# Source: https://www.scribd.com/document/776868664/Iran-IMO-Booklet-2000-24

# Keep A and P across BC and both transferred distances inside their sides.

# Test 3, day 2, problem 6.

# 2017 Team Selection Test, p. 16.

B = (-4, 0)
C = (4, 0)
A = (-5, 4.5)
abc = polygon(A, B, C)

O = circumcenter(A, B, C)
H = orthocenter(A, B, C)
oh = line(O, H) [color=gray]
P = reflect(A, oh)
ap = segment(A, P) [color=gray, dash=dashed]
E = intersect(segment(B, A), circle(B, dist(P, C)), near(A))
F = intersect(segment(C, A), circle(C, dist(P, B)), near(A)) [label_angle=110, label_dist=12]
be = segment(B, E) [color=blue]
cf = segment(C, F) [color=teal]
pc = segment(P, C) [color=blue]
pb = segment(P, B) [color=teal]
K = midpoint(A, P) [label_angle=285, label_dist=12]
ke = segment(K, E) [color=purple]
kf = segment(K, F) [color=purple]

claim EK perp KF
