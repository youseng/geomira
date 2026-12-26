@version 2
@writeup "## IGO 2018 Intermediate P5\n\nSuppose that $ABCD$ is a parallelogram such that $\\angle DAC = 90^\\circ$. Let $H$ be the foot of perpendicular from $A$ to $DC$, also let $P$ be a point along the line $AC$ such that the line $PD$ is tangent to the circumcircle of the triangle $ABD$. Prove that $\\angle PBA = \\angle DBH$.\n"
@title "IGO 2018 Intermediate P5"
# A tangent and a perpendicular in a parallelogram

A = (-2, 0) [label_angle=150, label_dist=10]
C = (3, 0)
D = on(perp(A, line(A, C)), 9/10)
B = translate(A, D, C)
q = polygon(A, B, C, D)
H = foot(A, D, C)
u = circumcircle(A, B, D) [color=blue]
t = tangent(D, u) [color=teal]
P = intersect(t, line(A, C))
s_1 = segment(P, C) [color=gray]
s_2 = segment(A, H) [color=gray]
s_3 = segment(P, B) [color=purple]
s_4 = segment(D, B) [color=purple]
s_5 = segment(B, H) [color=purple]
r_1 = mark_right(D, A, C)
r_2 = mark_right(A, H, D)

claim ∠PBA = ∠DBH
