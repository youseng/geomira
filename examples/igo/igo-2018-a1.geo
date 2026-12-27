@version 2
@writeup "## IGO 2018 Advanced P1\n\nTwo circles $\\omega_1,\\omega_2$ intersect each other at points $A,B$. Let $PQ$ be a common tangent line of these two circles with $P \\in \\omega_1$ and $Q \\in \\omega_2$. An arbitrary point $X$ lies on $\\omega_1$. Line $AX$ intersects $\\omega_2$ for the second time at $Y$. Point $Y'\\ne Y$ lies on $\\omega_2$ such that $QY = QY'$. Line $Y'B$ intersects $\\omega_1$ for the second time at $X'$. Prove that $PX = PX'$.\n"
@title "IGO 2018 Advanced P1"
# A common tangent and two pairs of equal chords
# Slide X while the second crossings remain distinct. Require Y and Y′ to differ.

O_1 = (-2, 0) [hidden]
O_2 = (2, 0) [hidden]
A = (-0.4, 1.7)
ω_1 = circle(O_1, A) [color=blue, label="ω_1", label_angle=118, label_dist=36]
ω_2 = circle(O_2, A) [color=teal, label="ω_2"]
B = intersect(ω_1, ω_2, other(A))
t = tangent(ω_1, ω_2, along(-), orient(+)) [color=gray]
P = foot(O_1, t)
Q = foot(O_2, t)
X = on(ω_1, 359)
Y = intersect(line(A, X), ω_2, other(A)) [label_angle=303, label_dist=14]
Y' = reflect(Y, line(Q, O_2))
assume 0 < dist(Y, Y')
X' = intersect(line(Y', B), ω_1, other(B))
s_1 = segment(A, Y)
s_2 = segment(Y', X')
s_3 = segment(Q, Y) [color=teal]
s_4 = segment(Q, Y') [color=teal]
s_5 = segment(P, X) [color=purple]
s_6 = segment(P, X') [color=purple]
m_1 = mark_segment(Q, Y, 2)
m_2 = mark_segment(Q, Y', 2)

claim PX = PX'
