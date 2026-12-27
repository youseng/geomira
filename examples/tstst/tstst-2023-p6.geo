@version 2
@writeup "## USA TSTST 2023 P6\n\nLet $ABC$ be a scalene triangle and let $P$ and $Q$ be two distinct points in its interior. Suppose that the angle bisectors of $\\angle PAQ, \\angle PBQ$, and $\\angle PCQ$ are the altitudes of triangle $ABC$. Prove that the midpoint of $\\overline{PQ}$ lies on the Euler line of $ABC$.\n\n(The Euler line is the line through the circumcenter and orthocenter of a triangle.)\n"
@title "USA TSTST 2023 P6"
# Three altitudes as angle bisectors
# Source: https://web.evanchen.cc/exams/TSTST-2023.pdf

# Enable conic_control in Layers to drag X. Keep P,Q distinct and strictly inside ABC and all three angle bisectors internal.

A = (-1, 5.75)
B = (-4, 0)
C = (4, 0)
abc = polygon(A, B, C)
H = orthocenter(A, B, C) [label_angle=0, label_dist=18]
O = circumcenter(A, B, C)
e = line(O, H) [color=purple]
a = segment(A, foot(A, B, C)) [color=gray, dash=dashed]
b = segment(B, foot(B, C, A)) [color=gray, dash=dashed]
c = segment(C, foot(C, A, B)) [color=gray, dash=dashed]

@layer conic_control [visible=false]
D = foot(A, B, C) [hidden]
E = foot(B, C, A) [hidden]
F = foot(C, A, B) [hidden]
J = orthocenter(H, D, E) [hidden]
k = conic(H, D, E, F, J) [color=gray, layers=conic_control]
inv = inversion_swap(H, A, D)
X = on(k, -0.8677655910758204, 1) [layers=conic_control]
Y = reflect(X, conic_center(k)) [layers=conic_control]
P = apply(inv, X)
Q = apply(inv, Y)
ap = segment(A, P) [color=blue]
bp = segment(B, P) [color=blue]
cp = segment(C, P) [color=blue]
aq = segment(A, Q) [color=teal]
bq = segment(B, Q) [color=teal]
cq = segment(C, Q) [color=teal]
pq = segment(P, Q)
M = midpoint(P, Q) [label_angle=27, label_dist=22]

claim M on e
