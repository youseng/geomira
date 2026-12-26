@version 2
@writeup "## Malaysian Squad Selection Test 2024 P8\n\nGiven a triangle $ABC$, let $I$ be the incenter, and $J$ be the $A$-excenter. A line $\\ell$ through $A$ perpendicular to $BC$ intersect the lines $BI$, $CI$, $BJ$, $CJ$ at $P$, $Q$, $R$, $S$ respectively. Suppose the angle bisector of $\\angle BAC$ meet $BC$ at $K$, and $L$ is a point such that $AL$ is a diameter in $(ABC)$.\n\nProve that the line $KL$, $\\ell$, and the line through the centers of circles $(IPQ)$ and $(JRS)$, are concurrent.\n"
@title "Malaysian Squad Selection Test 2024 P8"
# A diameter and four points on an altitude
# Source: https://artofproblemsolving.com/community/c6h3393478p32406108

# Day 2, August 25, 2024.

A = (-9.5, 16) [label_angle=177, label_dist=9]
B = (-3, -0.5) [label_angle=270, label_dist=17]
C = (3, 0.5) [label_angle=336, label_dist=6]
abc = polygon(A, B, C)
I = incenter(A, B, C) [label_angle=69, label_dist=6]
J = excenter(A, B, C) [label_angle=3, label_dist=9]
l = perpendicular(A, line(B, C)) [label="ℓ", color=purple, label_angle=111, label_dist=70]
P = intersect(l, line(B, I)) [label_angle=336, label_dist=8]
Q = intersect(l, line(C, I)) [label_angle=57, label_dist=5]
R = intersect(l, line(B, J)) [label_angle=222, label_dist=11]
S = intersect(l, line(C, J)) [label_angle=246, label_dist=8]
pi = segment(P, I) [color=blue]
cq = segment(C, Q) [color=blue]
rj = segment(R, J) [color=teal]
cs = segment(C, S) [color=teal]
K = intersect(bisector(B, A, C), segment(B, C)) [label_angle=334, label_dist=5]
ak = segment(A, K) [color=gray]
w = circumcircle(A, B, C) [color=gray]
L = reflect(A, circumcenter(A, B, C)) [label_angle=336, label_dist=6]
al = segment(A, L) [color=gray, dash=dashed]
U = circumcenter(I, P, Q) [label="", color=blue]
V = circumcenter(J, R, S) [label="", color=teal]
u = circle(U, I) [color=blue]
v = circle(V, J) [color=teal]
kl = line(K, L) [color=purple]
uv = line(U, V) [color=purple, dash=dashed]

claim concurrent(kl, l, uv)
