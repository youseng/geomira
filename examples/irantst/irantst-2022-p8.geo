@version 2
@writeup "## Iran TST 2022 P8\n\nIn triangle $ABC$, with $AB<AC$, $I$ is the incenter, $E$ is the intersection of $A$-excircle, and $BC$. Point $F$ lies on the external angle bisector of $\\angle BAC$ such that $E$ and $F$ lies on the same side of the line $AI$ and $\\angle AIF=\\angle AEB$. Point $Q$ lies on $BC$ such that $\\angle AIQ=90^\\circ$. Circle $\\omega_b$ is tangent to $FQ$ and $AB$ at $B$, circle $\\omega_c$ is tangent to $FQ$ and $AC$ at $C$ and both circles are passing through the inside of triangle $ABC$. If $M$ is the midpoint of the arc $BC$, which does not contain $A$, prove that $M$ lies on the radical axis of $\\omega_b$ and $\\omega_c$.\n"
@title "Iran TST 2022 P8"
# Two tangent circles and the midpoint of an arc
# Source: https://www.scribd.com/document/776868664/Iran-IMO-Booklet-2000-24

# Keep AB shorter than AC, E and F on the same side of AI and both tangent circles entering the triangle.

# 2022 Team Selection Test, p. 14.

B = (-4, 0) [label_angle=205, label_dist=12]
C = (4, 0) [label_angle=270, label_dist=17]
A = (-1.75, 5.5)
abc = polygon(A, B, C)

I = incenter(A, B, C) [label_angle=285]
J = excenter(A, B, C) [hidden]
E = foot(J, line(B, C)) [label_angle=270, label_dist=8]
v = circle(J, E) [color=gray, dash=dashed]
ai = segment(A, I) [color=gray]
ae = segment(A, E) [color=gray]
H = rotate(A, I, -angle(A, E, B)) [hidden]
F = intersect(ext_bisector(B, A, C), line(I, H))
af = segment(A, F)
fi = segment(F, I) [color=gray]
Q = intersect(line(B, C), perpendicular(I, line(A, I)))
qb = segment(Q, B)
iq = segment(I, Q) [color=gray]
fq = segment(F, Q) [color=purple]
K = intersect(line(F, Q), line(A, B)) [hidden]
L = intersect(line(F, Q), line(A, C)) [hidden]
U = intersect(perpendicular(B, line(A, B)), ext_bisector(A, K, F)) [hidden]
V = intersect(perpendicular(C, line(A, C)), bisector(A, L, F)) [hidden]
w_b = circle(U, B) [color=blue, label="ω_b"]
w_c = circle(V, C) [color=teal, label="ω_c", label_angle=20, label_dist=9]
w = circumcircle(A, B, C) [color=gray]
M = intersect(w, line(A, I), other(A)) [label_angle=220, label_dist=11]
axis = radical_axis(w_b, w_c) [color=purple, dash=dashed]

claim M on axis
