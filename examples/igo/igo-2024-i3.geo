@version 2
@writeup "## IGO 2024 Intermediate P3\n\nLet $\\bigtriangleup ABC$ be an acute triangle with a point $D$ on side $BC$. Let $J$ be a point on side $AC$ such that $\\angle BAD = 2\\angle ADJ$, and $\\omega$ be the circumcircle of triangle $\\bigtriangleup CDJ$. The line $AD$ intersects $\\omega$ again at a point $P$, and $Q$ is the feet of the altitude from $J$ to $AB$. Prove that if $JP = JQ$, then the line perpendicular to $DJ$ through $A$ is tangent to $\\omega$.\n"
@title "IGO 2024 Intermediate P3"
# An altitude and a double angle at a cevian

A = (0, 6)
D = (0, 0)
J = (1.1, 4.1)
ab = rotate(line(A, D), A, -2 * angle(A, D, J)) [hidden]
Q = foot(J, ab)
P = intersect(line(A, D), circle(J, Q), near(D))
ω = circumcircle(D, J, P) [color=blue, label="ω", label_angle=225, label_dist=7]
C = intersect(line(A, J), ω, other(J))
B = intersect(ab, line(C, D))
abc = polygon(A, B, C)
ad = segment(A, D) [color=gray]
dj = segment(D, J) [color=teal]
jp = segment(J, P) [color=blue]
jq = segment(J, Q) [color=blue]
r = mark_right(J, Q, B)
s = mark_segment(J, Q)
t = mark_segment(J, P)
h = perp(A, line(D, J)) [color=purple]

claim tangent(h, ω)
