@version 2
@writeup "## China TST 2025 P8\n\nLet $A_1A_2A_3A_4$ be a quadrilateral which is not cyclic and no two of whose sides are parallel. Let $B_i$ be the intersection of the tangent at $A_i$ to the circle $A_{i-1}A_iA_{i+1}$ with the $A_{i+2}$-symmedian of triangle $A_{i+1}A_{i+2}A_{i+3}$, and let $C_i$ be the intersection of the lines $A_iA_{i+1}$ and $B_iB_{i+1}$, where all indices are taken cyclically. Prove that $C_1$, $C_2$, $C_3$, $C_4$ are collinear.\n"
@title "China TST 2025 P8"
# Four tangents, four symmedians and four intersections
# Source: https://pythagoras.eisatopon.gr/p/cnt.2025.3.8
# Day 3, Problem 8.

@layer circumcircles [visible=false]
@layer tangents
@layer symmedians
A_1 = (0.12, 4.27) [label_angle=112, label_dist=13]
A_2 = (-4, -4)
A_3 = (4, -4)
A_4 = (2.51, 2.78) [label_angle=119, label_dist=17]
p = polygon(A_1, A_2, A_3, A_4)
ω_1 = circle(A_4, A_1, A_2) [color=gray, layers=circumcircles]
ω_2 = circle(A_1, A_2, A_3) [color=gray, layers=circumcircles]
ω_3 = circle(A_2, A_3, A_4) [color=gray, layers=circumcircles]
ω_4 = circle(A_3, A_4, A_1) [color=gray, layers=circumcircles]
m_1 = symmedian(A_3, A_2, A_4) [hidden]
m_2 = symmedian(A_4, A_3, A_1) [hidden]
m_3 = symmedian(A_1, A_4, A_2) [hidden]
m_4 = symmedian(A_2, A_1, A_3) [hidden]
T_1 = intersect(m_1, line(A_2, A_4)) [hidden]
T_2 = intersect(m_2, line(A_3, A_1)) [hidden]
T_3 = intersect(m_3, line(A_4, A_2)) [hidden]
T_4 = intersect(m_4, line(A_1, A_3)) [hidden]
B_1 = intersect(tangent(A_1, ω_1), m_1) [color=teal]
B_2 = intersect(tangent(A_2, ω_2), m_2) [color=teal]
B_3 = intersect(tangent(A_3, ω_3), m_3) [color=teal]
B_4 = intersect(tangent(A_4, ω_4), m_4) [color=teal, label_angle=310, label_dist=15]
t_1 = segment(A_1, B_1) [color=gray, dash=dashed, layers=tangents]
t_2 = segment(A_2, B_2) [color=gray, dash=dashed, layers=tangents]
t_3 = segment(A_3, B_3) [color=gray, dash=dashed, layers=tangents]
t_4 = segment(A_4, B_4) [color=gray, dash=dashed, layers=tangents]
s_1 = segment(A_3, B_1) [color=blue, dash=dashed, layers=symmedians]
s_2 = segment(A_4, B_2) [color=blue, dash=dashed, layers=symmedians]
s_3 = segment(A_1, B_3) [color=blue, dash=dashed, layers=symmedians]
s_4 = segment(A_2, B_4) [color=blue, dash=dashed, layers=symmedians]
C_1 = intersect(line(A_1, A_2), line(B_1, B_2)) [color=purple]
C_2 = intersect(line(A_2, A_3), line(B_2, B_3)) [color=purple]
C_3 = intersect(line(A_3, A_4), line(B_3, B_4)) [color=purple]
C_4 = intersect(line(A_4, A_1), line(B_4, B_1)) [color=purple]
a_1 = segment(A_1, C_1)
a_2 = segment(A_3, C_2)
a_3 = segment(A_4, C_3)
a_4 = segment(A_4, C_4)
b_1 = segment(B_2, C_1) [color=teal]
b_2 = segment(B_2, C_2) [color=teal]
b_3 = segment(B_3, C_3) [color=teal]
b_4 = segment(B_1, C_4) [color=teal]
g = segment(C_2, C_3) [color=purple, width=2]

claim collinear(C_1, C_2, C_3)
claim collinear(C_1, C_2, C_4)
