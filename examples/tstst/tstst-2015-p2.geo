@version 2
@writeup "## USA TSTST 2015 P2\n\nLet $ABC$ be a scalene triangle. Let $K_a, L_a$, and $M_a$ be the respective intersections with $BC$ of the internal angle bisector, external angle bisector, and the median from $A$. The circumcircle of $AK_aL_a$ intersects $AM_a$ a second time at a point $X_a$ different from $A$. Define $X_b$ and $X_c$ analogously. Prove that the circumcenter of $X_aX_bX_c$ lies on the Euler line of $ABC$.\n\n(The Euler line of $ABC$ is the line passing through the circumcenter, centroid, and orthocenter of $ABC$.)\n"
@title "USA TSTST 2015 P2"
# Medians and the internal and external bisectors
# Source: https://web.evanchen.cc/exams/TSTST-2015.pdf

# Use a scalene triangle with finite external-bisector intersections. At a right vertex the designated second cut repeats that vertex.

@layer fromB [visible=false]
@layer fromC [visible=false]
A = (-5, 2.75)
B = (-4, 0)
C = (4, 0)
abc = polygon(A, B, C)
K_a = intersect(bisector(B, A, C), line(B, C))
L_a = intersect(ext_bisector(B, A, C), line(B, C))
M_a = midpoint(B, C)
ak = segment(A, K_a) [color=teal]
al = segment(A, L_a) [color=teal]
bl = segment(B, L_a) [color=gray]
am = segment(A, M_a)
w_a = diameter_circle(K_a, L_a) [color=teal]
X_a = intersect(w_a, line(A, M_a), other(A))
K_b = intersect(bisector(C, B, A), line(C, A)) [layers=fromB]
L_b = intersect(ext_bisector(C, B, A), line(C, A)) [layers=fromB]
M_b = midpoint(C, A) [layers=fromB]
w_b = diameter_circle(K_b, L_b) [color=teal, layers=fromB]
X_b = intersect(w_b, line(B, M_b), other(B))
K_c = intersect(bisector(A, C, B), line(A, B)) [layers=fromC]
L_c = intersect(ext_bisector(A, C, B), line(A, B)) [layers=fromC]
M_c = midpoint(A, B) [layers=fromC]
w_c = diameter_circle(K_c, L_c) [color=teal, layers=fromC]
X_c = intersect(w_c, line(C, M_c), other(C)) [label_angle=175, label_dist=21]
bx = segment(B, X_b) [color=gray]
cx = segment(C, X_c) [color=gray]
w = circumcircle(X_a, X_b, X_c) [color=blue]
U = center(w) [label_angle=180]
O = circumcenter(A, B, C) [hidden]
H = orthocenter(A, B, C) [hidden]
e = line(O, H) [color=purple]

claim U on e
